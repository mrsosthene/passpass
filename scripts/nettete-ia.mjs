// Affine les photos détourées avec Real-ESRGAN (en local), puis les recale sur l'original :
// une fois réduite à sa taille d'origine, l'image affinée doit redonner la photo de départ.
// Usage : node scripts/nettete-ia.mjs <prepare|compose> <dossier de travail> [id...]
import fs from "node:fs";
import sharp from "sharp";

// Filigrane visible : à remplacer par une photo sous licence, pas à retoucher.
const SKIP = new Set(["mojito-classique"]);
const [step, work, ...only] = process.argv.slice(2);
const source = fs.readFileSync("src/data/menu.ts", "utf8");
const images = Object.fromEntries([...source.matchAll(/"([\w-]+)": "(\/images[^"]+)"/g)].map((m) => [m[1], m[2]]));
const ids = [...source.matchAll(/\{\s*id: "([^"]+)",\s*name: "[^"]+",\s*price:/g)].map((m) => m[1]).filter((id) => !SKIP.has(id) && (!only.length || only.includes(id)));

async function cutout(id) {
  const { data, info } = await sharp(`public${images[id]}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let l = info.width, t = info.height, r = 0, b = 0;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 20) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
  const w = r - l + 1, h = b - t + 1;
  const px = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).extract({ left: l, top: t, width: w, height: h }).raw().toBuffer();
  return { px, w, h };
}

const raw = (buffer, w, h, channels) => sharp(buffer, { raw: { width: w, height: h, channels } });

/** Prolonge les couleurs du plat sous la transparence pour éviter tout liseré. */
async function opaque({ px, w, h }) {
  const pre = Buffer.alloc(w * h * 3), alpha = Buffer.alloc(w * h * 3);
  for (let i = 0; i < w * h; i++) for (let c = 0; c < 3; c++) { pre[i * 3 + c] = (px[i * 4 + c] * px[i * 4 + 3]) / 255; alpha[i * 3 + c] = px[i * 4 + 3]; }
  const out = Buffer.alloc(w * h * 3, 128);
  const done = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) if (px[i * 4 + 3] > 200) { done[i] = 1; for (let c = 0; c < 3; c++) out[i * 3 + c] = px[i * 4 + c]; }
  for (const sigma of [2, 6, 20]) {
    const [p, a] = await Promise.all([raw(pre, w, h, 3).blur(sigma).raw().toBuffer(), raw(alpha, w, h, 3).blur(sigma).raw().toBuffer()]);
    for (let i = 0; i < w * h; i++) if (!done[i] && a[i * 3] > 24) { done[i] = 1; for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.min(255, (p[i * 3 + c] * 255) / a[i * 3]); }
  }
  return out;
}

async function prepare(id) {
  const cut = await cutout(id);
  if (Math.max(cut.w, cut.h) >= 800) return;
  await raw(await opaque(cut), cut.w, cut.h, 3).png().toFile(`${work}/in/${id}.png`);
}

async function compose(id) {
  if (!fs.existsSync(`${work}/out/${id}.png`)) return;
  const cut = await cutout(id);
  const { w, h } = cut;
  const k = Math.min(2, 1000 / Math.max(w, h));
  const W = Math.round(w * k), H = Math.round(h * k);
  const base = await opaque(cut);
  const ai = await sharp(`${work}/out/${id}.png`).removeAlpha().resize(W, H, { fit: "fill", kernel: "lanczos3" }).raw().toBuffer();
  const out = Float32Array.from(ai);
  const bytes = () => Buffer.from(Uint8ClampedArray.from(out));
  const gap = async () => {
    const small = await raw(bytes(), W, H, 3).resize(w, h, { fit: "fill", kernel: "cubic" }).raw().toBuffer();
    const residual = Buffer.alloc(w * h * 3);
    let sum = 0, count = 0;
    for (let i = 0; i < w * h * 3; i++) {
      const d = base[i] - small[i];
      residual[i] = Math.max(0, Math.min(255, 128 + d));
      if (cut.px[Math.floor(i / 3) * 4 + 3] > 200) { sum += Math.abs(d); count++; }
    }
    return { residual, mean: sum / count };
  };
  const before = await gap();
  for (let pass = 0; pass < 2; pass++) {
    const { residual } = pass ? await gap() : before;
    const up = await raw(residual, w, h, 3).resize(W, H, { fit: "fill", kernel: "cubic" }).raw().toBuffer();
    for (let i = 0; i < out.length; i++) out[i] = Math.max(0, Math.min(255, out[i] + (up[i] - 128) * 0.8));
  }
  const after = await gap();
  const alphaSmall = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) alphaSmall[i] = cut.px[i * 4 + 3];
  const alpha = await raw(alphaSmall, w, h, 1).resize(W, H, { fit: "fill", kernel: "cubic" }).toColourspace("b-w").raw().toBuffer();
  const rgb = await raw(bytes(), W, H, 3).sharpen({ sigma: 1.1, m1: 0.3, m2: 1.4, x1: 2, y2: 8, y3: 10 }).raw().toBuffer();
  const final = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    for (let c = 0; c < 3; c++) final[i * 4 + c] = rgb[i * 3 + c];
    final[i * 4 + 3] = Math.max(0, Math.min(255, (alpha[i] - 128) * 1.6 + 128)); // bord plus franc
  }
  await raw(final, W, H, 4).webp({ quality: 82, alphaQuality: 90, smartSubsample: true }).toFile(`public/images/webp/menu/${id}.webp`);
  return [id, +before.mean.toFixed(2), +after.mean.toFixed(2)];
}

for (const d of ["in", "out"]) fs.mkdirSync(`${work}/${d}`, { recursive: true });
const report = [];
for (let i = 0; i < ids.length; i += 6) report.push(...(await Promise.all(ids.slice(i, i + 6).map(step === "prepare" ? prepare : compose))).filter(Boolean));
if (step === "compose") {
  report.sort((a, b) => b[2] - a[2]);
  console.log(report.length, "photos. Écart moyen avec l'original (sur 255), avant -> après recalage, les pires :", JSON.stringify(report.slice(0, 8)));
} else console.log(fs.readdirSync(`${work}/in`).length, "photos préparées");
