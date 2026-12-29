import type { MenuItem } from "./menu";
import media from "./media.json";

const details = media as Record<string, { glow: string; gap: number }>;

// Un plat rond roule (60° par cran) ; les autres et les verres se balancent (6°).
const notRound = new Set([
  "big-pass-pass", "prestige-big-pass", "chicken-burger-double", "big-chawarma", "aile-poulet", "dos-poulet",
]);
const roundPrefixes = ["pizza-", "salade-"];
const roundPlates = new Set([
  "tiebou-diene", "yassa-poulet", "yassa-poisson", "c-bon", "dakhine", "mborokhe", "soupe-kandia", "paella",
  "chicken-pass-4", "cuisse-poulet",
]);

export const getDishMedia = ({ id }: MenuItem) => ({
  src: `/images/webp/menu/${id}.webp`,
  mini: `/images/webp/mini/${id}.webp`,
  round: !notRound.has(id) && (roundPlates.has(id) || roundPrefixes.some((p) => id.startsWith(p))),
  /** Teinte dominante « r g b », utilisée pour la lueur des boissons. */
  glow: details[id].glow,
  /** Vide sous les photos plus larges que hautes, en part du côté : sert à poser l'ombre. */
  gap: details[id].gap,
});

export const formatPrice = (price: number) => `${price.toLocaleString("fr-FR")} FCFA`;

export const whatsappOrder = (item: MenuItem, quantity: number) => {
  const total = (item.price * quantity).toLocaleString("fr-FR").replace(/\s/g, " ");
  const text = `Bonjour Pass-Pass, je voudrais commander : ${quantity} x ${item.name}, ${total} FCFA.`;
  return `https://wa.me/221773824848?text=${encodeURIComponent(text)}`;
};
