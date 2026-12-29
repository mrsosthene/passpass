// Icônes du site à partir du logo : onglets, Google (carré multiple de 48 px), écran d'accueil.
// Usage : node scripts/icones.mjs
import fs from "node:fs";
import sharp from "sharp";

const LOGO = "public/logo/logo.png";
const { width: w, height: h } = await sharp(LOGO).metadata();
// Le cercle du logo, sans les coins blancs du fichier.
const r = Math.floor(Math.min(w, h) * 0.49);
const circle = Buffer.from(`<svg width="${r * 2}" height="${r * 2}"><circle cx="${r}" cy="${r}" r="${r}"/></svg>`);
const round = await sharp(LOGO).extract({ left: Math.round(w / 2 - r), top: Math.round(h / 2 - r), width: r * 2, height: r * 2 })
  .ensureAlpha().composite([{ input: circle, blend: "dest-in" }]).png().toBuffer();
const at = (size) => sharp(round).resize(size, size, { kernel: "lanczos3" }).sharpen(size < 64 ? { sigma: 0.6 } : { sigma: 0.3 });

await at(192).png().toFile("src/app/icon.png");
await at(512).flatten({ background: "#ffffff" }).png({ palette: true, quality: 90 }).toFile("public/logo/logo-512.png");
await sharp(await at(164).png().toBuffer()).extend({ top: 8, bottom: 8, left: 8, right: 8, background: "#ffffff" }).flatten({ background: "#ffffff" }).png().toFile("src/app/apple-icon.png");

// favicon.ico : plusieurs PNG dans un seul fichier.
const sizes = [16, 32, 48, 96];
const images = await Promise.all(sizes.map((s) => at(s).ensureAlpha().png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const o = 6 + i * 16;
  head.writeUInt8(s, o);
  head.writeUInt8(s, o + 1);
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(images[i].length, o + 8);
  head.writeUInt32LE(offset, o + 12);
  offset += images[i].length;
});
fs.writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...images]));
