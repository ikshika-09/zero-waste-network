import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCartData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCartItems(res.data.items || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartData();
  }, []);

  const addToCart = async (product) => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/add`,
        {
          item: {
            productId: product.id,
            name: product.name,
            imageUrl: product.imageUrl,
            price: product.price,
            quantity: 1,
          },
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCartItems(res.data.items);
    } catch (err) {
      console.error("Failed to add to cart:", err);
    }
  };

  const removeFromCart = async (productId) => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/delete/${productId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setCartItems(res.data.cart.items);
    } catch (err) {
      console.error("Failed to remove item from cart:", err);
    }
  };

  const clearCart = async () => {
    const token = localStorage.getItem("token");
  
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/cart/clear`, {
        headers: { Authorization: `Bearer ${token}` },
      });
  
      setCartItems([]);
    } catch (err) {
      console.error("Failed to clear cart:", err);
    }
  };

  // Update cart item quantity
  const updateQuantity = async (productId, action) => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/update/${productId}`,
        { action },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCartItems(res.data.items);
    } catch (err) {
      console.error("Failed to update item quantity:", err);
    }
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, updateQuantity, loading }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
