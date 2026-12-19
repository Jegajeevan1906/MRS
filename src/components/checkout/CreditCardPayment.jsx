import { useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import {
  formatCardNumber,
  formatExpiry,
  validateCardDetails,
} from '../../utils/paymentValidation';

const SUPPORTED_NETWORKS = ['Visa', 'Mastercard', 'RuPay', 'American Express'];

export default function CreditCardPayment({ value, onChange, showValidation }) {
  const [showCvv, setShowCvv] = useState(false);
  const validation = validateCardDetails(value);

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700">
          Supported Networks
        </span>
        <div className="flex flex-wrap gap-1.5">
          {SUPPORTED_NETWORKS.map((net) => (
            <span
              key={net}
              className={`rounded border px-2 py-0.5 text-[10px] font-bold ${
                validation.network === net
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {net}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Cardholder Name *
          </label>
          <input
            type="text"
            autoComplete="off"
            value={value.holderName || ''}
            onChange={(e) => onChange({ ...value, holderName: e.target.value })}
            placeholder="Name as printed on card"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base focus:border-navy-900 focus:outline-none sm:text-sm"
          />
          {showValidation && validation.errors.holderName && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {validation.errors.holderName}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Credit Card Number *
          </label>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={value.number || ''}
            onChange={(e) =>
              onChange({ ...value, number: formatCardNumber(e.target.value) })
            }
            placeholder="0000 0000 0000 0000"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-base focus:border-navy-900 focus:outline-none sm:text-sm"
          />
          {showValidation && validation.errors.number && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {validation.errors.number}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Expiry (MM/YY) *
          </label>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={5}
            value={value.expiry || ''}
            onChange={(e) =>
              onChange({ ...value, expiry: formatExpiry(e.target.value) })
            }
            placeholder="MM/YY"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-base focus:border-navy-900 focus:outline-none sm:text-sm"
          />
          {showValidation && validation.errors.expiry && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {validation.errors.expiry}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            CVV *
          </label>
          <div className="relative">
            <input
              type={showCvv ? 'text' : 'password'}
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              value={value.cvv || ''}
              onChange={(e) =>
                onChange({
                  ...value,
                  cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                })
              }
              placeholder="•••"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-10 font-mono text-base focus:border-navy-900 focus:outline-none sm:text-sm"
            />
            <button
              type="button"
              onClick={() => setShowCvv((prev) => !prev)}
              aria-label={showCvv ? 'Hide CVV' : 'Show CVV'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
            >
              {showCvv ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {showValidation && validation.errors.cvv && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {validation.errors.cvv}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-3 text-[11px] text-slate-600">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
        <p>
          <strong>Gateway-Ready Demo Interface:</strong> Card numbers and CVV are never stored in browser storage or logged. Live payments will use tokenised gateway components.
        </p>
      </div>
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
        <Lock className="h-3 w-3" />
        <span>256-bit SSL secured checkout flow (Demo preview)</span>
      </div>
    </div>
  );
}

