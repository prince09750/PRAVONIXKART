import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from "react-hot-toast";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // ✅ 1. Cart state with LocalStorage Memory
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('pravonix_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // ✅ 2. User state with LocalStorage Memory
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('pravonix_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // ✅ 3. Sync Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('pravonix_cart', JSON.stringify(cart));
  }, [cart]);

  // ✅ 4. Add to Cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const isExist = prevCart.find((item) => item.id === product.id);
      if (isExist) {
        toast.success(`Quantity increased: ${product.name}`);
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      toast.success(`${product.name} added to cart!`);
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // ✅ 5. Remove/Decrease Quantity
  const removeFromCart = (id) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === id);
      if (!existingItem) return prevCart;

      if (existingItem.quantity > 1) {
        return prevCart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        );
      } else {
        toast.error("Item removed from cart");
        return prevCart.filter((item) => item.id !== id);
      }
    });
  };

  // ✅ 6. Clear Cart (Order Complete hone ke baad use hoga)
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('pravonix_cart');
  };

  // ✅ 7. REAL LOGIN FUNCTION
  const login = (userData) => {
    // userData mein { name, email, role } hona chahiye
    setUser(userData);
    localStorage.setItem('pravonix_user', JSON.stringify(userData));
    toast.success(`Welcome back, ${userData.name}!`);
  };

  // ✅ 8. REAL LOGOUT FUNCTION
  const logout = () => {
    setUser(null);
    localStorage.removeItem('pravonix_user');
    toast.success("Logged out successfully");
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      clearCart, 
      cartTotal, 
      cartCount, 
      user, 
      login, 
      logout 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};

export default CartContext;