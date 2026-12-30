// Aperçu affiché quand le site est partagé (WhatsApp, Facebook) : public/partage.jpg
// Usage : node scripts/partage.mjs
import sharp from "sharp";

const W = 1200, H = 630;
const texture = await sharp("public/background/texture.webp").resize(W, H, { fit: "cover" }).png().toBuffer();
const plate = await sharp("public/background/platYassa.webp").resize(620, 620, { fit: "inside" }).png().toBuffer();
const circle = Buffer.from('<svg width="440" height="440"><circle cx="220" cy="220" r="216" fill="#fff"/></svg>');
const logo = await sharp("public/logo/logo.png").resize(440, 440, { fit: "cover" })
  .composite([{ input: circle, blend: "dest-in" }]).png().toBuffer();

await sharp({ create: { width: W, height: H, channels: 3, background: "#7e1433" } })
  .composite([{ input: texture }, { input: plate, left: 555, top: 5 }, { input: logo, left: 75, top: 95 }])
  .jpeg({ quality: 86 })
  .toFile("public/partage.jpg");
