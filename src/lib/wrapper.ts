/**
 * Papier d'emballage posé sur l'assiette, dessiné sur un canevas.
 * Tout se calcule dans un repère tourné : l'axe x est le sens de la déchirure
 * (du bas gauche vers le haut droit) et le pli est la droite x = c.
 */
export interface WrapperImages {
  front: HTMLImageElement;
  back: HTMLImageElement;
}

interface WrapperState {
  dpr: number;
  W: number;
  H: number;
  cx: number;
  cy: number;
  /** Rayon des images. */
  r: number;
  /** Papier décollé, de 0 (un coin déjà ouvert) à 1 (deux tiers). */
  peel: number;
  /** Le morceau décollé s'arrache et s'envole. */
  rip: number;
  /** Le reste du papier glisse hors de l'écran. */
  leave: number;
}

const ANGLE = -0.62;
const TILT = -0.16;
const START = -0.74;
const END = 0.24;
const EDGE = 0.955; // rayon du papier dans son image

/** Bord déchiré : irrégulier mais toujours identique, entre -1 et 1. */
const jag = (v: number, seed: number) =>
  0.5 * Math.sin(v * 7.3 + seed) + 0.28 * Math.sin(v * 19.7 + seed * 2.1) + 0.16 * Math.sin(v * 47 + seed * 3.7) + 0.1 * Math.sin(v * 113 + seed);

export function drawWrapper(ctx: CanvasRenderingContext2D, images: WrapperImages, state: WrapperState) {
  const { dpr, W, H, cx, cy, r, peel, rip, leave } = state;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (leave >= 1) return;

  const c = (START + (END - START) * peel) * r;
  // Le pli devient un bord déchiré juste avant que le morceau ne parte.
  const torn = Math.min(1, Math.max(0, (peel - 0.55) / 0.45)) * r * 0.075;

  /** Trace le demi-plan à droite (side 1) ou à gauche (side -1) du bord. */
  const half = (side: 1 | -1, shift: number, fringe: number) => {
    ctx.beginPath();
    ctx.moveTo(side * r * 1.6, -r * 1.1);
    for (let y = -1.1; y <= 1.1; y += 0.012) ctx.lineTo(c + shift + torn * jag(y, 1.3) + fringe * (0.62 + 0.38 * jag(y * 1.7, 4.2)), y * r);
    ctx.lineTo(side * r * 1.6, r * 1.1);
    ctx.closePath();
  };
  const paper = (img: HTMLImageElement) => {
    ctx.save();
    ctx.rotate(TILT - ANGLE);
    ctx.drawImage(img, -r, -r, r * 2, r * 2);
    ctx.restore();
  };

  // 1. Le papier encore en place.
  ctx.save();
  const out = leave * leave;
  ctx.translate(cx + out * (W - cx + r * 1.3), cy + out * H * 0.35);
  ctx.rotate(ANGLE + out * 1.1);
  // Ombre du bord sur le plat.
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
  ctx.clip();
  const shade = ctx.createLinearGradient(c - r * 0.2, 0, c + torn, 0);
  shade.addColorStop(0, "rgba(25,5,5,0)");
  shade.addColorStop(1, "rgba(25,5,5,0.6)");
  ctx.fillStyle = shade;
  ctx.fillRect(c - r * 0.2, -r, r * 0.2 + torn * 2, r * 2);
  ctx.restore();
  // Tranche blanche du papier, puis l'impression un peu en retrait.
  ctx.save();
  half(1, 0, 0);
  ctx.clip();
  paper(images.back);
  ctx.restore();
  ctx.save();
  half(1, 0, torn * 0.95);
  ctx.clip();
  paper(images.front);
  ctx.restore();
  ctx.restore();

  // 2. Le morceau décollé : retourné le long du pli, on en voit l'envers.
  if (rip >= 1) return;
  const lift = rip * rip;
  ctx.save();
  ctx.translate(cx + lift * W * 0.12, cy - lift * (cy + r * 2.4));
  ctx.rotate(ANGLE - lift * 0.9);
  const zoom = 1 + lift * 0.35;
  ctx.scale(zoom, zoom);
  ctx.translate(2 * c, 0);
  ctx.scale(-1, 1);
  const flap = () => {
    half(-1, 0, 0);
    ctx.clip();
    ctx.beginPath();
    ctx.arc(0, 0, r * EDGE, 0, Math.PI * 2);
  };
  // Ombre portée du rabat.
  ctx.save();
  ctx.shadowColor = "rgba(30,5,5,0.55)";
  ctx.shadowBlur = r * 0.16 * dpr;
  ctx.shadowOffsetX = r * 0.03 * dpr;
  ctx.shadowOffsetY = r * 0.09 * dpr;
  const half0 = Math.acos(Math.max(-1, Math.min(1, c / (r * 0.93))));
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.93, half0, Math.PI * 2 - half0);
  ctx.closePath();
  ctx.fillStyle = "#efe6da";
  if (rip < 0.02 || torn < 1) ctx.fill();
  ctx.restore();
  ctx.save();
  half(-1, 0, 0);
  ctx.clip();
  paper(images.back);
  ctx.restore();
  // Volume : arrondi du pli, reflet, puis ombre vers le bord.
  ctx.save();
  flap();
  const width = Math.max(r * 0.12, c + r * EDGE);
  const roll = ctx.createLinearGradient(c, 0, c - width, 0);
  roll.addColorStop(0, `rgba(70,35,30,${0.6 * (1 - rip * 0.6)})`);
  roll.addColorStop(0.1, "rgba(90,55,50,0.22)");
  roll.addColorStop(0.24, "rgba(255,255,255,0.55)");
  roll.addColorStop(0.45, "rgba(255,255,255,0)");
  roll.addColorStop(1, "rgba(70,35,35,0.34)");
  ctx.fillStyle = roll;
  ctx.fill();
  ctx.restore();
  ctx.restore();
}
