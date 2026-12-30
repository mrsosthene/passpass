import { menuData, type MenuCategory, type MenuItem } from "./menu";
import { getDishMedia } from "./dishMedia";

export const SITE = "https://passpassrestaurant.com";
export const SITE_NAME = "Pass-Pass Restaurant";

export const address = {
  street: "Plage de la Résidence Cristalline",
  city: "Saly Portudal",
  region: "Mbour",
};

/** Affichés sur la page contact et transmis à Google. */
export const openingHours = [
  { label: "Lundi - Jeudi", text: "11h30 - 23h30", days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "11:30", closes: "23:30" },
  { label: "Vendredi - Samedi", text: "11h30 - 01h00", days: ["Friday", "Saturday"], opens: "11:30", closes: "01:00" },
  { label: "Dimanche", text: "12h00 - 23h30", days: ["Sunday"], opens: "12:00", closes: "23:30" },
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/restaurant_pass_pass/" },
  { name: "TikTok", href: "https://www.tiktok.com/@restaurantspasspass" },
];

export const shareImage = { url: "/partage.jpg", width: 1200, height: 630, alt: "Pass-Pass Restaurant, cuisine sénégalaise à Saly" };

/** Titre, description, adresse principale et aperçu de partage d'une page. */
export const pageMetadata = (path: string, title: string, description: string) => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type: "website" as const, locale: "fr_SN", siteName: SITE_NAME, url: path, title, description, images: [shareImage] },
  twitter: { card: "summary_large_image" as const, title, description, images: [shareImage.url] },
});

export const restaurantId = `${SITE}/#restaurant`;

export const restaurantData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE}/#site`, name: SITE_NAME, alternateName: ["Pass-Pass", "Restaurant Pass Pass"], url: `${SITE}/`, inLanguage: "fr", publisher: { "@id": restaurantId } },
    {
      "@type": "Restaurant",
      "@id": restaurantId,
      name: SITE_NAME,
      alternateName: "Restaurant Pass Pass",
      url: `${SITE}/`,
      logo: `${SITE}/logo/logo-512.png`,
      image: [`${SITE}${shareImage.url}`, `${SITE}/site/1.jpeg`, `${SITE}/logo/logo-512.png`],
      telephone: "+221773824848",
      email: "Restaurantpasspass44@gmail.com",
      priceRange: "500 - 25 000 FCFA",
      currenciesAccepted: "XOF",
      servesCuisine: ["Sénégalaise", "Fast-food", "Pizza"],
      hasMenu: `${SITE}/menu`,
      address: { "@type": "PostalAddress", streetAddress: address.street, addressLocality: address.city, addressRegion: address.region, addressCountry: "SN" },
      openingHoursSpecification: openingHours.map(({ days, opens, closes }) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes })),
      sameAs: socials.map((s) => s.href),
    },
  ],
};

const menuItem = (item: MenuItem) => ({
  "@type": "MenuItem",
  name: item.name,
  description: item.description,
  image: `${SITE}${getDishMedia(item).src}`,
  url: `${SITE}/?plat=${item.id}`,
  offers: { "@type": "Offer", price: item.price, priceCurrency: "XOF" },
});

export const menuSection = (category: MenuCategory) => ({
  "@type": "MenuSection",
  name: category.name,
  description: category.description,
  url: `${SITE}/menu/${category.id}`,
  hasMenuItem: category.items.map(menuItem),
});

export const breadcrumb = (...steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Accueil", "/"], ...steps].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
});

/** Titres et descriptions des pages de catégorie dans Google. */
export const categorySeo: Record<string, { title: string; description: string }> = {
  "plats-senegalais": { title: "Restaurant sénégalais à Saly : Tiebou Diène, Yassa", description: "Tiebou Diène, Yassa poulet ou poisson, C'Bon, Dakhine, Mborokhé, Soupe Kandia : les plats sénégalais de Pass-Pass à Saly, avec photos et prix." },
  "fast-food": { title: "Fast-food à Saly : poulet frit, burgers, chawarma", description: "Seaux de poulet frit croustillant, burgers et chawarma chez Pass-Pass à Saly. Photos, prix et commande sur WhatsApp." },
  pizzas: { title: "Pizzas à Saly : Reine, Margherita, Fruits de mer", description: "Pizza Reine, Margherita, Orientale, Fruits de Mer ou Poulet Grillé : les pizzas de Pass-Pass à Saly, avec photos et prix." },
  salades: { title: "Salades à Saly : César, Niçoise, Fruits de mer", description: "Salades César, Niçoise, végétarienne, crevettes ou fruits de mer, préparées à la minute chez Pass-Pass à Saly. Photos et prix." },
  brunch: { title: "Brunch à Saly : formules solo, duo et trio", description: "Les formules brunch de Pass-Pass à Saly pour une, deux ou trois personnes : composition complète, photos et prix." },
  cocktails: { title: "Cocktails de fruits et mojitos à Saly", description: "Mojitos, diablos et fruits pressés : la carte des cocktails de Pass-Pass à Saly, avec photos et prix." },
  "milk-shakes": { title: "Milk-shakes à Saly", description: "Milk-shakes chocolat, vanille, fraise, Oreo ou coco, préparés à la demande chez Pass-Pass à Saly. Photos et prix." },
  smoothies: { title: "Smoothies aux fruits frais à Saly", description: "Mangue, ananas, bouye, corossol, papaye : les smoothies de fruits frais mixés de Pass-Pass à Saly, avec photos et prix." },
  detox: { title: "Boissons détox à Saly", description: "Carotte, gingembre, moringa, concombre : les boissons détox de Pass-Pass à Saly, avec photos et prix." },
  "jus-locaux": { title: "Jus locaux à Saly : bissap, bouye, ditakh", description: "Bissap, bouye, ditakh et madd faits maison, sirops et cafés glacés : les jus locaux de Pass-Pass à Saly, avec prix." },
  "boissons-chaudes": { title: "Café, thé et ataya à Saly", description: "Expresso, thé vert, chocolat chaud et ataya sénégalais chez Pass-Pass à Saly. Photos et prix." },
};

export const findCategory = (id: string) => menuData.find((c) => c.id === id);
