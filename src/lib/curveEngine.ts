/**
 * Moteur du carrousel en courbe.
 * Une seule valeur continue, `pos`, décrit l'état : tout le reste (place sur
 * l'arc, échelle, opacité, rotation) en est déduit à chaque image. Une nouvelle
 * action repart donc toujours de la position affichée, sans saut.
 */

interface Point {
  x: number; // % de la largeur de la scène
  y: number; // % de la hauteur de la scène
  s: number; // échelle
  o: number; // opacité
}

// Distances -2, -1, 0, +1, +2 au plat actif
const DESKTOP: Point[] = [
  { x: 8, y: 88, s: 0.28, o: 0.6 },
  { x: 24, y: 60, s: 0.5, o: 0.9 },
  { x: 52, y: 50, s: 1, o: 1 },
  { x: 78, y: 24, s: 0.5, o: 0.9 },
  { x: 95, y: 14, s: 0.28, o: 0.6 },
];
const MOBILE: Point[] = [
  { x: -30, y: 97, s: 0.28, o: 0 },
  { x: 2, y: 80, s: 0.5, o: 0.9 },
  { x: 50, y: 50, s: 1, o: 1 },
  { x: 98, y: 20, s: 0.5, o: 0.9 },
  { x: 130, y: 3, s: 0.28, o: 0 },
];

export const MOBILE_QUERY = "(max-width: 900px)";
const DURATION = 800;
const DRAG_THRESHOLD = 8;
const OPEN_DURATION = 700;
const SLIDE_DURATION = 600;
const SLIDE_STAGGER = 60;

const mod = (a: number, n: number) => ((a % n) + n) % n;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Place du plat dans la fiche, en pixels de la scène. */
export interface SheetTarget {
  x: number;
  y: number;
  s: number;
}

/** cubic-bezier(0.22, 1, 0.36, 1) */
export function ease(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const bez = (u: number, a: number, b: number) =>
    3 * (1 - u) * (1 - u) * u * a + 3 * (1 - u) * u * u * b + u * u * u;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    if (bez(mid, 0.22, 0.36) < t) lo = mid;
    else hi = mid;
  }
  return bez((lo + hi) / 2, 1, 1);
}

/** Interpolation Catmull-Rom : l'arc reste lisse au passage de chaque place. */
function sample(points: Point[], d: number, key: keyof Point): number {
  const at = (i: number): number => {
    if (i < 0) return 2 * points[0][key] - points[1][key];
    if (i > 4) return 2 * points[4][key] - points[3][key];
    return points[i][key];
  };
  const f = d + 2;
  if (f <= 0) return at(0) + f * (at(1) - at(0));
  if (f >= 4) return at(4) + (f - 4) * (at(4) - at(3));
  const i = Math.floor(f);
  const t = f - i;
  const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
  return (
    0.5 *
    (2 * p1 +
      (p2 - p0) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t +
      (3 * p1 - p0 - 3 * p2 + p3) * t * t * t)
  );
}

interface Options {
  stage: HTMLElement;
  plates: HTMLElement[];
  round: boolean[];
  onActive: (index: number) => void;
  /** Plat actif au départ. */
  initial: number;
  /** Les plats arrivent par la droite (changement de catégorie). */
  enter: boolean;
  sheetTarget: (size: number) => SheetTarget;
}

export class CurveEngine {
  private pos = 0;
  private target = 0;
  private active = 0;
  private raf = 0;
  private tween: { from: number; to: number; start: number } | null = null;
  // Fiche : 0 = carrousel, 1 = fiche ouverte
  private open = 0;
  private openTween: { from: number; to: number; start: number } | null = null;
  private sheet: SheetTarget = { x: 0, y: 0, s: 1 };
  private spin = 0;
  private spinSpeed = 0;
  private lastFrame = 0;
  // Changement de catégorie
  private slide: { kind: "enter" | "exit"; start: number } | null = null;
  private points = DESKTOP;
  private width = 0;
  private height = 0;
  private size = 0;
  private drag: { id: number; x: number; y: number; from: number; moved: boolean; lastX: number; lastT: number; v: number; angle: number } | null = null;
  private suppressClick = false;
  private readonly n: number;
  private readonly loop: boolean;
  private readonly rotors: HTMLElement[];
  private readonly mobile = window.matchMedia(MOBILE_QUERY);
  private readonly reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  private readonly observer: ResizeObserver;
  private readonly abort = new AbortController();

  constructor(private readonly o: Options) {
    this.n = o.plates.length;
    this.pos = this.target = this.active = o.initial;
    // En dessous de cinq plats, pas de boucle : les places restent vides.
    this.loop = this.n >= 5;
    this.rotors = o.plates.map((p) => p.querySelector<HTMLElement>("[data-rotor]")!);
    this.observer = new ResizeObserver(() => this.measure());
    this.observer.observe(o.stage);
    const opts = { signal: this.abort.signal };
    o.stage.addEventListener("pointerdown", this.onDown, opts);
    o.stage.addEventListener("pointermove", this.onMove, opts);
    o.stage.addEventListener("pointerup", this.onUp, opts);
    o.stage.addEventListener("pointercancel", this.onUp, opts);
    o.stage.addEventListener("click", this.onClickCapture, { capture: true, ...opts });
    if (o.enter && !this.reduced.matches) this.slide = { kind: "enter", start: performance.now() };
    this.measure();
    o.stage.dataset.ready = "true";
    if (this.slide) this.run();
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.observer.disconnect();
    this.abort.abort();
    delete this.o.stage.dataset.ready;
  }

  step(delta: number) {
    this.goTo(this.target + delta);
  }

  /** Va au plat par le chemin le plus court. */
  goToIndex(index: number) {
    if (mod(this.target, this.n) !== index) this.goTo(this.target + this.distance(index, this.target));
  }

  /** Fait sortir tous les plats par la gauche. */
  exit() {
    this.slide = { kind: "exit", start: performance.now() };
    this.run();
  }

  openSheet(index: number, instant = false) {
    this.sheet = this.o.sheetTarget(this.size);
    if (this.open < 0.05 && mod(this.target, this.n) !== index) {
      this.goToIndex(index);
      this.pos = this.target;
      this.tween = null;
    }
    this.o.stage.dataset.sheet = "true";
    this.tweenOpen(1, instant);
  }

  closeSheet() {
    if (!this.open && !this.openTween) return;
    // Le plus court chemin pour remettre l'assiette droite.
    this.spin = mod(this.spin + 180, 360) - 180;
    this.spinSpeed = 0;
    delete this.o.stage.dataset.sheet;
    this.tweenOpen(0);
  }

  private tweenOpen(to: number, instant = false) {
    if (instant || this.reduced.matches) {
      this.open = to;
      this.openTween = null;
      this.render();
      if (!instant) this.fade();
      return;
    }
    this.openTween = { from: this.open, to, start: performance.now() };
    this.run();
  }

  private fade() {
    this.o.stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
  }

  private run() {
    cancelAnimationFrame(this.raf);
    this.lastFrame = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private goTo(to: number) {
    this.target = this.loop ? Math.round(to) : clamp(Math.round(to), 0, this.n - 1);
    this.setActive(this.target);
    if (this.reduced.matches) {
      this.pos = this.target;
      this.tween = null;
      this.render();
      this.fade();
      return;
    }
    this.tween = { from: this.pos, to: this.target, start: performance.now() };
    this.run();
  }

  private tick = (now: number) => {
    if (this.tween) {
      const t = Math.max(0, now - this.tween.start) / DURATION;
      this.pos = this.tween.from + (this.tween.to - this.tween.from) * ease(t);
      if (t >= 1) this.tween = null;
    }
    if (this.openTween) {
      const t = Math.max(0, now - this.openTween.start) / OPEN_DURATION;
      this.open = this.openTween.from + (this.openTween.to - this.openTween.from) * ease(t);
      if (t >= 1) {
        if (this.openTween.to === 0) this.spin = 0;
        this.openTween = null;
      }
    }
    if (this.spinSpeed && !this.drag) {
      const dt = Math.min(50, now - this.lastFrame);
      this.spin += this.spinSpeed * dt;
      this.spinSpeed *= Math.exp(-dt / 420);
      if (Math.abs(this.spinSpeed) < 0.004) this.spinSpeed = 0;
    }
    this.lastFrame = now;
    this.now = now;
    this.render();
    if (this.slide && now - this.slide.start > SLIDE_DURATION + SLIDE_STAGGER * 5) {
      if (this.slide.kind === "exit") return;
      this.slide = null;
    }
    if (this.tween || this.openTween || this.spinSpeed || this.slide) this.raf = requestAnimationFrame(this.tick);
  };

  private now = 0;

  /** Décalage horizontal pendant un changement de catégorie, 0,06 s d'écart par plat. */
  private slideOffset(d: number) {
    if (!this.slide) return 0;
    const order = d + 2;
    const span = this.slide.kind === "exit" ? SLIDE_DURATION * 0.75 : SLIDE_DURATION;
    const t = clamp((this.now - this.slide.start - order * SLIDE_STAGGER) / span, 0, 1);
    return this.slide.kind === "enter" ? (1 - ease(t)) * this.width * 1.1 : -t * t * this.width * 1.1;
  }

  private setActive(position: number) {
    const index = mod(Math.round(position), this.n);
    if (index === this.active) return;
    this.active = index;
    this.o.onActive(index);
  }

  private distance(index: number, from: number) {
    const d = index - from;
    return this.loop ? mod(d + this.n / 2, this.n) - this.n / 2 : d;
  }

  private measure() {
    this.points = this.mobile.matches ? MOBILE : DESKTOP;
    this.width = this.o.stage.clientWidth;
    this.height = this.o.stage.clientHeight;
    this.size = this.o.plates[0]?.offsetWidth ?? 0;
    this.now = performance.now();
    if (this.open || this.openTween) this.sheet = this.o.sheetTarget(this.size);
    this.render();
  }

  private render() {
    const half = this.size / 2;
    this.o.plates.forEach((plate, i) => {
      const d = this.distance(i, this.pos);
      const abs = Math.abs(d);
      // Au-delà de la dernière place, le plat s'efface avant de changer de côté.
      const onArc = clamp(sample(this.points, d, "o"), 0, 1) * clamp((2.5 - abs) / 0.5, 0, 1);
      const inSheet = clamp(1 - abs * 1.5, 0, 1);
      const o = this.open;
      const opacity = onArc * (1 - o) * (1 - o * (1 - inSheet)) + inSheet * o;
      plate.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      if (opacity < 0.01) return;
      let x = (sample(this.points, d, "x") / 100) * this.width + this.slideOffset(d);
      let y = (sample(this.points, d, "y") / 100) * this.height;
      let s = Math.max(0.1, sample(this.points, d, "s"));
      if (o && abs < 0.7) {
        x += (this.sheet.x + d * this.width * 0.5 - x) * o;
        y += (this.sheet.y - y) * o;
        s += (this.sheet.s - s) * o;
      }
      plate.style.transform = `translate3d(${(x - half).toFixed(2)}px, ${(y - half).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
      plate.style.opacity = opacity.toFixed(3);
      plate.style.zIndex = String(10 - Math.round(abs * 2));
      const roll = this.o.round[i] ? d * 60 : clamp(d * 6, -6, 6);
      const spin = abs < 0.7 ? this.spin * o : 0;
      const angle = this.o.round[i] ? roll + spin : roll + 6 * Math.sin((spin * Math.PI) / 180);
      this.rotors[i].style.transform = `rotate(${angle.toFixed(2)}deg)`;
    });
  }

  private angleAt(e: PointerEvent) {
    const r = this.o.stage.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - this.sheet.y, e.clientX - r.left - this.sheet.x) * 180) / Math.PI;
  }

  private onDown = (e: PointerEvent) => {
    if (e.button !== 0 || !e.isPrimary) return;
    this.suppressClick = false;
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: this.pos, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0, angle: this.angleAt(e) };
  };

  private onMove = (e: PointerEvent) => {
    const g = this.drag;
    if (!g || e.pointerId !== g.id) return;
    if (this.o.stage.dataset.sheet) return this.spinTo(e, g);
    const dx = e.clientX - g.x;
    if (!g.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      g.moved = true;
      g.from = this.pos;
      g.x = e.clientX;
      this.tween = null;
      cancelAnimationFrame(this.raf);
      this.o.stage.setPointerCapture(e.pointerId);
      this.o.stage.dataset.dragging = "true";
      return;
    }
    const stepPx = this.width * (this.mobile.matches ? 0.48 : 0.27);
    const dt = Math.max(1, e.timeStamp - g.lastT);
    g.v = 0.7 * g.v + 0.3 * (-(e.clientX - g.lastX) / stepPx / dt);
    g.lastX = e.clientX;
    g.lastT = e.timeStamp;
    if (this.reduced.matches) return;
    let next = g.from - dx / stepPx;
    if (!this.loop) next = clamp(next, -0.25, this.n - 0.75);
    this.pos = next;
    this.setActive(this.loop ? next : clamp(next, 0, this.n - 1));
    this.render();
  };

  /** Fiche ouverte : l'assiette suit le doigt autour de son centre. */
  private spinTo(e: PointerEvent, g: NonNullable<CurveEngine["drag"]>) {
    if (!g.moved) {
      if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < DRAG_THRESHOLD) return;
      g.moved = true;
      g.angle = this.angleAt(e);
      this.o.stage.setPointerCapture(e.pointerId);
      this.o.stage.dataset.dragging = "true";
    }
    const angle = this.angleAt(e);
    const delta = mod(angle - g.angle + 180, 360) - 180;
    const dt = Math.max(1, e.timeStamp - g.lastT);
    g.v = 0.6 * g.v + 0.4 * (delta / dt);
    g.angle = angle;
    g.lastT = e.timeStamp;
    this.spinSpeed = 0;
    this.spin += delta;
    this.render();
  }

  private onUp = (e: PointerEvent) => {
    const g = this.drag;
    if (!g || e.pointerId !== g.id) return;
    this.drag = null;
    if (!g.moved) return;
    delete this.o.stage.dataset.dragging;
    this.suppressClick = true;
    if (this.o.stage.dataset.sheet) {
      if (e.timeStamp - g.lastT < 80 && !this.reduced.matches) {
        this.spinSpeed = clamp(g.v, -1.2, 1.2);
        this.run();
      }
      return;
    }
    if (this.reduced.matches) {
      this.step(e.clientX < g.x ? 1 : -1);
      return;
    }
    const idle = e.timeStamp - g.lastT > 80;
    this.goTo(this.pos + (idle ? 0 : clamp(g.v * 160, -1, 1)));
  };

  // Un glissement qui se termine sur un plat ne doit pas l'ouvrir.
  private onClickCapture = (e: MouseEvent) => {
    if (!this.suppressClick) return;
    this.suppressClick = false;
    e.preventDefault();
    e.stopPropagation();
  };
}
