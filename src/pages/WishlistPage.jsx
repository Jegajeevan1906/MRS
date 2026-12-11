import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import MediaRenderer from '../components/MediaRenderer';
import { formatINR } from '../utils/formatters';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { visibleProducts } = useStore();

  const handleMoveToCart = (wishlistItem) => {
    const fullProduct = visibleProducts.find((p) => p.id === wishlistItem.id);
    if (fullProduct) {
      addToCart(fullProduct, 1);
      removeFromWishlist(wishlistItem.id);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Heart className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-navy-950">
          Your Wishlist is Empty
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Save your favourite televisions, refrigerators, ACs, and appliances to compare later.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Explore Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      <div className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Saved Wishlist ({items.length})
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Persisted locally in your browser • Move items to cart anytime
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <Link
              to={`/product/${item.slug}`}
              className="aspect-[4/3] w-full bg-slate-50 p-4"
            >
              <MediaRenderer
                src={item.image}
                alt={item.name}
                className="h-full w-full object-contain"
              />
            </Link>
            <div className="flex flex-1 flex-col p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {item.brand}
              </span>
              <Link
                to={`/product/${item.slug}`}
                className="mt-1 line-clamp-2 font-display text-sm font-bold text-navy-950 hover:text-crimson-600"
              >
                {item.name}
              </Link>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-lg font-bold text-navy-950">
                  {formatINR(item.price)}
                </span>
                {item.originalPrice > item.price && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatINR(item.originalPrice)}
                  </span>
                )}
              </div>

              <div className="mt-4 flex gap-2 pt-2">
                <button
                  type="button"
                  disabled={!item.inStock}
                  onClick={() => handleMoveToCart(item)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:bg-slate-300"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  Move to Cart
                </button>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(item.id)}
                  aria-label={`Remove ${item.name} from wishlist`}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-slate-500 hover:border-crimson-600 hover:text-crimson-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

