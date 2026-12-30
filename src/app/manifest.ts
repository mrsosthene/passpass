import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Pass-Pass",
    description: "Cuisine sénégalaise, poulet frit, pizzas et jus frais à Saly.",
    lang: "fr",
    start_url: "/",
    display: "browser",
    background_color: "#7e1433",
    theme_color: "#7e1433",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/logo/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
