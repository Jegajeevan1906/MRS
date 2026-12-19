import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingCart,
  CheckCircle2,
  Minus,
  Plus,
  MessageSquare,
  AlertCircle,
  Star,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR, calculateDiscountPercent } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import MediaRenderer from '../components/MediaRenderer';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { visibleProducts } = useStore();
  const product = visibleProducts.find((p) => p.slug === slug);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-navy-950">
          Product Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested sample product could not be located in our catalogue.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const discount = calculateDiscountPercent(product.originalPrice, product.price);
  const similarProducts = visibleProducts.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav className="mb-6 text-xs text-slate-500">
        <Link to="/" className="hover:text-navy-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to={`/category/${product.category}`} className="hover:text-navy-900">
          {product.categoryName}
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-navy-950">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
            <MediaRenderer
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.name}
              className="mx-auto aspect-[4/3] w-full max-h-[420px] object-contain"
            />
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`h-20 w-24 overflow-hidden rounded-xl border bg-slate-50 p-2 transition-all ${
                    selectedImageIdx === idx
                      ? 'border-navy-900 ring-2 ring-navy-900/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <MediaRenderer
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-navy-900/5 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-900">
              {product.brand}
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {product.rating} (Sample)
            </span>
            <span
              className={`rounded px-2.5 py-1 text-xs font-semibold ${
                product.inStock
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {product.inStock ? 'In Stock (Demo)' : 'Out of Stock (Demo)'}
            </span>
          </div>

          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-950 sm:text-3xl">
            {product.name}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          {/* Demo Notice */}
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              <strong>Sample Product Entry:</strong> Pricing, discount, and stock status shown here are demonstration data and do not represent verified live MRS showroom inventory.
            </p>
          </div>

          {/* Price Block */}
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-navy-950">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-base text-slate-400 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="rounded bg-crimson-600 px-2 py-0.5 text-xs font-bold text-white">
                  Save {discount}% (Demo)
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Sample display price • Confirm final showroom pricing with MRS Kumbakonam.
            </p>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-slate-300 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-11 w-10 items-center justify-center text-slate-600 hover:bg-slate-100"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold text-navy-950">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="flex h-11 w-10 items-center justify-center text-slate-600 hover:bg-slate-100"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product, quantity)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <ShoppingCart className="h-4 w-4" />
              {product.inStock ? 'Add to Cart' : 'Currently Unavailable'}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors ${
                wishlisted
                  ? 'border-crimson-600 bg-crimson-50 text-crimson-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-navy-900'
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">
                {wishlisted ? 'Wishlisted' : 'Wishlist'}
              </span>
            </button>
          </div>

          {/* Product Enquiry / WhatsApp CTA */}
          <div className="mt-4">
            <Link
              to={`/contact?product=${encodeURIComponent(product.name)}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              <MessageSquare className="h-4 w-4" />
              Send Product Enquiry / WhatsApp Request
            </Link>
          </div>

          {/* Key Features */}
          <div className="mt-8">
            <h2 className="font-display text-lg font-bold text-navy-950">
              Available Features (Sample)
            </h2>
            <ul className="mt-3 space-y-2">
              {product.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          <div className="mt-8">
            <h2 className="font-display text-lg font-bold text-navy-950">
              Specifications
            </h2>
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
              <dl className="divide-y divide-slate-200 text-sm">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-1 gap-1 bg-white px-4 py-3 even:bg-slate-50 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-slate-500 sm:text-sm">{key}</dt>
                    <dd className="font-semibold text-navy-950 sm:col-span-2">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="mb-6 font-display text-2xl font-bold text-navy-950">
            Similar Products in {product.categoryName}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similarProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

