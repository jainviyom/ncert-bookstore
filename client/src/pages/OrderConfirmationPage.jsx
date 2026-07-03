import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api.js';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getOrder(orderId).then(setData);
  }, [orderId]);

  if (!data) return <div className="page">Loading…</div>;

  const { order, items } = data;

  return (
    <div className="page">
      <h1>Order Confirmed</h1>
      <p className="order-id">Order ID: {order.id}</p>
      <p>Status: {order.status}</p>
      <p>Placed: {new Date(order.created_at).toLocaleString()}</p>
      <p>Paid with card ending in {order.payment_last4}</p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.title} × {item.quantity} — ₹{item.unit_price * item.quantity}
          </li>
        ))}
      </ul>
      <div className="subtotal">Total: ₹{order.total_amount}</div>
      <div className="actions">
        <Link to="/">Browse more books</Link>
        <Link to="/orders">My Orders</Link>
      </div>
    </div>
  );
}
