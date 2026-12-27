import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const OrderContext = createContext(null);
const STORAGE_KEY = 'cryptic_orders';

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const createOrder = useCallback(
    ({
      customerId = null,
      customer,
      items,
      subtotal,
      discount,
      deliveryCharge,
      total,
      couponCode = null,
    }) => {
      const now = new Date().toISOString();
      const id = `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const reference = `CRY-${Math.floor(100000 + Math.random() * 900000)}`;

      const newOrder = {
        id,
        reference,
        customerId,
        customer,
        items: items.map((item) => ({
          id: item.id,
          slug: item.slug,
          name: item.name,
          size: item.size,
          quantity: item.quantity,
          unitPrice: Math.round(item.price),
          unitCost: Math.round(item.costPrice || item.price * 0.55),
          image: item.image,
        })),
        subtotal: Math.round(subtotal),
        discount: Math.round(discount),
        deliveryCharge: Math.round(deliveryCharge),
        total: Math.round(total),
        couponCode,
        paymentMethod: 'Cash on Delivery',
        paymentStatus: 'Unpaid',
        status: 'Pending',
        createdAt: now,
        isSeeded: false,
        stockRestored: false,
        statusHistory: [
          {
            status: 'Pending',
            timestamp: now,
            note: 'Demo order placed via Cash on Delivery.',
          },
        ],
      };

      setOrders((prev) => [newOrder, ...prev]);
      return newOrder;
    },
    []
  );

  const getOrderById = useCallback(
    (id) => orders.find((o) => o.id === id),
    [orders]
  );

  const cancelOrder = useCallback((orderId, note = 'Cancelled by customer.') => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        if (o.status !== 'Pending' && o.status !== 'Confirmed') return o;
        return {
          ...o,
          status: 'Cancelled',
          statusHistory: [
            ...(o.statusHistory || []),
            {
              status: 'Cancelled',
              timestamp: new Date().toISOString(),
              note,
            },
          ],
        };
      })
    );
  }, []);

  return (
    <OrderContext.Provider
      value={{ orders, setOrders, createOrder, getOrderById, cancelOrder }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return ctx;
}
