// Validation & formatting helpers for MRS Checkout

export function validateCustomerDetails(customer) {
  const errors = {};
  if (!customer.fullName?.trim() || customer.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const mobileDigits = (customer.mobile || '').replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(mobileDigits)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((customer.email || '').trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!customer.address?.trim() || customer.address.trim().length < 8) {
    errors.address = 'Enter your complete delivery address.';
  }
  if (!customer.city?.trim()) {
    errors.city = 'City is required.';
  }
  if (!customer.state?.trim()) {
    errors.state = 'State is required.';
  }
  const pinDigits = (customer.pinCode || '').replace(/\D/g, '');
  if (!/^\d{6}$/.test(pinDigits)) {
    errors.pinCode = 'Enter a valid 6-digit PIN code.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateUpiId(upiId) {
  const trimmed = (upiId || '').trim();
  if (!trimmed) return { isValid: false, error: 'Enter your UPI ID (e.g., name@okaxis).' };
  const valid = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(trimmed);
  return {
    isValid: valid,
    error: valid ? '' : 'Invalid UPI ID format. Example: username@okicici',
  };
}

export function detectCardNetwork(cardNumber) {
  const digits = (cardNumber || '').replace(/\D/g, '');
  if (/^4/.test(digits)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'American Express';
  if (/^(60|6521|6522|81|82|508)/.test(digits)) return 'RuPay';
  return '';
}

export function formatCardNumber(value) {
  const digits = (value || '').replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpiry(value) {
  const digits = (value || '').replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

function luhnCheck(digits) {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = parseInt(digits[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export function validateCardDetails(card) {
  const errors = {};
  if (!card.holderName?.trim() || card.holderName.trim().length < 2) {
    errors.holderName = 'Cardholder name is required.';
  }

  const digits = (card.number || '').replace(/\D/g, '');
  const network = detectCardNetwork(digits);
  const expectedLen = network === 'American Express' ? 15 : 16;

  if (digits.length < 13 || digits.length > 16 || !luhnCheck(digits)) {
    errors.number = `Enter a valid ${expectedLen}-digit card number.`;
  }

  const expMatch = /^(\d{2})\/(\d{2})$/.exec((card.expiry || '').trim());
  if (!expMatch) {
    errors.expiry = 'Use MM/YY format.';
  } else {
    const month = parseInt(expMatch[1], 10);
    const year = 2000 + parseInt(expMatch[2], 10);
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    if (month < 1 || month > 12) {
      errors.expiry = 'Invalid month (01–12).';
    } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
      errors.expiry = 'Card has expired.';
    }
  }

  const cvvDigits = (card.cvv || '').replace(/\D/g, '');
  const cvvLen = network === 'American Express' ? 4 : 3;
  if (cvvDigits.length !== cvvLen && !(cvvDigits.length === 3 || cvvDigits.length === 4)) {
    errors.cvv = `Enter a valid ${cvvLen}-digit CVV.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    network,
  };
}

export function calculateSampleEmi({ principal, tenureMonths, annualInterestRate }) {
  if (!principal || !tenureMonths) {
    return {
      monthlyInstallment: 0,
      totalInterest: 0,
      totalPayable: principal || 0,
    };
  }
  if (!annualInterestRate || annualInterestRate <= 0) {
    const monthly = Math.round(principal / tenureMonths);
    return {
      monthlyInstallment: monthly,
      totalInterest: 0,
      totalPayable: principal,
    };
  }
  const monthlyRate = annualInterestRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
  const totalPayable = emi * tenureMonths;
  return {
    monthlyInstallment: emi,
    totalInterest: Math.max(0, totalPayable - principal),
    totalPayable,
  };
}
