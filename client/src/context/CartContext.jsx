import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);

  const refreshCart = useCallback(async () => {
    const data = await api.getCart();
    setItems(data.items);
    setSubtotal(data.subtotal);
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, subtotal, itemCount, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
