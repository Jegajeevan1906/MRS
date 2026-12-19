import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Info,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import MediaRenderer from '../components/MediaRenderer';
import { formatINR } from '../utils/formatters';

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    totalSavings,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <ShoppingCart className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-navy-950">
          Your Shopping Cart is Empty
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Explore our sample electronics and home appliance catalogue to add items to your cart.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
            Shopping Cart ({itemCount})
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Saved locally in your browser • Sample demo pricing
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-crimson-600 hover:underline"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
            >
              <Link
                to={`/product/${item.slug}`}
                className="h-24 w-full shrink-0 overflow-hidden rounded-lg bg-slate-50 p-2 sm:w-28"
              >
                <MediaRenderer
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.brand}
                </span>
                <Link
                  to={`/product/${item.slug}`}
                  className="block font-display text-base font-bold text-navy-950 hover:text-crimson-600"
                >
                  {item.name}
                </Link>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-base font-bold text-navy-950">
                    {formatINR(item.price)}
                  </span>
                  {item.originalPrice > item.price && (
                    <span className="text-xs text-slate-400 line-through">
                      {formatINR(item.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-slate-600 hover:bg-slate-100 sm:h-9 sm:w-8"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-navy-950">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-slate-600 hover:bg-slate-100 sm:h-9 sm:w-8"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="font-display text-sm font-bold text-navy-950">
                    {formatINR(item.price * item.quantity)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-crimson-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="font-display text-lg font-bold text-navy-950">
              Order Summary (Demo)
            </h2>

            <dl className="mt-4 space-y-3 border-b border-slate-200 pb-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Subtotal ({itemCount} items)</dt>
                <dd className="font-semibold text-navy-950">{formatINR(subtotal)}</dd>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <dt>Sample Demo Savings</dt>
                  <dd className="font-semibold">−{formatINR(totalSavings)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-slate-600">Delivery / Installation</dt>
                <dd className="text-xs font-medium text-slate-500">
                  Confirm at Showroom
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-base font-bold text-navy-950">
                Estimated Total
              </span>
              <span className="font-display text-2xl font-extrabold text-navy-950">
                {formatINR(subtotal)}
              </span>
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs text-sky-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
              <p>
                Online payment is disabled in this frontend demo. Please send an enquiry to confirm showroom availability and pricing.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <Link
                to="/checkout"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-crimson-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-700"
              >
                Proceed to Secure Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-navy-950 hover:bg-slate-100"
              >
                Enquire About Cart Items
              </Link>
              <Link
                to="/products"
                className="flex w-full items-center justify-center rounded-lg px-5 py-2 text-xs font-semibold text-slate-600 hover:text-navy-950"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

