// Gateway-ready payment service abstraction for Razorpay, PayU, and CCAvenue.
// FRONTEND DEMO ONLY:
// - Never expose API secret keys or gateway credentials in frontend code.
// - Never store card numbers or CVV in browser storage or send them to a custom API.
// - Live transactions must create orders on the backend and verify payment signatures server-side.

export const SUPPORTED_GATEWAYS = {
  RAZORPAY: 'razorpay',
  PAYU: 'payu',
  CCAVENUE: 'ccavenue',
};

function generateDemoOrderId() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MRS-ORD-${stamp}-${rand}`;
}

function generateDemoTxnRef(gateway) {
  const prefix = (gateway || 'DEMO').slice(0, 3).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `${prefix}-DEMO-${rand}`;
}

export const paymentService = {
  /**
   * Prepares a payment session.
   * In production: POST /api/payments/create-order on your backend,
   * then invoke the official Razorpay / PayU / CCAvenue SDK.
   *
   * Note: Sensitive card/CVV fields are intentionally excluded from this payload.
   */
  async initiateDemoPayment({
    gateway = SUPPORTED_GATEWAYS.RAZORPAY,
    amount,
    paymentMethodLabel,
    customer,
    items,
    simulatedOutcome = 'success',
  }) {
    // Simulate brief network latency for gateway handoff UI
    await new Promise((resolve) => setTimeout(resolve, 1100));

    const orderId = generateDemoOrderId();
    const baseResult = {
      isDemoOnly: true,
      gateway,
      orderId,
      amount,
      paymentMethod: paymentMethodLabel,
      customerName: customer.fullName,
      customerCity: customer.city,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        brand: item.brand,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      })),
      timestamp: new Date().toISOString(),
    };

    if (simulatedOutcome === 'failed') {
      return {
        ...baseResult,
        status: 'failed',
        transactionRef: null,
        failureReason:
          'Simulated demo failure: Bank or gateway declined the demo request.',
      };
    }

    if (simulatedOutcome === 'pending') {
      return {
        ...baseResult,
        status: 'pending',
        transactionRef: generateDemoTxnRef(gateway),
        pendingMessage:
          'Simulated demo pending state: Awaiting confirmation from payment provider.',
      };
    }

    return {
      ...baseResult,
      status: 'success',
      transactionRef: generateDemoTxnRef(gateway),
    };
  },

  async checkDemoStatus(existingResult) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return {
      ...existingResult,
      checkedAt: new Date().toISOString(),
      statusNote:
        'Demo check complete: Real status verification requires backend gateway webhook/API polling.',
    };
  },
};
