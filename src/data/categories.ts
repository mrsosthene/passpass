import { menuData } from "./menu";

export interface Category {
  id: string;
  name: string;
  color: string;
}

// Une teinte par catégorie, posée sous la même texture.
export const foodCategories: Category[] = [
  { id: "plats-senegalais", name: "Sénégalais", color: "#7e1433" },
  { id: "fast-food", name: "Fast Food", color: "#b3261e" },
  { id: "pizzas", name: "Pizzas", color: "#b8400f" },
  { id: "salades", name: "Salades", color: "#2f6b3c" },
  { id: "brunch", name: "Brunchs", color: "#965a0c" },
];

export const drinkCategories: Category[] = [
  { id: "cocktails", name: "Jus Cocktail", color: "#241008" },
  { id: "milk-shakes", name: "Milk-Shakes", color: "#2a1414" },
  { id: "smoothies", name: "Smoothies", color: "#2b1a05" },
  { id: "detox", name: "Détox", color: "#121d0c" },
  { id: "jus-locaux", name: "Jus Locaux", color: "#2a0a12" },
  { id: "boissons-chaudes", name: "Chauds", color: "#1c100a" },
];

export const isFood = (id?: string | null): id is string => foodCategories.some((c) => c.id === id);
export const isDrink = (id?: string | null): id is string => drinkCategories.some((c) => c.id === id);
export const isDrinkTab = (tab?: string | null) => tab === "boissons" || isDrink(tab);
export const categoryOfDish = (dish: string | null) =>
  dish ? menuData.find((c) => c.items.some((i) => i.id === dish))?.id : undefined;

/** Lien vers un plat précis ou vers le bar : il se passe de la page d'entrée. */
export const isDirectLink = (params: { get(name: string): string | null }) =>
  Boolean(categoryOfDish(params.get("plat"))) || isDrinkTab(params.get("tab"));

/** Garde la catégorie et le plat demandés en passant par /welcome. */
export const withCurrentTab = (path: string) => {
  const from = new URLSearchParams(window.location.search);
  const to = new URLSearchParams();
  for (const key of ["tab", "plat"]) {
    const value = from.get(key);
    if (value) to.set(key, value);
  }
  return to.size ? `${path}?${to}` : path;
};
