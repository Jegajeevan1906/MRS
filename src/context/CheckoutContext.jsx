import { createContext, useContext, useState, useMemo, useCallback } from 'react';

const CUSTOMER_STORAGE_KEY = 'mrs_checkout_customer_v1';

const DEFAULT_CUSTOMER = {
  fullName: '',
  mobile: '',
  email: '',
  address: '',
  city: 'Kumbakonam',
  state: 'Tamil Nadu',
  pinCode: '',
};

function readCustomerFromSession() {
  try {
    const raw = window.sessionStorage.getItem(CUSTOMER_STORAGE_KEY);
    return raw ? { ...DEFAULT_CUSTOMER, ...JSON.parse(raw) } : DEFAULT_CUSTOMER;
  } catch {
    return DEFAULT_CUSTOMER;
  }
}

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children }) {
  // Only non-sensitive customer delivery details are stored in sessionStorage.
  // Card numbers and CVVs are NEVER stored in any browser storage.
  const [customer, setCustomerState] = useState(() => readCustomerFromSession());
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [lastPaymentResult, setLastPaymentResult] = useState(null);

  const updateCustomer = useCallback((updates) => {
    setCustomerState((prev) => {
      const next = { ...prev, ...updates };
      try {
        window.sessionStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      customer,
      updateCustomer,
      selectedMethod,
      setSelectedMethod,
      lastPaymentResult,
      setLastPaymentResult,
    }),
    [customer, updateCustomer, selectedMethod, lastPaymentResult]
  );

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
}
