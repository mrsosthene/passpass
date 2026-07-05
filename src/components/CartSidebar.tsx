"use client";

import React from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  customDetails?: string;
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

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sidebar} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={styles.header}>
          <h3 style={styles.title}>Votre Sélection</h3>
          <button style={styles.closeBtn} onClick={onClose} aria-label="Fermer le panier">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div style={styles.content}>
          {cartItems.length === 0 ? (
            <div style={styles.emptyState}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={styles.emptyIcon}
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <p style={styles.emptyText}>Votre panier est vide</p>
            </div>
          ) : (
            <div style={styles.itemsList}>
              {cartItems.map((item, idx) => (
                <div key={`${item.id}-${idx}`} style={styles.itemCard}>
                  <div style={styles.itemInfo}>
                    <h4 style={styles.itemName}>{item.name}</h4>
                    {item.customDetails && (
                      <span style={styles.itemDetails}>{item.customDetails}</span>
                    )}
                    <span style={styles.itemPrice}>
                      {(item.price * item.quantity).toLocaleString("fr-FR")} F CFA
                    </span>
                  </div>

                  <div style={styles.itemActions}>
                    <div style={styles.qtyControls}>
                      <button
                        style={styles.qtyBtn}
                        onClick={() => onUpdateQuantity(item.id, item.customDetails, -1)}
                      >
                        -
                      </button>
                      <span style={styles.qtyVal}>{item.quantity}</span>
                      <button
                        style={styles.qtyBtn}
                        onClick={() => onUpdateQuantity(item.id, item.customDetails, 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      style={styles.deleteBtn}
                      onClick={() => onRemoveItem(item.id, item.customDetails)}
                      aria-label="Supprimer l'article"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.totalRow}>
              <span>Total</span>
              <span style={styles.totalVal}>{totalAmount.toLocaleString("fr-FR")} F CFA</span>
            </div>
            <button className="gold-btn gold-btn-solid" style={styles.checkoutBtn} onClick={onCheckout}>
              Valider la commande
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
    background: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(4px)",
    WebkitBackdropFilter: "blur(4px)",
    zIndex: 150,
    display: "flex",
    justifyContent: "flex-end",
    animation: "fadeIn 0.25s ease-out",
  },
  sidebar: {
    width: "100%",
    maxWidth: "420px",
    background: "#0c0c0e",
    borderLeft: "1px solid var(--gold-border)",
    display: "flex",
    flexDirection: "column",
    boxShadow: "-10px 0 30px rgba(0, 0, 0, 0.8)",
  },
  header: {
    padding: "24px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: "1.4rem",
    color: "#fff",
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "var(--text-muted)",
    cursor: "pointer",
    padding: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "color 0.2s ease",
  },
  content: {
    flexGrow: 1,
    overflowY: "auto",
    padding: "24px",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    color: "var(--text-muted)",
  },
  emptyIcon: {
    marginBottom: "16px",
    color: "rgba(197, 168, 128, 0.3)",
  },
  emptyText: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
  },
  itemsList: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  itemCard: {
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid rgba(197, 168, 128, 0.1)",
    borderRadius: "8px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  itemInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  itemName: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "#fff",
  },
  itemDetails: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    color: "var(--gold)",
    fontStyle: "italic",
  },
  itemPrice: {
    fontFamily: "var(--font-serif)",
    fontSize: "0.95rem",
    color: "var(--gold)",
    fontWeight: "600",
    marginTop: "4px",
  },
  itemActions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  qtyControls: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(255, 255, 255, 0.04)",
    padding: "3px",
    borderRadius: "6px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  },
  qtyBtn: {
    background: "transparent",
    border: "none",
    color: "var(--gold)",
    width: "24px",
    height: "24px",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyVal: {
    fontFamily: "var(--font-sans)",
    color: "#fff",
    fontSize: "0.9rem",
    minWidth: "16px",
    textAlign: "center",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    color: "var(--text-muted)",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    cursor: "pointer",
    transition: "color 0.2s ease",
  },
  footer: {
    padding: "24px",
    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
    background: "rgba(8, 8, 9, 0.9)",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    fontFamily: "var(--font-sans)",
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#fff",
  },
  totalVal: {
    fontFamily: "var(--font-serif)",
    color: "var(--gold)",
    fontSize: "1.25rem",
  },
  checkoutBtn: {
    width: "100%",
    padding: "12px 24px",
  },
};
