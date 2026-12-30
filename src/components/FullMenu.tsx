"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { MenuItem } from "@/data/menu";
import { categoryOfDish, drinkCategories, foodCategories, isDrink, isDrinkTab, isFood } from "@/data/categories";
import Showcase from "./Showcase";

interface FullMenuProps {
  onAddToCart: (item: MenuItem, quantity: number) => void;
  paused: boolean;
}

/** L'adresse porte l'état : ?tab= pour la catégorie, ?plat= pour la fiche ouverte. */
const urlWith = (changes: Record<string, string | null>) => {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  return params.size ? `${window.location.pathname}?${params}` : window.location.pathname;
};

export default function FullMenu({ onAddToCart, paused }: FullMenuProps) {
  const params = useSearchParams();
  const tab = params.get("tab");
  const dish = params.get("plat");
  const dishCategory = categoryOfDish(dish);

  const wantedFood = isFood(dishCategory) ? dishCategory : isFood(tab) ? tab : isDrinkTab(tab) || isDrink(dishCategory) ? null : foodCategories[0].id;
  const wantedDrink = isDrink(dishCategory) ? dishCategory : isDrink(tab) ? tab : null;
  const [food, setFood] = useState(wantedFood ?? foodCategories[0].id);
  const [drink, setDrink] = useState(wantedDrink ?? drinkCategories[0].id);
  const [lastDrink, setLastDrink] = useState(wantedDrink);
  if (wantedFood && wantedFood !== food) setFood(wantedFood);
  if (wantedDrink !== lastDrink) {
    setLastDrink(wantedDrink);
    if (wantedDrink) setDrink(wantedDrink);
  }

  // Un lien vers les boissons mène directement au Bar.
  useEffect(() => {
    if (isDrinkTab(tab)) document.getElementById("bar")?.scrollIntoView();
  }, [tab]);

  const pushed = useRef(false);
  const open = useCallback((item: MenuItem) => {
    pushed.current = true;
    window.history.pushState(null, "", urlWith({ plat: item.id }));
  }, []);
  const select = useCallback((item: MenuItem) => {
    window.history.replaceState(null, "", urlWith({ plat: item.id }));
  }, []);
  const close = useCallback(() => {
    if (pushed.current) window.history.back();
    else window.history.replaceState(null, "", urlWith({ plat: null }));
    pushed.current = false;
  }, []);
  const pickFood = useCallback((id: string) => {
    window.history.pushState(null, "", urlWith({ tab: id, plat: null }));
  }, []);

  const shared = { onOpen: open, onSelect: select, onClose: close, onAddToCart, paused };

  return (
    <>
      <Showcase
        id="menu"
        title={<h1 className="pp-menu-title">Pass-Pass Restaurant à Saly : cuisine sénégalaise, fast-food et pizzas</h1>}
        categories={foodCategories}
        active={food}
        onCategory={pickFood}
        openId={isFood(dishCategory) ? dish : null}
        {...shared}
      />
      <Showcase
        id="bar"
        title={<h2 className="pp-bar-title font-display">Bar</h2>}
        categories={drinkCategories}
        active={drink}
        onCategory={setDrink}
        openId={isDrink(dishCategory) ? dish : null}
        drinks
        {...shared}
      />
    </>
  );
}
