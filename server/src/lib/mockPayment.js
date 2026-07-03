export function validateMockPayment(payment) {
  if (!payment) return 'Payment details are required';

  const { cardName, cardNumber, expiry, cvv } = payment;

  if (!cardName || cardName.trim().length < 2) {
    return 'Cardholder name is required';
  }
  if (!/^\d{16}$/.test((cardNumber || '').replace(/\s/g, ''))) {
    return 'Card number must be 16 digits';
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry || '')) {
    return 'Expiry must be in MM/YY format';
  }
  const [mm, yy] = expiry.split('/').map(Number);
  const expiryDate = new Date(2000 + yy, mm); // first day of month after expiry
  if (expiryDate <= new Date()) {
    return 'Card has expired';
  }
  if (!/^\d{3,4}$/.test(cvv || '')) {
    return 'CVV must be 3 or 4 digits';
  }

  return null;
}

export function last4(cardNumber) {
  const digits = cardNumber.replace(/\s/g, '');
  return digits.slice(-4);
}
