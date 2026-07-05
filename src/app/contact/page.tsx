"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import CartSidebar, { CartItem } from "@/components/CartSidebar";
import OrderModal from "@/components/OrderModal";

export default function ContactPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load initial cart from localStorage
  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem("passpass_cart");
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("passpass_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isClient]);

  // Cart operations
  const handleUpdateQuantity = (
    id: string,
    customDetails: string | undefined,
    delta: number
  ) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === id && item.customDetails === customDetails) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string, customDetails: string | undefined) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.id === id && item.customDetails === customDetails)
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenCheckout = () => {
    setIsCartOpen(false);
    setIsOrderOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 6000);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const galleryImages = [
    { src: "/site/1.jpeg", alt: "Intérieur chaleureux du restaurant Pass-Pass" },
    { src: "/site/2.jpeg", alt: "Détails de table raffinés et ambiance tamisée" },
    { src: "/site/3.jpeg", alt: "Bar de cocktails frais et smoothies fait maison" },
    { src: "/site/4.jpeg", alt: "Espace salon confortable pour se détendre" },
    { src: "/site/5.jpeg", alt: "Plats cuisinés avec soin sous vos yeux" },
  ];

  // Gallery slider state and interval
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % galleryImages.length);
    }, 3500);
    return () => clearInterval(slideInterval);
  }, [galleryImages.length]);

  return (
    <>
      {/* Visual Accents - Left & Right Marble Veins */}
      <div className="marble-border marble-border-left" />
      <div className="marble-border marble-border-right" />

      {/* Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        onOrderToggle={() => setIsOrderOpen(true)}
      />

      {/* Main Content */}
      <main className="contact-page">
        {/* Hero Header */}
        <section className="contact-hero">
          <h1 className="contact-title">Contactez-nous</h1>
          <p className="contact-subtitle">
            Une question, une suggestion ou une demande particulière ? Remplissez le formulaire ci-dessous ou utilisez nos coordonnées directes. Notre équipe vous répondra dans les plus brefs délais.
          </p>
        </section>

        {/* Form and Info Section */}
        <section className="contact-grid">
          {/* Contact Form Card */}
          <div className="contact-form-card">
            <h2 className="contact-form-title">Envoyez-nous un message</h2>
            <form onSubmit={handleFormSubmit} className="contact-form">
              <div className="contact-form-group">
                <label htmlFor="name" className="contact-form-label">Nom complet</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Ex. Fatou Diop"
                  className="contact-form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="email" className="contact-form-label">Adresse email</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="Ex. fatou.diop@example.com"
                  className="contact-form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="subject" className="contact-form-label">Sujet</label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Ex. Demande de groupe, privatisation..."
                  className="contact-form-input"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="message" className="contact-form-label">Message</label>
                <textarea
                  id="message"
                  required
                  placeholder="Écrivez votre message ici..."
                  className="contact-form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="gold-btn gold-btn-solid contact-form-submit">
                Envoyer le Message
              </button>

              {isSubmitted && (
                <div className="contact-success-alert">
                  Merci <strong>{formData.name}</strong> ! Votre message a été envoyé avec succès. Notre équipe vous recontactera bientôt.
                </div>
              )}
            </form>
          </div>

          {/* Contact Details Card */}
          <div className="contact-info-card">
            <div className="contact-info-section">
              <h2 className="contact-info-section-title">Coordonnées</h2>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <div>
                    <strong>Téléphone :</strong><br />
                    <a href="tel:+221770000000">+221 77 000 00 00</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <div>
                    <strong>Email :</strong><br />
                    <a href="mailto:contact@passpass-restaurant.com">contact@passpass-restaurant.com</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <div>
                    <strong>Adresse :</strong><br />
                    Mermoz, Avenue Cheikh Anta Diop,<br />
                    Dakar, Sénégal
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-info-section">
              <h2 className="contact-info-section-title">Heures d'ouverture</h2>
              <div className="contact-info-list" style={{ gap: "10px", fontSize: "0.95rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Lundi - Jeudi :</span>
                  <strong>11h30 - 23h30</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Vendredi - Samedi :</span>
                  <strong>11h30 - 01h00</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Dimanche :</span>
                  <strong>12h00 - 23h30</strong>
                </div>
              </div>
            </div>

            <div className="contact-info-section">
              <h2 className="contact-info-section-title">Suivez-nous</h2>
              <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
                <a href="#" style={{ color: "var(--gold)", textDecoration: "none", fontSize: "0.95rem" }} className="hover-gold">Instagram</a>
                <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
                <a href="#" style={{ color: "var(--gold)", textDecoration: "none", fontSize: "0.95rem" }} className="hover-gold">Facebook</a>
                <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
                <a href="#" style={{ color: "var(--gold)", textDecoration: "none", fontSize: "0.95rem" }} className="hover-gold">TikTok</a>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="contact-gallery-section">
          <h2 className="contact-gallery-title">Notre Restaurant</h2>
          <p className="contact-gallery-subtitle">Découvrez l'ambiance chaleureuse de notre site à Dakar</p>
          
          <div className="contact-gallery-slider">
            <div 
              className="contact-gallery-track" 
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {galleryImages.map((image, index) => (
                <div key={index} className="contact-gallery-slide">
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="contact-gallery-img" 
                  />
                </div>
              ))}
            </div>
            
            {/* Dots Indicators */}
            <div className="contact-gallery-dots">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  className={`contact-gallery-dot ${activeSlide === index ? "active" : ""}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Afficher l'image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Google Map Section */}
        <section className="contact-map-section">
          <h2 className="contact-map-title">Où nous trouver</h2>
          <div className="contact-map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3859.3905096180635!2d-17.47225132398516!3d14.712683973943372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec172f3d2f97bd2d%3A0xe54fb7a21f7bb9c!2sAvenue%20Cheikh%20Anta%20Diop%2C%20Dakar%2C%20S%C3%A9n%C3%A9gal!5e0!3m2!1sfr!2ssn!4v1700000000000!5m2!1sfr!2ssn" 
              className="contact-map-iframe"
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Pass-Pass Restaurant Google Maps"
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div className="container" style={styles.footerContainer}>
          <div style={styles.footerTop}>
            <div style={styles.footerBrand}>
              <h3 style={styles.brandTitle}>Pass-Pass Restaurant</h3>
              <p style={styles.brandMotto}>Cuisine sénégalaise authentique, poulet frit croustillant et cocktails frais</p>
            </div>
            <div style={styles.footerContact}>
              <h4 style={styles.contactTitle}>Contact & Commandes</h4>
              <p style={styles.contactText}>Téléphone : +221 77 000 00 00</p>
              <p style={styles.contactText}>Dakar, Sénégal</p>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} Pass-Pass Restaurant. Tous droits réservés.</p>
            <p style={styles.creditText}>Fait avec ❤️ au Sénégal</p>
          </div>
        </div>
      </footer>

      {/* Interactive Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleOpenCheckout}
      />

      {/* Checkout and Table Booking Modal */}
      <OrderModal
        isOpen={isOrderOpen}
        cartItems={cartItems}
        onClose={() => setIsOrderOpen(false)}
        onClearCart={handleClearCart}
      />
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  footer: {
    borderTop: "1px solid rgba(197, 168, 128, 0.12)",
    padding: "60px 0 30px 0",
    marginTop: "80px",
    position: "relative",
    zIndex: 20,
    background: "rgba(5, 5, 7, 0.85)",
    backdropFilter: "blur(6px)",
  },
  footerContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "40px",
  },
  footerTop: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "36px",
  },
  footerBrand: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  brandTitle: {
    fontSize: "1.6rem",
    color: "#FFFFFF",
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.5)",
  },
  brandMotto: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.9rem",
    color: "#FFFFFF",
    textShadow: "0 1px 2px rgba(0, 0, 0, 0.4)",
    opacity: 0.8,
    fontWeight: "300",
  },
  footerContact: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  contactTitle: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    textTransform: "uppercase",
    color: "#FFFFFF",
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.5)",
    letterSpacing: "0.05em",
    marginBottom: "4px",
  },
  contactText: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.9rem",
    color: "#FFFFFF",
    textShadow: "0 1px 2px rgba(0, 0, 0, 0.4)",
    opacity: 0.8,
    fontWeight: "300",
  },
  footerBottom: {
    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
    paddingTop: "24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    fontFamily: "var(--font-sans)",
    fontSize: "0.8rem",
    color: "#FFFFFF",
    textShadow: "0 1px 2px rgba(0, 0, 0, 0.4)",
    opacity: 0.7,
  },
  creditText: {
    color: "#FFFFFF",
    opacity: 0.85,
  },
};
