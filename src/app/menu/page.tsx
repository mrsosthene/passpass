import type { Metadata } from "next";
import MenuPage from "@/components/MenuPage";
import { menuData } from "@/data/menu";
import { breadcrumb, menuSection, pageMetadata, restaurantId, SITE } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "/menu",
  "Menu et prix | Pass-Pass Restaurant, Saly",
  "La carte complète de Pass-Pass à Saly avec les prix en FCFA : plats sénégalais, fast-food, pizzas, salades, brunchs, cocktails, smoothies et jus locaux."
);

export default function Page() {
  return (
    <MenuPage
      title="La carte et les prix"
      intro="Tous les plats et toutes les boissons de Pass-Pass Restaurant, à Saly."
      categories={menuData}
      data={{
        "@context": "https://schema.org",
        "@graph": [
          breadcrumb(["Menu", "/menu"]),
          { "@type": "Menu", "@id": `${SITE}/menu#menu`, name: "Carte de Pass-Pass Restaurant", url: `${SITE}/menu`, inLanguage: "fr", provider: { "@id": restaurantId }, hasMenuSection: menuData.map(menuSection) },
        ],
      }}
    />
  );
}
