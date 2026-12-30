"use client";

import React, { useEffect, useRef } from "react";
import { menuData } from "@/data/menu";
import { ease } from "@/lib/curveEngine";
import { drawWrapper, type WrapperImages } from "@/lib/wrapper";
import styles from "./Intro.module.css";

const infos = [
  ["Ouvert", "7J/7"],
  ["Horaires", "Dès 11H30"],
  ["Sur place", "Dégustation"],
  ["À emporter", "Disponible"],
  ["Livraison", "À domicile"],
];

// Plats qui tombent : arrivée (part de la largeur et de la hauteur), taille (part de
// l'assiette), rotations de départ et d'arrivée, départ. `m` : la même chose sur mobile.
const falling = [
  { id: "chicken-burger-double", x: 0.11, y: 0.84, size: 0.52, from: -70, to: -8, at: 0, m: { x: 0.17, y: 0.87, size: 0.46 } },
  { id: "big-chawarma", x: 0.87, y: 0.82, size: 0.56, from: 60, to: 6, at: 0.05, m: { x: 0.82, y: 0.88, size: 0.48 } },
  { id: "mojito-kiwi", x: 0.735, y: 0.8, size: 0.46, from: -40, to: -6, at: 0.1, m: { x: 0.5, y: 0.9, size: 0.38 } },
  { id: "pizza-reine", x: 0.25, y: 0.8, size: 0.44, from: -140, to: 20, at: 0.14, m: { x: 0.04, y: 0.7, size: 0.4 } },
  { id: "diablo-fraise", x: 0.03, y: 0.56, size: 0.42, from: 50, to: 8, at: 0.18, m: null },
  { id: "cuisse-poulet", x: 0.985, y: 0.5, size: 0.46, from: 120, to: -14, at: 0.2, m: null },
];

const cuisine = menuData.find((c) => c.id === "plats-senegalais")!;
const yassa = cuisine.items.find((i) => i.id === "yassa-poulet")!;
const curved = "GOÛT UNIQUE • CUISINE SÉNÉGALAISE • ".repeat(4);

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
/** Avancement de `s` entre deux bornes, de 0 à 1. */
const span = (s: number, a: number, b: number) => clamp((s - a) / (b - a));
/** Chute accélérée puis petit rebond. */
const drop = (t: number) => (t < 0.72 ? (t / 0.72) ** 2 : 1 - 0.07 * Math.sin((Math.PI * (t - 0.72)) / 0.28));

/**
 * Page d'entrée, pilotée par le défilement de la page : le papier se déchire, le plat
 * apparaît, d'autres tombent autour, puis les textes défilent jusqu'au menu.
 */
export default function Intro({ onMenu }: { onMenu: () => void }) {
  const rootRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current!, story = storyRef.current!;
    const part = (name: string) => document.querySelector<HTMLElement>(`[data-intro="${name}"]`)!;
    const stage = part("stage"), plate = part("plate"), low = part("low"), dish = part("dish"), skip = part("skip");
    const canvas = part("paper") as HTMLCanvasElement;
    const still = part("still");
    const ctx = canvas.getContext("2d")!;
    const rain = Array.from(root.querySelectorAll<HTMLElement>("[data-fall]"));
    const lines = Array.from(story.querySelectorAll<HTMLElement>("[data-line]"));
    const curve = story.querySelector("textPath")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const html = document.documentElement;

    let W = 0, H = 0, cx = 0, cy = 0, size = 0, dpr = 1, mobile = false;
    let shown = -1, raf = 0, last = 0, seen = false;
    let images: WrapperImages | null = null;
    let alive = true;

    const progress = () => clamp(-root.getBoundingClientRect().top / Math.max(1, root.offsetHeight - H));

    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      size = plate.offsetWidth;
      cx = plate.offsetLeft + size / 2;
      cy = plate.offsetTop + size / 2;
      mobile = W <= 900;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 2 : 1.75);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      shown = -1;
      wake();
    };

    const scene = (s: number) => {
      if (images) {
        drawWrapper(ctx, images, {
          dpr, W, H, cx, cy,
          r: size * 0.52,
          peel: ease(span(s, 0, 0.42) * 0.36) * 0.35 + span(s, 0.02, 0.44) * 0.65,
          rip: span(s, 0.42, 0.62),
          leave: span(s, 0.54, 0.72),
        });
      }
      const grow = ease(span(s, 0.4, 0.75));
      plate.style.transform = `rotate(${(s * 70).toFixed(2)}deg) scale(${(1 + grow * 0.1).toFixed(4)})`;
      const fade = 1 - span(s, 0.02, 0.12);
      low.style.opacity = String(fade);
      low.style.visibility = fade ? "visible" : "hidden";
      rain.forEach((el, i) => {
        const f = falling[i];
        const goal = mobile ? f.m : f;
        const t = span(s, 0.56 + f.at, 0.78 + f.at);
        el.style.visibility = goal && t > 0 ? "visible" : "hidden";
        if (!goal || !t) return;
        // Sous le mot « Restaurant » sur mobile, de part et d'autre sur ordinateur.
        const free = cy + size * 0.83;
        const w = mobile ? Math.min(goal.size * size, (H - free) * 0.95) : Math.min(goal.size * size, W * 0.155);
        const rest = mobile && goal.y > 0.8 ? Math.max(goal.y * H, free + w / 2) : goal.y * H;
        const y = -w + (rest + w) * drop(t);
        el.style.width = el.style.height = `${w}px`;
        el.style.transform = `translate3d(${(goal.x * W - w / 2).toFixed(1)}px,${(y - w / 2).toFixed(1)}px,0) rotate(${(f.from + (f.to - f.from) * Math.min(1, t / 0.72)).toFixed(1)}deg)`;
      });
    };

    const scrolled = () => {
      const h = window.innerHeight;
      for (const el of lines) {
        // Les textes montent et se fixent, comme sur la référence.
        const t = ease(span(h - el.offsetTop - story.getBoundingClientRect().top, h * 0.05, h * 0.5) * 0.7 );
        el.style.opacity = t.toFixed(3);
        el.style.transform = `translate3d(0,${((1 - t) * 90).toFixed(1)}px,0)`;
      }
      const k = span(h - story.getBoundingClientRect().top, 0, h + story.offsetHeight);
      curve.setAttribute("startOffset", `${(4 - k * 46).toFixed(2)}%`);
      // Il finit sa montée quand le bas de la section arrive : jamais coupé par le menu.
      const below = clamp((story.getBoundingClientRect().bottom - h) / h);
      dish.style.transform = `translate3d(0,${(below * h * 0.4).toFixed(1)}px,0) rotate(${(k * 110 - 60).toFixed(1)}deg)`;
    };

    const tick = (now: number) => {
      raf = 0;
      const goal = reduced.matches ? 0 : progress();
      const dt = Math.min(50, now - last);
      last = now;
      if (shown < 0) shown = goal;
      // Léger amorti : les crans de la molette ne se voient pas.
      const next = Math.abs(goal - shown) < 0.0004 ? goal : shown + (goal - shown) * (1 - Math.exp(-dt / 70));
      const moving = next !== shown;
      shown = next;
      const top = root.getBoundingClientRect().bottom;
      if (!reduced.matches) {
        if (top > -50) scene(shown);
        const edge = story.getBoundingClientRect();
        if (edge.top < window.innerHeight && edge.bottom > 0) scrolled();
      }
      const end = story.getBoundingClientRect().bottom;
      if (end > window.innerHeight * 0.6) html.dataset.accueil = "1";
      else delete html.dataset.accueil;
      if (!seen && end < window.innerHeight * 0.6) {
        seen = true;
        onMenu();
      }
      skip.style.visibility = story.getBoundingClientRect().top > window.innerHeight * 0.3 ? "visible" : "hidden";
      if (moving) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf) return;
      last = performance.now() - 16;
      raf = requestAnimationFrame(tick);
    };

    const load = (src: string) => {
      const img = new Image();
      img.src = src;
      return img.decode().then(() => img);
    };
    Promise.all([load("/background/papier.webp"), load("/background/papier-envers.webp")]).then(([front, back]) => {
      if (!alive || reduced.matches) return;
      images = { front, back };
      scene(Math.max(0, shown));
      still.style.visibility = "hidden";
    }, () => {});

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      alive = false;
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(raf);
      delete html.dataset.accueil;
    };
  }, [onMenu]);

  const toMenu = () => document.getElementById("menu")?.scrollIntoView({ behavior: "instant" });
  const discover = () => {
    const root = rootRef.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return toMenu();
    window.scrollTo({ top: root.offsetTop + root.offsetHeight - window.innerHeight, behavior: "smooth" });
  };

  return (
    <div className={styles.intro}>
      <button type="button" className={styles.skip} data-intro="skip" onClick={toMenu}>
        Aller au menu <span aria-hidden="true">→</span>
      </button>

      <section ref={rootRef} className={styles.scene} aria-label="Bienvenue">
        <div className={styles.stage} data-intro="stage">
          <p className={styles.brand} aria-label="Bienvenue chez Pass-Pass Restaurant">
            <span className={`${styles.welcome} font-display`} aria-hidden="true">Bienvenue chez</span>
            <span className={`${styles.word} ${styles.wordTop}`} aria-hidden="true">PASS</span>
            <span className={`${styles.word} ${styles.wordBottom}`} aria-hidden="true">PASS</span>
            <span className={`${styles.restaurant} font-display`} aria-hidden="true">Restaurant</span>
          </p>

          <div className={styles.shadow} />
          <div className={styles.plate} data-intro="plate">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/background/platYassa.webp" alt="Plat sénégalais : poisson, crevettes et riz" draggable={false} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/background/papier.webp" alt="" fetchPriority="high" className={styles.still} data-intro="still" draggable={false} />
          {falling.map((f) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={f.id} src={`/images/webp/chute/${f.id}.webp`} alt="" className={styles.fall} data-fall draggable={false} />
          ))}
          <canvas className={styles.paper} data-intro="paper" aria-hidden="true" />

          <div className={styles.low} data-intro="low">
            <button type="button" className={styles.cue} onClick={discover}>
              Faites défiler pour découvrir nos plats
              <span className={styles.thread} aria-hidden="true" />
            </button>
            <dl className={styles.infos}>
              {infos.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section ref={storyRef} className={styles.story} aria-label="Notre cuisine">
        <svg className={styles.curve} viewBox="0 0 1440 420" aria-hidden="true">
          <path id="intro-courbe" d="M-160 380 C 260 60, 900 40, 1700 330" fill="none" />
          <text>
            <textPath href="#intro-courbe" startOffset="4%">{curved}</textPath>
          </text>
        </svg>
        <div className={styles.left} data-line>
          <h2 className="font-display">Cuisine sénégalaise</h2>
          <p>{cuisine.description}</p>
        </div>
        <div className={styles.right} data-line>
          <h2 className="font-display">{yassa.name}</h2>
          <p>{yassa.description}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/webp/menu/yassa-poulet.webp" alt="Yassa Poulet" loading="lazy" className={styles.dish} data-intro="dish" />
      </section>
    </div>
  );
}
