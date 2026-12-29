/** Vague de couleur : une forme ondulée part d'un point et recouvre la section. */
export function colorWave(container: HTMLElement, color: string, from: { x: number; y: number } | null) {
  const layer = document.createElement("div");
  layer.style.cssText = `position:absolute;inset:0;background:${color}`;
  container.appendChild(layer);
  const settle = () => {
    // La couleur est posée : les couches qu'elle recouvre ne servent plus.
    while (container.firstChild && container.firstChild !== layer) container.firstChild.remove();
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 }).finished.then(settle, () => {});
    return;
  }
  const box = container.getBoundingClientRect();
  const x = from ? from.x - box.left : box.width / 2;
  const y = from ? from.y - box.top : box.height;
  const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) * 1.2;
  const POINTS = 72;
  const FRAMES = 14;
  const frames = Array.from({ length: FRAMES + 1 }, (_, f) => {
    const t = f / FRAMES;
    const radius = reach * (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
    const shape = Array.from({ length: POINTS }, (_, i) => {
      const a = (i / POINTS) * Math.PI * 2;
      const wobble = 1 + 0.13 * Math.sin(3 * a + t * 5) + 0.06 * Math.sin(7 * a - t * 7);
      const r = radius * (t === 1 ? 1.2 : wobble);
      return `${(x + Math.cos(a) * r).toFixed(1)}px ${(y + Math.sin(a) * r).toFixed(1)}px`;
    });
    return { clipPath: `polygon(${shape.join(",")})` };
  });
  layer.animate(frames, { duration: 700, easing: "linear" }).finished.then(settle, () => {});
}
