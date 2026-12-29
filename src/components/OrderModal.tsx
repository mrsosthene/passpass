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
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) return;

    // 1. Build WhatsApp Text Message
    let message = `*Bonjour Pass-Pass, je souhaite passer une commande :*\n\n`;
    message += `👤 *Client :* ${formData.name}\n`;
    message += `📞 *Téléphone :* ${formData.phone}\n`;
    message += `📍 *Adresse de Livraison :* ${formData.address}\n\n`;
    
    message += `*🛒 Articles commandés :*\n`;
    cartItems.forEach((item) => {
      message += `• *${item.quantity}x ${item.name}* (${item.price.toLocaleString("fr-FR")} F/u)\n`;
      if (item.customDetails) {
        message += `   _Options : ${item.customDetails.replace(/ \| /g, " - ")}_\n`;
      }
    });

    message += `\n-----------------------------\n`;
    message += `💰 *TOTAL À PAYER :* ${subtotal.toLocaleString("fr-FR")} F CFA\n`;
    message += `_(Frais de livraison à définir selon le secteur)_\n`;

    // 2. Redirect to WhatsApp API (default WhatsApp number is +221 77 382 48 48)
    const whatsappNumber = "221773824848"; // Pass-Pass WhatsApp phone number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank");

    // 3. Show local success screen
    setIsSuccess(true);
  };

  const handleFinish = () => {
    setIsSuccess(false);
    setFormData({
      name: "",
      phone: "",
      address: "",
    });
    onClearCart();
    onClose();
  };

  return (
    <div style={styles.overlay} className="order-modal-overlay" onClick={onClose}>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes orderFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes orderScaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        .order-modal-overlay {
          animation: orderFadeIn 0.22s ease-out forwards;
        }
        .order-modal-card {
          animation: orderScaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          background: #1d0c07;
          border-radius: 24px;
          border: 1px solid var(--gold-border);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);
          position: relative;
          overflow: hidden;
          width: 90%;
          max-width: 540px;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          padding: 32px 28px;
        }
        
        .order-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--gold-border);
          border-radius: 12px;
          padding: 14px 18px;
          color: #fff;
          font-size: 0.9rem;
          font-family: var(--font-sans);
          outline: none;
          transition: all 0.2s ease;
        }
        
        .order-input:focus {
          border-color: var(--gold-bright);
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 0 10px rgba(229, 181, 103, 0.15);
        }
        
        .order-textarea {
          min-height: 100px;
          resize: vertical;
        }
        
        @media (max-width: 576px) {
          .order-modal-card {
            padding: 24px 20px !important;
            max-height: 94vh !important;
            width: 95% !important;
          }
        }
      ` }} />

      <div className="order-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        {!isSuccess && (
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
        )}

        {isSuccess ? (
          /* Success View */
          <div style={styles.successContainer}>
            <div style={styles.successIconWrapper}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--gold-bright)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3 style={styles.successTitle} className="font-display">Commande envoyée !</h3>
            <p style={styles.successText}>
              Merci <strong>{formData.name}</strong>. Votre message de commande a été préparé pour WhatsApp.
            </p>
            
            <div style={styles.summaryBox}>
              <div style={styles.summaryRow}>
                <span>Client :</span>
                <strong>{formData.name}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Téléphone :</span>
                <strong>{formData.phone}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Adresse :</span>
                <strong style={{ textAlign: "right", maxWidth: "70%" }}>{formData.address}</strong>
              </div>
              <div style={{ ...styles.summaryRow, borderTop: "1px dashed rgba(255,255,255,0.1)", paddingTop: "10px", marginTop: "4px" }}>
                <span>Articles ({totalQuantity}) :</span>
                <span style={styles.totalColor}>{subtotal.toLocaleString("fr-FR")} FCFA</span>
              </div>
            </div>
            
            <p style={styles.successSubtext}>
              Si WhatsApp ne s'est pas ouvert automatiquement, veuillez finaliser l'envoi du message préparé. Notre équipe confirmera votre commande sous peu.
            </p>
            <button style={styles.successBtn} onClick={handleFinish}>
              Retour à l'accueil
            </button>
          </div>
        ) : (
          /* Form View (matching screenshot 3) */
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.header}>
              <span style={styles.preTitle}>Finaliser la commande</span>
              <h3 style={styles.title} className="font-display">Informations de livraison</h3>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Nom complet</label>
              <input
                type="text"
                required
                className="order-input"
                placeholder="Votre nom complet"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Numéro</label>
              <input
                type="tel"
                required
                className="order-input"
                placeholder="Votre numéro de téléphone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Adresse de livraison</label>
              <textarea
                required
                className="order-input order-textarea"
                placeholder="Votre adresse de livraison"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div style={styles.submitBtnWrapper}>
              <button type="submit" style={styles.submitBtn}>
                Confirmer la commande
              </button>
            </div>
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
    background: "rgba(29, 12, 7, 0.8)",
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
    top: "20px",
    right: "20px",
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
    fontSize: "2.1rem",
    color: "#fff",
    margin: 0,
    textTransform: "uppercase",
    lineHeight: "1.1",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "18px",
  },
  label: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.72rem",
    color: "var(--gold-bright)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontWeight: "700",
  },
  submitBtnWrapper: {
    display: "flex",
    justifyContent: "center",
    marginTop: "8px",
  },
  submitBtn: {
    background: "var(--gold-bright)",
    color: "#0a0a0b",
    border: "none",
    borderRadius: "30px",
    padding: "14px 44px",
    fontSize: "0.92rem",
    fontWeight: "bold",
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    transition: "all 0.2s",
    boxShadow: "0 4px 15px rgba(229, 181, 103, 0.2)",
    textAlign: "center",
  },
  successContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "10px 0",
  },
  successIconWrapper: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "var(--gold-alpha)",
    border: "1px solid var(--gold-border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
  },
  successTitle: {
    fontSize: "1.8rem",
    color: "#fff",
    marginBottom: "8px",
    textTransform: "uppercase",
  },
  successText: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.92rem",
    color: "var(--text-muted)",
    marginBottom: "20px",
    lineHeight: "1.4",
  },
  summaryBox: {
    background: "rgba(255, 255, 255, 0.01)",
    border: "1px solid var(--gold-border)",
    borderRadius: "12px",
    padding: "18px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "20px",
    textAlign: "left",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    color: "var(--text-muted)",
  },
  totalColor: {
    color: "var(--gold-bright)",
    fontWeight: "bold",
    fontFamily: "var(--font-serif)",
    fontSize: "0.95rem",
  },
  successSubtext: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.78rem",
    color: "var(--text-muted)",
    marginBottom: "24px",
    lineHeight: "1.4",
  },
  successBtn: {
    background: "var(--gold-bright)",
    color: "#0a0a0b",
    border: "none",
    borderRadius: "30px",
    padding: "12px 32px",
    fontSize: "0.88rem",
    fontWeight: "bold",
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    transition: "all 0.2s",
    width: "100%",
  },
};
