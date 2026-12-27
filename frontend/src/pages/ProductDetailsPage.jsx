import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Heart, Maximize2, Minus, Plus, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/shop/ProductCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../hooks/useWishlist';
import { PRODUCTS, formatPKR } from '../data/mockData';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const gallery = useMemo(() => {
    if (!product) return [];
    return [product.image, product.hoverImage].filter(Boolean);
  }, [product]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setSelectedSize(product.sizes?.[0] || 'One Size');
      setQuantity(1);
      setAddedFeedback(false);
      setZoomOpen(false);
    }
  }, [product]);

  if (!product || !product.published) {
    return (
      <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
        <Navbar />
        <main className="flex-1 pt-36 pb-24 px-6 md:px-14 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-3">
            404
          </p>
          <h1 className="font-display text-5xl font-light mb-4">
            Piece Not Found
          </h1>
          <p className="text-sm text-[#6e655d] mb-8">
            The requested piece is unavailable or no longer in the archive.
          </p>
          <Link
            to="/shop"
            className="inline-block border border-[#0b0a09] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
          >
            Return to Shop
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const availableStock = product.stock;
  const isOutOfStock = availableStock <= 0;
  const saved = isWishlisted(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id && p.published
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    const didAdd = addToCart(product, selectedSize, quantity, availableStock);
    if (didAdd) {
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 2500);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 md:pt-28 pb-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="px-6 md:px-14 py-4 text-xs uppercase tracking-[0.18em] text-[#6e655d] flex flex-wrap items-center gap-2 border-b border-[#6e655d]/15"
        >
          <Link to="/" className="hover:text-[#0b0a09] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#0b0a09] transition-colors">
            Shop
          </Link>
          <span>/</span>
          <Link
            to={`/collections/${product.category}`}
            className="capitalize hover:text-[#0b0a09] transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#0b0a09]">{product.name}</span>
        </nav>

        {/* Split-Screen Product Layout */}
        <section className="px-6 md:px-14 pt-8 md:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Photography Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div
              onClick={() => setZoomOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setZoomOpen(true);
              }}
              aria-label="Open fullscreen image viewer"
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#f5f1eb] cursor-zoom-in group"
            >
              <img
                src={gallery[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-4 right-4 bg-[#0b0a09]/70 text-[#f5f1eb] p-2.5 backdrop-blur-sm">
                <Maximize2 size={15} strokeWidth={1.5} />
              </span>
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View angle ${idx + 1}`}
                    className={`w-20 aspect-[3/4] overflow-hidden border transition-colors cursor-pointer ${
                      selectedImage === idx
                        ? 'border-[#0b0a09]'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Controls */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="border-b border-[#6e655d]/20 pb-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#6e655d] mb-2">
                {product.material}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-light leading-[1.02]">
                {product.name}
              </h1>
              <p className="text-xl mt-4 text-[#0b0a09]">
                {formatPKR(product.price)}
              </p>
            </div>

            <p className="text-sm text-[#3d352e] leading-relaxed">
              {product.description}
            </p>

            {/* Size / Variant Selection */}
            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] mb-3">
                <span className="text-[#6e655d]">Size</span>
                <span className="text-[#0b0a09]">
                  {isOutOfStock
                    ? 'Out of Stock'
                    : availableStock <= 3
                      ? `Only ${availableStock} left`
                      : `${availableStock} Available`}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setSelectedSize(sz);
                      setQuantity(1);
                    }}
                    className={`px-4 py-2 text-xs border transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'border-[#0b0a09] bg-[#0b0a09] text-[#f5f1eb]'
                        : 'border-[#6e655d]/30 text-[#0b0a09] hover:border-[#0b0a09]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4 pt-2">
              {!isOutOfStock && (
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
                    Quantity
                  </span>
                  <div className="inline-flex items-center border border-[#6e655d]/30">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="p-2.5 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Minus size={14} strokeWidth={1.5} />
                    </button>
                    <span className="px-4 text-sm">{quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(availableStock, q + 1))
                      }
                      disabled={quantity >= availableStock}
                      aria-label="Increase quantity"
                      className="p-2.5 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Plus size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="flex-1 bg-[#0b0a09] text-[#f5f1eb] py-4 px-6 text-xs uppercase tracking-[0.22em] hover:bg-[#3d352e] disabled:bg-[#6e655d]/40 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {isOutOfStock ? (
                    <span>Out of Stock</span>
                  ) : addedFeedback ? (
                    <>
                      <Check size={15} strokeWidth={1.5} />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    saved ? 'Remove from wishlist' : 'Save to wishlist'
                  }
                  className="border border-[#0b0a09] px-4 flex items-center justify-center hover:bg-[#f5f1eb] transition-colors cursor-pointer"
                >
                  <Heart
                    size={18}
                    strokeWidth={1.5}
                    fill={saved ? '#0b0a09' : 'none'}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="px-6 md:px-14 mt-24 md:mt-32 border-t border-[#6e655d]/20 pt-16">
            <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
              You May Also Consider
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light mb-10">
              From the Same Collection
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  isWishlisted={isWishlisted(rel.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Fullscreen Image Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0b0a09]/95 flex items-center justify-center p-6"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close fullscreen image"
            className="absolute top-6 right-6 text-[#f5f1eb] hover:text-[#d4c4a8] p-2 cursor-pointer"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
          <img
            src={gallery[selectedImage]}
            alt={product.name}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        </div>
      )}

      <Footer />
    </div>
  );
}
