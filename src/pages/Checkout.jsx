import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Lock,
  ShieldCheck,
  ShoppingCart,
  ArrowRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCheckout } from '../context/CheckoutContext';
import { formatINR } from '../utils/formatters';
import {
  validateCustomerDetails,
  validateUpiId,
  validateCardDetails,
} from '../utils/paymentValidation';
import { paymentService, SUPPORTED_GATEWAYS } from '../services/paymentService';
import CustomerDetails from '../components/checkout/CustomerDetails';
import OrderSummary from '../components/checkout/OrderSummary';
import PaymentMethodSelector, {
  PAYMENT_METHODS,
} from '../components/checkout/PaymentMethodSelector';

export default function Checkout() {
  const { items, itemCount, subtotal, totalSavings, clearCart } = useCart();
  const {
    customer,
    updateCustomer,
    selectedMethod,
    setSelectedMethod,
    setLastPaymentResult,
  } = useCheckout();
  const navigate = useNavigate();

  const deliveryCharge = 0;
  const finalTotal = subtotal + deliveryCharge;

  // Ephemeral payment form states (card/CVV are NEVER persisted to browser storage)
  const [upiState, setUpiState] = useState({ app: 'gpay', upiId: '', verified: false });
  const [creditCardState, setCreditCardState] = useState({
    holderName: '',
    number: '',
    expiry: '',
    cvv: '',
  });
  const [debitCardState, setDebitCardState] = useState({
    holderName: '',
    number: '',
    expiry: '',
    cvv: '',
  });
  const [netBankingState, setNetBankingState] = useState({ bank: 'State Bank of India' });
  const [walletState, setWalletState] = useState({ wallet: 'amazon_pay' });
  const [emiState, setEmiState] = useState({
    emiCategory: 'credit_card_emi',
    planType: 'standard_emi',
    bank: 'HDFC Bank',
    tenure: 6,
  });

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [simulatedOutcome, setSimulatedOutcome] = useState('success');
  const [processing, setProcessing] = useState(false);

  const customerValidation = useMemo(
    () => validateCustomerDetails(customer),
    [customer]
  );

  const isPaymentMethodValid = useMemo(() => {
    if (!selectedMethod) return false;
    if (selectedMethod === 'upi') {
      return validateUpiId(upiState.upiId).isValid || Boolean(upiState.app);
    }
    if (selectedMethod === 'credit_card') {
      return validateCardDetails(creditCardState).isValid;
    }
    if (selectedMethod === 'debit_card') {
      return validateCardDetails(debitCardState).isValid;
    }
    if (selectedMethod === 'net_banking') {
      return Boolean(netBankingState.bank);
    }
    if (selectedMethod === 'wallets') {
      return Boolean(walletState.wallet);
    }
    if (selectedMethod === 'emi') {
      return Boolean(emiState.bank && emiState.tenure);
    }
    return false;
  }, [
    selectedMethod,
    upiState,
    creditCardState,
    debitCardState,
    netBankingState,
    walletState,
    emiState,
  ]);

  const canSubmit =
    items.length > 0 &&
    customerValidation.isValid &&
    isPaymentMethodValid &&
    termsAccepted &&
    !processing;

  const selectedMethodObj = PAYMENT_METHODS.find((m) => m.id === selectedMethod);

  const handlePayNow = async (e) => {
    e.preventDefault();
    setShowValidation(true);

    if (!customerValidation.isValid || !isPaymentMethodValid || !termsAccepted) {
      return;
    }

    setProcessing(true);
    try {
      const result = await paymentService.initiateDemoPayment({
        gateway: SUPPORTED_GATEWAYS.RAZORPAY,
        amount: finalTotal,
        paymentMethodLabel: selectedMethodObj?.name || selectedMethod,
        customer,
        items,
        simulatedOutcome,
      });

      setLastPaymentResult(result);

      if (result.status === 'success') {
        clearCart();
        navigate('/payment/success');
      } else if (result.status === 'pending') {
        navigate('/payment/pending');
      } else {
        navigate('/payment/failed');
      }
    } finally {
      setProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <ShoppingCart className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-navy-950">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Add electronics or home appliances to your cart before proceeding to Secure Checkout.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Browse Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/70 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4">
        {/* Page Header */}
        <div className="mb-6 flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              <Lock className="h-3.5 w-3.5" />
              MRS Secure Checkout (Frontend Demo)
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-950 sm:text-3xl">
              Secure Checkout
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Choose your preferred payment method to complete your purchase.
            </p>
          </div>
          <Link
            to="/cart"
            className="text-xs font-semibold text-navy-900 hover:underline"
          >
            &larr; Back to Cart
          </Link>
        </div>

        {/* Mobile Compact Order Summary */}
        <div className="mb-5 lg:hidden">
          <OrderSummary
            items={items}
            itemCount={itemCount}
            subtotal={subtotal}
            discount={totalSavings}
            deliveryCharge={deliveryCharge}
            finalTotal={finalTotal}
          />
        </div>

        <form onSubmit={handlePayNow} className="grid gap-6 lg:grid-cols-12">
          {/* Left Section: Customer Info + Payment Methods + Final Payment */}
          <div className="space-y-6 lg:col-span-7 xl:col-span-8">
            <CustomerDetails
              customer={customer}
              onChange={updateCustomer}
              errors={customerValidation.errors}
              showErrors={showValidation}
            />

            <PaymentMethodSelector
              selectedMethod={selectedMethod}
              onSelectMethod={setSelectedMethod}
              orderTotal={finalTotal}
              upiState={upiState}
              setUpiState={setUpiState}
              creditCardState={creditCardState}
              setCreditCardState={setCreditCardState}
              debitCardState={debitCardState}
              setDebitCardState={setDebitCardState}
              netBankingState={netBankingState}
              setNetBankingState={setNetBankingState}
              walletState={walletState}
              setWalletState={setWalletState}
              emiState={emiState}
              setEmiState={setEmiState}
              showValidation={showValidation}
            />

            {/* Final Payment Section */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-display text-base font-bold text-navy-950 sm:text-lg">
                    3. Review &amp; Confirm Payment
                  </h2>
                  <p className="text-xs text-slate-500">
                    Selected Method:{' '}
                    <strong className="text-navy-950">
                      {selectedMethodObj?.name || 'None'}
                    </strong>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Total Payable
                  </p>
                  <p className="font-display text-xl font-extrabold text-navy-950">
                    {formatINR(finalTotal)}
                  </p>
                </div>
              </div>

              {/* Demo Gateway Outcome Selector */}
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <div className="flex-1">
                    <p className="font-bold">
                      Frontend Demo Mode (No Live Payment Gateway Connected)
                    </p>
                    <p className="mt-0.5 text-[11px]">
                      Real payments require backend order creation and server-side signature verification. Select a demo outcome below to test result screens:
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {[
                        { id: 'success', label: 'Simulate Success (Demo)' },
                        { id: 'failed', label: 'Simulate Failure (Demo)' },
                        { id: 'pending', label: 'Simulate Pending (Demo)' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSimulatedOutcome(opt.id)}
                          className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            simulatedOutcome === opt.id
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-amber-300 bg-white text-amber-900 hover:bg-amber-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms & Privacy */}
              <div className="mt-4 space-y-2">
                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-0.5 rounded accent-navy-900"
                  />
                  <span>
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => setPrivacyOpen((prev) => !prev)}
                      className="font-semibold text-navy-900 underline"
                    >
                      Terms &amp; Conditions and Privacy Policy
                    </button>{' '}
                    for this MRS checkout demonstration.
                  </span>
                </label>

                {privacyOpen && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600">
                    <strong>Privacy &amp; Security Notice:</strong> Customer delivery inputs are kept temporarily in your browser session for demo continuity. Card numbers and CVV are never stored, logged, or transmitted.
                  </div>
                )}
              </div>

              {showValidation && (!customerValidation.isValid || !isPaymentMethodValid || !termsAccepted) && (
                <p className="mt-3 text-xs font-semibold text-crimson-600">
                  Please complete all required customer details, valid payment information, and accept the Terms &amp; Conditions.
                </p>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                onClick={() => setShowValidation(true)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-crimson-600 px-6 py-3.5 font-display text-sm font-bold text-white shadow-md transition-colors hover:bg-crimson-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing Demo Checkout...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Pay {formatINR(finalTotal)}
                  </>
                )}
              </button>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>Gateway-ready for Razorpay, PayU &amp; CCAvenue</span>
              </div>
            </section>
          </div>

          {/* Right Section: Desktop Sticky Order Summary */}
          <aside className="hidden lg:col-span-5 lg:block xl:col-span-4">
            <div className="sticky top-28">
              <OrderSummary
                items={items}
                itemCount={itemCount}
                subtotal={subtotal}
                discount={totalSavings}
                deliveryCharge={deliveryCharge}
                finalTotal={finalTotal}
              />
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
