import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { api } from '../api.js';
import CartItemRow from '../components/CartItemRow.jsx';

export default function CartPage() {
  const { items, subtotal, refreshCart } = useCart();
  const navigate = useNavigate();

  async function handleUpdateQuantity(itemId, quantity) {
    await api.updateCartItem(itemId, quantity);
    await refreshCart();
  }

  async function handleRemove(itemId) {
    await api.removeCartItem(itemId);
    await refreshCart();
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/">Browse books</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Your Cart</h1>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemove}
            />
          ))}
        </tbody>
      </table>
      <div className="subtotal">Subtotal: ₹{subtotal}</div>
      <button onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
    </div>
  );
}
