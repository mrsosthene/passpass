import Link from "next/link";
import { menuData, type MenuCategory } from "@/data/menu";
import { formatPrice, getDishMedia } from "@/data/dishMedia";
import JsonLd from "./JsonLd";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import styles from "./MenuPage.module.css";

interface MenuPageProps {
  title: string;
  intro?: string;
  categories: MenuCategory[];
  data: object;
}

/** Carte en liste, avec une adresse par catégorie : lisible sans animation et par Google. */
export default function MenuPage({ title, intro, categories, data }: MenuPageProps) {
  const single = categories.length === 1 ? categories[0] : null;
  return (
    <>
      <JsonLd data={data} />
      <SiteHeader />
      <main className={styles.page}>
        <nav className={styles.trail} aria-label="Fil d'Ariane">
          <Link href="/">Accueil</Link> <span aria-hidden="true">/</span>{" "}
          {single ? <><Link href="/menu">Menu</Link> <span aria-hidden="true">/</span> <span aria-current="page">{single.name}</span></> : <span aria-current="page">Menu</span>}
        </nav>
        <h1 className={styles.title}>{title}</h1>
        {intro && <p className={styles.intro}>{intro}</p>}

        <nav className={styles.categories} aria-label="Catégories du menu">
          {menuData.map((c) => (
            <Link key={c.id} href={`/menu/${c.id}`} aria-current={c.id === single?.id ? "page" : undefined}>{c.name}</Link>
          ))}
        </nav>

        {categories.map((category, c) => {
          const Name = single ? "h2" : "h3";
          return (
            <section key={category.id} className={styles.section} aria-label={category.name}>
              {!single && <h2 className={styles.heading}>{category.name}</h2>}
              <ul className={styles.list}>
                {category.items.map((item, i) => (
                  <li key={item.id}>
                    <Link href={`/?plat=${item.id}`} prefetch={false} className={styles.dish}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={single ? getDishMedia(item).src : getDishMedia(item).mini} alt={item.name} width={128} height={128} loading={c === 0 && i < 4 ? "eager" : "lazy"} />
                      <div>
                        <Name className={styles.name}>{item.name}</Name>
                        <p className={styles.price}>{formatPrice(item.price)}</p>
                        {item.description && <p className={styles.description}>{item.description}</p>}
                        {item.details && <p className={styles.description}>{item.details.join(", ")}.</p>}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
