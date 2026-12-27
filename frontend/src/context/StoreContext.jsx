import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { COLLECTIONS, PRODUCTS } from '../data/mockData';
import { DEFAULT_DELIVERY_CHARGE, INITIAL_COUPONS } from '../utils/pricing';

const StoreContext = createContext(null);

const KEYS = {
  products: 'cryptic_admin_products',
  categories: 'cryptic_admin_categories',
  coupons: 'cryptic_admin_coupons',
  inventoryLogs: 'cryptic_inventory_logs',
  productEvents: 'cryptic_product_events',
  settings: 'cryptic_store_settings',
};

const SEED_PRODUCTS = PRODUCTS.map((p, idx) => ({
  ...p,
  sku: p.sku || `CRY-${String(idx + 1).padStart(3, '0')}`,
  costPrice: p.costPrice || Math.round(p.price * 0.55),
  isSeeded: true,
}));

const SEED_CATEGORIES = COLLECTIONS.map((c) => ({
  ...c,
  published: true,
  isSeeded: true,
}));

const DEFAULT_SETTINGS = {
  storeName: 'CRYPTIC',
  contactEmail: 'atelier@cryptic.demo',
  contactPhone: '+92 300 0000000',
  currency: 'PKR',
  deliveryCharge: DEFAULT_DELIVERY_CHARGE,
  lowStockThreshold: 3,
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    loadJson(KEYS.products, SEED_PRODUCTS)
  );
  const [categories, setCategories] = useState(() =>
    loadJson(KEYS.categories, SEED_CATEGORIES)
  );
  const [coupons, setCoupons] = useState(() =>
    loadJson(KEYS.coupons, INITIAL_COUPONS)
  );
  const [inventoryLogs, setInventoryLogs] = useState(() =>
    loadJson(KEYS.inventoryLogs, [])
  );
  const [productEvents, setProductEvents] = useState(() =>
    loadJson(KEYS.productEvents, [])
  );
  const [settings, setSettings] = useState(() =>
    loadJson(KEYS.settings, DEFAULT_SETTINGS)
  );

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.products, JSON.stringify(products));
      localStorage.setItem(KEYS.categories, JSON.stringify(categories));
      localStorage.setItem(KEYS.coupons, JSON.stringify(coupons));
      localStorage.setItem(KEYS.inventoryLogs, JSON.stringify(inventoryLogs));
      localStorage.setItem(KEYS.productEvents, JSON.stringify(productEvents));
      localStorage.setItem(KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [products, categories, coupons, inventoryLogs, productEvents, settings]);

  const addProduct = useCallback((prod) => {
    const created = {
      ...prod,
      id: `cry-${Date.now()}`,
      isSeeded: false,
    };
    setProducts((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateProduct = useCallback((id, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggleProductPublish = useCallback((id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p))
    );
  }, []);

  const addCategory = useCallback((cat) => {
    const created = {
      ...cat,
      id: cat.slug || `cat-${Date.now()}`,
      href: `/collections/${cat.slug}`,
      isSeeded: false,
    };
    setCategories((prev) => [...prev, created]);
  }, []);

  const updateCategory = useCallback((id, updates) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteCategory = useCallback(
    (id) => {
      const cat = categories.find((c) => c.id === id);
      if (!cat) return { ok: false, error: 'Category not found.' };
      const hasProducts = products.some((p) => p.category === cat.slug);
      if (hasProducts) {
        return {
          ok: false,
          error: 'Cannot delete category with existing products.',
        };
      }
      setCategories((prev) => prev.filter((c) => c.id !== id));
      return { ok: true };
    },
    [categories, products]
  );

  const adjustStock = useCallback((productId, delta, reason = 'Manual adjustment') => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextStock = Math.max(0, p.stock + delta);
        setInventoryLogs((logs) => [
          {
            id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            productId: p.id,
            productName: p.name,
            sku: p.sku,
            delta,
            previousStock: p.stock,
            newStock: nextStock,
            reason,
            timestamp: new Date().toISOString(),
          },
          ...logs,
        ]);
        return { ...p, stock: nextStock };
      })
    );
  }, []);

  const addCoupon = useCallback((coupon) => {
    setCoupons((prev) => [
      { ...coupon, id: `cpn-${Date.now()}`, usageCount: 0 },
      ...prev,
    ]);
  }, []);

  const updateCoupon = useCallback((id, updates) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteCoupon = useCallback((id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const trackProductEvent = useCallback((productId, type) => {
    setProductEvents((prev) => [
      ...prev,
      {
        id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        productId,
        type, // 'view' | 'add_to_cart'
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  const updateSettings = useCallback((updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        coupons,
        inventoryLogs,
        productEvents,
        settings,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductPublish,
        addCategory,
        updateCategory,
        deleteCategory,
        adjustStock,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        trackProductEvent,
        updateSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
