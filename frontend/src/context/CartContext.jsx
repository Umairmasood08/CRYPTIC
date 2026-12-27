import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'cryptic_cart';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const addToCart = useCallback((product, size, quantity, maxStock) => {
    if (!product || maxStock <= 0 || quantity <= 0) return false;
    const variantKey = `${product.id}::${size}`;

    let added = true;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.variantKey === variantKey);
      if (existing) {
        const nextQty = Math.min(maxStock, existing.quantity + quantity);
        if (nextQty === existing.quantity) {
          added = false;
          return prev;
        }
        return prev.map((item) =>
          item.variantKey === variantKey ? { ...item, quantity: nextQty } : item
        );
      }

      return [
        ...prev,
        {
          variantKey,
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
          quantity: Math.min(maxStock, quantity),
          maxStock,
        },
      ];
    });

    return added;
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, cartCount, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
