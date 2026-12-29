import type { MenuItem } from "@/data/menu";
import { formatPrice } from "@/data/dishMedia";
import styles from "./DishCarousel.module.css";

export type TextState = "active" | "leaving" | "idle";

/** Les noms longs sont composés plus petit pour ne jamais atteindre les assiettes. */
const nameSize = (name: string) => (name.length > 30 ? "s" : name.length > 17 ? "m" : "l");

interface DishTextProps {
  items: MenuItem[];
  textState: (index: number) => TextState;
}

export function DishTitles({ items, textState, openLabel, onOpen, inert }: DishTextProps & { openLabel: string; onOpen: (item: MenuItem) => void; inert: boolean }) {
  return (
    <div className={styles.titles} inert={inert}>
      {items.map((item, i) => (
        <div key={item.id} className={styles.title} data-state={textState(i)}>
          <h2 className={`${styles.name} font-display`} data-size={nameSize(item.name)}>{item.name}</h2>
          <div className={styles.buy}>
            <p className={styles.price} data-keep-clear>{formatPrice(item.price)}</p>
            <button type="button" className={styles.open} data-keep-clear onClick={() => onOpen(item)}>
              {openLabel} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DishDescriptions({ items, textState }: DishTextProps) {
  return (
    <div className={styles.descriptions}>
      {items.map((item, i) => (
        <p key={item.id} className={styles.description} data-state={textState(i)}>
          {item.description}
        </p>
      ))}
    </div>
  );
}
