import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import MediaRenderer from './MediaRenderer';
import { formatINR, calculateDiscountPercent } from '../utils/formatters';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);
  const discount = calculateDiscountPercent(product.originalPrice, product.price);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg">
      {/* Image & Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50 p-4">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <MediaRenderer
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Top-left badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="rounded bg-crimson-600 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white">
              {discount}% OFF (Demo)
            </span>
          )}
          {!product.inStock && (
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-white">
              Out of Stock (Demo)
            </span>
          )}
        </div>

        {/* Top-right wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
            wishlisted
              ? 'border-crimson-600 bg-crimson-600 text-white'
              : 'border-slate-200 bg-white/95 text-slate-600 hover:border-crimson-600 hover:text-crimson-600'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-700">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="line-clamp-2 min-h-[2.75rem] font-display text-sm font-semibold leading-snug text-navy-950 transition-colors hover:text-crimson-600 sm:text-[15px]"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-xs text-slate-500">
          {product.shortDescription}
        </p>

        {/* Pricing */}
        <div className="mt-3 flex flex-wrap items-baseline gap-2">
          <span className="font-display text-lg font-bold text-navy-950">
            {formatINR(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-slate-400 line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
          <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
            Sample Price
          </span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2 pt-2">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            {product.inStock ? 'Add to Cart' : 'Unavailable'}
          </button>
          <Link
            to={`/product/${product.slug}`}
            aria-label={`View details for ${product.name}`}
            className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-navy-900 hover:text-navy-900"
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Details</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

