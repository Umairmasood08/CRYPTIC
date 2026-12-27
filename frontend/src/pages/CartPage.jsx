import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { formatPKR } from '../data/mockData';
import { calculateOrderTotals, validateCoupon } from '../utils/pricing';

export default function CartPage() {
  const {
    cartItems,
    subtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const [couponInput, setCouponInput] = useState(appliedCoupon?.code || '');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = validateCoupon(couponInput, subtotal);
    if (!res.valid) {
      setCouponError(res.error);
      removeCoupon();
      return;
    }
    applyCoupon(res.coupon);
    setCouponError('');
  };

  const { discount, deliveryCharge, total } = calculateOrderTotals({
    subtotal,
    appliedCoupon,
  });

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 md:px-14">
        <header className="border-b border-[#6e655d]/20 pb-8 mb-12">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
            Your Selection
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-light">
            Shopping Bag
          </h1>
        </header>

        {cartItems.length === 0 ? (
          <div className="py-24 text-center border border-[#6e655d]/20 px-6">
            <p className="font-display text-3xl font-light mb-3">
              Your shopping bag is empty
            </p>
            <p className="text-sm text-[#6e655d] mb-8">
              Discover sculptural 18k gold pieces in our archive.
            </p>
            <Link
              to="/shop"
              className="inline-block border border-[#0b0a09] px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              {cartItems.map((item) => (
                <article
                  key={item.variantKey}
                  className="flex gap-5 border-b border-[#6e655d]/20 pb-6"
                >
                  <Link
                    to={`/products/${item.slug}`}
                    className="w-24 sm:w-28 aspect-[3/4] bg-[#f5f1eb] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/products/${item.slug}`}
                          className="font-display text-2xl sm:text-3xl font-light hover:text-[#6e655d] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs uppercase tracking-[0.16em] text-[#6e655d] mt-1">
                          Size: {item.size} · Stock: {item.maxStock}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.variantKey)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#6e655d] hover:text-[#0b0a09] p-1 cursor-pointer"
                      >
                        <Trash2 size={16} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-[#6e655d]/30">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantKey, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="p-2 cursor-pointer"
                        >
                          <Minus size={14} strokeWidth={1.5} />
                        </button>
                        <span className="px-4 text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantKey, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.maxStock}
                          aria-label="Increase quantity"
                          className="p-2 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus size={14} strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-[#0b0a09]">
                          {formatPKR(item.price * item.quantity)}
                        </p>
                        <p className="text-xs text-[#6e655d]">
                          {formatPKR(item.price)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              <Link
                to="/shop"
                className="inline-block text-xs uppercase tracking-[0.2em] border-b border-[#0b0a09] pb-1 hover:text-[#6e655d] hover:border-[#6e655d] transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>

            <aside className="lg:col-span-4 bg-[#f5f1eb] p-6 md:p-8 border border-[#6e655d]/20 space-y-6">
              <h2 className="font-display text-3xl font-light border-b border-[#6e655d]/20 pb-4">
                Order Summary
              </h2>

              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="block text-xs uppercase tracking-[0.18em] text-[#6e655d]">
                  Discount Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="CRYPTIC10"
                    className="flex-1 bg-[#faf8f5] border border-[#6e655d]/30 px-3 py-2 text-xs uppercase tracking-wider focus:outline-none focus:border-[#0b0a09]"
                  />
                  <button
                    type="submit"
                    className="border border-[#0b0a09] px-4 py-2 text-xs uppercase tracking-[0.16em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-xs text-red-700">{couponError}</p>
                )}
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-xs text-[#0b0a09]">
                    <span>
                      Applied: {appliedCoupon.code} ({appliedCoupon.description})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removeCoupon();
                        setCouponInput('');
                      }}
                      className="underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-3 border-t border-[#6e655d]/20 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6e655d]">Subtotal</span>
                  <span>{formatPKR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#3d352e]">
                    <span>Discount</span>
                    <span>− {formatPKR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#6e655d]">Delivery Charges</span>
                  <span>{formatPKR(deliveryCharge)}</span>
                </div>
                <div className="flex justify-between border-t border-[#6e655d]/20 pt-3 text-base font-medium">
                  <span>Total</span>
                  <span>{formatPKR(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-[#0b0a09] text-[#f5f1eb] py-4 text-center text-xs uppercase tracking-[0.2em] hover:bg-[#3d352e] transition-colors"
              >
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
