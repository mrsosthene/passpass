"use client";

import React from "react";

interface FeaturedDishesProps {
  onAddToCart: (item: { id: string; name: string; price: number }) => void;
  onOrderClick: () => void;
}

export default function FeaturedDishes({ onAddToCart, onOrderClick }: FeaturedDishesProps) {
  const chickenPassItem = {
    id: "chicken-pass-4",
    name: "Chicken Pass + Frite Mayo Ketchup",
    price: 5000,
  };

  const yassaPouletItem = {
    id: "yassa-poulet",
    name: "Yassa Poulet",
    price: 7000,
  };

  return (
    <section id="featured" style={styles.section}>
      <div className="container">
        
        {/* Featured Dish 1: Chicken Pass (Image Cover, Text Transparent Right) */}
        <div
          className="image-card featured-card-1"
          style={styles.cardContainer}
        >
          <div
            className="featured-mobile-image"
            style={{ backgroundImage: "url('/images/fast-food/chicken-pass-4.png')" }}
          />
          <div className="card-content-right featured-content">
            <span style={styles.itemCategory}>Fast Food</span>
            <h2 className="font-display" style={styles.itemTitle}>
              Chicken Pass
            </h2>
            <p style={styles.itemDescription}>
              4 morceaux de poulet frit croustillant servis avec une portion généreuse de frites dorées, sauce mayonnaise et ketchup. Un classique Pass-Pass !
            </p>

            <div className="featured-tags" style={styles.tagsContainer}>
              <div className="pill-tag">
                <svg className="pill-tag-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4l3 3" />
                </svg>
                <span>4 Pièces</span>
              </div>
              <div className="pill-tag">
                <svg className="pill-tag-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span>5 000 F CFA</span>
              </div>
            </div>

            <div className="featured-actions" style={styles.btnGroup}>
              <button className="gold-btn gold-btn-solid navy-btn-solid" onClick={() => onAddToCart(chickenPassItem)}>
                Commander
              </button>
              <button className="gold-btn navy-btn-outline" onClick={() => onAddToCart(chickenPassItem)}>
                Ajouter au panier
              </button>
            </div>
          </div>
        </div>

        {/* Featured Dish 2: Yassa Poulet (Image Cover, Text Transparent Left) */}
        <div
          className="image-card featured-card-2"
          style={{
            ...styles.cardContainer,
            marginTop: "60px",
          }}
        >
          <div
            className="featured-mobile-image"
            style={{ backgroundImage: "url('/images/plats-senegalais/yassa-poulet.png')" }}
          />
          <div className="card-content-left featured-content">
            <span style={styles.itemCategory}>Plat Sénégalais</span>
            <h2 className="font-display" style={styles.itemTitle}>
              Yassa Poulet
            </h2>
            <p style={styles.itemDescription}>
              Poulet mariné grillé, servi avec une sauce aux oignons caramélisés au citron et à la moutarde, accompagné de riz blanc parfumé.
            </p>

            <div className="featured-tags" style={styles.tagsContainer}>
              <div className="pill-tag">
                <svg className="pill-tag-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span>Traditionnel</span>
              </div>
              <div className="pill-tag">
                <svg className="pill-tag-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span>7 000 F CFA</span>
              </div>
            </div>

            <div className="featured-actions" style={styles.btnGroup}>
              <button className="gold-btn gold-btn-solid navy-btn-solid" onClick={() => onAddToCart(yassaPouletItem)}>
                Commander
              </button>
              <button className="gold-btn navy-btn-outline" onClick={() => onAddToCart(yassaPouletItem)}>
                Ajouter au panier
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: "40px 0",
    position: "relative",
  },
  cardContainer: {
    minHeight: "440px",
    borderRadius: "24px",
    overflow: "hidden",
  },
  itemCategory: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: "#083E5B",
    marginBottom: "10px",
    fontWeight: "700",
    display: "block",
  },
  itemTitle: {
    fontSize: "3.2rem",
    color: "#083E5B",
    marginBottom: "14px",
    lineHeight: "1.2",
  },
  itemDescription: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.95rem",
    color: "#083E5B",
    lineHeight: "1.5",
    marginBottom: "18px",
    maxWidth: "480px",
    fontWeight: "400",
  },
  tagsContainer: {
    display: "flex",
    gap: "12px",
    marginBottom: "28px",
  },
  btnGroup: {
    display: "flex",
    gap: "12px",
  },
};
