import type { MetadataRoute } from "next";
import { menuData } from "@/data/menu";
import { getDishMedia } from "@/data/dishMedia";
import { SITE, shareImage } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, images: [`${SITE}${shareImage.url}`] },
    { url: `${SITE}/menu` },
    ...menuData.map((c) => ({ url: `${SITE}/menu/${c.id}`, images: c.items.map((i) => `${SITE}${getDishMedia(i).src}`) })),
    { url: `${SITE}/contact`, images: [1, 2, 3, 4, 5].map((n) => `${SITE}/site/${n}.jpeg`) },
  ];
}
