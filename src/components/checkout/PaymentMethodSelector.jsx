import {
  Smartphone,
  CreditCard,
  Landmark,
  Wallet,
  CalendarClock,
} from 'lucide-react';
import UpiPayment from './UpiPayment';
import CreditCardPayment from './CreditCardPayment';
import DebitCardPayment from './DebitCardPayment';
import NetBankingPayment from './NetBankingPayment';
import WalletPayment from './WalletPayment';
import EmiPayment from './EmiPayment';

export const PAYMENT_METHODS = [
  {
    id: 'upi',
    name: 'UPI',
    description: 'Google Pay, PhonePe, Paytm, BHIM & UPI ID',
    icon: Smartphone,
  },
  {
    id: 'credit_card',
    name: 'Credit Card',
    description: 'Visa, Mastercard, RuPay & American Express',
    icon: CreditCard,
  },
  {
    id: 'debit_card',
    name: 'Debit Card',
    description: 'RuPay, Visa & Mastercard Debit Cards',
    icon: CreditCard,
  },
  {
    id: 'net_banking',
    name: 'Net Banking',
    description: 'All major Indian banks (SBI, HDFC, ICICI & more)',
    icon: Landmark,
  },
  {
    id: 'wallets',
    name: 'Wallets',
    description: 'Amazon Pay, Paytm Wallet, Mobikwik & others',
    icon: Wallet,
  },
  {
    id: 'emi',
    name: 'EMI',
    description: 'Credit/Debit Card EMI & No Cost EMI options',
    icon: CalendarClock,
  },
];

export default function PaymentMethodSelector({
  selectedMethod,
  onSelectMethod,
  orderTotal,
  upiState,
  setUpiState,
  creditCardState,
  setCreditCardState,
  debitCardState,
  setDebitCardState,
  netBankingState,
  setNetBankingState,
  walletState,
  setWalletState,
  emiState,
  setEmiState,
  showValidation,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="mb-4 border-b border-slate-100 pb-3.5">
        <h2 className="font-display text-base font-bold text-navy-950 sm:text-lg">
          1. Select Payment Method
        </h2>
        <p className="text-xs text-slate-500">
          Choose one payment option below to continue
        </p>
      </div>

      <div className="space-y-3">
        {PAYMENT_METHODS.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;

          return (
            <div
              key={method.id}
              className={`overflow-hidden rounded-xl border transition-all ${
                isSelected
                  ? 'border-navy-900 ring-2 ring-navy-900/10'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectMethod(method.id)}
                className={`flex w-full items-center gap-3.5 p-4 text-left transition-colors ${
                  isSelected ? 'bg-navy-900/[0.03]' : 'bg-white'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    isSelected ? 'border-navy-900' : 'border-slate-300'
                  }`}
                >
                  {isSelected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-navy-900" />
                  )}
                </span>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold text-navy-950">
                    {method.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {method.description}
                  </p>
                </div>
              </button>

              {isSelected && (
                <div className="border-t border-slate-100 p-3 sm:p-4">
                  {method.id === 'upi' && (
                    <UpiPayment value={upiState} onChange={setUpiState} />
                  )}
                  {method.id === 'credit_card' && (
                    <CreditCardPayment
                      value={creditCardState}
                      onChange={setCreditCardState}
                      showValidation={showValidation}
                    />
                  )}
                  {method.id === 'debit_card' && (
                    <DebitCardPayment
                      value={debitCardState}
                      onChange={setDebitCardState}
                      showValidation={showValidation}
                    />
                  )}
                  {method.id === 'net_banking' && (
                    <NetBankingPayment
                      value={netBankingState}
                      onChange={setNetBankingState}
                    />
                  )}
                  {method.id === 'wallets' && (
                    <WalletPayment value={walletState} onChange={setWalletState} />
                  )}
                  {method.id === 'emi' && (
                    <EmiPayment
                      amount={orderTotal}
                      value={emiState}
                      onChange={setEmiState}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

