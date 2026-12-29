"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isDrinkTab } from "@/data/categories";

interface NavbarProps {
  cartCount: number;
  onCartToggle: () => void;
  onOrderToggle: () => void;
  activeTab?: string;
}

export default function Navbar({
  cartCount,
  onCartToggle,
  onOrderToggle,
  activeTab,
}: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavClick = (label: string, action: () => void, targetTab?: string) => {
    setIsMobileMenuOpen(false);
    if (pathname === "/") {
      if (targetTab) {
        router.push(`/?tab=${targetTab}`, { scroll: false });
        document.getElementById(targetTab === "boissons" ? "bar" : "menu")?.scrollIntoView({ behavior: "smooth" });
      } else if (label === "ACCUEIL") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      if (targetTab) {
        router.push(`/?tab=${targetTab}`);
      } else if (label === "ACCUEIL") {
        router.push("/");
      } else {
        action();
      }
    }
  };

  // Ouvre le panier s'il contient quelque chose, sinon ramène au menu.
  const handleOrderClick = () => {
    if (cartCount > 0) {
      onCartToggle();
    } else if (pathname === "/") {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  const handleMobileContactClick = () => {
    setIsMobileMenuOpen(false);
    router.push("/contact");
  };

  const headerStyle: React.CSSProperties = {
    ...styles.header,
    top: isScrolled ? "10px" : "16px",
    height: isScrolled ? "54px" : "64px",
    background: isScrolled ? "rgba(29, 12, 7, 0.95)" : "rgba(29, 12, 7, 0.88)",
    boxShadow: isScrolled ? "0 12px 35px rgba(0, 0, 0, 0.35)" : "0 4px 20px rgba(0, 0, 0, 0.15)",
    borderColor: isScrolled ? "rgba(255, 255, 255, 0.2)" : "rgba(255, 255, 255, 0.12)",
  };

  return (
    <header style={headerStyle} className="floating-navbar">
      <div style={styles.container} className="floating-navbar-container">
        {/* Logo */}
        <div className="logo-container" style={styles.logo} onClick={() => {
          if (pathname === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            router.push("/");
          }
        }}>
          <img
            src="/logo/logo.webp"
            alt="Pass-Pass Restaurant Logo"
            className="nav-logo-img"
          />
          <div style={styles.logoTextGroup} className="logo-text-group">
            <span style={styles.logoPass} className="logo-pass">PASS-PASS</span>
            <div style={styles.logoSubtitle} className="logo-subtitle">RESTAURANT</div>
          </div>
        </div>

        {/* Navigation (Desktop Only) */}
        <nav className="desktop-nav" style={styles.nav}>
          {[
            { label: "ACCUEIL", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
            { label: "MENU", action: () => { }, targetTab: "plats-senegalais" },
            { label: "PIZZAS", action: () => { }, targetTab: "pizzas" },
            { label: "FAST FOOD", action: () => { }, targetTab: "fast-food" },
            { label: "BOISSONS", action: () => { }, targetTab: "boissons" },
          ].map(({ label, action, targetTab }) => {
            const isActive =
              pathname === "/" &&
              ((label === "MENU" && activeTab === "plats-senegalais") ||
                (label === "PIZZAS" && activeTab === "pizzas") ||
                (label === "FAST FOOD" && activeTab === "fast-food") ||
                (label === "BOISSONS" && isDrinkTab(activeTab ?? null)));

            return (
              <span
                key={label}
                style={{
                  ...styles.navLink,
                  color: isActive ? "#FFFFFF" : "rgba(255, 255, 255, 0.85)",
                  textShadow: isActive ? "0 0 8px rgba(255, 255, 255, 0.6)" : "0 1px 3px rgba(0, 0, 0, 0.6)",
                }}
                onClick={() => handleNavClick(label, action, targetTab)}
              >
                {label}
              </span>
            );
          })}
        </nav>

        {/* Actions */}
        <div style={styles.actions} className="nav-actions-group">
          <button style={styles.cartBtn} className="nav-cart-btn" onClick={onCartToggle} aria-label="Voir le panier">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
          </button>

          <button className="gold-btn gold-btn-solid desktop-book-btn" style={styles.bookBtn} onClick={handleOrderClick}>
            Commander
          </button>

          {/* Hamburger Icon Toggle Button (Mobile Only) */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-nav-links">
          {[
            { label: "ACCUEIL", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
            { label: "MENU", action: () => { }, targetTab: "plats-senegalais" },
            { label: "PIZZAS", action: () => { }, targetTab: "pizzas" },
            { label: "FAST FOOD", action: () => { }, targetTab: "fast-food" },
            { label: "BOISSONS", action: () => { }, targetTab: "boissons" },
          ].map(({ label, action, targetTab }) => {
            const isActive =
              pathname === "/" &&
              ((label === "MENU" && activeTab === "plats-senegalais") ||
                (label === "PIZZAS" && activeTab === "pizzas") ||
                (label === "FAST FOOD" && activeTab === "fast-food") ||
                (label === "BOISSONS" && isDrinkTab(activeTab ?? null)));

            return (
              <span
                key={label}
                className={`mobile-nav-link ${isActive ? "active" : ""}`}
                onClick={() => handleNavClick(label, action, targetTab)}
              >
                {label}
              </span>
            );
          })}
        </div>
        <div className="mobile-drawer-footer">
          <button
            className="gold-btn gold-btn-solid mobile-drawer-book-btn"
            onClick={handleMobileContactClick}
          >
            Contactez-nous
          </button>
        </div>
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    position: "fixed",
    top: "16px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "calc(100% - 32px)",
    maxWidth: "1200px",
    height: "64px",
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    borderRadius: "9999px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    background: "rgba(29, 12, 7, 0.25)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
    transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
  },
  container: {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    zIndex: 1,
  },
  logo: {
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    userSelect: "none",
  },
  logoIcon: {
    fontSize: "1.8rem",
    lineHeight: 1,
  },
  logoTextGroup: {
    display: "flex",
    flexDirection: "column",
  },
  logoPass: {
    fontFamily: "var(--font-display)",
    fontSize: "1.3rem",
    fontWeight: "700",
    letterSpacing: "0.08em",
    color: "#FFFFFF",
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.4)",
    lineHeight: 1,
  },
  logoSubtitle: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.5rem",
    fontWeight: "500",
    letterSpacing: "0.35em",
    color: "rgba(255, 255, 255, 0.6)",
    marginTop: "2px",
  },
  nav: {
    display: "flex",
    gap: "24px",
  },
  navLink: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.82rem",
    color: "#FFFFFF",
    cursor: "pointer",
    transition: "all 0.25s ease",
    fontWeight: "700",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.6)",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  cartBtn: {
    position: "relative",
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#FFFFFF",
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  cartBadge: {
    position: "absolute",
    top: "-5px",
    right: "-5px",
    background: "#c0392b",
    color: "#fff",
    fontSize: "0.65rem",
    fontWeight: "700",
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid var(--background)",
  },
  bookBtn: {
    padding: "8px 18px",
    fontSize: "0.78rem",
  },
};
