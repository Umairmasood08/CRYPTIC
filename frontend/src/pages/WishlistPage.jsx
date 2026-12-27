import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/shop/ProductCard';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/mockData';

export default function WishlistPage() {
  const { wishlistIds, toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();

  const savedProducts = PRODUCTS.filter(
    (p) => wishlistIds.includes(p.id) && p.published
  );

  return (
    <div className="min-h-screen w-full bg-[#faf8f5] text-[#0b0a09] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 md:pt-36 pb-24 px-6 md:px-14">
        <header className="border-b border-[#6e655d]/20 pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#6e655d] mb-2">
              Saved Pieces
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-light">
              Wishlist
            </h1>
          </div>
          <span className="text-xs uppercase tracking-[0.18em] text-[#6e655d]">
            {savedProducts.length}{' '}
            {savedProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        </header>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center border border-[#6e655d]/20 px-6">
            <p className="font-display text-3xl font-light mb-3">
              Your wishlist is empty
            </p>
            <p className="text-sm text-[#6e655d] mb-8">
              Save pieces you wish to revisit while exploring the archive.
            </p>
            <Link
              to="/shop"
              className="inline-block border border-[#0b0a09] px-7 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
            >
              Explore Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {savedProducts.map((product) => {
              const hasSingleVariant =
                product.sizes.length === 1 && product.stock > 0;
              return (
                <div key={product.id} className="flex flex-col gap-3">
                  <ProductCard
                    product={product}
                    isWishlisted={isWishlisted(product.id)}
                    onToggleWishlist={toggleWishlist}
                  />

                  {product.stock === 0 ? (
                    <button
                      type="button"
                      disabled
                      className="w-full border border-[#6e655d]/30 py-2.5 text-xs uppercase tracking-[0.18em] text-[#6e655d] cursor-not-allowed"
                    >
                      Out of Stock
                    </button>
                  ) : hasSingleVariant ? (
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(product, product.sizes[0], 1, product.stock)
                      }
                      className="w-full bg-[#0b0a09] text-[#f5f1eb] py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-[#3d352e] transition-colors cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  ) : (
                    <Link
                      to={`/products/${product.slug}`}
                      className="w-full border border-[#0b0a09] py-2.5 text-center text-xs uppercase tracking-[0.18em] hover:bg-[#0b0a09] hover:text-[#f5f1eb] transition-colors"
                    >
                      Select Size
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
