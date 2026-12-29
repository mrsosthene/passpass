// Recadre (sans retouche) les photos du menu en WebP et génère src/data/media.json.
// Les brunchs ont leur propre script : brunch-table.mjs.
// Usage : node scripts/optimize-images.mjs [id...]   (sans id : tout, à faire suivre de nettete-ia.mjs)
import fs from "node:fs";
import sharp from "sharp";

const source = fs.readFileSync("src/data/menu.ts", "utf8");
const only = process.argv.slice(2);
const ids = [...source.matchAll(/\{\s*id: "([^"]+)",\s*name: "[^"]+",\s*price:/g)].map((m) => m[1]).filter((id) => !id.startsWith("brunch-")).filter((id) => !only.length || only.includes(id));
const images = Object.fromEntries([...source.matchAll(/"([\w-]+)": "(\/images[^"]+)"/g)].map((m) => [m[1], m[2]]));
const out = "public/images/webp";
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
fs.mkdirSync(`${out}/menu`, { recursive: true });
fs.mkdirSync(`${out}/mini`, { recursive: true });

async function convert(id) {
  const src = `public${images[id]}`;
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let l = info.width, t = info.height, r = 0, b = 0;
  let red = 0, green = 0, blue = 0, weight = 0;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4;
      if (data[i + 3] <= 20) continue;
      l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
      // Teinte dominante : les pixels colorés comptent davantage.
      const w = (Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2])) ** 2;
      red += data[i] * w; green += data[i + 1] * w; blue += data[i + 2] * w; weight += w;
    }
  const width = r - l + 1, height = b - t + 1;
  const cut = sharp(src).extract({ left: l, top: t, width, height });
  const buffer = await cut.png().toBuffer();
  // Les photos détourées font ~450 px pour un affichage jusqu'à 1000 px : agrandissement
  // Lanczos et netteté légère, plus propres que l'étirement du navigateur. Aucun détail inventé.
  const longest = Math.max(width, height);
  const side = Math.min(1000, longest * 2);
  const big = sharp(buffer).resize(side, side, { fit: "inside", kernel: "lanczos3" });
  if (longest < side) big.sharpen({ sigma: 1.6, m1: 0.6, m2: 2.6, x1: 2, y2: 12, y3: 16 });
  await big.webp({ quality: 80, alphaQuality: 90, smartSubsample: true }).toFile(`${out}/menu/${id}.webp`);
  await sharp(buffer).resize(128, 128, { fit: "contain", background: clear }).webp({ quality: 80 }).toFile(`${out}/mini/${id}.webp`);
  const glow = [red, green, blue].map((v) => Math.round(v / (weight || 1)));
  return [id, { glow: glow.join(" "), gap: +(Math.max(0, 1 - height / width) / 2).toFixed(3) }];
}

const media = [];
for (let i = 0; i < ids.length; i += 8) media.push(...(await Promise.all(ids.slice(i, i + 8).map(convert))));
fs.writeFileSync("src/data/media.json", JSON.stringify({ ...JSON.parse(fs.readFileSync("src/data/media.json", "utf8")), ...Object.fromEntries(media) }, null, 1) + "\n");

if (only.length) process.exit(0);

await sharp("public/logo/logo.png").resize(176, 176, { fit: "contain", background: clear }).webp({ quality: 88 }).toFile("public/logo/logo.webp");
await sharp("public/background/platYassa.png").resize(862, 862, { fit: "inside" }).webp({ quality: 86 }).toFile("public/background/platYassa.webp");

// Texture sable et palmiers : seules les ombres sont gardées, en noir transparent,
// pour se poser sur n'importe quelle couleur.
const { data, info } = await sharp("public/background/bgbleuPlage.png").greyscale().raw().toBuffer({ resolveWithObject: true });
const px = Buffer.alloc(info.width * info.height * 4);
for (let i = 0; i < info.width * info.height; i++)
  px[i * 4 + 3] = Math.max(0, Math.min(150, (178 - data[i * info.channels]) * 1.5));
await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 70, alphaQuality: 70 }).toFile("public/background/texture.webp");
console.log(media.length, "articles");
