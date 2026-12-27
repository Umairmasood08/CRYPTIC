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
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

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
          price: Math.round(product.price),
          image: product.image,
          size,
          quantity: Math.min(maxStock, quantity),
          maxStock,
        },
      ];
    });

    if (added) {
      setDrawerOpen(true);
    }
    return added;
  }, []);

  const updateQuantity = useCallback((variantKey, nextQty) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.variantKey !== variantKey) return item;
          const clamped = Math.max(0, Math.min(item.maxStock, nextQty));
          return { ...item, quantity: clamped };
        })
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((variantKey) => {
    setCartItems((prev) =>
      prev.filter((item) => item.variantKey !== variantKey)
    );
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + Math.round(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        drawerOpen,
        openDrawer,
        closeDrawer,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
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
