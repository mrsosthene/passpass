"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import MenuGrid from "@/components/MenuGrid";
import CartSidebar, { CartItem } from "@/components/CartSidebar";
import OrderModal from "@/components/OrderModal";
import ItemDetailModal from "@/components/ItemDetailModal";
import FloatingContact from "@/components/FloatingContact";
import { MenuItem } from "@/data/menu";

export default function Home() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [activeDetailItem, setActiveDetailItem] = useState<MenuItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Load initial cart from localStorage and flag client rendering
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

    // Check welcome screen seen flag in sessionStorage
    const welcomeSeen = sessionStorage.getItem("passpass_welcome_seen");
    if (!welcomeSeen) {
      setIsRedirecting(true);
      router.push("/welcome");
    }
  }, [router]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("passpass_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isClient]);

  // Open item detail modal when user clicks to order
  const handleAddToCart = (item: MenuItem) => {
    setActiveDetailItem(item);
    setIsDetailOpen(true);
  };

  // Add customized item to cart from details modal
  const handleConfirmDetail = (customItem: MenuItem & { customDetails?: string; image?: string; quantity: number; price: number }) => {
    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex(
        (prevItem) =>
          prevItem.id === customItem.id && prevItem.customDetails === customItem.customDetails
      );

      if (existingIdx > -1) {
        const newItems = [...prevItems];
        newItems[existingIdx].quantity += customItem.quantity;
        return newItems;
      } else {
        return [
          ...prevItems,
          {
            id: customItem.id,
            name: customItem.name,
            price: customItem.price,
            quantity: customItem.quantity,
            customDetails: customItem.customDetails,
            image: customItem.image,
          },
        ];
      }
    });

    setIsDetailOpen(false);
    setIsCartOpen(true); // Open the basket modal immediately!
  };

  // Update quantity in cart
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

  // Remove item from cart
  const handleRemoveItem = (id: string, customDetails: string | undefined) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.id === id && item.customDetails === customDetails)
      )
    );
  };

  // Clear cart on successful order
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Navigation action handlers
  const handleScrollToMenu = () => {
    const el = document.getElementById("menu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenCheckout = () => {
    setIsCartOpen(false);
    setIsOrderOpen(true);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (isRedirecting) {
    return <div style={{ backgroundColor: "#0a0a0b", minHeight: "100vh" }} />;
  }

  return (
    <>
      {/* Symmetrical framing and landing contents reveal wrapper */}
      <div className="app-content-container welcome-dismissed">
        {/* Visual Accents - Left & Right Marble Veins from reference design */}
        <div className="marble-border marble-border-left" />
        <div className="marble-border marble-border-right" />

        {/* Main Header / Navbar */}
        <Navbar
          cartCount={totalCartCount}
          onCartToggle={() => setIsCartOpen(!isCartOpen)}
          onOrderToggle={() => setIsOrderOpen(true)}
        />

        {/* Main Scroll Content */}
        <main>
          {/* Card 1 Layout: Hero section showcasing Tiebou Diène */}
          <HeroSection
            onExploreClick={handleScrollToMenu}
            onOrderClick={() => setIsOrderOpen(true)}
          />

          {/* Card 2 & 3 Layouts: Staggered featured list of best sellers */}
          <FeaturedDishes
            onAddToCart={handleAddToCart}
            onOrderClick={() => setIsOrderOpen(true)}
          />

          {/* Categories Grid Menu */}
          <MenuGrid
            onAddToCart={handleAddToCart}
            onOrderClick={() => setIsOrderOpen(true)}
          />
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
                <p style={styles.contactText}>Téléphone : +221 77 264 21 63</p>
                <p style={styles.contactText}>Dakar, Sénégal</p>
              </div>
            </div>
            <div style={styles.footerBottom}>
              <p>&copy; {new Date().getFullYear()} Pass-Pass Restaurant. Tous droits réservés.</p>
              <p style={styles.creditText}>Fait avec ❤️ au Sénégal</p>
            </div>
          </div>
        </footer>
      </div>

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

      {/* Item Detail Customization Modal */}
      <ItemDetailModal
        isOpen={isDetailOpen}
        item={activeDetailItem}
        onClose={() => setIsDetailOpen(false)}
        onConfirm={handleConfirmDetail}
      />

      <FloatingContact onOrderToggle={() => setIsOrderOpen(true)} />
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

