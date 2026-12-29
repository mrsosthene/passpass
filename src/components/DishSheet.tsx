"use client";

import React, { useEffect, useRef, useState } from "react";
import type { MenuItem } from "@/data/menu";
import { formatPrice, getDishMedia, whatsappOrder } from "@/data/dishMedia";
import styles from "./DishSheet.module.css";

interface DishSheetProps {
  item: MenuItem;
  items: MenuItem[];
  closing: boolean;
  /** Choix 1, 2, 3 au lieu des vignettes (brunchs). */
  numbered?: boolean;
  onClose: () => void;
  onSelect: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export default function DishSheet({ item, items, closing, numbered, onClose, onSelect, onAddToCart }: DishSheetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    ref.current?.querySelector("[data-current]")?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [item]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const focusable = ref.current!.querySelectorAll<HTMLElement>("button, a");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      ref={ref}
      className={styles.sheet}
      data-closing={closing || undefined}
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onKeyDown={onKeyDown}
    >
      <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Fermer la fiche">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>

      <SheetInfo key={item.id} item={item} onAddToCart={onAddToCart} />

      <div className={styles.thumbs} aria-label={numbered ? "Nombre de personnes" : "Autres choix"} role="group">
        {numbered && <span className={styles.people} aria-hidden="true">Personnes</span>}
        {items.map((other, i) => (
          <button
            key={other.id}
            type="button"
            className={styles.thumb}
            data-current={other.id === item.id || undefined}
            aria-current={other.id === item.id || undefined}
            aria-label={other.name}
            onClick={() => onSelect(other)}
          >
            {numbered ? (
              <span className={styles.number}>{i + 1}</span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={getDishMedia(other).mini} alt="" width={52} height={52} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function SheetInfo({ item, onAddToCart }: { item: MenuItem; onAddToCart: DishSheetProps["onAddToCart"] }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className={styles.info}>
      <h2 className={`${styles.name} font-display`}>{item.name}</h2>
      <p className={styles.price}>{formatPrice(item.price)}</p>
      <div className={styles.text}>
        {item.description && <p>{item.description}</p>}
        {item.details && (
          <ul>
            {item.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
      </div>
      <div className={styles.quantity}>
        <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity === 1} aria-label="Diminuer la quantité">−</button>
        <output aria-label="Quantité">{quantity}</output>
        <button type="button" onClick={() => setQuantity((q) => Math.min(50, q + 1))} aria-label="Augmenter la quantité">+</button>
        <span className={styles.total}>Total {formatPrice(item.price * quantity)}</span>
      </div>
      <div className={styles.actions}>
        <a className={styles.whatsapp} href={whatsappOrder(item, quantity)} target="_blank" rel="noopener noreferrer">
          Commander sur WhatsApp
        </a>
        <button type="button" className={styles.cart} onClick={() => onAddToCart(item, quantity)}>
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
