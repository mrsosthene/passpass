"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { menuData, type MenuItem } from "@/data/menu";
import type { Category } from "@/data/categories";
import { colorWave } from "@/lib/colorWave";
import BrunchTable from "./BrunchTable";
import DishCarousel from "./DishCarousel";
import styles from "./Showcase.module.css";

interface ShowcaseProps {
  id: string;
  title: React.ReactNode;
  categories: Category[];
  active: string;
  onCategory: (id: string) => void;
  openId: string | null;
  onOpen: (item: MenuItem) => void;
  onClose: () => void;
  onSelect: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
  drinks?: boolean;
  paused: boolean;
}

interface Layer {
  id: string;
  key: number;
  leaving: boolean;
}

const HALFWAY = 300;
const EXIT = 950;

export default function Showcase(props: ShowcaseProps) {
  const { id, title, categories, active, onCategory, drinks = false, paused } = props;
  const color = (category: string) => categories.find((c) => c.id === category)!.color;
  const [layers, setLayers] = useState<Layer[]>([{ id: active, key: 0, leaving: false }]);
  const [firstColor] = useState(color(active));
  const wavesRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const shown = useRef(active);
  const activeColor = color(active);

  // Vague, puis à mi-parcours échange des plats. Un nouveau clic relance simplement une vague.
  useEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    const link = railRef.current?.querySelector<HTMLElement>("[aria-current]");
    const box = link?.getBoundingClientRect();
    if (wavesRef.current) colorWave(wavesRef.current, activeColor, box ? { x: box.left + box.width / 2, y: box.top + box.height / 2 } : null);
    link?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    const timer = window.setTimeout(
      () => setLayers((list) => [...list.map((l) => ({ ...l, leaving: true })), { id: active, key: list[list.length - 1].key + 1, leaving: false }]),
      HALFWAY
    );
    return () => window.clearTimeout(timer);
  }, [active, activeColor]);

  const leavingCount = layers.filter((l) => l.leaving).length;
  useEffect(() => {
    if (!leavingCount) return;
    const timer = window.setTimeout(() => setLayers((list) => list.filter((l) => !l.leaving)), EXIT);
    return () => window.clearTimeout(timer);
  }, [leavingCount]);

  const pick = useCallback(
    (e: React.MouseEvent, category: string) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      onCategory(category);
    },
    [onCategory]
  );

  return (
    <section id={id} className={styles.section} data-bar={drinks || undefined} style={{ "--sheet-color": activeColor } as React.CSSProperties}>
      <div className={styles.background} style={{ backgroundColor: firstColor }} aria-hidden="true">
        <div ref={wavesRef} className={styles.waves} />
        <div className={styles.texture} />
      </div>

      {title}

      <div className={styles.stageArea}>
        {layers.map((layer) => {
          const category = menuData.find((c) => c.id === layer.id)!;
          const Dishes = layer.id === "brunch" ? BrunchTable : DishCarousel;
          return (
            <Dishes
              key={layer.key}
              label={category.name}
              items={category.items}
              openId={layer.leaving ? null : props.openId}
              onOpen={props.onOpen}
              onClose={props.onClose}
              onSelect={props.onSelect}
              onAddToCart={props.onAddToCart}
              enter={layer.key > 0}
              leaving={layer.leaving}
              drinks={drinks}
              paused={paused}
            />
          );
        })}
      </div>

      <nav ref={railRef} className={styles.rail} aria-label={drinks ? "Catégories de boissons" : "Catégories de plats"}>
        {categories.map((c) => (
          <a
            key={c.id}
            href={`/?tab=${c.id}`}
            className={styles.railLink}
            aria-current={c.id === active ? "true" : undefined}
            data-keep-clear
            onClick={(e) => pick(e, c.id)}
          >
            {c.name}
          </a>
        ))}
      </nav>
    </section>
  );
}
