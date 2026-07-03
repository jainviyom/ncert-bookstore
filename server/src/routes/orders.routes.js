import { Router } from 'express';
import crypto from 'node:crypto';
import { db } from '../db.js';
import { requireSession } from '../middleware/session.js';
import { validateMockPayment, last4 } from '../lib/mockPayment.js';

export const ordersRouter = Router();
ordersRouter.use(requireSession);

ordersRouter.post('/checkout', (req, res) => {
  const cartItems = db
    .prepare('SELECT * FROM cart_items WHERE session_id = ? ORDER BY created_at')
    .all(req.sessionId);

  if (cartItems.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const paymentError = validateMockPayment(req.body?.payment);
  if (paymentError) {
    return res.status(400).json({ error: paymentError });
  }

  const totalAmount = cartItems.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
  const orderId = `ORD-${crypto.randomUUID()}`;

  const insertOrder = db.prepare(
    `INSERT INTO orders (id, session_id, status, total_amount, payment_method, payment_last4)
     VALUES (?, ?, 'PAID', ?, 'mock-card', ?)`
  );
  const insertItem = db.prepare(
    `INSERT INTO order_items
      (order_id, class_number, subject_slug, book_code, chapter_number, title, pdf_url, unit_price, quantity)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const clearCart = db.prepare('DELETE FROM cart_items WHERE session_id = ?');

  const placeOrder = db.transaction(() => {
    insertOrder.run(orderId, req.sessionId, totalAmount, last4(req.body.payment.cardNumber));
    for (const item of cartItems) {
      insertItem.run(
        orderId,
        item.class_number,
        item.subject_slug,
        item.book_code,
        item.chapter_number,
        item.title,
        item.pdf_url,
        item.unit_price,
        item.quantity
      );
    }
    clearCart.run(req.sessionId);
  });
  placeOrder();

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
  res.status(201).json({ order, items });
});

ordersRouter.get('/orders', (req, res) => {
  const orders = db
    .prepare('SELECT * FROM orders WHERE session_id = ? ORDER BY created_at DESC')
    .all(req.sessionId);
  res.json({ orders });
});

ordersRouter.get('/orders/:orderId', (req, res) => {
  const order = db
    .prepare('SELECT * FROM orders WHERE id = ? AND session_id = ?')
    .get(req.params.orderId, req.sessionId);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
  res.json({ order, items });
});
