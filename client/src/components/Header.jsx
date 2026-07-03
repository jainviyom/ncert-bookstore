import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Header() {
  const { itemCount } = useCart();
  return (
    <header className="header">
      <Link to="/" className="brand">NCERT Bookstore</Link>
      <nav>
        <Link to="/orders">My Orders</Link>
        <Link to="/cart" className="cart-link">
          Cart{itemCount > 0 && <span className="badge">{itemCount}</span>}
        </Link>
      </nav>
    </header>
  );
}
