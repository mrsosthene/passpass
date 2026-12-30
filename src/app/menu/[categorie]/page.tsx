import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MenuPage from "@/components/MenuPage";
import { menuData } from "@/data/menu";
import { breadcrumb, categorySeo, findCategory, menuSection, pageMetadata } from "@/data/site";

type Props = { params: Promise<{ categorie: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => menuData.map((c) => ({ categorie: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorie } = await params;
  const seo = categorySeo[categorie];
  return seo ? pageMetadata(`/menu/${categorie}`, `${seo.title} | Pass-Pass`, seo.description) : {};
}

export default async function Page({ params }: Props) {
  const { categorie } = await params;
  const category = findCategory(categorie);
  if (!category) notFound();
  return (
    <MenuPage
      title={`${category.name} à Saly`}
      intro={category.description}
      categories={[category]}
      data={{
        "@context": "https://schema.org",
        "@graph": [breadcrumb(["Menu", "/menu"], [category.name, `/menu/${category.id}`]), menuSection(category)],
      }}
    />
  );
}
