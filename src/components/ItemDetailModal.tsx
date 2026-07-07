"use client";

import React, { useState, useEffect } from "react";
import { MenuItem, getItemImage } from "@/data/menu";

interface ItemDetailModalProps {
  isOpen: boolean;
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem & { customDetails?: string; image?: string; quantity: number; price: number }) => void;
}

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      position: "absolute",
      right: "18px",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: "var(--gold-bright)",
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function ItemDetailModal({ isOpen, item, onClose, onConfirm }: ItemDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSide, setSelectedSide] = useState("");
  const [selectedSauce, setSelectedSauce] = useState("");
  const [selectedDrink, setSelectedDrink] = useState("");
  const [selectedSize, setSelectedSize] = useState("Moyenne");
  const [selectedSugar, setSelectedSugar] = useState("Normal");
  const [selectedIce, setSelectedIce] = useState("Avec glaçons");
  const [extraToppings, setExtraToppings] = useState<string[]>([]);
  const [specialNotes, setSpecialNotes] = useState("");

  // Reset states when modal opens/closes or item changes
  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedSide("");
      setSelectedSauce("");
      setSelectedDrink("");
      setSelectedSize("Moyenne");
      setSelectedSugar("Normal");
      setSelectedIce("Avec glaçons");
      setExtraToppings([]);
      setSpecialNotes("");

      // Set default options based on category/type
      if (isSenegaleseOrFastFood(item.id)) {
        setSelectedSide("Riz blanc");
        setSelectedSauce("Sauce oignons Yassa");
      } else if (isPizza(item.id)) {
        setSelectedSize("Moyenne");
      }
    }
  }, [item]);

  if (!isOpen || !item) return null;

  const imagePath = getItemImage(item.id);

  // Helper check functions
  function isSenegaleseOrFastFood(id: string) {
    return (
      id.includes("tiebou") ||
      id.includes("yassa") ||
      id.includes("chicken") ||
      id.includes("burger") ||
      id.includes("chawarma") ||
      id.includes("c-bon") ||
      id.includes("cuisse") ||
      id.includes("aile") ||
      id.includes("dos") ||
      id.includes("mborokhe") ||
      id.includes("dakhine") ||
      id.includes("soupe-kandia") ||
      id.includes("paella") ||
      id.includes("dibi")
    );
  }

  // Check if item is pizza
  function isPizza(id: string) {
    return id.includes("pizza");
  }

  // Check if item is drink
  function isDrink(id: string) {
    return (
      id.includes("citron") ||
      id.includes("jus") ||
      id.includes("mojito") ||
      id.includes("diablo") ||
      id.includes("shake") ||
      id.includes("smoothie") ||
      id.includes("detox") ||
      id.includes("bissap") ||
      id.includes("bouye") ||
      id.includes("ditakh") ||
      id.includes("madd") ||
      id.includes("sirop") ||
      id.includes("expresso") ||
      id.includes("cafe") ||
      id.includes("the") ||
      id.includes("ataya") ||
      id.includes("chocolat")
    );
  }

  // Check if item is brunch
  function isBrunch(id: string) {
    return id.includes("brunch");
  }

  // Calculate extra costs
  let extraCost = 0;
  if (isPizza(item.id) && selectedSize === "Grande") {
    extraCost += 2000;
  }
  extraToppings.forEach((topping) => {
    if (topping === "Double Fromage") extraCost += 1000;
    if (topping === "Champignons") extraCost += 800;
    if (topping === "Poulet Supplément") extraCost += 1500;
  });

  const finalUnitPrice = item.price + extraCost;
  const totalPrice = finalUnitPrice * quantity;

  const handleConfirmClick = () => {
    // Construct custom details string
    const detailsArray: string[] = [];

    if (isPizza(item.id)) {
      detailsArray.push(`Taille: ${selectedSize}`);
      if (extraToppings.length > 0) {
        detailsArray.push(`Suppléments: ${extraToppings.join(", ")}`);
      }
    } else if (isSenegaleseOrFastFood(item.id)) {
      if (selectedSide) detailsArray.push(`Accompagnement: ${selectedSide}`);
      if (selectedSauce) detailsArray.push(`Sauce: ${selectedSauce}`);
    } else if (isDrink(item.id)) {
      detailsArray.push(`Sucre: ${selectedSugar}`);
      detailsArray.push(`Glaçons: ${selectedIce}`);
    } else if (isBrunch(item.id)) {
      if (selectedDrink) detailsArray.push(`Boisson: ${selectedDrink}`);
    }

    if (specialNotes.trim()) {
      detailsArray.push(`Notes: ${specialNotes.trim()}`);
    }

    const customDetails = detailsArray.length > 0 ? detailsArray.join(" | ") : undefined;

    onConfirm({
      ...item,
      price: finalUnitPrice,
      customDetails,
      image: imagePath,
      quantity,
    });

    onClose();
  };

  // Determine category name for pre-title
  let categoryName = "SPÉCIALITÉ";
  if (isPizza(item.id)) categoryName = "PIZZA ARTISANALE";
  else if (isDrink(item.id)) categoryName = "COCKTAILS & BOISSONS";
  else if (isBrunch(item.id)) categoryName = "BRUNCH SPÉCIAL";
  else if (isSenegaleseOrFastFood(item.id)) {
    if (item.id.includes("burger") || item.id.includes("chicken") || item.id.includes("chawarma")) {
      categoryName = "FAST FOOD";
    } else {
      categoryName = "PLAT SÉNÉGALAIS";
    }
  }

  const hasCustomizations = isPizza(item.id) || isSenegaleseOrFastFood(item.id) || isDrink(item.id) || isBrunch(item.id);

  return (
    <div style={styles.overlay} className="detail-modal-overlay" onClick={onClose}>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalScaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        .detail-modal-overlay {
          animation: modalFadeIn 0.22s ease-out forwards;
        }
        .detail-modal-card {
          animation: modalScaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          background: #0c0c0e;
          border-radius: 24px;
          border: 1px solid var(--gold-border);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);
          position: relative;
          overflow: hidden;
          width: 90%;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
        }
        
        @media (min-width: 769px) {
          .detail-modal-card {
            flex-direction: row !important;
            max-width: 800px !important;
          }
          .detail-modal-left {
            flex: 1 !important;
            padding: 28px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            border-right: 1px solid rgba(255, 255, 255, 0.03) !important;
          }
          .detail-modal-right {
            flex: 1.1 !important;
            padding: 36px 36px 36px 12px !important;
            overflow-y: auto !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
          }
        }
        
        @media (max-width: 768px) {
          .detail-modal-card {
            max-height: 92vh !important;
            width: 95% !important;
            overflow-y: auto !important;
          }
          .detail-modal-left {
            width: 100% !important;
            padding: 24px 24px 0 24px !important;
          }
          .detail-modal-right {
            width: 100% !important;
            padding: 16px 24px 24px 24px !important;
          }
        }
      ` }} />

      <div className="detail-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button style={styles.closeBtn} onClick={onClose} aria-label="Fermer la fenêtre">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Left Side: Product Image Card */}
        <div className="detail-modal-left">
          <div style={styles.imageColumnWrapper}>
            <img src={imagePath} alt={item.name} style={styles.image} />
          </div>
        </div>

        {/* Right Side: Details & Config */}
        <div className="detail-modal-right">
          <div>
            <span style={styles.categoryTitle}>{categoryName}</span>
            <h3 style={styles.title} className="font-display">{item.name}</h3>
            {item.description && <p style={styles.description}>{item.description}</p>}
            <div style={styles.price}>{item.price.toLocaleString("fr-FR")} FCFA</div>
          </div>

          {/* Configuration Form */}
          <div style={styles.optionsContainer}>
            <span style={styles.optionsHeader}>Détails de commande</span>

            {/* 1. Senegal / Fast Food Option Dropdowns */}
            {isSenegaleseOrFastFood(item.id) && (
              <div style={styles.selectsGrid}>
                <div style={styles.selectWrapper}>
                  <select
                    value={selectedSide}
                    onChange={(e) => setSelectedSide(e.target.value)}
                    style={styles.selectInput}
                  >
                    {["Riz blanc", "Frites", "Aloco", "Riz rouge local", "Salade"].map((side) => (
                      <option key={side} value={side}>
                        Accompagnement : {side}
                      </option>
                    ))}
                  </select>
                  <ArrowIcon />
                </div>

                <div style={styles.selectWrapper}>
                  <select
                    value={selectedSauce}
                    onChange={(e) => setSelectedSauce(e.target.value)}
                    style={styles.selectInput}
                  >
                    {["Sauce oignons Yassa", "Sauce Verte Pass-Pass", "Sauce Pimentée", "Ketchup-Mayonnaise", "Sans sauce"].map((sauce) => (
                      <option key={sauce} value={sauce}>
                        Sauce : {sauce}
                      </option>
                    ))}
                  </select>
                  <ArrowIcon />
                </div>
              </div>
            )}

            {/* 2. Pizza Option Dropdowns */}
            {isPizza(item.id) && (
              <div style={styles.selectsGrid}>
                <div style={styles.selectWrapper}>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    style={styles.selectInput}
                  >
                    <option value="Moyenne">Taille : Moyenne (incluse)</option>
                    <option value="Grande">Taille : Grande (+2 000 F)</option>
                  </select>
                  <ArrowIcon />
                </div>

                <div style={styles.selectWrapper}>
                  <select
                    value={extraToppings[0] || ""}
                    onChange={(e) => {
                      if (e.target.value) {
                        setExtraToppings([e.target.value]);
                      } else {
                        setExtraToppings([]);
                      }
                    }}
                    style={styles.selectInput}
                  >
                    <option value="">Suppléments : Aucun (Optionnel)</option>
                    <option value="Double Fromage">Double Fromage (+1 000 F)</option>
                    <option value="Champignons">Champignons (+800 F)</option>
                    <option value="Poulet Supplément">Poulet Supplément (+1 500 F)</option>
                  </select>
                  <ArrowIcon />
                </div>
              </div>
            )}

            {/* 3. Drink Option Dropdowns */}
            {isDrink(item.id) && (
              <div style={styles.selectsGrid}>
                <div style={styles.selectWrapper}>
                  <select
                    value={selectedSugar}
                    onChange={(e) => setSelectedSugar(e.target.value)}
                    style={styles.selectInput}
                  >
                    {["Normal", "Moins de sucre", "Sans sucre ajouté"].map((sugar) => (
                      <option key={sugar} value={sugar}>
                        Sucre : {sugar}
                      </option>
                    ))}
                  </select>
                  <ArrowIcon />
                </div>

                <div style={styles.selectWrapper}>
                  <select
                    value={selectedIce}
                    onChange={(e) => setSelectedIce(e.target.value)}
                    style={styles.selectInput}
                  >
                    {["Avec glaçons", "Sans glaçons"].map((ice) => (
                      <option key={ice} value={ice}>
                        Glaçons : {ice}
                      </option>
                    ))}
                  </select>
                  <ArrowIcon />
                </div>
              </div>
            )}

            {/* 4. Brunch Option Dropdown */}
            {isBrunch(item.id) && (
              <div style={styles.selectsGrid}>
                <div style={styles.selectWrapper}>
                  <select
                    value={selectedDrink}
                    onChange={(e) => setSelectedDrink(e.target.value)}
                    style={styles.selectInput}
                  >
                    <option value="">Sélectionner une boisson...</option>
                    {["Jus de Bissap local", "Jus de Bouye local", "Jus d'Orange pressée", "Café noir", "Thé vert à la menthe"].map((drink) => (
                      <option key={drink} value={drink}>
                        Boisson : {drink}
                      </option>
                    ))}
                  </select>
                  <ArrowIcon />
                </div>
              </div>
            )}

            {/* Default Placeholder Dropdown for items with no complex options */}
            {!hasCustomizations && (
              <div style={styles.selectsGrid}>
                <div style={styles.selectWrapper}>
                  <select disabled style={styles.selectInputDisabled}>
                    <option>{item.name} - {item.price.toLocaleString("fr-FR")} FCFA</option>
                  </select>
                  <ArrowIcon />
                </div>
              </div>
            )}

            {/* Notes field */}
            <div style={styles.notesWrapper}>
              <input
                type="text"
                placeholder="Instructions spéciales (ex: sans oignons, bien cuit...)"
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                style={styles.notesInput}
              />
            </div>
          </div>

          {/* Footer controls: Quantity and Order button */}
          <div style={styles.footerRow}>
            <div style={styles.qtyContainer}>
              <button
                style={styles.qtyBtn}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span style={styles.qtyVal}>{quantity}</span>
              <button style={styles.qtyBtn} onClick={() => setQuantity(quantity + 1)}>
                +
              </button>
            </div>

            <button style={styles.submitBtn} onClick={handleConfirmClick}>
              Ajouter à la commande
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    background: "rgba(0, 0, 0, 0.82)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    zIndex: 250,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  closeBtn: {
    position: "absolute",
    top: "16px",
    right: "16px",
    background: "rgba(10, 10, 12, 0.6)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "#fff",
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    zIndex: 20,
  },
  imageColumnWrapper: {
    width: "100%",
    aspectRatio: "1/1",
    borderRadius: "16px",
    overflow: "hidden",
    background: "rgba(255,255,255,0.01)",
    border: "1px solid rgba(255,255,255,0.04)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "inset 0 0 40px rgba(0,0,0,0.5)",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "16px",
  },
  categoryTitle: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: "var(--text-muted)",
    display: "block",
    marginBottom: "4px",
    fontWeight: "500",
  },
  title: {
    fontSize: "2rem",
    color: "#fff",
    margin: "0 0 10px 0",
    textTransform: "uppercase",
    lineHeight: "1.1",
  },
  description: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    color: "var(--text-muted)",
    lineHeight: "1.4",
    marginBottom: "14px",
  },
  price: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "var(--gold-bright)",
    marginBottom: "20px",
    fontFamily: "var(--font-serif)",
  },
  optionsContainer: {
    marginTop: "4px",
    marginBottom: "20px",
  },
  optionsHeader: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.72rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "var(--text-muted)",
    fontWeight: "700",
    display: "block",
    marginBottom: "10px",
  },
  selectsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "10px",
  },
  selectWrapper: {
    position: "relative",
    width: "100%",
  },
  selectInput: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid var(--gold-border)",
    borderRadius: "30px",
    padding: "12px 36px 12px 20px",
    color: "#fff",
    fontSize: "0.85rem",
    fontFamily: "var(--font-sans)",
    outline: "none",
    appearance: "none",
    cursor: "pointer",
    transition: "border-color 0.2s ease, background-color 0.2s ease",
  },
  selectInputDisabled: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.01)",
    border: "1px solid var(--gold-border)",
    borderRadius: "30px",
    padding: "12px 20px",
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: "0.85rem",
    fontFamily: "var(--font-sans)",
    outline: "none",
    appearance: "none",
  },
  notesWrapper: {
    width: "100%",
    marginTop: "8px",
  },
  notesInput: {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    padding: "8px 4px",
    color: "#fff",
    fontSize: "0.82rem",
    fontFamily: "var(--font-sans)",
    outline: "none",
    transition: "border-color 0.2s",
  },
  footerRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginTop: "8px",
  },
  qtyContainer: {
    display: "flex",
    alignItems: "center",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "30px",
    padding: "2px 4px",
  },
  qtyBtn: {
    background: "transparent",
    border: "none",
    color: "var(--gold-bright)",
    fontSize: "1.2rem",
    fontWeight: "bold",
    width: "30px",
    height: "30px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
  },
  qtyVal: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    color: "#fff",
    minWidth: "22px",
    textAlign: "center",
    fontWeight: "bold",
  },
  submitBtn: {
    flexGrow: 1,
    background: "var(--gold-bright)",
    color: "#0a0a0b",
    border: "none",
    borderRadius: "30px",
    padding: "12px 24px",
    fontSize: "0.88rem",
    fontWeight: "bold",
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    transition: "all 0.2s",
    textAlign: "center",
  },
};
