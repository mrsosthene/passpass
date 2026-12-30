"use client";

import React, { useState, useEffect } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FullMenu from "@/components/FullMenu";
import CartSidebar, { CartItem } from "@/components/CartSidebar";
import OrderModal from "@/components/OrderModal";
import FloatingContact from "@/components/FloatingContact";
import { MenuItem } from "@/data/menu";
import { getDishMedia } from "@/data/dishMedia";

/** Le menu, le panier et la commande. */
export default function HomePageContent() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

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
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("passpass_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isClient]);

  // Ajoute au panier depuis la fiche d'un plat, puis ouvre le panier
  const handleAddToCart = (item: MenuItem, quantity: number) => {
    setCartItems((items) => {
      const isSame = (i: CartItem) => i.id === item.id && !i.customDetails;
      if (items.some(isSame)) return items.map((i) => (isSame(i) ? { ...i, quantity: i.quantity + quantity } : i));
      return [...items, { id: item.id, name: item.name, price: item.price, quantity, image: getDishMedia(item).mini }];
    });
    setIsCartOpen(true);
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

  const handleOpenCheckout = () => {
    setIsCartOpen(false);
    setIsOrderOpen(true);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <SiteHeader cartCount={totalCartCount} onCartToggle={() => setIsCartOpen(!isCartOpen)} />
      <main>
        <FullMenu onAddToCart={handleAddToCart} paused={isCartOpen || isOrderOpen} />
      </main>
      <SiteFooter />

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

      <FloatingContact onOrderToggle={() => setIsOrderOpen(true)} />
    </>
  );
}
