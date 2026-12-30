import React from "react";
import Link from "next/link";
import { menuData } from "@/data/menu";
import { address } from "@/data/site";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p className={`${styles.brand} font-display`}>Pass-Pass Restaurant</p>
      <p className={styles.motto}>Cuisine sénégalaise authentique, poulet frit croustillant et cocktails frais</p>
      <nav className={styles.links} aria-label="Pied de page">
        <Link href="/menu">Carte et prix</Link>
        {menuData.map((c) => (
          <Link key={c.id} href={`/menu/${c.id}`}>{c.name}</Link>
        ))}
        <Link href="/contact">Contact</Link>
        <a href="tel:+221773824848">+221 77 382 48 48</a>
      </nav>
      <p className={styles.legal}>
        &copy; {new Date().getFullYear()} Pass-Pass Restaurant, {address.street}, {address.city}, {address.region}, Sénégal. Tous droits réservés.
      </p>
    </footer>
  );
}
