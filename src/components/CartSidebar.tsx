"use client";

import React from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  customDetails?: string;
  image?: string;
}

interface CartSidebarProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, customDetails: string | undefined, delta: number) => void;
  onRemoveItem: (id: string, customDetails: string | undefined) => void;
  onCheckout: () => void;
}

export default function CartSidebar({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartSidebarProps) {
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  // Function to guess the category for items in the cart
  const getItemCategory = (id: string) => {
    if (id.includes("pizza")) return "PIZZA ARTISANALE";
    if (id.includes("burger") || id.includes("chicken") || id.includes("chawarma") || id.includes("poulet")) return "FAST FOOD";
    if (id.includes("salade")) return "SALADE GOURMANDE";
    if (id.includes("brunch")) return "BRUNCH SPÉCIAL";
    if (id.includes("mojito") || id.includes("cocktail") || id.includes("jus") || id.includes("orange") || id.includes("citron")) return "COCKTAIL";
    if (id.includes("shake")) return "MILK-SHAKE";
    if (id.includes("smoothie")) return "SMOOTHIE";
    if (id.includes("detox")) return "JUS DETOX";
    if (id.includes("ataya") || id.includes("cafe") || id.includes("the")) return "BOISSON CHAUDE";
    return "SPÉCIALITÉ";
  };

  return (
    <div style={styles.overlay} className="cart-modal-overlay" onClick={onClose}>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes cartFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes cartScaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        .cart-modal-overlay {
          animation: cartFadeIn 0.22s ease-out forwards;
        }
        .cart-modal-card {
          animation: cartScaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          background: #0c0c0e;
          border-radius: 24px;
          border: 1px solid var(--gold-border);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);
          position: relative;
          overflow: hidden;
          width: 90%;
          max-width: 580px;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          padding: 32px 28px;
        }
        
        .cart-list-scroll {
          scrollbar-width: thin;
          scrollbar-color: var(--gold-muted) var(--background);
        }
        .cart-list-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .cart-list-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .cart-list-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 3px;
        }
        
        @media (max-width: 576px) {
          .cart-modal-card {
            padding: 24px 20px !important;
            max-height: 94vh !important;
            width: 95% !important;
          }
          .cart-footer-row {
            flex-direction: column !important;
            gap: 16px !important;
            align-items: stretch !important;
          }
          .cart-footer-left {
            text-align: center !important;
          }
          .cart-checkout-btn {
            width: 100% !important;
          }
        }
      ` }} />

      <div className="cart-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button style={styles.closeBtn} onClick={onClose} aria-label="Fermer le panier">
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

        {/* Header */}
        <div style={styles.header}>
          <span style={styles.preTitle}>Votre Panier</span>
          <h3 style={styles.title} className="font-display">
            {totalQuantity} {totalQuantity > 1 ? "Articles" : "Article"}
          </h3>
        </div>

        {/* Content list */}
        <div style={styles.listContainer} className="cart-list-scroll">
          {cartItems.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIconWrapper}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--gold-bright)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              </div>
              <p style={styles.emptyText}>Votre panier est vide</p>
              <button
                style={styles.exploreBtn}
                onClick={onClose}
              >
                Découvrir la carte
              </button>
            </div>
          ) : (
            <div style={styles.itemsList}>
              {cartItems.map((item, idx) => (
                <div key={`${item.id}-${idx}`} style={styles.itemCard}>
                  {/* Left: Thumbnail */}
                  <img
                    src={item.image || "/images/plats-senegalais/yassa-poulet.png"}
                    alt={item.name}
                    style={styles.itemImage}
                  />

                  {/* Middle: Details */}
                  <div style={styles.itemInfo}>
                    <div>
                      <span style={styles.itemCategory}>{getItemCategory(item.id)}</span>
                      <h4 style={styles.itemName}>{item.name}</h4>
                      <p style={styles.itemSubtext}>
                        {item.customDetails
                          ? item.customDetails.replace(/ \| /g, " - ")
                          : `${item.name} - ${item.price.toLocaleString("fr-FR")} FCFA`}
                      </p>
                    </div>

                    {/* Interactive controls under the title (very useful for editing) */}
                    <div style={styles.itemActions}>
                      <div style={styles.qtyPill}>
                        <button
                          style={styles.qtyBtn}
                          onClick={() => onUpdateQuantity(item.id, item.customDetails, -1)}
                          aria-label="Diminuer"
                        >
                          -
                        </button>
                        <span style={styles.qtyVal}>{item.quantity}</span>
                        <button
                          style={styles.qtyBtn}
                          onClick={() => onUpdateQuantity(item.id, item.customDetails, 1)}
                          aria-label="Augmenter"
                        >
                          +
                        </button>
                      </div>

                      <button
                        style={styles.deleteBtn}
                        onClick={() => onRemoveItem(item.id, item.customDetails)}
                        aria-label="Supprimer"
                      >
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
                        >
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Right: Quantity summary (matching mockup) */}
                  <div style={styles.qtySummary}>
                    <span style={styles.qtyLabel}>QUANTITÉ</span>
                    <span style={styles.qtyCount}>{item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={styles.footer} className="cart-footer-row">
            <div style={styles.footerLeft} className="cart-footer-left">
              <span style={styles.totalLabel}>SOUS-TOTAL</span>
              <div style={styles.totalPrice} className="font-display">
                {totalAmount.toLocaleString("fr-FR")} FCFA
              </div>
              <p style={styles.footerNote}>
                Vérifiez vos articles puis finalisez votre commande.
              </p>
            </div>

            <button
              style={styles.checkoutBtn}
              className="cart-checkout-btn"
              onClick={onCheckout}
            >
              Finaliser la commande
            </button>
          </div>
        )}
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
    zIndex: 200,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  closeBtn: {
    position: "absolute",
    top: "20px",
    right: "20px",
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
  header: {
    marginBottom: "24px",
  },
  preTitle: {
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
    fontSize: "2.2rem",
    color: "var(--gold-bright)",
    margin: 0,
    textTransform: "uppercase",
    lineHeight: "1.1",
  },
  listContainer: {
    flexGrow: 1,
    overflowY: "auto",
    paddingRight: "4px",
    minHeight: "150px",
    maxHeight: "44vh",
    marginBottom: "24px",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    textAlign: "center",
  },
  emptyIconWrapper: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "var(--gold-alpha)",
    border: "1px solid var(--gold-border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
  },
  emptyText: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    color: "#fff",
    marginBottom: "16px",
  },
  exploreBtn: {
    background: "transparent",
    border: "1px solid var(--gold-border)",
    borderRadius: "30px",
    padding: "10px 24px",
    color: "#fff",
    fontSize: "0.82rem",
    fontFamily: "var(--font-sans)",
    fontWeight: "bold",
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    transition: "all 0.2s",
  },
  itemsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  itemCard: {
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid var(--gold-border)",
    borderRadius: "16px",
    padding: "16px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  itemImage: {
    width: "64px",
    height: "64px",
    borderRadius: "10px",
    objectFit: "cover",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    flexShrink: 0,
  },
  itemInfo: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  itemCategory: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.68rem",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: "var(--text-muted)",
    display: "block",
  },
  itemName: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.9rem",
    fontWeight: "bold",
    color: "#fff",
    margin: "1px 0 2px 0",
    lineHeight: "1.3",
  },
  itemSubtext: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.78rem",
    color: "var(--text-muted)",
    margin: 0,
  },
  itemActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  qtyPill: {
    display: "flex",
    alignItems: "center",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "30px",
    padding: "1px 4px",
    background: "rgba(0, 0, 0, 0.2)",
  },
  qtyBtn: {
    background: "transparent",
    border: "none",
    color: "var(--gold-bright)",
    fontSize: "1rem",
    width: "24px",
    height: "24px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  qtyVal: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.8rem",
    color: "#fff",
    minWidth: "18px",
    textAlign: "center",
    fontWeight: "600",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    color: "rgba(255, 255, 255, 0.3)",
    cursor: "pointer",
    padding: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "color 0.2s",
  },
  qtySummary: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderLeft: "1px solid rgba(255, 255, 255, 0.06)",
    paddingLeft: "16px",
    minWidth: "70px",
    flexShrink: 0,
  },
  qtyLabel: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.6rem",
    color: "var(--text-muted)",
    letterSpacing: "0.08em",
    fontWeight: "600",
    marginBottom: "2px",
  },
  qtyCount: {
    fontSize: "1.6rem",
    fontWeight: "bold",
    color: "var(--gold-bright)",
    fontFamily: "var(--font-serif)",
    lineHeight: "1",
  },
  footer: {
    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
    paddingTop: "24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "transparent",
  },
  footerLeft: {
    display: "flex",
    flexDirection: "column",
    textAlign: "left",
  },
  totalLabel: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.7rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "var(--text-muted)",
    fontWeight: "600",
  },
  totalPrice: {
    fontSize: "1.6rem",
    fontWeight: "bold",
    color: "#fff",
    margin: "2px 0 6px 0",
  },
  footerNote: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.78rem",
    color: "var(--text-muted)",
    margin: 0,
    maxWidth: "260px",
    lineHeight: "1.3",
  },
  checkoutBtn: {
    background: "var(--gold-bright)",
    color: "#0a0a0b",
    border: "none",
    borderRadius: "30px",
    padding: "14px 28px",
    fontSize: "0.9rem",
    fontWeight: "bold",
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    transition: "all 0.2s",
    boxShadow: "0 4px 15px rgba(94, 196, 226, 0.15)",
  },
};
