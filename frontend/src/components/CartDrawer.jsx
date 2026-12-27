import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import gsap from 'gsap';
import { useCart } from '../context/CartContext';
import { formatPKR } from '../data/mockData';

export default function CartDrawer() {
  const {
    cartItems,
    cartCount,
    subtotal,
    drawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const panelRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, closeDrawer]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!panelRef.current || prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (drawerOpen) {
        gsap.fromTo(
          panelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
    }, panelRef);

    return () => ctx.revert();
  }, [drawerOpen]);

  if (!drawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#0b0a09]/55 backdrop-blur-xs"
        onClick={closeDrawer}
      />

      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-md bg-[#faf8f5] text-[#0b0a09] h-full flex flex-col justify-between border-l border-[#6e655d]/25"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#6e655d]/20 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#6e655d]">
              Shopping Bag
            </p>
            <p className="font-display text-2xl font-light">
              {cartCount} {cartCount === 1 ? 'Piece' : 'Pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="p-2 hover:text-[#6e655d] transition-colors cursor-pointer"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-3xl font-light mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-[#6e655d] mb-6">
                Explore the archive to add pieces to your bag.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
              >
                Explore Shop
              </Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {cartItems.map((item) => (
                <li
                  key={item.variantKey}
                  className="flex gap-4 border-b border-[#6e655d]/15 pb-6"
                >
                  <Link
                    to={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="w-20 aspect-[3/4] bg-[#f5f1eb] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-display text-xl font-light hover:text-[#6e655d] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.variantKey)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#6e655d] hover:text-[#0b0a09] p-1 cursor-pointer"
                        >
                          <Trash2 size={14} strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-xs text-[#6e655d] mt-0.5">
                        Size: {item.size}
                      </p>
                      <p className="text-xs text-[#0b0a09] mt-1">
                        {formatPKR(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#6e655d]/30">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantKey, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 cursor-pointer"
                        >
                          <Minus size={12} strokeWidth={1.5} />
                        </button>
                        <span className="px-3 text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantKey, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.maxStock}
                          aria-label="Increase quantity"
                          className="p-1.5 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus size={12} strokeWidth={1.5} />
                        </button>
                      </div>

                      <span className="text-sm">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="px-6 py-6 border-t border-[#6e655d]/20 bg-[#f5f1eb] space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[#6e655d]">
                Subtotal
              </span>
              <span className="font-display text-2xl font-light">
                {formatPKR(subtotal)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="border border-[#0b0a09] py-3 text-center text-xs uppercase tracking-[0.18em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
              >
                View Bag
              </Link>
              <button
                type="button"
                disabled
                title="Checkout will be available in a future phase"
                className="bg-[#0b0a09]/40 text-[#f5f1eb] py-3 text-xs uppercase tracking-[0.18em] cursor-not-allowed"
              >
                Checkout (Soon)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
