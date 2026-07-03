import { useState } from 'react';

const initialState = { cardName: '', cardNumber: '', expiry: '', cvv: '' };

export default function MockPaymentForm({ onSubmit, submitting, serverError }) {
  const [form, setForm] = useState(initialState);
  const [clientError, setClientError] = useState(null);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    if (form.cardName.trim().length < 2) return 'Cardholder name is required';
    if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) return 'Card number must be 16 digits';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) return 'Expiry must be in MM/YY format';
    if (!/^\d{3,4}$/.test(form.cvv)) return 'CVV must be 3 or 4 digits';
    return null;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setClientError(err);
      return;
    }
    setClientError(null);
    onSubmit(form);
  }

  return (
    <form className="payment-form" onSubmit={handleSubmit}>
      <p className="mock-note">This is a mock payment form for demo purposes only — no real payment is processed.</p>
      <label>
        Cardholder Name
        <input value={form.cardName} onChange={(e) => update('cardName', e.target.value)} placeholder="Jane Doe" />
      </label>
      <label>
        Card Number
        <input value={form.cardNumber} onChange={(e) => update('cardNumber', e.target.value)} placeholder="4111111111111111" maxLength={19} />
      </label>
      <div className="row">
        <label>
          Expiry (MM/YY)
          <input value={form.expiry} onChange={(e) => update('expiry', e.target.value)} placeholder="12/28" maxLength={5} />
        </label>
        <label>
          CVV
          <input value={form.cvv} onChange={(e) => update('cvv', e.target.value)} placeholder="123" maxLength={4} />
        </label>
      </div>
      {(clientError || serverError) && <p className="error">{clientError || serverError}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Placing Order…' : 'Pay & Place Order'}
      </button>
    </form>
  );
}
