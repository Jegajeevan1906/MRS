import { useState } from 'react';
import { QrCode, CheckCircle2, Smartphone } from 'lucide-react';
import { validateUpiId } from '../../utils/paymentValidation';

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay' },
  { id: 'phonepe', name: 'PhonePe' },
  { id: 'paytm', name: 'Paytm' },
  { id: 'bhim', name: 'BHIM' },
  { id: 'other', name: 'Other UPI Apps' },
];

export default function UpiPayment({ value, onChange }) {
  const [verifyFeedback, setVerifyFeedback] = useState(null);
  const upiValidation = validateUpiId(value.upiId);

  const handleVerifyDemo = () => {
    if (!upiValidation.isValid) {
      setVerifyFeedback({ ok: false, text: upiValidation.error });
      onChange({ ...value, verified: false });
      return;
    }
    setVerifyFeedback({
      ok: true,
      text: 'Demo format verified. Live VPA verification happens via payment gateway.',
    });
    onChange({ ...value, verified: true });
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div>
        <p className="mb-2 text-xs font-semibold text-slate-700">
          Select UPI App
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {UPI_APPS.map((app) => {
            const active = value.app === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => onChange({ ...value, app: app.id })}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{app.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* UPI ID Input & Demo Verify */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
          Enter UPI ID / VPA
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={value.upiId || ''}
            onChange={(e) => {
              setVerifyFeedback(null);
              onChange({ ...value, upiId: e.target.value, verified: false });
            }}
            placeholder="e.g., customer@okicici"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base focus:border-navy-900 focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={handleVerifyDemo}
            className="rounded-lg border border-navy-900 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            Verify UPI ID (Demo)
          </button>
        </div>

        {verifyFeedback && (
          <p
            className={`mt-1.5 flex items-center gap-1.5 text-xs font-medium ${
              verifyFeedback.ok ? 'text-emerald-700' : 'text-crimson-600'
            }`}
          >
            {verifyFeedback.ok && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
            <span>{verifyFeedback.text}</span>
          </p>
        )}
      </div>

      {/* Gateway QR Code Area */}
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-center sm:flex-row sm:text-left">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-navy-900">
          <QrCode className="h-12 w-12 opacity-75" />
        </div>
        <div>
          <p className="text-xs font-bold text-navy-950">
            Dynamic UPI QR Code Area (Gateway Integration Ready)
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Demo interface only. When connected to Razorpay / PayU / CCAvenue, a live order-specific UPI QR code will be generated here.
          </p>
        </div>
      </div>
    </div>
  );
}

