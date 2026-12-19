import { Link } from 'react-router-dom';
import { XCircle, RefreshCw, ShoppingCart } from 'lucide-react';
import { useCheckout } from '../context/CheckoutContext';
import { formatINR } from '../utils/formatters';

export default function PaymentFailed() {
  const { lastPaymentResult } = useCheckout();

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:py-20">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-crimson-50 text-crimson-600">
          <XCircle className="h-9 w-9" />
        </div>
        <span className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
          Demo Only — Simulated Outcome
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Payment Failed (Demo)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {lastPaymentResult?.failureReason ||
            'The payment could not be completed. No funds were debited in this demo.'}
        </p>

        {lastPaymentResult && (
          <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500">Order Reference</dt>
              <dd className="font-mono font-bold text-navy-950">
                {lastPaymentResult.orderId}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Attempted Amount</dt>
              <dd className="font-display font-bold text-navy-950">
                {formatINR(lastPaymentResult.amount)}
              </dd>
            </div>
          </dl>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/checkout"
            className="inline-flex items-center gap-2 rounded-lg bg-crimson-600 px-6 py-3 text-sm font-semibold text-white hover:bg-crimson-700"
          >
            <RefreshCw className="h-4 w-4" />
            Retry Payment
          </Link>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-slate-50"
          >
            <ShoppingCart className="h-4 w-4" />
            Return to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

