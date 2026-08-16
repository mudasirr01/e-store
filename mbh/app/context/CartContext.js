"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ✅ Load from localStorage (auto-fix missing quantities)
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      const parsed = JSON.parse(savedCart).map((item) => ({
        ...item,
        quantity: item.quantity || 1, // ensure quantity always exists
      }));
      setCart(parsed);
    }
  }, []);

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Add product with unique check (id + size + color)
  const addToCart = (product) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item._id === product._id &&
          item.size === product.size &&
          item.color === product.color
      );

      if (existingIndex !== -1) {
        // Same product + same size + same color → increase quantity
        const updated = [...prev];
        updated[existingIndex].quantity =
          (updated[existingIndex].quantity || 1) + (product.quantity || 1);
        return updated;
      }

      // New product → enforce quantity
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
  };

  // ✅ Remove product by index
  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // ✅ Update quantity safely
  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return; // prevent 0 or negative
    setCart((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // ✅ Clear cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
