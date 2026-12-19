import { useState, useMemo } from 'react';
import { Building2, Search, CheckCircle2 } from 'lucide-react';

const POPULAR_BANKS = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Indian Bank',
  'Canara Bank',
  'Bank of Baroda',
  'Union Bank of India',
];

const OTHER_BANKS = [
  'Federal Bank',
  'IDFC FIRST Bank',
  'IndusInd Bank',
  'Punjab National Bank',
  'Karur Vysya Bank',
  'City Union Bank',
  'South Indian Bank',
  'Tamilnad Mercantile Bank',
  'Yes Bank',
];

export default function NetBankingPayment({ value, onChange }) {
  const [search, setSearch] = useState('');

  const filteredPopular = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return POPULAR_BANKS;
    return POPULAR_BANKS.filter((b) => b.toLowerCase().includes(q));
  }, [search]);

  const filteredOther = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return OTHER_BANKS;
    return OTHER_BANKS.filter((b) => b.toLowerCase().includes(q));
  }, [search]);

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your bank..."
          className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-base focus:border-navy-900 focus:outline-none sm:text-sm"
        />
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold text-slate-700">
          Popular Indian Banks
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {filteredPopular.map((bank) => {
            const active = value.bank === bank;
            return (
              <button
                key={bank}
                type="button"
                onClick={() => onChange({ ...value, bank })}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <Building2 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{bank}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
          Other Banks
        </label>
        <select
          value={OTHER_BANKS.includes(value.bank) ? value.bank : ''}
          onChange={(e) => {
            if (e.target.value) onChange({ ...value, bank: e.target.value });
          }}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base focus:border-navy-900 focus:outline-none sm:text-sm"
        >
          <option value="">Select another bank...</option>
          {filteredOther.map((bank) => (
            <option key={bank} value={bank}>
              {bank}
            </option>
          ))}
        </select>
      </div>

      {value.bank && (
        <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <p>
            <strong>Selected Bank:</strong> {value.bank}. Clicking Pay Now will hand off to the payment gateway&apos;s bank authentication page in live mode (Demo preview here).
          </p>
        </div>
      )}
    </div>
  );
}

