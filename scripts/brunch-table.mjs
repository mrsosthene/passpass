// La table de brunch : découpe chaque assiette de la photo « Banquet brunch », calcule une
// disposition sans chevauchement pour 1, 2 et 3 personnes (src/data/brunchTable.json) et
// compose les trois images de formule (menu/ et mini/) à partir de la même disposition.
// Usage : node scripts/brunch-table.mjs [photo agrandie x4 par Real-ESRGAN]
import fs from "node:fs";
import sharp from "sharp";

const SOURCE = "public/images/brunch/Banquet brunch en découpe transparente.png";
const OUT = "public/images/webp";
const UP = 2;
const PAD = 26; // marge autour de chaque assiette, pour son ombre (px de la source)
const BOX = { w: 1000, h: 870 }; // proportions de la table à l'écran

// Zone de chaque élément sur la photo : gauche, haut, droite, bas.
const AREAS = {
  plat: [652, 278, 1083, 684], salade: [322, 346, 622, 628], thiakry: [492, 631, 763, 892],
  fruits: [1009, 593, 1265, 839], crepes: [1104, 370, 1357, 604], cafe: [484, 124, 732, 358],
  pancakes: [1293, 150, 1599, 440], yaourt: [840, 729, 1015, 900], jus: [1064, 86, 1266, 356], eau: [737, 2, 852, 242],
};

// Contenu d'après src/data/menu.ts : seuls les éléments cités, multipliés quand la carte
// l'indique (« 2 Cafés », « Croissants »). Type, position de départ, rotation, échelle.
const TABLES = {
  "brunch-solo": [
    ["plat", 0, 0], ["salade", -330, 60], ["thiakry", -190, 330], ["yaourt", 60, 330], ["fruits", 250, 280],
    ["crepes", 330, 60], ["pancakes", 330, -230], ["jus", 110, -340], ["eau", -40, -340], ["cafe", -220, -270],
  ],
  "brunch-duo": [
    ["plat", -210, 60], ["plat", 210, -60, 150], ["salade", -420, -230], ["thiakry", -430, 330], ["yaourt", -170, 400],
    ["fruits", 80, 330], ["crepes", 340, 270], ["pancakes", 540, 60], ["jus", 440, -400], ["eau", 270, -440, 0, 1.3],
    ["cafe", 40, -360], ["cafe", -200, -380, -40],
  ],
  "brunch-trio": [
    ["plat", -330, 120], ["plat", 30, -90, 150], ["plat", 330, 160, -75], ["thiakry", -560, 330], ["yaourt", -130, 430],
    ["crepes", 60, 330], ["pancakes", 560, -120], ["jus", 420, -420], ["eau", 260, -480, 0, 1.3],
    ["cafe", 40, -460], ["cafe", -230, -340, -40], ["cafe", -480, -200, 35],
  ],
};

const half = (type) => { const [l, t, r, b] = AREAS[type]; return [(r - l) / 2, (b - t) / 2]; };

function circles(type, k) {
  const [a, b] = half(type).map((v) => v * k);
  if (type !== "eau" && type !== "jus") return [[0, 0, (a + b) / 2]];
  const r = type === "jus" ? 88 : a;
  return [[0, r - b, r], [0, 0, r], [0, b - r, r]];
}

/** Rapproche tout du centre, le long d'une diagonale montante, sans jamais superposer. */
function pack(list) {
  const GAP = 14, STEPS = 6000;
  const items = list.map(([type, x, y, rot = 0, k = 1]) => ({ type, x, y, rot, k, c: circles(type, k) }));
  for (let it = 0; it < STEPS; it++) {
    const pull = 0.012 * (1 - it / STEPS);
    for (const p of items) {
      const along = (p.x * 0.85 - p.y * 0.53) * pull * 0.9, across = (p.x * 0.53 + p.y * 0.85) * pull * 1.6;
      p.x -= along * 0.85 + across * 0.53;
      p.y -= -along * 0.53 + across * 0.85;
    }
    for (let k = 0; k < 6; k++)
      for (let i = 0; i < items.length; i++)
        for (let j = i + 1; j < items.length; j++)
          for (const a of items[i].c) for (const b of items[j].c) {
            const p = items[i], q = items[j];
            const dx = q.x + b[0] - p.x - a[0], dy = q.y + b[1] - p.y - a[1], d = Math.hypot(dx, dy) || 1;
            const over = a[2] + b[2] + GAP - d;
            if (over <= 0) continue;
            const wp = p.type === "plat" ? 0.15 : 0.5, wq = q.type === "plat" ? 0.15 : 0.5, s = over / (wp + wq) / d;
            p.x -= dx * s * wp; p.y -= dy * s * wp; q.x += dx * s * wq; q.y += dy * s * wq;
          }
  }
  const edge = (axis, sign) => Math.max(...items.map((p) => sign * p[axis] + half(p.type)[axis === "x" ? 0 : 1] * p.k));
  const l = -edge("x", -1), r = edge("x", 1), t = -edge("y", -1), b = edge("y", 1);
  const zoom = Math.min(BOX.w / (r - l), BOX.h / (b - t));
  const seen = {};
  return items.map((p) => ({
    key: `${p.type}-${(seen[p.type] = (seen[p.type] ?? 0) + 1)}`,
    type: p.type,
    x: +(((p.x - (l + r) / 2) * zoom) / BOX.w * 100).toFixed(2),
    y: +(((p.y - (t + b) / 2) * zoom) / BOX.w * 100).toFixed(2),
    rot: p.rot,
    // Largeur de l'image (marge comprise), en % de la largeur de la table.
    size: +(((half(p.type)[0] * 2 + PAD * 2) * p.k * zoom) / BOX.w * 100).toFixed(2),
  }));
}

/** Ne garde que l'objet principal de la zone : les voisins qui dépassent sont effacés. */
async function sprite(type, big) {
  const [l, t, r, b] = AREAS[type], w = r - l, h = b - t, W = w * UP, H = h * UP;
  const { data } = await sharp(SOURCE).extract({ left: l, top: t, width: w, height: h }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const label = new Int32Array(w * h);
  let best = 0, bestCount = 0, n = 0;
  for (let i = 0; i < w * h; i++) {
    if (label[i] || data[i * 4 + 3] < 40) continue;
    const stack = [i]; let count = 0; label[i] = ++n;
    while (stack.length) {
      const j = stack.pop(), x = j % w; count++;
      for (const k of [x ? j - 1 : -1, x < w - 1 ? j + 1 : -1, j - w, j + w])
        if (k >= 0 && k < w * h && !label[k] && data[k * 4 + 3] >= 40) { label[k] = n; stack.push(k); }
    }
    if (count > bestCount) { bestCount = count; best = n; }
  }
  const mask = Buffer.from(Uint8Array.from({ length: w * h }, (_, i) => (label[i] === best ? data[i * 4 + 3] : 0)));
  const alpha = await sharp(mask, { raw: { width: w, height: h, channels: 1 } }).resize(W, H, { fit: "fill", kernel: "cubic" }).toColourspace("b-w").raw().toBuffer();
  const rgb = await (big
    ? sharp(big, { limitInputPixels: false }).removeAlpha().extract({ left: l * 4, top: t * 4, width: w * 4, height: h * 4 })
    : sharp(SOURCE).removeAlpha().extract({ left: l, top: t, width: w, height: h })
  ).resize(W, H, { fit: "fill", kernel: "lanczos3" }).raw().toBuffer();
  const px = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    for (let c = 0; c < 3; c++) px[i * 4 + c] = rgb[i * 3 + c];
    px[i * 4 + 3] = Math.max(0, Math.min(255, (alpha[i] - 128) * 1.5 + 122));
  }
  const pad = PAD * UP, size = { width: W + pad * 2, height: H + pad * 2 };
  const shade = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) { shade[i * 4] = 26; shade[i * 4 + 1] = 8; shade[i * 4 + 2] = 4; shade[i * 4 + 3] = px[i * 4 + 3] * 0.62; }
  const clear = { r: 26, g: 8, b: 4, alpha: 0 };
  const shadow = await sharp(await sharp({ create: { ...size, channels: 4, background: clear } }).composite([{ input: shade, raw: { width: W, height: H, channels: 4 }, left: pad, top: pad + 12 }]).png().toBuffer()).blur(13).png().toBuffer();
  const png = await sharp(shadow).composite([{ input: px, raw: { width: W, height: H, channels: 4 }, left: pad, top: pad }]).png().toBuffer();
  await sharp(png).webp({ quality: 82, alphaQuality: 88, smartSubsample: true }).toFile(`${OUT}/brunch/${type}.webp`);
  return [type, { png, ratio: +(size.height / size.width).toFixed(4) }];
}

fs.mkdirSync(`${OUT}/brunch`, { recursive: true });
const sprites = Object.fromEntries(await Promise.all(Object.keys(AREAS).map((type) => sprite(type, process.argv[2]))));
const tables = Object.fromEntries(Object.entries(TABLES).map(([id, list]) => [id, pack(list)]));
fs.writeFileSync("src/data/brunchTable.json", JSON.stringify({ ratios: Object.fromEntries(Object.entries(sprites).map(([k, v]) => [k, v.ratio])), tables }, null, 1) + "\n");

const clear = { r: 0, g: 0, b: 0, alpha: 0 };
await Promise.all(Object.entries(tables).map(async ([id, items]) => {
  const M = 40;
  const layers = await Promise.all(items.map(async (p) => {
    const width = Math.round(p.size * 10);
    const { data, info } = await sharp(await sharp(sprites[p.type].png).resize(width).png().toBuffer()).rotate(p.rot, { background: clear }).png().toBuffer({ resolveWithObject: true });
    return { input: data, left: Math.round(M + 500 + p.x * 10 - info.width / 2), top: Math.round(M + BOX.h / 2 + p.y * 10 - info.height / 2) };
  }));
  const full = await sharp({ create: { width: BOX.w + M * 2, height: BOX.h + M * 2, channels: 4, background: clear } }).composite(layers).png().toBuffer();
  await sharp(full).resize(1000).webp({ quality: 82, alphaQuality: 88 }).toFile(`${OUT}/menu/${id}.webp`);
  await sharp(full).resize(128, 128, { fit: "contain", background: clear }).webp({ quality: 82 }).toFile(`${OUT}/mini/${id}.webp`);
}));
console.log("table prête");
