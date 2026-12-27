export const DEFAULT_DELIVERY_CHARGE = 500;

export const INITIAL_COUPONS = [
  {
    id: 'cpn-1',
    code: 'CRYPTIC10',
    type: 'percent',
    value: 10,
    minOrder: 0,
    expiresAt: '2027-12-31',
    usageLimit: 100,
    usageCount: 0,
    active: true,
    description: '10% Off',
  },
  {
    id: 'cpn-2',
    code: 'ATELIER5000',
    type: 'fixed',
    value: 5000,
    minOrder: 0,
    expiresAt: '2027-12-31',
    usageLimit: 100,
    usageCount: 0,
    active: true,
    description: 'PKR 5,000 Off',
  },
];

export function validateCoupon(codeInput, subtotal, coupons = INITIAL_COUPONS) {
  const code = (codeInput || '').trim().toUpperCase();
  if (!code) {
    return { valid: false, error: 'Please enter a discount code.' };
  }

  const coupon = coupons.find((c) => c.code.toUpperCase() === code);
  if (!coupon) {
    return { valid: false, error: 'Invalid discount code.' };
  }
  if (!coupon.active) {
    return { valid: false, error: 'This coupon is currently inactive.' };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date(new Date().toDateString())) {
    return { valid: false, error: 'This coupon has expired.' };
  }
  if (coupon.usageLimit > 0 && coupon.usageCount >= coupon.usageLimit) {
    return { valid: false, error: 'This coupon has reached its usage limit.' };
  }
  if (subtotal < (coupon.minOrder || 0)) {
    return {
      valid: false,
      error: `Minimum order of PKR ${Number(coupon.minOrder).toLocaleString('en-PK')} required.`,
    };
  }

  return { valid: true, coupon };
}

export function calculateOrderTotals({
  subtotal,
  appliedCoupon = null,
  deliveryCharge = DEFAULT_DELIVERY_CHARGE,
}) {
  const safeSubtotal = Math.max(0, Math.round(subtotal || 0));
  const safeDelivery = safeSubtotal > 0 ? Math.max(0, Math.round(deliveryCharge || 0)) : 0;

  let discount = 0;
  if (appliedCoupon && safeSubtotal > 0) {
    if (appliedCoupon.type === 'percent') {
      discount = Math.round((safeSubtotal * appliedCoupon.value) / 100);
    } else {
      discount = Math.min(safeSubtotal, Math.round(appliedCoupon.value));
    }
  }

  const total = Math.max(0, safeSubtotal - discount + safeDelivery);

  return {
    subtotal: safeSubtotal,
    discount,
    deliveryCharge: safeDelivery,
    total,
  };
}
