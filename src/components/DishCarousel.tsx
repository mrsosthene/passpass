"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { MenuItem } from "@/data/menu";
import { formatPrice, getDishMedia } from "@/data/dishMedia";
import { CurveEngine, MOBILE_QUERY } from "@/lib/curveEngine";
import { DishDescriptions, DishTitles, type TextState } from "./DishText";
import DishSheet from "./DishSheet";
import styles from "./DishCarousel.module.css";

export interface DishCarouselProps {
  label: string;
  items: MenuItem[];
  /** Plat dont la fiche est ouverte. */
  openId: string | null;
  onOpen: (item: MenuItem) => void;
  onClose: () => void;
  onSelect: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
  /** Les plats arrivent par la droite après un changement de catégorie. */
  enter: boolean;
  /** Catégorie quittée : les plats sortent par la gauche. */
  leaving: boolean;
  drinks: boolean;
  /** Coupe le clavier, par exemple quand le panier est ouvert. */
  paused: boolean;
}

const EXIT_MS = 260;
const CLOSE_MS = 320;

export default function DishCarousel(props: DishCarouselProps) {
  const { label, items, openId, onOpen, onClose, onSelect, onAddToCart, enter, leaving: exiting, drinks, paused } = props;
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<CurveEngine | null>(null);
  const openIndex = items.findIndex((item) => item.id === openId);
  const [initial] = useState(Math.max(0, openIndex));
  const [active, setActive] = useState(initial);
  // La fiche reste montée le temps de se refermer.
  const [sheet, setSheet] = useState({ index: openIndex, closing: false });
  if (openIndex >= 0 && (sheet.index !== openIndex || sheet.closing)) setSheet({ index: openIndex, closing: false });
  if (openIndex < 0 && sheet.index >= 0 && !sheet.closing) setSheet({ index: sheet.index, closing: true });
  const [leaving, setLeaving] = useState<number[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const count = items.length;
  const loop = count >= 5;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const timers = new Set<number>();
    let current = initial;
    const engine = new CurveEngine({
      stage,
      plates: Array.from(stage.querySelectorAll<HTMLElement>("[data-plate]")),
      initial,
      enter,
      sheetTarget: (size) => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const section = stage.closest("section")!.getBoundingClientRect();
        const box = stage.getBoundingClientRect();
        // Repère : la section calée en haut de l'écran.
        const left = box.left - section.left;
        const top = box.top - section.top;
        if (!window.matchMedia(MOBILE_QUERY).matches) return { x: w * 0.3 - left, y: h * 0.47 - top, s: 1.15 };
        const s = Math.min(1, (h * 0.36) / size);
        return { x: w / 2 - left, y: 16 + (size * s) / 2 - top, s };
      },
      round: items.map((item) => getDishMedia(item).round),
      onActive: (index) => {
        const previous = current;
        current = index;
        setActive(index);
        setLeaving((list) => [...list.filter((i) => i !== index), previous]);
        const item = items[index];
        setAnnouncement(`${item.name}, ${formatPrice(item.price)}, ${index + 1} sur ${items.length}`);
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          if (previous !== current) setLeaving((list) => list.filter((i) => i !== previous));
        }, EXIT_MS);
        timers.add(timer);
      },
    });
    engineRef.current = engine;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      engine.destroy();
      engineRef.current = null;
    };
  }, [items, initial, enter]);

  useEffect(() => {
    if (exiting) engineRef.current?.exit();
  }, [exiting]);

  // La fiche suit l'adresse (?plat=) : le bouton retour du navigateur la referme.
  const wasOpen = useRef(false);
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (openIndex >= 0) {
      if (wasOpen.current) engine.goToIndex(openIndex);
      else {
        stageRef.current?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        document.documentElement.dataset.fiche = "1";
        engine.openSheet(openIndex);
      }
      wasOpen.current = true;
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    delete document.documentElement.dataset.fiche;
    engine.closeSheet();
    const timer = window.setTimeout(() => setSheet({ index: -1, closing: false }), CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [openIndex]);

  useEffect(() => () => void delete document.documentElement.dataset.fiche, []);

  useEffect(() => {
    if (paused || exiting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openIndex >= 0) return onClose();
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if ((e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
      const rect = rootRef.current?.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      if (!rect || rect.top > middle || rect.bottom < middle) return;
      e.preventDefault();
      const delta = e.key === "ArrowRight" ? 1 : -1;
      if (openIndex >= 0) onSelect(items[(openIndex + delta + items.length) % items.length]);
      else engineRef.current?.step(delta);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paused, exiting, openIndex, items, onClose, onSelect]);

  const handlePlate = useCallback(
    (index: number) => {
      if (openIndex >= 0) return;
      if (index === active) onOpen(items[index]);
      else engineRef.current?.goToIndex(index);
    },
    [active, items, onOpen, openIndex]
  );

  const textState = (index: number): TextState =>
    index === active ? "active" : leaving.includes(index) ? "leaving" : "idle";

  return (
    <div
      ref={rootRef}
      className={styles.root}
      role="region"
      aria-roledescription="carrousel"
      aria-label={label}
      aria-hidden={exiting || undefined}
      data-exiting={exiting || undefined}
      data-enter={enter || undefined}
      data-open={openIndex >= 0 || undefined}
    >
      <DishTitles items={items} textState={textState} openLabel={drinks ? "Voir la boisson" : "Voir le plat"} onOpen={onOpen} inert={openIndex >= 0} />

      <div ref={stageRef} className={styles.stage}>
        {items.map((item, i) => {
          const media = getDishMedia(item);
          const raw = Math.abs(i - active);
          const distance = loop ? Math.min(raw, count - raw) : raw;
          return (
            <button
              key={item.id}
              type="button"
              data-plate
              data-first={i === initial || undefined}
              data-flat={!media.round || undefined}
              className={styles.plate}
              tabIndex={distance <= 1 && openIndex < 0 ? 0 : -1}
              aria-current={i === active || undefined}
              aria-label={i === active ? `Ouvrir la fiche : ${item.name}` : `Afficher ${item.name}`}
              onClick={() => handlePlate(i)}
            >
              {drinks && <span className={styles.glow} style={{ "--glow": media.glow } as React.CSSProperties} />}
              <span className={styles.shadow} style={{ "--gap": `${media.gap * 100}%` } as React.CSSProperties} />
              <span className={styles.rotor} data-rotor>
                {distance <= 3 && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={media.src}
                    alt={item.name}
                    draggable={false}
                    decoding="async"
                    fetchPriority={distance === 0 ? "high" : distance === 1 ? "auto" : "low"}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.side} inert={openIndex >= 0}>
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} data-keep-clear aria-label={drinks ? "Boisson précédente" : "Plat précédent"} disabled={!loop && active === 0} onClick={() => engineRef.current?.step(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className={styles.arrow} data-keep-clear aria-label={drinks ? "Boisson suivante" : "Plat suivant"} disabled={!loop && active === count - 1} onClick={() => engineRef.current?.step(1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <span className={styles.counter} aria-hidden="true">
            {active + 1} / {count}
          </span>
        </div>
        <DishDescriptions items={items} textState={textState} />
      </div>

      <p className={styles.srOnly} aria-live="polite">{announcement}</p>

      {sheet.index >= 0 && (
        <DishSheet
          item={items[sheet.index]}
          items={items}
          closing={sheet.closing}
          onClose={onClose}
          onSelect={onSelect}
          onAddToCart={onAddToCart}
        />
      )}
    </div>
  );
}
