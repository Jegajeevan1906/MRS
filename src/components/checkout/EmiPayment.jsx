import { Percent, Info } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { calculateSampleEmi } from '../../utils/paymentValidation';

const EMI_BANKS = [
  'HDFC Bank',
  'ICICI Bank',
  'SBI Card',
  'Axis Bank',
  'Kotak Mahindra Bank',
];

const TENURES = [3, 6, 9, 12, 18, 24];

export default function EmiPayment({ amount, value, onChange }) {
  const emiCategory = value.emiCategory || 'credit_card_emi';
  const planType = value.planType || 'standard_emi';
  const bank = value.bank || EMI_BANKS[0];
  const tenure = value.tenure || 6;

  // Sample demonstration rates only (0% for sample No Cost EMI preview, 14% p.a. for Standard EMI preview)
  const annualRate = planType === 'no_cost_emi' ? 0 : 14;
  const processingFee = planType === 'no_cost_emi' ? 0 : 199;

  const { monthlyInstallment, totalPayable } = calculateSampleEmi({
    principal: amount,
    tenureMonths: tenure,
    annualInterestRate: annualRate,
  });

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          <strong>Sample EMI Demonstration:</strong> Monthly instalments and rates below are sample calculations. Actual EMI eligibility, No Cost EMI availability, and approval depend on your bank and payment gateway.
        </p>
      </div>

      {/* Card EMI Category */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { id: 'credit_card_emi', label: 'Credit Card EMI' },
          { id: 'debit_card_emi', label: 'Debit Card EMI' },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange({ ...value, emiCategory: opt.id })}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
              emiCategory === opt.id
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Plan Type */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { id: 'standard_emi', label: 'Standard EMI (Sample 14% p.a.)' },
          { id: 'no_cost_emi', label: 'No Cost EMI (Sample Preview)' },
        ].map((plan) => (
          <button
            key={plan.id}
            type="button"
            onClick={() => onChange({ ...value, planType: plan.id })}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
              planType === plan.id
                ? 'border-crimson-600 bg-crimson-50 text-crimson-700'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            {plan.label}
          </button>
        ))}
      </div>

      {/* Eligible Bank */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
          Select Eligible Bank
        </label>
        <select
          value={bank}
          onChange={(e) => onChange({ ...value, bank: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base focus:border-navy-900 focus:outline-none sm:text-sm"
        >
          {EMI_BANKS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Tenure Options */}
      <div>
        <p className="mb-2 text-xs font-semibold text-slate-700">
          Select EMI Tenure
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {TENURES.map((months) => (
            <button
              key={months}
              type="button"
              onClick={() => onChange({ ...value, tenure: months })}
              className={`rounded-lg border py-2 text-xs font-bold transition-colors ${
                tenure === months
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {months}M
            </button>
          ))}
        </div>
      </div>

      {/* EMI Breakdown Table */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-navy-950">
          <Percent className="h-3.5 w-3.5 text-crimson-600" />
          <span>EMI Breakdown (Sample Demo)</span>
        </div>
        <dl className="space-y-2 text-xs">
          <div className="flex justify-between">
            <dt className="text-slate-500">Product Amount</dt>
            <dd className="font-semibold text-navy-950">{formatINR(amount)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Selected Bank</dt>
            <dd className="font-semibold text-navy-950">{bank}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Tenure</dt>
            <dd className="font-semibold text-navy-950">{tenure} Months</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Monthly Instalment</dt>
            <dd className="font-display text-sm font-bold text-crimson-600">
              {formatINR(monthlyInstallment)} / mo
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Sample Interest Rate</dt>
            <dd className="font-semibold text-navy-950">
              {annualRate === 0 ? '0% (Sample)' : `${annualRate}% p.a.`}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Sample Processing Fee</dt>
            <dd className="font-semibold text-navy-950">
              {processingFee > 0 ? formatINR(processingFee) : '₹0'}
            </dd>
          </div>
          <div className="flex justify-between border-t border-slate-100 pt-2">
            <dt className="font-bold text-navy-950">Total Payable (Sample)</dt>
            <dd className="font-display text-sm font-extrabold text-navy-950">
              {formatINR(totalPayable + processingFee)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

