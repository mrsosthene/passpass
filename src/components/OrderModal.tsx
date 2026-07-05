"use client";

import React, { useState } from "react";
import { CartItem } from "./CartSidebar";

interface OrderModalProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onClearCart: () => void;
}

export default function OrderModal({ isOpen, cartItems, onClose, onClearCart }: OrderModalProps) {
  const [orderType, setOrderType] = useState<"delivery" | "dine_in">("delivery");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    tableNumber: "",
    notes: "",
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Simulate order submission
    setIsSuccess(true);
  };

  const handleFinish = () => {
    setIsSuccess(false);
    setFormData({ name: "", phone: "", address: "", tableNumber: "", notes: "" });
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div className="glass-card" style={styles.modal} onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        {!isSuccess && (
          <button style={styles.closeBtn} onClick={onClose} aria-label="Fermer la fenêtre">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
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
        )}

        {/* Success View */}
        {isSuccess ? (
          <div style={styles.successContainer}>
            <div style={styles.successIconWrapper}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3 style={styles.successTitle}>Commande Reçue !</h3>
            <p style={styles.successText}>
              Merci <strong>{formData.name}</strong>. Votre commande a été enregistrée avec succès.
            </p>
            <div style={styles.summaryBox}>
              <div style={styles.summaryRow}>
                <span>Type de service :</span>
                <strong>{orderType === "delivery" ? "Livraison" : "Sur Place"}</strong>
              </div>
              {orderType === "delivery" && formData.address && (
                <div style={styles.summaryRow}>
                  <span>Adresse :</span>
                  <strong>{formData.address}</strong>
                </div>
              )}
              {orderType === "dine_in" && formData.tableNumber && (
                <div style={styles.summaryRow}>
                  <span>Numéro de table :</span>
                  <strong>{formData.tableNumber}</strong>
                </div>
              )}
              <div style={styles.summaryRow}>
                <span>Téléphone :</span>
                <strong>{formData.phone}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Montant total :</span>
                <span style={styles.totalColor}>{totalAmount.toLocaleString("fr-FR")} F CFA</span>
              </div>
            </div>
            <p style={styles.successSubtext}>
              Notre équipe vous appellera dans un délai de 10 à 15 minutes pour confirmer la livraison ou la préparation de votre table.
            </p>
            <button className="gold-btn gold-btn-solid" style={styles.successBtn} onClick={handleFinish}>
              Retour à l'accueil
            </button>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleSubmit} style={styles.form}>
            <h3 style={styles.modalTitle}>Confirmer Votre Commande</h3>
            <p style={styles.modalSub}>
              Total à régler : <span style={styles.goldText}>{totalAmount.toLocaleString("fr-FR")} F CFA</span>
            </p>

            {/* Toggle Service Type */}
            <div style={styles.toggleContainer}>
              <button
                type="button"
                style={{
                  ...styles.toggleBtn,
                  ...(orderType === "delivery" ? styles.toggleBtnActive : {}),
                }}
                onClick={() => setOrderType("delivery")}
              >
                Livraison à domicile
              </button>
              <button
                type="button"
                style={{
                  ...styles.toggleBtn,
                  ...(orderType === "dine_in" ? styles.toggleBtnActive : {}),
                }}
                onClick={() => setOrderType("dine_in")}
              >
                Manger sur place (Table)
              </button>
            </div>

            {/* Form Fields */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Nom complet</label>
              <input
                type="text"
                required
                placeholder="Ex. Amadou Diop"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Numéro de téléphone</label>
              <input
                type="tel"
                required
                placeholder="Ex. +221 77 000 00 00"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={styles.input}
              />
            </div>

            {orderType === "delivery" ? (
              <div style={styles.formGroup}>
                <label style={styles.label}>Adresse de livraison</label>
                <input
                  type="text"
                  required
                  placeholder="Ex. Mermoz, Rue 10, Dakar"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  style={styles.input}
                />
              </div>
            ) : (
              <div style={styles.formGroup}>
                <label style={styles.label}>Numéro de table (si déjà assis)</label>
                <input
                  type="text"
                  placeholder="Ex. Table 5 (Optionnel)"
                  value={formData.tableNumber}
                  onChange={(e) => setFormData({ ...formData, tableNumber: e.target.value })}
                  style={styles.input}
                />
              </div>
            )}

            <div style={styles.formGroup}>
              <label style={styles.label}>Notes spéciales / Instructions</label>
              <textarea
                placeholder="Ex. Sauce très épicée, sans oignons, heure de livraison souhaitée..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                style={{ ...styles.input, ...styles.textarea }}
              />
            </div>

            {/* Cart Summary List in modal */}
            {cartItems.length > 0 && (
              <div style={styles.miniSummary}>
                <h4 style={styles.miniTitle}>Résumé des articles ({cartItems.length})</h4>
                <div style={styles.miniList}>
                  {cartItems.map((item, idx) => (
                    <div key={idx} style={styles.miniItem}>
                      <span style={styles.miniItemName}>
                        {item.quantity}x {item.name}
                        {item.customDetails && <span style={styles.miniItemDetails}> ({item.customDetails})</span>}
                      </span>
                      <span>{(item.price * item.quantity).toLocaleString("fr-FR")} F</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button type="submit" className="gold-btn gold-btn-solid" style={styles.submitBtn}>
              Finaliser et Envoyer (Payement à la réception)
            </button>
          </form>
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
    background: "rgba(0, 0, 0, 0.75)",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
    zIndex: 200,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    animation: "fadeIn 0.2s ease-out",
  },
  modal: {
    width: "100%",
    maxWidth: "520px",
    background: "#0c0c0e",
    borderRadius: "16px",
    position: "relative",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: "36px",
  },
  closeBtn: {
    position: "absolute",
    top: "24px",
    right: "24px",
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
  form: {
    display: "flex",
    flexDirection: "column",
  },
  modalTitle: {
    fontSize: "1.8rem",
    color: "#fff",
    marginBottom: "6px",
  },
  modalSub: {
    fontFamily: "var(--font-sans)",
    fontSize: "1rem",
    color: "var(--text-muted)",
    marginBottom: "24px",
  },
  goldText: {
    color: "var(--gold)",
    fontWeight: "700",
  },
  toggleContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginBottom: "24px",
    background: "rgba(255, 255, 255, 0.02)",
    padding: "4px",
    borderRadius: "8px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  },
  toggleBtn: {
    background: "transparent",
    border: "none",
    color: "var(--text-muted)",
    padding: "10px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontFamily: "var(--font-sans)",
    fontWeight: "500",
    transition: "all 0.2s ease",
  },
  toggleBtnActive: {
    background: "var(--gold-alpha)",
    color: "var(--gold)",
    fontWeight: "600",
    border: "1px solid var(--gold-border)",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "18px",
  },
  label: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.8rem",
    color: "var(--gold)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  input: {
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid var(--gold-border)",
    borderRadius: "8px",
    padding: "12px 16px",
    color: "#fff",
    fontSize: "0.95rem",
    fontFamily: "var(--font-sans)",
    outline: "none",
    transition: "border-color 0.2s ease",
  },
  textarea: {
    minHeight: "80px",
    resize: "vertical",
  },
  miniSummary: {
    background: "rgba(255, 255, 255, 0.01)",
    border: "1px solid rgba(255, 255, 255, 0.04)",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "24px",
  },
  miniTitle: {
    fontSize: "0.95rem",
    color: "var(--gold)",
    marginBottom: "12px",
  },
  miniList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  miniItem: {
    display: "flex",
    justifyContent: "space-between",
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    color: "var(--text-muted)",
  },
  miniItemName: {
    color: "#fff",
  },
  miniItemDetails: {
    color: "var(--gold)",
    fontStyle: "italic",
    fontSize: "0.8rem",
  },
  submitBtn: {
    width: "100%",
    padding: "12px 24px",
  },
  successContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
  successIconWrapper: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "rgba(197, 168, 128, 0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "24px",
    border: "1px solid var(--gold-border)",
  },
  successTitle: {
    fontSize: "2rem",
    color: "#fff",
    marginBottom: "12px",
  },
  successText: {
    fontFamily: "var(--font-sans)",
    fontSize: "1.05rem",
    color: "var(--text-muted)",
    marginBottom: "24px",
  },
  summaryBox: {
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid rgba(197, 168, 128, 0.15)",
    borderRadius: "8px",
    padding: "18px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "24px",
    textAlign: "left",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontFamily: "var(--font-sans)",
    fontSize: "0.9rem",
    color: "var(--text-muted)",
  },
  totalColor: {
    color: "var(--gold)",
    fontWeight: "700",
    fontFamily: "var(--font-serif)",
    fontSize: "1.05rem",
  },
  successSubtext: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    color: "var(--text-muted)",
    marginBottom: "32px",
    lineHeight: "1.5",
  },
  successBtn: {
    width: "100%",
    padding: "12px 24px",
  },
};
