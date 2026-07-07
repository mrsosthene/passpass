"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { menuData, MenuItem } from "@/data/menu";

interface FullMenuProps {
  onAddToCart: (item: MenuItem) => void;
  onOrderClick: () => void;
}

// Map specific menu item IDs to high-quality images
const itemImageMap: Record<string, string> = {
  // Plats Sénégalais
  "tiebou-diene": "/images/plats-senegalais/tiebou-dienesf1.png",
  "yassa-poulet": "/images/plats-senegalais/yassa-pouletsf1.png",
  "yassa-poisson": "/images/plats-senegalais/yassa-poisson1.png",
  "c-bon": "/images/plats-senegalais/c-bon1.png",
  "dakhine": "/images/plats-senegalais/dakhine1.png",
  "mborokhe": "/images/plats-senegalais/mborokhe1.png",
  "soupe-kandia": "/images/plats-senegalais/soupe-kandia1.png",
  "paella": "/images/plats-senegalais/paella-senegalaise1.png",
  // Fast Food
  "chicken-pass-4": "/images/fast-food/chicken-pass.png",
  "big-pass-pass": "/images/fast-food/big-pass-pass1.png",
  "prestige-big-pass": "/images/fast-food/prestige-big-pass1.png",
  "chicken-burger-double": "/images/fast-food/chicken-burger-double1.png",
  "big-chawarma": "/images/fast-food/big-chawarma1.png",
  "cuisse-poulet": "/images/fast-food/cuisse-poulet1.png",
  "aile-poulet": "/images/fast-food/aile-poulet2.png",
  "dos-poulet": "/images/fast-food/dos-poulet1.png",
  // Salades
  "salade-cesar": "/images/salades/salade-cesar1.png",
  "salade-nicoise": "/images/salades/salade_nicoise.png",
  "salade-composee": "/images/salades/salade-composee1.png",
  "salade-vegetarienne": "/images/salades/salade-vegetarienne1.png",
  "salade-vegetale": "/images/salades/salade-vegetarienne1.png",
  "salade-mixe": "/images/salades/salade_mixte.png",
  "salade-exotique-crevette": "/images/salades/salade_exotique_crevette.png",
  "salade-cocktail-mer": "/images/salades/salade_cocktail_fruits_mer.png",
  "salade-pecheurs": "/images/salades/salade_pecheur.png",
  // Pizzas
  "pizza-reine": "/images/pizzas/pizza-reine1.png",
  "pizza-fruits-de-mer": "/images/pizzas/pizza-fruits-de-mer1.png",
  "pizza-exotique-poulet": "/images/pizzas/pizza-exotique-poulet1.png",
  "pizza-margherita": "/images/pizzas/pizza-margherita1.png",
  "pizza-orientale": "/images/pizzas/pizza-orientale1.png",
  // Brunch
  "brunch-solo": "/images/brunch/brunch-solo.jpg",
  "brunch-duo": "/images/brunch/brunch-duo.jpg",
  "brunch-trio": "/images/brunch/brunch-trio.jpg",
  // Boissons
  "citron-presse": "/images/boissons/jus-cocktails/citron-presse.png",
  "jus-orange": "/images/boissons/jus-cocktails/orange-presse.png",
  "jus-pamplemousse": "/images/boissons/jus-cocktails/pamplemousse-presse.png",
  "diablo-menthe": "/images/boissons/jus-cocktails/menth.png",
  "mojito-classique": "/images/boissons/jus-cocktails/mojitho-classique.png",
  "mojito-passion": "/images/boissons/jus-cocktails/229fe8f010f6d84d254ed479a7322e24-removebg-preview.png",
  "mojito-pasteque": "/images/boissons/jus-cocktails/mojito-pastheque.png",
  "mojito-kiwi": "/images/boissons/jus-cocktails/mojito-kiwi.png",
  "diablo-fraise": "/images/boissons/jus-cocktails/diablo-fraise.png",
  "diablo-mangue": "/images/boissons/jus-cocktails/diablo-mangue.png",
  "orange-ananas": "/images/boissons/jus-cocktails/orange-annana.png",
  "cocktail-ananas": "/images/boissons/jus-cocktails/cocktail-annana.png",
  "pasteque-citron": "/images/boissons/jus-cocktails/e585d4211bb043d1f753956d872c89bd-removebg-preview.png",
  "orange-clem-ananas": "/images/boissons/jus-cocktails/clementine-annana.png",
  "menthe-au-lait": "/images/boissons/jus-cocktails/menth-lait.png",
  "passion-orange": "/images/boissons/jus-cocktails/passion-orange.png",
  "madd-passion": "/images/boissons/jus-cocktails/madd.png",
  // Milk-Shakes
  "shake-choc-cafe": "/images/boissons/mil-shakes/chocolat-cafe.png",
  "shake-choc-banane": "/images/boissons/mil-shakes/chocolat-banane.png",
  "shake-corossol-banane": "/images/boissons/mil-shakes/lait-banane.png",
  "shake-vanille-banane": "/images/boissons/mil-shakes/vanille-banane.png",
  "shake-fraise": "/images/boissons/mil-shakes/fraise-lait.png",
  "shake-vanille-cookie": "/images/boissons/mil-shakes/vanille-cookies-lait.png",
  "shake-oreo-choc-banane": "/images/boissons/mil-shakes/oreo-chocolat-lait.png",
  "shake-exotique-coco": "/images/boissons/mil-shakes/exotique.png",
  // Smoothies
  "smoothie-coco": "/images/boissons/smoothies/noix-coco.png",
  "smoothie-fraise-mangue-banane": "/images/boissons/smoothies/fraise-mangue-banane.png",
  "smoothie-ananas-mangue-papaye": "/images/boissons/smoothies/anana-mangue-papaye.png",
  "smoothie-mangue-banane-orange-ananas": "/images/boissons/smoothies/mangue-banane-orange-ananas.png",
  "smoothie-mangue-melon": "/images/boissons/smoothies/mangue-melon.png",
  "smoothie-bouye-corossol": "/images/boissons/smoothies/bouye.png",
  "smoothie-mangue-corossol": "/images/boissons/smoothies/mangue-carossol.png",
  "smoothie-ananas-banane": "/images/boissons/smoothies/anana-banane.png",
  "smoothie-melon-orange": "/images/boissons/smoothies/melon-orange.png",
  "smoothie-melon-passion": "/images/boissons/smoothies/melon-passion.png",
  "smoothie-coco-raisin-banane": "/images/boissons/smoothies/lait-coco-raisin.png",
  "smoothie-banane-pommes": "/images/boissons/smoothies/banane-pomme.png",
  "smoothie-kiwi-orange": "/images/boissons/smoothies/kiwi-orange.png",
  "smoothie-fraise-kiwi": "/images/boissons/smoothies/kiwi-fraise.png",
  // Detox
  "detox-carotte-citron-gingembre": "/images/boissons/detox/carottes-citron-gingembre.png",
  "detox-jus-carottes": "/images/boissons/detox/jus-carotte.png",
  "detox-moringa-gingembre-citron": "/images/boissons/detox/moringa-gingembre-citron.png",
  "detox-concombre-epinard-menthe": "/images/boissons/detox/comcombre-epinard-menth.png",
  "detox-jus-concombre": "/images/boissons/detox/jus-concombre.png",
  "detox-tomate-citron": "/images/boissons/detox/tomate-citron.png",
  "detox-passion-orange-citron": "/images/boissons/detox/passion-orange-citron.png",
  "detox-amande-miel-datte": "/images/boissons/detox/amamde-miel-datte-lait.png",
  "detox-souchet-datte": "/images/boissons/detox/souchet-lait-datte.png",
  // Jus Locaux
  "bissap-rouge": "/images/boissons/jus-locaux/bisap-rouge.png",
  "bissap-blanc-ananas": "/images/boissons/jus-locaux/bissap-blanc.png",
  "bouye": "/images/boissons/jus-locaux/bouye.png",
  "ditakh": "/images/boissons/jus-locaux/ditakh.png",
  "madd-jus": "/images/boissons/jus-locaux/madd.png",
  "sirop-classique": "/images/boissons/jus-locaux/sirop.png",
  "sirop-gingembre-citron": "/images/boissons/jus-locaux/sirop-gngembre-citron.png",
  "sirop-fraise-lait": "/images/boissons/jus-locaux/sirop-fraise-lait.png",
  "sirop-menthe-lait": "/images/boissons/jus-locaux/sirop-menth-lait.png",
  "sirop-passion-lait": "/images/boissons/jus-locaux/sirop-passion-lait.png",
  "sirop-framboise-lait": "/images/boissons/jus-locaux/sirop-framboise.png",
  "sirop-grenadine-lait": "/images/boissons/jus-locaux/sirop-grenadine-lait.png",
  "sirop-orange-ananas": "/images/boissons/jus-locaux/sirop-orange-anana.png",
  "expresso-glace": "/images/boissons/jus-locaux/expesso-glace.png",
  "expresso-tonic": "/images/boissons/jus-locaux/expresso-tonic.png",
  "expresso-coca": "/images/boissons/jus-locaux/expresso-coca.png",
  "expresso-lait-glace": "/images/boissons/jus-locaux/expresso-lait-glace.png",
  "expresso-caramel": "/images/boissons/jus-locaux/expresso-caramel.png",
  "expresso-pistache": "/images/boissons/jus-locaux/expresso-pistache.png",
  "expresso-menthe": "/images/boissons/jus-locaux/expresso-menth.png",
  "expresso-agrume": "/images/boissons/jus-locaux/expresso-agrume.png",
  // Chauds
  "cafe-court": "/images/boissons/chauds/cafe-expresso-court.png",
  "cafe-long": "/images/boissons/chauds/cafe-expresso-long.png",
  "cafe-lait": "/images/boissons/chauds/cafe-expresso-lait.png",
  "the-vert": "/images/boissons/chauds/the-vert.png",
  "chocolat-chaud": "/images/boissons/chauds/chocolat-chaud.png",
  "ataya": "/images/boissons/chauds/ataya.png",
};

// Helper to resolve image URL for any menu item
const getItemImage = (item: MenuItem): string => {
  if (itemImageMap[item.id]) {
    return itemImageMap[item.id];
  }

  // Fallbacks based on category/ID prefixes
  if (item.id.includes("pizza")) return "/images/pizzas/pizza-reine.png";
  if (item.id.includes("burger") || item.id.includes("chawarma") || item.id.includes("chicken") || item.id.includes("poulet")) return "/images/fast-food/chicken-pass-4.png";
  if (item.id.includes("salade")) return "/images/salades/salade-cesar1.png";
  if (item.id.includes("brunch")) return "/images/brunch/brunch-solo.jpg";

  if (item.id.includes("mojito") || item.id.includes("cocktail") || item.id.includes("jus") || item.id.includes("orange") || item.id.includes("citron")) return "/images/boissons/jus-cocktails/mojitho-classique.png";
  if (item.id.includes("shake")) return "/images/boissons/mil-shakes/lait-banane.png";
  if (item.id.includes("smoothie")) return "/images/boissons/smoothies/fraise-mangue-banane.png";
  if (item.id.includes("detox")) return "/images/boissons/detox/jus-concombre.png";
  if (item.id.includes("ataya") || item.id.includes("cafe") || item.id.includes("the")) return "/images/boissons/chauds/ataya.png";

  return "/images/plats-senegalais/yassa-poulet.png"; // general fallback
};

export default function FullMenu({ onAddToCart, onOrderClick }: FullMenuProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // FOOD Section tab & index states
  const activeFoodTab = searchParams.get("tab") || "plats-senegalais";
  const [foodPairIndex, setFoodPairIndex] = useState(0);

  // DRINK Section tab & index states
  const [activeDrinkTab, setActiveDrinkTab] = useState("cocktails");
  const [drinkPairIndex, setDrinkPairIndex] = useState(0);

  // Food Categories
  const foodCategories = [
    { id: "plats-senegalais", name: "Sénégalais", icon: "/images/plats-senegalais/tiebou-diene.png", color: "#083e5b" },
    { id: "fast-food", name: "Fast Food", icon: "/images/fast-food/chicken-pass-4.png", color: "#083e5b" },
    { id: "pizzas", name: "Pizzas", icon: "/images/pizzas/pizza-reine.png", color: "#083e5b" },
    { id: "salades", name: "Salades", icon: "/images/salades/salade-cesar1.png", color: "#083e5b" },
    { id: "brunch", name: "Brunchs", icon: "/images/brunch/brunch-solo.jpg", color: "#083e5b" },
  ];

  // Drink Categories
  const drinkCategories = [
    { id: "cocktails", name: "Jus Cocktail", icon: "/images/boissons/jus-cocktails/mojitho-classique.png", color: "#083e5b" },
    { id: "milk-shakes", name: "Milk-Shakes", icon: "/images/boissons/mil-shakes/exotique.png", color: "#083e5b" },
    { id: "smoothies", name: "Smoothies", icon: "/images/boissons/smoothies/fraise-mangue-banane.png", color: "#083e5b" },
    { id: "detox", name: "Détox", icon: "/images/boissons/detox/jus-concombre.png", color: "#083e5b" },
    { id: "jus-locaux", name: "Jus Locaux", icon: "/images/boissons/jus-locaux/bisap-rouge.png", color: "#083e5b" },
    { id: "boissons-chaudes", name: "Chauds", icon: "/images/boissons/chauds/ataya.png", color: "#083e5b" },
  ];

  // Resolve active items for Food
  const activeFoodCategory = menuData.find((cat) => cat.id === activeFoodTab) || menuData[0];
  const activeFoodItems = activeFoodCategory?.items || [];

  // Generate pairs for Food
  const foodPairs = React.useMemo(() => {
    if (activeFoodItems.length === 0) return [];
    const res: [MenuItem, MenuItem][] = [];
    for (let i = 0; i < activeFoodItems.length; i += 2) {
      const left = activeFoodItems[i];
      const right = activeFoodItems[i + 1] || activeFoodItems[0];
      res.push([left, right]);
    }
    return res;
  }, [activeFoodItems]);

  // Resolve active items for Drinks (Bar)
  const activeDrinkCategory = menuData.find((cat) => cat.id === activeDrinkTab) || menuData.find((cat) => cat.id === "cocktails");
  const activeDrinkItems = activeDrinkCategory?.items || [];

  // Generate pairs for Drinks
  const drinkPairs = React.useMemo(() => {
    if (activeDrinkItems.length === 0) return [];
    const res: [MenuItem, MenuItem][] = [];
    for (let i = 0; i < activeDrinkItems.length; i += 2) {
      const left = activeDrinkItems[i];
      const right = activeDrinkItems[i + 1] || activeDrinkItems[0];
      res.push([left, right]);
    }
    return res;
  }, [activeDrinkItems]);

  // Reset indices on category changes
  useEffect(() => {
    setFoodPairIndex(0);
  }, [activeFoodTab]);

  useEffect(() => {
    setDrinkPairIndex(0);
  }, [activeDrinkTab]);

  const handleFoodTabChange = (tabId: string) => {
    router.push(`/?tab=${tabId}`);
  };

  const handleDrinkTabChange = (tabId: string) => {
    setActiveDrinkTab(tabId);
  };

  // Helper for layout: Stacked Titles
  const formatStackedTitle = (name: string) => {
    const parts = name.split(" ");
    if (parts.length <= 1) return <>{name}</>;
    const mid = Math.ceil(parts.length / 2);
    const firstHalf = parts.slice(0, mid).join(" ");
    const secondHalf = parts.slice(mid).join(" ");
    return (
      <>
        {firstHalf}
        <br />
        {secondHalf}
      </>
    );
  };

  // Helper for pagination numbers: "01 02 03..."
  const renderNumbersPagination = (count: number, currentIdx: number, setIdx: (idx: number) => void) => {
    if (count <= 1) return null;
    return (
      <div className="fbx-numbers-pagination" style={{ marginTop: "40px" }}>
        {Array.from({ length: count }).map((_, idx) => {
          const isActive = idx === currentIdx;
          return (
            <button
              key={idx}
              type="button"
              className={`fbx-number-dot ${isActive ? "active" : ""}`}
              onClick={() => setIdx(idx)}
            >
              {String(idx + 1).padStart(2, "0")}
            </button>
          );
        })}
      </div>
    );
  };

  const currentFoodPair = foodPairs[foodPairIndex] || [null, null];
  const leftFoodItem = currentFoodPair[0];
  const rightFoodItem = currentFoodPair[1];

  const currentDrinkPair = drinkPairs[drinkPairIndex] || [null, null];
  const leftDrinkItem = currentDrinkPair[0];
  const rightDrinkItem = currentDrinkPair[1];

  return (
    <div className="fbx-menu-wrapper-v2">

      {/* ==========================================
         SECTION 1: MENU (FOOD)
         ========================================== */}
      <section className="fbx-menu-section" style={{ marginBottom: "120px" }}>

        {/* MENU Title Header */}
        <div className="fbx-menu-main-header">
          <div className="fbx-header-line" />
          <h1 className="fbx-menu-main-title font-display">MENU</h1>
          <div className="fbx-header-line" />
        </div>

        {/* Circular Category Tabs */}
        <div className="fbx-circular-tabs-container">
          {foodCategories.map((cat) => {
            const isActive = activeFoodTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleFoodTabChange(cat.id)}
                className={`fbx-circular-tab-btn ${isActive ? "active" : ""}`}
                style={{ "--tab-color": cat.color } as React.CSSProperties}
              >
                <div className="fbx-circular-tab-img-wrap">
                  <img src={cat.icon} alt={cat.name} className="fbx-circular-tab-img" />
                </div>
                <span className="fbx-circular-tab-label">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Split Plate Carousel */}
        {leftFoodItem && rightFoodItem && (
          <>
            <div className="fbx-split-menu-layout fbx-desktop-only">
              {/* LEFT SIDE DETAILS */}
              <div className="fbx-side-details fbx-side-details-left">
                <button
                  type="button"
                  className="fbx-custom-nav-btn fbx-custom-nav-btn-left"
                  onClick={() => setFoodPairIndex((prev) => (prev - 1 + foodPairs.length) % foodPairs.length)}
                  aria-label="Plat précédent"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12h11M5 12c0-1.66 1.79-3 4-3v6c-2.21 0-4-1.34-4-3z" />
                  </svg>
                </button>

                <h2 className="fbx-split-item-name font-display">
                  {formatStackedTitle(leftFoodItem.name)}
                </h2>

                {leftFoodItem.description && (
                  <p className="fbx-split-item-desc">{leftFoodItem.description}</p>
                )}

                <div className="fbx-split-item-price">
                  {leftFoodItem.price.toLocaleString("fr-FR")} FCFA
                </div>
              </div>

              {/* CENTER PLATES */}
              <div className="fbx-split-plate-wrapper">
                <div className="fbx-full-plate-outer fbx-full-plate-outer-left">
                  <div className="fbx-full-plate">
                    <img
                      src={getItemImage(leftFoodItem)}
                      alt={leftFoodItem.name}
                      className={`fbx-full-plate-img ${leftFoodItem.id.includes("brunch") ? "fbx-brunch-img" : ""}`}
                    />
                  </div>
                </div>

                <div className="fbx-full-plate-outer fbx-full-plate-outer-right">
                  <div className="fbx-full-plate">
                    <img
                      src={getItemImage(rightFoodItem)}
                      alt={rightFoodItem.name}
                      className={`fbx-full-plate-img ${rightFoodItem.id.includes("brunch") ? "fbx-brunch-img" : ""}`}
                    />
                  </div>
                </div>

                {/* Hover buttons — outside rotated plates, perfectly straight */}
                <button type="button" className="fbx-hover-order-btn fbx-hover-order-btn-left" onClick={() => onAddToCart(leftFoodItem)}>
                  Commander
                </button>
                <button type="button" className="fbx-hover-order-btn fbx-hover-order-btn-right" onClick={() => onAddToCart(rightFoodItem)}>
                  Commander
                </button>
              </div>

              {/* RIGHT SIDE DETAILS */}
              <div className="fbx-side-details fbx-side-details-right">
                <button
                  type="button"
                  className="fbx-custom-nav-btn fbx-custom-nav-btn-right"
                  onClick={() => setFoodPairIndex((prev) => (prev + 1) % foodPairs.length)}
                  aria-label="Plat suivant"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12h11M15 9v6M15 9h4M15 11h5M15 13h5M15 15h4" />
                  </svg>
                </button>

                <h2 className="fbx-split-item-name font-display">
                  {formatStackedTitle(rightFoodItem.name)}
                </h2>

                {rightFoodItem.description && (
                  <p className="fbx-split-item-desc">{rightFoodItem.description}</p>
                )}

                <div className="fbx-split-item-price">
                  {rightFoodItem.price.toLocaleString("fr-FR")} FCFA
                </div>
              </div>
            </div>

            {/* MOBILE LAYOUT */}
            <div className="fbx-mobile-only fbx-mobile-menu-layout">
              {/* Stacked plates */}
              <div className="fbx-mobile-stacked-items">
                {/* LEFT ITEM */}
                <div className="fbx-mobile-item-card">
                  <div className="fbx-mobile-item-img-wrap">
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn left"
                      onClick={() => setFoodPairIndex((prev) => (prev - 1 + foodPairs.length) % foodPairs.length)}
                      aria-label="Plat précédent"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <img
                      src={getItemImage(leftFoodItem)}
                      alt={leftFoodItem.name}
                      className={`fbx-mobile-item-img ${leftFoodItem.id.includes("brunch") ? "fbx-brunch-img" : ""}`}
                    />
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn right"
                      onClick={() => setFoodPairIndex((prev) => (prev + 1) % foodPairs.length)}
                      aria-label="Plat suivant"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                  <div className="fbx-mobile-item-details">
                    <h3 className="fbx-mobile-item-name font-display">{leftFoodItem.name}</h3>
                    {leftFoodItem.description && <p className="fbx-mobile-item-desc">{leftFoodItem.description}</p>}
                    <div className="fbx-mobile-item-price">{leftFoodItem.price.toLocaleString("fr-FR")} FCFA</div>
                    <button type="button" className="fbx-mobile-order-btn" onClick={() => onAddToCart(leftFoodItem)}>
                      Commander
                    </button>
                  </div>
                </div>

                <div className="fbx-mobile-item-divider" />

                {/* RIGHT ITEM */}
                <div className="fbx-mobile-item-card">
                  <div className="fbx-mobile-item-img-wrap">
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn left"
                      onClick={() => setFoodPairIndex((prev) => (prev - 1 + foodPairs.length) % foodPairs.length)}
                      aria-label="Plat précédent"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <img
                      src={getItemImage(rightFoodItem)}
                      alt={rightFoodItem.name}
                      className={`fbx-mobile-item-img ${rightFoodItem.id.includes("brunch") ? "fbx-brunch-img" : ""}`}
                    />
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn right"
                      onClick={() => setFoodPairIndex((prev) => (prev + 1) % foodPairs.length)}
                      aria-label="Plat suivant"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                  <div className="fbx-mobile-item-details">
                    <h3 className="fbx-mobile-item-name font-display">{rightFoodItem.name}</h3>
                    {rightFoodItem.description && <p className="fbx-mobile-item-desc">{rightFoodItem.description}</p>}
                    <div className="fbx-mobile-item-price">{rightFoodItem.price.toLocaleString("fr-FR")} FCFA</div>
                    <button type="button" className="fbx-mobile-order-btn" onClick={() => onAddToCart(rightFoodItem)}>
                      Commander
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Numbers Pagination (at the bottom of texts) */}
            {renderNumbersPagination(foodPairs.length, foodPairIndex, setFoodPairIndex)}
          </>
        )}
      </section>

      {/* ==========================================
         SECTION 2: BAR (DRINKS)
         ========================================== */}
      <section className="fbx-bar-section" style={{ marginBottom: "120px" }}>

        {/* BAR Title Header */}
        <div className="fbx-menu-main-header">
          <div className="fbx-header-line" />
          <h1 className="fbx-menu-main-title font-display">BAR</h1>
          <div className="fbx-header-line" />
        </div>

        {/* Circular Category Tabs for Bar */}
        <div className="fbx-circular-tabs-container">
          {drinkCategories.map((cat) => {
            const isActive = activeDrinkTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleDrinkTabChange(cat.id)}
                className={`fbx-circular-tab-btn ${isActive ? "active" : ""}`}
                style={{ "--tab-color": cat.color } as React.CSSProperties}
              >
                <div className="fbx-circular-tab-img-wrap">
                  <img src={cat.icon} alt={cat.name} className="fbx-circular-tab-img" />
                </div>
                <span className="fbx-circular-tab-label">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Side-by-Side Tall Glasses Carousel */}
        {leftDrinkItem && rightDrinkItem && (
          <>
            <div className="fbx-split-menu-layout fbx-desktop-only">
              {/* LEFT SIDE DETAILS */}
              <div className="fbx-side-details fbx-side-details-left">
                <button
                  type="button"
                  className="fbx-custom-nav-btn fbx-custom-nav-btn-left"
                  onClick={() => setDrinkPairIndex((prev) => (prev - 1 + drinkPairs.length) % drinkPairs.length)}
                  aria-label="Boisson précédente"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12h11M5 12c0-1.66 1.79-3 4-3v6c-2.21 0-4-1.34-4-3z" />
                  </svg>
                </button>

                <h2 className="fbx-split-item-name font-display">
                  {formatStackedTitle(leftDrinkItem.name)}
                </h2>

                {leftDrinkItem.description && (
                  <p className="fbx-split-item-desc">{leftDrinkItem.description}</p>
                )}

                <div className="fbx-split-item-price">
                  {leftDrinkItem.price.toLocaleString("fr-FR")} FCFA
                </div>
              </div>

              {/* CENTER GLASSES */}
              <div className="fbx-split-glasses-wrapper">
                <div className="fbx-glass-outer fbx-glass-outer-left">
                  <img src={getItemImage(leftDrinkItem)} alt={leftDrinkItem.name} className="fbx-glass-img" />
                  <button type="button" className="fbx-hover-order-btn fbx-hover-order-btn-glass" onClick={() => onAddToCart(leftDrinkItem)}>
                    Commander
                  </button>
                </div>

                <div className="fbx-glass-outer fbx-glass-outer-right">
                  <img src={getItemImage(rightDrinkItem)} alt={rightDrinkItem.name} className="fbx-glass-img" />
                  <button type="button" className="fbx-hover-order-btn fbx-hover-order-btn-glass" onClick={() => onAddToCart(rightDrinkItem)}>
                    Commander
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE DETAILS */}
              <div className="fbx-side-details fbx-side-details-right">
                <button
                  type="button"
                  className="fbx-custom-nav-btn fbx-custom-nav-btn-right"
                  onClick={() => setDrinkPairIndex((prev) => (prev + 1) % drinkPairs.length)}
                  aria-label="Boisson suivante"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12h11M15 9v6M15 9h4M15 11h5M15 13h5M15 15h4" />
                  </svg>
                </button>

                <h2 className="fbx-split-item-name font-display">
                  {formatStackedTitle(rightDrinkItem.name)}
                </h2>

                {rightDrinkItem.description && (
                  <p className="fbx-split-item-desc">{rightDrinkItem.description}</p>
                )}

                <div className="fbx-split-item-price">
                  {rightDrinkItem.price.toLocaleString("fr-FR")} FCFA
                </div>
              </div>
            </div>

            {/* MOBILE LAYOUT */}
            <div className="fbx-mobile-only fbx-mobile-menu-layout">
              {/* Stacked glasses */}
              <div className="fbx-mobile-stacked-items">
                {/* LEFT ITEM */}
                <div className="fbx-mobile-item-card">
                  <div className="fbx-mobile-item-img-wrap fbx-mobile-item-glass-wrap">
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn left"
                      onClick={() => setDrinkPairIndex((prev) => (prev - 1 + drinkPairs.length) % drinkPairs.length)}
                      aria-label="Boisson précédente"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <img src={getItemImage(leftDrinkItem)} alt={leftDrinkItem.name} className="fbx-mobile-item-img fbx-mobile-glass-img" />
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn right"
                      onClick={() => setDrinkPairIndex((prev) => (prev + 1) % drinkPairs.length)}
                      aria-label="Boisson suivante"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                  <div className="fbx-mobile-item-details">
                    <h3 className="fbx-mobile-item-name font-display">{leftDrinkItem.name}</h3>
                    {leftDrinkItem.description && <p className="fbx-mobile-item-desc">{leftDrinkItem.description}</p>}
                    <div className="fbx-mobile-item-price">{leftDrinkItem.price.toLocaleString("fr-FR")} FCFA</div>
                    <button type="button" className="fbx-mobile-order-btn" onClick={() => onAddToCart(leftDrinkItem)}>
                      Commander
                    </button>
                  </div>
                </div>

                <div className="fbx-mobile-item-divider" />

                {/* RIGHT ITEM */}
                <div className="fbx-mobile-item-card">
                  <div className="fbx-mobile-item-img-wrap fbx-mobile-item-glass-wrap">
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn left"
                      onClick={() => setDrinkPairIndex((prev) => (prev - 1 + drinkPairs.length) % drinkPairs.length)}
                      aria-label="Boisson précédente"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <img src={getItemImage(rightDrinkItem)} alt={rightDrinkItem.name} className="fbx-mobile-item-img fbx-mobile-glass-img" />
                    <button
                      type="button"
                      className="fbx-mobile-img-nav-btn right"
                      onClick={() => setDrinkPairIndex((prev) => (prev + 1) % drinkPairs.length)}
                      aria-label="Boisson suivante"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                  <div className="fbx-mobile-item-details">
                    <h3 className="fbx-mobile-item-name font-display">{rightDrinkItem.name}</h3>
                    {rightDrinkItem.description && <p className="fbx-mobile-item-desc">{rightDrinkItem.description}</p>}
                    <div className="fbx-mobile-item-price">{rightDrinkItem.price.toLocaleString("fr-FR")} FCFA</div>
                    <button type="button" className="fbx-mobile-order-btn" onClick={() => onAddToCart(rightDrinkItem)}>
                      Commander
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Numbers Pagination (at the bottom of texts) */}
            {renderNumbersPagination(drinkPairs.length, drinkPairIndex, setDrinkPairIndex)}
          </>
        )}
      </section>

    </div>
  );
}
