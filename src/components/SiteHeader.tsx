"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { foodCategories } from "@/data/categories";
import styles from "./SiteHeader.module.css";

interface SiteHeaderProps {
  cartCount?: number;
  onCartToggle?: () => void;
}

const links = [...foodCategories.map((c) => ({ href: `/?tab=${c.id}`, name: c.name })), { href: "/?tab=boissons", name: "Le Bar" }];

/** Pas de barre : un menu discret à gauche, l'action dans l'angle. */
export default function SiteHeader({ cartCount = 0, onCartToggle }: SiteHeaderProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.dataset.menu = "1";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      delete document.documentElement.dataset.menu;
    };
  }, [isOpen]);

  const follow = (e: React.MouseEvent, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    setIsOpen(false);
    // Le menu animé est sur l'accueil, sous la scène d'entrée.
    if (pathname !== "/" || !(href.startsWith("/?tab=") || href === "/#menu")) return;
    e.preventDefault();
    if (href !== "/#menu") window.history.pushState(null, "", pathname + href.slice(1));
    document.getElementById(href.endsWith("boissons") ? "bar" : "menu")?.scrollIntoView({
      // Depuis la page d'entrée, on ne rejoue pas toute l'animation.
      behavior: document.documentElement.dataset.accueil ? "instant" : "smooth",
    });
  };

  return (
    <>
      <header className={styles.header}>
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="menu-principal"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span />
          <span />
        </button>
        {cartCount > 0 ? (
          <button type="button" className={styles.order} onClick={onCartToggle}>
            Commander ({cartCount}) <span aria-hidden="true">→</span>
          </button>
        ) : (
          <Link href="/#menu" className={styles.order} onClick={(e) => follow(e, "/#menu")}>
            Commander <span aria-hidden="true">→</span>
          </Link>
        )}
      </header>

      <div ref={menuRef} id="menu-principal" className={styles.menu} data-open={isOpen || undefined} inert={!isOpen}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/background/platYassa.webp" alt="" loading="lazy" className={styles.plate} />
        <nav className={styles.links} aria-label="Navigation principale">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-display" onClick={(e) => follow(e, link.href)}>
              {link.name}
            </Link>
          ))}
        </nav>
        <div className={styles.contact}>
          <Link href="/menu" onClick={() => setIsOpen(false)}>Carte et prix</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          <a href="https://wa.me/221773824848" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="tel:+221773824848">+221 77 382 48 48</a>
        </div>
      </div>
    </>
  );
}
