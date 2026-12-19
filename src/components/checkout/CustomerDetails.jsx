import { UserCheck } from 'lucide-react';

const INDIAN_STATES = [
  'Tamil Nadu',
  'Puducherry',
  'Kerala',
  'Karnataka',
  'Andhra Pradesh',
  'Telangana',
  'Maharashtra',
  'Delhi',
  'Gujarat',
  'West Bengal',
  'Other',
];

export default function CustomerDetails({ customer, onChange, errors = {}, showErrors }) {
  const fieldError = (key) => (showErrors && errors[key] ? errors[key] : '');

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-white">
          <UserCheck className="h-4 w-4" />
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-navy-950 sm:text-lg">
            1. Customer &amp; Delivery Information
          </h2>
          <p className="text-xs text-slate-500">
            Required for order confirmation and delivery coordination
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Customer Full Name *
          </label>
          <input
            type="text"
            value={customer.fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
            placeholder="Enter your full name"
            className={`w-full rounded-lg border px-3.5 py-2.5 text-base focus:outline-none sm:text-sm ${
              fieldError('fullName')
                ? 'border-crimson-600 bg-crimson-50/40'
                : 'border-slate-300 focus:border-navy-900'
            }`}
          />
          {fieldError('fullName') && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {fieldError('fullName')}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Mobile Number *
          </label>
          <input
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={customer.mobile}
            onChange={(e) =>
              onChange({ mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })
            }
            placeholder="10-digit mobile number"
            className={`w-full rounded-lg border px-3.5 py-2.5 text-base focus:outline-none sm:text-sm ${
              fieldError('mobile')
                ? 'border-crimson-600 bg-crimson-50/40'
                : 'border-slate-300 focus:border-navy-900'
            }`}
          />
          {fieldError('mobile') && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {fieldError('mobile')}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Email Address *
          </label>
          <input
            type="email"
            value={customer.email}
            onChange={(e) => onChange({ email: e.target.value })}
            placeholder="name@example.com"
            className={`w-full rounded-lg border px-3.5 py-2.5 text-base focus:outline-none sm:text-sm ${
              fieldError('email')
                ? 'border-crimson-600 bg-crimson-50/40'
                : 'border-slate-300 focus:border-navy-900'
            }`}
          />
          {fieldError('email') && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {fieldError('email')}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Delivery Address *
          </label>
          <textarea
            rows={2}
            value={customer.address}
            onChange={(e) => onChange({ address: e.target.value })}
            placeholder="House/Flat No., Street, Landmark"
            className={`w-full rounded-lg border px-3.5 py-2.5 text-base focus:outline-none sm:text-sm ${
              fieldError('address')
                ? 'border-crimson-600 bg-crimson-50/40'
                : 'border-slate-300 focus:border-navy-900'
            }`}
          />
          {fieldError('address') && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {fieldError('address')}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            City *
          </label>
          <input
            type="text"
            value={customer.city}
            onChange={(e) => onChange({ city: e.target.value })}
            placeholder="Kumbakonam"
            className={`w-full rounded-lg border px-3.5 py-2.5 text-base focus:outline-none sm:text-sm ${
              fieldError('city')
                ? 'border-crimson-600 bg-crimson-50/40'
                : 'border-slate-300 focus:border-navy-900'
            }`}
          />
          {fieldError('city') && (
            <p className="mt-1 text-xs font-medium text-crimson-600">
              {fieldError('city')}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              State *
            </label>
            <select
              value={customer.state}
              onChange={(e) => onChange({ state: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base focus:border-navy-900 focus:outline-none sm:text-sm"
            >
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              PIN Code *
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={customer.pinCode}
              onChange={(e) =>
                onChange({ pinCode: e.target.value.replace(/\D/g, '').slice(0, 6) })
              }
              placeholder="612001"
              className={`w-full rounded-lg border px-3 py-2.5 text-base focus:outline-none sm:text-sm ${
                fieldError('pinCode')
                  ? 'border-crimson-600 bg-crimson-50/40'
                  : 'border-slate-300 focus:border-navy-900'
              }`}
            />
            {fieldError('pinCode') && (
              <p className="mt-1 text-xs font-medium text-crimson-600">
                {fieldError('pinCode')}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
