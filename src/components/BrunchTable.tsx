"use client";

import React, { useEffect, useRef, useState } from "react";
import { formatPrice } from "@/data/dishMedia";
import brunch from "@/data/brunchTable.json";
import { MOBILE_QUERY } from "@/lib/curveEngine";
import type { DishCarouselProps } from "./DishCarousel";
import { DishDescriptions, DishTitles, type TextState } from "./DishText";
import DishSheet from "./DishSheet";
import shared from "./DishCarousel.module.css";
import styles from "./BrunchTable.module.css";

interface Place {
  key: string;
  type: string;
  x: number;
  y: number;
  rot: number;
  size: number;
}

const tables = brunch.tables as Record<string, Place[]>;
const ratios = brunch.ratios as Record<string, number>;

/** Toutes les assiettes possibles ; leur largeur est la plus grande des trois tables. */
const dishes = Object.values(
  Object.values(tables).flat().reduce<Record<string, Place>>((all, p) => {
    if (!all[p.key] || all[p.key].size < p.size) all[p.key] = p;
    return all;
  }, {})
);

const CLOSE_MS = 320;
const EXIT_MS = 260;
const SWIPE = 40;

/**
 * Les trois brunchs partagent une seule table : au changement de formule, les assiettes
 * communes glissent à leur nouvelle place et les nouvelles sortent de celle qu'elles doublent.
 */
export default function BrunchTable(props: DishCarouselProps) {
  const { label, items, openId, onOpen, onClose, onSelect, onAddToCart, enter, leaving: exiting, paused } = props;
  const rootRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLButtonElement>(null);
  const openIndex = items.findIndex((item) => item.id === openId);
  const isOpen = openIndex >= 0;
  const [active, setActive] = useState(Math.max(0, openIndex));
  const [previous, setPrevious] = useState(-1);
  const show = (index: number) => {
    if (index === active || !items[index]) return;
    setPrevious(active);
    setActive(index);
  };
  if (isOpen && openIndex !== active) show(openIndex);

  // La fiche reste montée le temps de se refermer.
  const [sheet, setSheet] = useState({ index: openIndex, closing: false });
  if (isOpen && (sheet.index !== openIndex || sheet.closing)) setSheet({ index: openIndex, closing: false });
  if (!isOpen && sheet.index >= 0 && !sheet.closing) setSheet({ index: sheet.index, closing: true });

  useEffect(() => {
    if (previous < 0) return;
    const timer = window.setTimeout(() => setPrevious(-1), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [previous, active]);

  useEffect(() => {
    if (!sheet.closing) return;
    const timer = window.setTimeout(() => setSheet({ index: -1, closing: false }), CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [sheet.closing]);

  // Fiche ouverte : la table va se placer à gauche (ordinateur) ou en haut (mobile).
  useEffect(() => {
    const table = tableRef.current;
    if (!table || !isOpen) return;
    const section = table.closest("section")!;
    const place = () => {
      const w = window.innerWidth, h = window.innerHeight;
      const width = table.offsetWidth, height = table.offsetHeight;
      const stage = table.parentElement!.getBoundingClientRect(), top = section.getBoundingClientRect();
      const x = stage.left - top.left + table.offsetLeft, y = stage.top - top.top + table.offsetTop;
      const mobile = window.matchMedia(MOBILE_QUERY).matches;
      const scale = mobile ? Math.min((w - 24) / width, (h * 0.37) / height) : Math.min((w * 0.5) / width, (h - 170) / height);
      const cx = mobile ? w / 2 : w * 0.285, cy = mobile ? 12 + (height * scale) / 2 : (h - 90) / 2;
      table.style.transform = `translate3d(${cx - x - width / 2}px, ${cy - y - height / 2}px, 0) scale(${scale})`;
    };
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    document.documentElement.dataset.fiche = "1";
    place();
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
      delete document.documentElement.dataset.fiche;
      table.style.transform = "";
    };
  }, [isOpen]);

  const change = (index: number) => {
    if (!items[index]) return;
    if (isOpen) onSelect(items[index]);
    else show(index);
  };

  useEffect(() => {
    if (paused || exiting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) return onClose();
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if ((e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
      const rect = rootRef.current?.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      if (!rect || rect.top > middle || rect.bottom < middle) return;
      e.preventDefault();
      change(active + (e.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Un glissement change de formule, un appui ouvre la fiche.
  const swipe = useRef({ x: 0, y: 0, moved: false });
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = swipe.current;
    if (!e.currentTarget.hasPointerCapture(e.pointerId) || s.moved) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(e.clientY - s.y)) return;
    s.moved = true;
    change(active + (dx < 0 ? 1 : -1));
  };
  const onTableClick = () => {
    if (swipe.current.moved) swipe.current.moved = false;
    else if (!isOpen) onOpen(items[active]);
  };

  const textState = (index: number): TextState => (index === active ? "active" : index === previous ? "leaving" : "idle");
  const table = tables[items[active].id];

  return (
    <div
      ref={rootRef}
      className={`${shared.root} ${styles.root}`}
      role="region"
      aria-label={label}
      aria-hidden={exiting || undefined}
      data-exiting={exiting || undefined}
      data-enter={enter || undefined}
      data-open={isOpen || undefined}
    >
      <DishTitles items={items} textState={textState} openLabel="Voir la formule" onOpen={onOpen} inert={isOpen} />

      <div className={styles.stage}>
        <button
          ref={tableRef}
          type="button"
          className={styles.table}
          tabIndex={isOpen ? -1 : 0}
          aria-label={`Ouvrir la fiche : ${items[active].name}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onClick={onTableClick}
        >
          {dishes.map((dish, i) => {
            const place = table.find((p) => p.key === dish.key);
            // Absente de cette formule : elle rentre dans l'assiette qu'elle doublait.
            const at = place ?? table.find((p) => p.type === dish.type) ?? dish;
            const scale = (place ? place.size : at.size * 0.5) / dish.size;
            return (
              <span
                key={dish.key}
                data-dish={dish.type}
                data-hidden={!place || undefined}
                className={styles.dish}
                style={{
                  width: `${dish.size}cqw`,
                  aspectRatio: 1 / ratios[dish.type],
                  zIndex: dish.key.endsWith("-1") ? 2 : 1,
                  transform: `translate3d(calc(${at.x}cqw - 50%), calc(${at.y}cqw - 50%), 0) rotate(${at.rot}deg) scale(${scale.toFixed(4)})`,
                  "--i": i,
                } as React.CSSProperties}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/webp/brunch/${dish.type}.webp`} alt="" draggable={false} decoding="async" />
              </span>
            );
          })}
        </button>
      </div>

      <div className={shared.side} inert={isOpen}>
        <div className={styles.people} role="group" aria-labelledby="brunch-personnes">
          <span id="brunch-personnes" className={styles.question}>Combien de personnes ?</span>
          <span className={styles.choices}>
            <span className={styles.pill} style={{ transform: `translate3d(${active * 100}%, 0, 0)` }} aria-hidden="true" />
            {items.map((item, i) => (
              <button key={item.id} type="button" data-keep-clear aria-pressed={i === active} aria-label={`${i + 1} : ${item.name}`} onClick={() => change(i)}>
                {i + 1}
              </button>
            ))}
          </span>
        </div>
        <DishDescriptions items={items} textState={textState} />
      </div>

      <p className={shared.srOnly} aria-live="polite">
        {previous >= 0 && `${items[active].name}, ${formatPrice(items[active].price)}`}
      </p>

      {sheet.index >= 0 && (
        <DishSheet
          numbered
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
