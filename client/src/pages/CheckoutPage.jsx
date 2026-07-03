import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { api } from '../api.js';
import MockPaymentForm from '../components/MockPaymentForm.jsx';

export default function CheckoutPage() {
  const { items, subtotal, refreshCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(payment) {
    setSubmitting(true);
    setServerError(null);
    try {
      const { order } = await api.checkout(payment);
      await refreshCart();
      navigate(`/order/${order.id}`);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link to="/">Browse books</Link>
      </div>
    );
  }

  return (
    <div className="page checkout-page">
      <h1>Checkout</h1>
      <div className="order-recap">
        <h2>Order Summary</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.title} × {item.quantity} — ₹{item.unit_price * item.quantity}
            </li>
          ))}
        </ul>
        <div className="subtotal">Total: ₹{subtotal}</div>
      </div>
      <MockPaymentForm onSubmit={handleSubmit} submitting={submitting} serverError={serverError} />
    </div>
  );
}
