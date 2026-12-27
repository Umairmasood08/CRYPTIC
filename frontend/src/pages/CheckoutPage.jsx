import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { formatPKR } from '../data/mockData';
import { calculateOrderTotals } from '../utils/pricing';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, appliedCoupon, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { user, addresses } = useAuth();
  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: defaultAddr?.address || '',
    city: defaultAddr?.city || '',
    postalCode: defaultAddr?.postalCode || '',
    instructions: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const { discount, deliveryCharge, total } = calculateOrderTotals({
    subtotal,
    appliedCoupon,
  });

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid email address is required.';
    }
    if (!/^[0-9+\-\s()]{7,18}$/.test(form.phone.trim())) {
      next.phone = 'Valid phone number is required.';
    }
    if (!form.address.trim()) next.address = 'Delivery address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.postalCode.trim()) next.postalCode = 'Postal code is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting || cartItems.length === 0) return;
    if (!validate()) return;

    setSubmitting(true);
    const order = createOrder({
      customerId: user?.id || null,
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
        instructions: form.instructions.trim(),
      },
      items: cartItems,
      subtotal,
      discount,
      deliveryCharge,
      total,
      couponCode: appliedCoupon?.code || null,
    });

    clearCart();
    navigate(`/orders/${order.id}/confirmation`, { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 md:px-14">
        <header className="border-b border-[#6e655d]/20 pb-8 mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
            Local Demo Checkout
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-light">
            Checkout
          </h1>
        </header>

        {cartItems.length === 0 ? (
          <div className="py-24 text-center border border-[#6e655d]/20 px-6">
            <p className="font-display text-3xl font-light mb-3">
              Your shopping bag is empty
            </p>
            <p className="text-sm text-[#6e655d] mb-8">
              Add pieces to your bag before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="inline-block border border-[#0b0a09] px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            {/* Delivery & Payment Form */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-display text-3xl font-light mb-6">
                  Delivery Information
                </h2>

                {addresses.length > 0 && (
                  <div className="mb-6">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      Saved Addresses
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {addresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              address: addr.address,
                              city: addr.city,
                              postalCode: addr.postalCode || '',
                            }))
                          }
                          className="border border-[#6e655d]/35 px-3 py-1.5 text-xs hover:border-[#0b0a09] cursor-pointer"
                        >
                          {addr.label || addr.city}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+92 300 0000000"
                      className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      Delivery Address *
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                    />
                    {errors.address && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                      className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                    />
                    {errors.city && (
                      <p className="text-xs text-red-700 mt-1">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      value={form.postalCode}
                      onChange={(e) =>
                        setForm({ ...form, postalCode: e.target.value })
                      }
                      className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                    />
                    {errors.postalCode && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.postalCode}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d] mb-2">
                      Delivery Instructions (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={form.instructions}
                      onChange={(e) =>
                        setForm({ ...form, instructions: e.target.value })
                      }
                      className="w-full bg-transparent border border-[#6e655d]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#0b0a09]"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#6e655d]/20 pt-8">
                <h2 className="font-display text-3xl font-light mb-4">
                  Payment Method
                </h2>
                <div className="border border-[#0b0a09] bg-[#f5f1eb] p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Cash on Delivery</p>
                    <p className="text-xs text-[#6e655d] mt-0.5">
                      Pay in cash upon delivery (local demo order).
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#0b0a09]">
                    Selected
                  </span>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-5 bg-[#f5f1eb] p-6 md:p-8 border border-[#6e655d]/20 space-y-6">
              <h2 className="font-display text-3xl font-light border-b border-[#6e655d]/20 pb-4">
                Order Summary
              </h2>

              <ul className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <li
                    key={item.variantKey}
                    className="flex gap-4 items-center border-b border-[#6e655d]/15 pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 aspect-[3/4] object-cover bg-[#faf8f5]"
                    />
                    <div className="flex-1">
                      <p className="font-display text-lg font-light">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#6e655d]">
                        Size: {item.size} · Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-[#6e655d]/20 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6e655d]">Subtotal</span>
                  <span>{formatPKR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#3d352e]">
                    <span>
                      Discount ({appliedCoupon?.code})
                    </span>
                    <span>− {formatPKR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#6e655d]">Delivery Charges</span>
                  <span>{formatPKR(deliveryCharge)}</span>
                </div>
                <div className="flex justify-between border-t border-[#6e655d]/20 pt-3 text-base font-medium">
                  <span>Final Payable</span>
                  <span>{formatPKR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#0b0a09] text-[#f5f1eb] py-4 text-xs uppercase tracking-[0.22em] hover:bg-[#3d352e] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {submitting ? 'Placing Order...' : 'Place Order'}
              </button>
            </aside>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
