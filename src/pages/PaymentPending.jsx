import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, RefreshCw, ArrowLeft } from 'lucide-react';
import { useCheckout } from '../context/CheckoutContext';
import { paymentService } from '../services/paymentService';
import { formatINR } from '../utils/formatters';

export default function PaymentPending() {
  const { lastPaymentResult } = useCheckout();
  const [checking, setChecking] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  const handleCheckStatus = async () => {
    if (!lastPaymentResult) return;
    setChecking(true);
    try {
      const updated = await paymentService.checkDemoStatus(lastPaymentResult);
      setStatusNote(updated.statusNote);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:py-20">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
          <Clock className="h-9 w-9" />
        </div>
        <span className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
          Demo Only — Simulated Outcome
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold text-navy-950 sm:text-3xl">
          Payment Pending (Demo)
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {lastPaymentResult?.pendingMessage ||
            'Your payment confirmation is currently pending with the payment provider.'}
        </p>

        {lastPaymentResult && (
          <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500">Order ID</dt>
              <dd className="font-mono font-bold text-navy-950">
                {lastPaymentResult.orderId}
              </dd>
            </div>
            {lastPaymentResult.transactionRef && (
              <div>
                <dt className="text-xs text-slate-500">Transaction Reference</dt>
                <dd className="font-mono font-bold text-navy-950">
                  {lastPaymentResult.transactionRef}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-xs text-slate-500">Amount</dt>
              <dd className="font-display font-bold text-navy-950">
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
        )}

        {statusNote && (
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs text-sky-900">
            {statusNote}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            disabled={checking || !lastPaymentResult}
            onClick={handleCheckStatus}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${checking ? 'animate-spin' : ''}`} />
            {checking ? 'Checking...' : 'Check Status (Demo)'}
          </button>
          <Link
            to="/checkout"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

