import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { formatPKR } from '../../data/mockData';

export default function ProductCard({ product, isWishlisted, onToggleWishlist }) {
  const availabilityLabel =
    product.stock === 0
      ? 'Sold Out'
      : product.stock <= 3
        ? `Low Stock (${product.stock})`
        : 'In Stock';

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f1eb]">
        <Link to={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              product.hoverImage ? 'group-hover:opacity-0' : 'group-hover:scale-105 transition-transform duration-700'
            }`}
          />
          {product.hoverImage && (
            <img
              src={product.hoverImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-3 right-3 z-10 p-2.5 bg-[#0b0a09]/60 backdrop-blur-sm text-[#f5f1eb] hover:text-[#d4c4a8] transition-colors cursor-pointer"
        >
          <Heart
            size={15}
            strokeWidth={1.5}
            fill={isWishlisted ? '#d4c4a8' : 'none'}
            className={isWishlisted ? 'text-[#d4c4a8]' : ''}
          />
        </button>

        {product.stock === 0 && (
          <span className="absolute bottom-3 left-3 bg-[#0b0a09]/80 text-[#f5f1eb] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]">
            Sold Out
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1 border-b border-[#6e655d]/20 pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="font-display text-2xl font-light hover:text-[#6e655d] transition-colors"
          >
            {product.name}
          </Link>
          <span className="text-sm text-[#0b0a09] shrink-0">
            {formatPKR(product.price)}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-[#6e655d]">
          <span>{product.material}</span>
          <span
            className={
              product.stock === 0
                ? 'text-[#3d352e] line-through'
                : 'text-[#6e655d]'
            }
          >
            {availabilityLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
