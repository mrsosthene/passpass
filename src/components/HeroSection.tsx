"use client";

import React from "react";

interface HeroSectionProps {
  onExploreClick: () => void;
  onOrderClick: () => void;
}

export default function HeroSection({ onExploreClick, onOrderClick }: HeroSectionProps) {
  return (
    <section style={styles.hero}>
      <div className="container">
        <div
          className="image-card hero-card"
          style={styles.cardContainer}
        >
          <div
            className="hero-mobile-image"
            style={{ backgroundImage: "url('/images/plats-senegalais/tiebou-diene.png')" }}
          />
          {/* Transparent content overlay on the left */}
          <div className="card-content-left hero-content">
            <span style={styles.badge}>Plat Signature</span>
            <h1 className="font-display" style={styles.title}>
              Tiebou Diène
            </h1>
            <p style={styles.description}>
              Le plat national sénégalais : riz rouge mijoté aux épices, accompagné de poisson farci et de légumes braisés (manioc, carotte, aubergine, chou).
            </p>

            <div className="hero-tags" style={styles.tagsContainer}>
              <div className="pill-tag">
                <svg className="pill-tag-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Fait maison</span>
              </div>
              <div className="pill-tag">
                <svg className="pill-tag-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span>6 000 F CFA</span>
              </div>
            </div>

            <div className="hero-actions" style={styles.actionContainer}>
              <button className="gold-btn gold-btn-solid navy-btn-solid" onClick={onOrderClick}>
                Commander
              </button>
              <button className="gold-btn navy-btn-outline" onClick={onExploreClick}>
                Voir la Carte
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    paddingTop: "110px",
    paddingBottom: "40px",
    position: "relative",
  },
  cardContainer: {
    minHeight: "440px",
    borderRadius: "24px",
    overflow: "hidden",
  },
  badge: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: "#083E5B",
    marginBottom: "14px",
    fontWeight: "700",
    display: "block",
  },
  title: {
    fontSize: "3.6rem",
    lineHeight: "1.1",
    marginBottom: "18px",
    color: "#083E5B",
  },
  description: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    color: "#083E5B",
    marginBottom: "20px",
    maxWidth: "460px",
    fontWeight: "400",
    lineHeight: "1.5",
  },
  tagsContainer: {
    display: "flex",
    gap: "12px",
    marginBottom: "32px",
  },
  actionContainer: {
    display: "flex",
    gap: "12px",
  },
};
