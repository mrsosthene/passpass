"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { menuData, MenuItem } from "@/data/menu";

interface FullMenuProps {
  onAddToCart: (item: MenuItem) => void;
  onOrderClick: () => void;
}

// Map specific menu item IDs to high-quality localized images
const itemImageMap: Record<string, string> = {
  // Plats Sénégalais
  "tiebou-diene": "/tiebou-diene.png",
  "yassa-poulet": "/yassa-poulet.png",
  "yassa-poisson": "/yassa-poisson.png",
  "c-bon": "/c-bon.png",
  "dakhine": "/dakhine.png",
  "mborokhe": "/mborokhe.png",
  "soupe-kandia": "/soupe-kandia.png",
  "paella": "/paella-senegalaise.png",
  // Fast Food
  "chicken-pass-4": "/chicken-pass-4.png",
  "big-pass-pass": "/big-pass-pass.png",
  "prestige-big-pass": "/prestige-big-pass.png",
  "chicken-burger-double": "/chicken-burger-double.png",
  "big-chawarma": "/big-chawarma.png",
  "cuisse-poulet": "/cuisse-poulet.png",
  "aile-poulet": "/aile-poulet.png",
  "dos-poulet": "/dos-poulet.png",
  // Salades
  "salade-cesar": "/salade-cesar.png",
  "salade-nicoise": "/salade-nicoise.png",
  "salade-composee": "/salade-composee.png",
  "salade-vegetarienne": "/salade-vegetarienne.png",
  "salade-vegetale": "/salade-vegetarienne.png",
  "salade-mixe": "/salade-composee.png",
  "salade-exotique-crevette": "/salade-nicoise.png",
  "salade-cocktail-mer": "/salade-nicoise.png",
  "salade-pecheurs": "/salade-cesar.png",
  // Pizzas
  "pizza-reine": "/pizza-reine.png",
  "pizza-fruits-de-mer": "/pizza-fruits-de-mer.png",
  "pizza-exotique-poulet": "/pizza-exotique-poulet.png",
  "pizza-margherita": "/pizza-margherita.png",
  "pizza-orientale": "/pizza-orientale.png",
  // Boissons (Explicit Overrides)
  "mojito-classique": "/cocktail-mojito.png",
  "ataya": "/ataya-tea.png",
};

// Helper to resolve high-quality image URL for any menu item
const getItemImage = (item: MenuItem, categoryId: string): string => {
  if (itemImageMap[item.id]) {
    return itemImageMap[item.id];
  }

  // Fallback category-based images for drinks
  if (categoryId === "cocktails") {
    return "/cocktail-mojito.png";
  }
  if (categoryId === "milk-shakes") {
    return "/milkshake.png";
  }
  if (categoryId === "smoothies") {
    return "/smoothie-fruits.png";
  }
  if (categoryId === "detox") {
    return "/detox-jus.png";
  }
  if (categoryId === "jus-locaux") {
    if (item.id.includes("bouye")) {
      return "/jus-bouye.png";
    }
    if (item.id.includes("bissap")) {
      return "/jus-bissap.png";
    }
    return "/jus-bissap.png"; // default for other local juices
  }
  if (categoryId === "boissons-chaudes") {
    if (item.id === "ataya") {
      return "/ataya-tea.png";
    }
    return "/tea-glass.png"; // default for other hot drinks
  }

  return "";
};

export default function FullMenu({ onAddToCart, onOrderClick }: FullMenuProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read tab parameter from URL, defaulting to 'plats-senegalais'
  const activeTab = searchParams.get("tab") || "plats-senegalais";

  // Local state for active beverage category
  const [activeDrinkSubtab, setActiveDrinkSubtab] = useState("cocktails");

  // Synchronize drink sub-tab if direct navigation happens to a drink sub-category
  useEffect(() => {
    const sub = searchParams.get("sub");
    if (sub) {
      setActiveDrinkSubtab(sub);
    }
  }, [searchParams]);

  // Top-level categories
  const mainCategories = [
    { id: "plats-senegalais", name: "Plats Sénégalais" },
    { id: "pizzas", name: "Pizzas" },
    { id: "fast-food", name: "Fast Food" },
    { id: "salades", name: "Salades" },
    { id: "brunch", name: "Brunchs" },
    { id: "boissons", name: "Boissons" },
  ];

  // Beverage sub-categories
  const drinkCategories = [
    { id: "cocktails", name: "Cocktails" },
    { id: "milk-shakes", name: "Milk-Shakes" },
    { id: "smoothies", name: "Smoothies" },
    { id: "detox", name: "Détox" },
    { id: "jus-locaux", name: "Jus Locaux" },
    { id: "boissons-chaudes", name: "Chauds" },
  ];

  // Helper to switch main tabs via URL router
  const handleTabChange = (tabId: string) => {
    if (tabId === "boissons") {
      router.push(`/menu?tab=boissons&sub=${activeDrinkSubtab}`);
    } else {
      router.push(`/menu?tab=${tabId}`);
    }
  };

  // Helper to switch drink sub-tabs via URL router
  const handleDrinkSubtabChange = (subtabId: string) => {
    setActiveDrinkSubtab(subtabId);
    router.push(`/menu?tab=boissons&sub=${subtabId}`);
  };

  // Determine current category data to display
  const currentCategory = menuData.find((cat) => {
    if (activeTab === "boissons") {
      return cat.id === activeDrinkSubtab;
    }
    return cat.id === activeTab;
  });

  const isBoissons = activeTab === "boissons";

  return (
    <div style={styles.menuContainer}>
      {/* Header */}
      <div style={styles.sectionHeading}>
        <h1 className="font-display" style={styles.secTitle}>
          Notre Carte Complète
        </h1>
        <span style={styles.preTitle}>Découvrez l'authenticité de nos saveurs</span>
        <div style={styles.titleDivider} />
      </div>

      {/* Main Tabs */}
      <div style={styles.tabsContainer}>
        {mainCategories.map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleTabChange(cat.id)}
              style={{
                ...styles.tabBtn,
                ...(isActive ? styles.activeTabBtn : {}),
              }}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Subtabs for Drinks */}
      {isBoissons && (
        <div style={styles.subtabsContainer}>
          {drinkCategories.map((sub) => {
            const isActive = activeDrinkSubtab === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => handleDrinkSubtabChange(sub.id)}
                style={{
                  ...styles.subtabBtn,
                  ...(isActive ? styles.activeSubtabBtn : {}),
                }}
              >
                {sub.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Content Section */}
      {currentCategory ? (
        <div style={styles.contentArea}>
          {!isBoissons ? (
            /* Grid of Cards for Food & Brunch */
            <div style={styles.grid}>
              {currentCategory.items.map((item) => {
                const cardImg = getItemImage(item, currentCategory.id);
                return (
                  <div key={item.id} className="menu-detail-card" style={styles.card}>
                    {cardImg && (
                      <div
                        style={{
                          ...styles.cardImgHeader,
                          backgroundImage: `url('${cardImg}')`,
                        }}
                      />
                    )}
                    <div style={styles.cardBody}>
                      <div style={styles.cardTitleRow}>
                        <h3 style={styles.cardTitle}>{item.name}</h3>
                        {item.pieces && (
                          <span style={styles.cardPiecesBadge}>{item.pieces} Pcs</span>
                        )}
                      </div>

                      {item.description && (
                        <p style={styles.cardDescription}>{item.description}</p>
                      )}

                      {/* Details for Brunches */}
                      {item.details && item.details.length > 0 && (
                        <ul style={styles.detailsList}>
                          {item.details.map((detail, idx) => (
                            <li key={idx} style={styles.detailsItem}>
                              <span style={styles.checkIcon}>✓</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div style={styles.cardFooter}>
                        <div style={styles.priceTag}>
                          {item.price.toLocaleString("fr-FR")} F CFA
                        </div>
                        <div style={styles.btnGroup}>
                          <button
                            className="gold-btn gold-btn-solid"
                            onClick={onOrderClick}
                            style={styles.cardBtn}
                          >
                            Commander
                          </button>
                          <button
                            className="gold-btn"
                            onClick={() => onAddToCart(item)}
                            style={styles.cardBtn}
                          >
                            + Panier
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Dotted Double Column Drink List with Images */
            <div style={styles.drinksContainer}>
              {currentCategory.items.map((item) => {
                const imgUrl = getItemImage(item, currentCategory.id);
                return (
                  <div key={item.id} className="drink-item-row">
                    {imgUrl && (
                      <div className="drink-image-wrapper">
                        <img
                          src={imgUrl}
                          alt={item.name}
                          className="drink-thumbnail-img"
                        />
                      </div>
                    )}
                    <div style={styles.drinkInfo}>
                      <span className="drink-name-text" style={styles.drinkName}>
                        {item.name}
                      </span>
                      {item.description && (
                        <span style={styles.drinkDesc}>{item.description}</span>
                      )}
                    </div>
                    <div style={styles.drinkLeader} />
                    <div style={styles.drinkPriceGroup}>
                      <span style={styles.drinkPrice}>
                        {item.price.toLocaleString("fr-FR")} F
                      </span>
                      <button
                        onClick={() => onAddToCart(item)}
                        style={styles.addDrinkBtn}
                        className="drink-add-btn"
                        title="Ajouter au panier"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div style={styles.noData}>Aucun produit trouvé dans cette catégorie.</div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  menuContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "120px 24px 80px 24px",
    position: "relative",
    zIndex: 2,
  },
  sectionHeading: {
    textAlign: "center",
    marginBottom: "40px",
  },
  preTitle: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: "#083E5B",
    opacity: 0.8,
    fontWeight: "500",
    marginTop: "8px",
    display: "block",
  },
  secTitle: {
    fontSize: "3.6rem",
    color: "#083E5B",
    lineHeight: "1.1",
  },
  titleDivider: {
    width: "60px",
    height: "2px",
    background: "#083E5B",
    margin: "16px auto 0 auto",
  },
  tabsContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "24px",
  },
  tabBtn: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.9rem",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    padding: "12px 24px",
    background: "rgba(255, 255, 255, 0.1)",
    border: "1px solid rgba(8, 62, 91, 0.35)",
    color: "#083E5B",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  activeTabBtn: {
    background: "#083E5B",
    border: "1px solid #083E5B",
    color: "#FFFFFF",
    boxShadow: "0 6px 20px rgba(8, 62, 91, 0.3)",
  },
  subtabsContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "36px",
    padding: "8px",
    background: "rgba(255, 255, 255, 0.01)",
    border: "1px solid rgba(255, 255, 255, 0.04)",
    borderRadius: "10px",
    maxWidth: "800px",
    margin: "0 auto 36px auto",
  },
  subtabBtn: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.8rem",
    fontWeight: "500",
    padding: "8px 16px",
    background: "transparent",
    border: "1px solid transparent",
    color: "#083E5B",
    opacity: 0.85,
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.25s ease",
  },
  activeSubtabBtn: {
    border: "1px solid rgba(8, 62, 91, 0.4)",
    color: "#083E5B",
    background: "rgba(8, 62, 91, 0.08)",
  },
  contentArea: {
    marginTop: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
    gap: "30px",
  },
  card: {
    background: "rgba(10, 10, 12, 0.65)",
    border: "1px solid rgba(197, 168, 128, 0.15)",
    borderRadius: "0px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    backdropFilter: "blur(12px)",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
    transition: "all 0.3s ease",
  },
  cardImgHeader: {
    height: "180px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderBottom: "1px solid rgba(197, 168, 128, 0.15)",
  },
  cardBody: {
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  cardTitleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "12px",
  },
  cardTitle: {
    fontFamily: "var(--font-sans)",
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#fff",
  },
  cardPiecesBadge: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.72rem",
    fontWeight: "600",
    color: "var(--gold)",
    background: "rgba(197, 168, 128, 0.12)",
    border: "1px solid rgba(197, 168, 128, 0.25)",
    padding: "3px 8px",
    borderRadius: "4px",
    textTransform: "uppercase",
  },
  cardDescription: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.88rem",
    color: "var(--text-muted)",
    lineHeight: "1.5",
    fontWeight: "300",
    marginBottom: "20px",
  },
  detailsList: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 24px 0",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  detailsItem: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    color: "var(--text-muted)",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: "300",
  },
  checkIcon: {
    color: "var(--gold)",
    fontWeight: "700",
  },
  cardFooter: {
    marginTop: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  priceTag: {
    fontFamily: "var(--font-sans)",
    fontSize: "1.15rem",
    fontWeight: "700",
    color: "var(--gold-bright)",
  },
  btnGroup: {
    display: "flex",
    gap: "10px",
    width: "100%",
  },
  cardBtn: {
    flex: 1,
    padding: "10px 14px",
    fontSize: "0.75rem",
  },
  drinksContainer: {
    maxWidth: "960px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr))",
    columnGap: "48px",
    rowGap: "20px",
    padding: "24px",
    background: "rgba(10, 10, 12, 0.5)",
    border: "1px solid rgba(197, 168, 128, 0.1)",
    borderRadius: "0px",
    backdropFilter: "blur(8px)",
  },
  drinkRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px dashed rgba(255, 255, 255, 0.05)",
  },
  drinkInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    flex: "0 1 auto",
  },
  drinkName: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    fontWeight: "500",
    color: "#fff",
  },
  drinkDesc: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.78rem",
    color: "var(--text-muted)",
    fontWeight: "300",
  },
  drinkLeader: {
    flex: "1 1 auto",
    borderBottom: "1px dotted rgba(197, 168, 128, 0.2)",
    margin: "0 12px",
    alignSelf: "flex-end",
    marginBottom: "5px",
  },
  drinkPriceGroup: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flex: "0 0 auto",
  },
  drinkPrice: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "var(--gold-bright)",
  },
  addDrinkBtn: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: "transparent",
    border: "1px solid var(--gold-border)",
    color: "var(--gold)",
    fontSize: "0.95rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
    padding: 0,
    lineHeight: 1,
  },
  noData: {
    textAlign: "center",
    fontFamily: "var(--font-sans)",
    color: "var(--text-muted)",
    padding: "40px",
  },
};
