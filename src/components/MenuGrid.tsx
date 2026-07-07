"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { MenuItem, menuData } from "@/data/menu";

interface MenuGridProps {
  onAddToCart: (item: MenuItem) => void;
  onOrderClick: () => void;
}

export default function MenuGrid({ onAddToCart, onOrderClick }: MenuGridProps) {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Scroll by 80% of client width
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // List of specialties to highlight (11 items)
  const specialtiesDefinition = [
    { id: "tiebou-diene", img: "/images/plats-senegalais/tiebou-diene.png", label: "TIEBOU DIÈNE" },
    { id: "big-pass-pass", img: "/images/fast-food/big-pass-pass.png", label: "LE BIG PASS PASS" },
    { id: "yassa-poulet", img: "/images/plats-senegalais/yassa-poulet.png", label: "YASSA POULET" },
    { id: "salade-cesar", img: "/images/salades/salade-cesar1.png", label: "SALADE CÉSAR" },
    { id: "mojito-classique", img: "/images/boissons/jus-cocktails/mojitho-classique.png", label: "MOJITO CLASSIQUE" },
    { id: "yassa-poisson", img: "/images/plats-senegalais/yassa-poisson.png", label: "YASSA POISSON" },
    { id: "brunch-solo", img: "/images/brunch/brunch-solo.jpg", label: "BRUNCH SOLO" },
    { id: "ataya", img: "/images/boissons/chauds/ataya.png", label: "ATAYA TRADITIONNEL" },
    { id: "chicken-burger-double", img: "/images/fast-food/chicken-burger-double.png", label: "CHICKEN BURGER" },
    { id: "bissap-rouge", img: "/images/boissons/jus-locaux/bisap-rouge.png", label: "BISSAP ROUGE" },
    { id: "mborokhe", img: "/images/plats-senegalais/mborokhe.png", label: "MBOROKHÉ" },
    { id: "pizza-reine", img: "/images/pizzas/pizza-reine.png", label: "PIZZA REINE" },
    { id: "pizza-fruits-de-mer", img: "/images/pizzas/pizza-fruits-de-mer.png", label: "PIZZA FRUITS DE MER" },
  ];

  const flatItems = menuData.flatMap((cat) => cat.items);
  const items = specialtiesDefinition.map((def) => {
    const item = flatItems.find((i) => i.id === def.id) || {
      id: def.id,
      name: def.label,
      price: 0,
      description: "",
    };
    return {
      item,
      img: def.img,
      label: def.label,
    };
  });

  return (
    <section id="menu" style={styles.section}>
      <div className="container">
        
        {/* Header */}
        <div style={styles.sectionHeading}>
          <h2 className="font-display" style={styles.secTitle}>
            Nos Spécialités
          </h2>
          <span style={styles.preTitle}>Découvrez nos plats préparés avec passion chaque jour</span>
          <div style={styles.titleDivider} />
        </div>

        {/* Horizontal Scrollable Specialties Container with Carousel Arrows */}
        <div className="specialties-carousel-wrapper">
          <button
            onClick={() => scroll("left")}
            className="carousel-arrow left"
            aria-label="Spécialité précédente"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div ref={scrollRef} style={styles.scrollContainer} className="specialties-scroll">
            {items.map(({ item, img, label }) => (
              <div key={item.id} style={styles.cardWrapper}>
                <div
                  className="menu-image-card"
                  style={{
                    backgroundImage: `url('${img}')`,
                    minHeight: "380px",
                  }}
                >
                  <div className="card-overlay" />
                  
                  <div className="card-body">
                    <h4 style={styles.cardTitle}>{label}</h4>
                    <div style={styles.priceTag}>{item.price.toLocaleString("fr-FR")} F CFA</div>
                    
                    <div style={styles.btnGroup}>
                      <button className="gold-btn gold-btn-solid" onClick={() => onAddToCart(item)} style={styles.btn}>
                        Commander
                      </button>
                      <button className="gold-btn" onClick={() => onAddToCart(item)} style={styles.btn}>
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="carousel-arrow right"
            aria-label="Spécialité suivante"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* CTA to full menu page */}
        <div style={styles.ctaContainer}>
          <button 
            className="gold-btn gold-btn-solid" 
            onClick={() => router.push("/menu")}
            style={styles.ctaBtn}
          >
            Voir toute la carte / boissons
          </button>
        </div>

      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: "80px 0",
    position: "relative",
  },
  sectionHeading: {
    textAlign: "center",
    marginBottom: "60px",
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
    fontSize: "3.2rem",
    color: "#083E5B",
    lineHeight: "1.1",
  },
  titleDivider: {
    width: "60px",
    height: "2px",
    background: "#083E5B",
    margin: "16px auto 0 auto",
  },
  scrollContainer: {
    display: "flex",
    gap: "28px",
    overflowX: "auto",
    paddingBottom: "20px",
    scrollSnapType: "x mandatory",
    WebkitOverflowScrolling: "touch",
  },
  cardWrapper: {
    flex: "0 0 calc(33.33% - 19px)",
    minWidth: "300px",
    scrollSnapAlign: "start",
  },
  cardTitle: {
    fontSize: "1.1rem",
    color: "#fff",
    letterSpacing: "0.06em",
    marginBottom: "4px",
    textTransform: "uppercase",
    fontWeight: "600",
  },
  priceTag: {
    fontFamily: "var(--font-sans)",
    color: "var(--gold)",
    fontWeight: "600",
    fontSize: "0.95rem",
    marginBottom: "16px",
  },
  btnGroup: {
    display: "flex",
    gap: "10px",
    width: "100%",
  },
  btn: {
    flex: 1,
    padding: "8px 12px",
    fontSize: "0.72rem",
  },
  ctaContainer: {
    display: "flex",
    justifyContent: "center",
    marginTop: "50px",
  },
  ctaBtn: {
    padding: "14px 32px",
    fontSize: "0.95rem",
    fontWeight: "600",
    borderRadius: "0px",
    boxShadow: "0 4px 15px rgba(197, 168, 128, 0.2)",
  },
};
