import { Wallet, CheckCircle2, Info } from 'lucide-react';

const WALLETS = [
  {
    id: 'amazon_pay',
    name: 'Amazon Pay',
    note: 'Subject to gateway availability',
  },
  {
    id: 'paytm_wallet',
    name: 'Paytm Wallet',
    note: 'Subject to gateway availability',
  },
  {
    id: 'mobikwik',
    name: 'Mobikwik',
    note: 'Subject to gateway availability',
  },
  {
    id: 'other_wallets',
    name: 'Other Supported Wallets',
    note: 'Provider-dependent',
  },
];

export default function WalletPayment({ value, onChange }) {
  const selectedObj = WALLETS.find((w) => w.id === value.wallet);

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {WALLETS.map((wallet) => {
          const active = value.wallet === wallet.id;
          return (
            <button
              key={wallet.id}
              type="button"
              onClick={() => onChange({ ...value, wallet: wallet.id })}
              className={`flex items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                active
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
              }`}
            >
              <Wallet className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="text-xs font-bold">{wallet.name}</p>
                <p
                  className={`text-[11px] ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {wallet.note}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {selectedObj && (
        <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <p>
            <strong>{selectedObj.name}</strong> selected. Use the Pay button below to continue (Demo interface).
          </p>
        </div>
      )}

      <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 p-3 text-[11px] text-sky-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
        <p>
          Live wallet availability depends on the active payment gateway configuration (Razorpay / PayU / CCAvenue).
        </p>
      </div>
    </div>
  );
}

