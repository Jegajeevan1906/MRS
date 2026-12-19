import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { useCheckout } from '../context/CheckoutContext';
import { formatINR } from '../utils/formatters';

export default function PaymentSuccess() {
  const { lastPaymentResult } = useCheckout();

  if (!lastPaymentResult || lastPaymentResult.status !== 'success') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-navy-950">
          No Verified Payment Session Found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Payment success can only be displayed after a checkout response is received.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
            Demo Only — Simulated Outcome
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold text-navy-950 sm:text-3xl">
            Payment Successful (Demo)
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Thank you, {lastPaymentResult.customerName}. Your demo checkout flow completed.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong>DEMO ONLY:</strong> No real money was charged. In live production, orders are marked paid only after server-side gateway signature verification.
          </p>
        </div>

        <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-500">Order ID</dt>
            <dd className="font-mono font-bold text-navy-950">
              {lastPaymentResult.orderId}
            </dd>
          </div>
          {lastPaymentResult.transactionRef && (
            <div>
              <dt className="text-xs text-slate-500">Transaction Reference (Demo)</dt>
              <dd className="font-mono font-bold text-navy-950">
                {lastPaymentResult.transactionRef}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs text-slate-500">Amount Paid (Demo)</dt>
            <dd className="font-display text-lg font-extrabold text-emerald-700">
              {formatINR(lastPaymentResult.amount)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Payment Method</dt>
            <dd className="font-semibold text-navy-950">
              {lastPaymentResult.paymentMethod}
            </dd>
          </div>
        </dl>

        {/* Order Summary */}
        <div className="mt-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
            Order Summary
          </h2>
          <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {lastPaymentResult.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-navy-950">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.brand} • Qty {item.quantity}
                  </p>
                </div>
                <span className="shrink-0 font-bold text-navy-950">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
