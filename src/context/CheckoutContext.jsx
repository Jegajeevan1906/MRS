import { createContext, useContext, useState, useMemo } from 'react';

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children }) {
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [lastPaymentResult, setLastPaymentResult] = useState(null);

  const value = useMemo(
    () => ({
      selectedMethod,
      setSelectedMethod,
      lastPaymentResult,
      setLastPaymentResult,
    }),
    [selectedMethod, lastPaymentResult]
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
