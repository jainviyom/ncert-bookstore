export default function CartItemRow({ item, onUpdateQuantity, onRemove }) {
  return (
    <tr>
      <td>{item.title}</td>
      <td>₹{item.unit_price}</td>
      <td>
        <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
        <span className="qty">{item.quantity}</span>
        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
      </td>
      <td>₹{item.unit_price * item.quantity}</td>
      <td>
        <button onClick={() => onRemove(item.id)}>Remove</button>
      </td>
    </tr>
  );
}
