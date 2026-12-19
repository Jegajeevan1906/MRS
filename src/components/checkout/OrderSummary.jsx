import { useState } from 'react';
import { ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import MediaRenderer from '../MediaRenderer';

export default function OrderSummary({
  items,
  itemCount,
  subtotal,
  discount,
  deliveryCharge = 0,
  finalTotal,
}) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Compact Mobile Header Toggle */}
      <button
        type="button"
        onClick={() => setMobileExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 p-4 text-left lg:hidden"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900/5 text-navy-900">
            <ShoppingBag className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-navy-950">
              Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </p>
            <p className="text-xs text-slate-500">
              {mobileExpanded ? 'Tap to collapse' : 'Tap to view items'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-display text-base font-extrabold text-navy-950">
            {formatINR(finalTotal)}
          </span>
          {mobileExpanded ? (
            <ChevronUp className="h-4 w-4 text-slate-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" />
          )}
        </div>
      </button>

      {/* Desktop Header */}
      <div className="hidden items-center justify-between border-b border-slate-100 px-6 py-4 lg:flex">
        <h2 className="font-display text-lg font-bold text-navy-950">
          Order Summary
        </h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          {itemCount} {itemCount === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {/* Collapsible Body on Mobile, Always Open on Desktop */}
      <div
        className={`${
          mobileExpanded ? 'block border-t border-slate-100' : 'hidden'
        } p-4 sm:p-6 lg:block`}
      >
        <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-slate-50 p-1">
                <MediaRenderer
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.brand}
                </p>
                <p className="line-clamp-2 text-xs font-semibold text-navy-950 sm:text-sm">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Qty: {item.quantity} &times; {formatINR(item.price)}
                </p>
              </div>
              <span className="shrink-0 font-display text-sm font-bold text-navy-950">
                {formatINR(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-600">Product Subtotal</dt>
            <dd className="font-semibold text-navy-950">{formatINR(subtotal)}</dd>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>Sample MRP Savings</dt>
              <dd className="font-semibold">&minus;{formatINR(discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-slate-600">Delivery Charge</dt>
            <dd className="font-medium text-emerald-700">
              {deliveryCharge > 0 ? formatINR(deliveryCharge) : 'Free'}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex items-baseline justify-between border-t border-slate-200 pt-4">
          <span className="font-display text-base font-bold text-navy-950">
            Total Payable
          </span>
          <span className="font-display text-2xl font-extrabold text-navy-950">
            {formatINR(finalTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}

