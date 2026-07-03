import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function OrdersListPage() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    api.getOrders().then((data) => setOrders(data.orders));
  }, []);

  if (!orders) return <div className="page">Loading…</div>;

  if (orders.length === 0) {
    return (
      <div className="page">
        <h1>My Orders</h1>
        <p>You haven't placed any orders yet.</p>
        <Link to="/">Browse books</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>My Orders</h1>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Placed</th>
            <th>Status</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{new Date(order.created_at).toLocaleString()}</td>
              <td>{order.status}</td>
              <td>₹{order.total_amount}</td>
              <td><Link to={`/order/${order.id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
