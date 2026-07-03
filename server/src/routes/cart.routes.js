import { Router } from 'express';
import { db } from '../db.js';
import { requireSession } from '../middleware/session.js';
import { getChapter } from '../lib/catalogStore.js';

export const cartRouter = Router();
cartRouter.use(requireSession);

function computeSubtotal(items) {
  return items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
}

cartRouter.get('/cart', (req, res) => {
  const items = db
    .prepare('SELECT * FROM cart_items WHERE session_id = ? ORDER BY created_at')
    .all(req.sessionId);
  res.json({ items, subtotal: computeSubtotal(items) });
});

cartRouter.post('/cart/items', (req, res) => {
  const { bookCode, chapterNumber } = req.body || {};
  if (!bookCode || !chapterNumber) {
    return res.status(400).json({ error: 'bookCode and chapterNumber are required' });
  }

  const found = getChapter(bookCode, Number(chapterNumber));
  if (!found) {
    return res.status(404).json({ error: 'Chapter not found in catalog' });
  }
  const { entry, chapter } = found;

  const existing = db
    .prepare(
      'SELECT * FROM cart_items WHERE session_id = ? AND book_code = ? AND chapter_number = ?'
    )
    .get(req.sessionId, bookCode, chapter.chapterNumber);

  if (existing) {
    db.prepare('UPDATE cart_items SET quantity = quantity + 1 WHERE id = ?').run(existing.id);
  } else {
    db.prepare(
      `INSERT INTO cart_items
        (session_id, class_number, subject_slug, book_code, chapter_number, title, pdf_url, unit_price, quantity)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`
    ).run(
      req.sessionId,
      entry.classNumber,
      entry.subjectSlug,
      entry.bookCode,
      chapter.chapterNumber,
      `${entry.bookTitle} — Ch ${chapter.chapterNumber}: ${chapter.title}`,
      chapter.pdfUrl,
      chapter.mockPrice
    );
  }

  const items = db
    .prepare('SELECT * FROM cart_items WHERE session_id = ? ORDER BY created_at')
    .all(req.sessionId);
  res.status(201).json({ items, subtotal: computeSubtotal(items) });
});

cartRouter.patch('/cart/items/:itemId', (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body || {};
  const item = db
    .prepare('SELECT * FROM cart_items WHERE id = ? AND session_id = ?')
    .get(itemId, req.sessionId);
  if (!item) return res.status(404).json({ error: 'Cart item not found' });

  if (Number(quantity) <= 0) {
    db.prepare('DELETE FROM cart_items WHERE id = ?').run(itemId);
  } else {
    db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(Number(quantity), itemId);
  }

  const items = db
    .prepare('SELECT * FROM cart_items WHERE session_id = ? ORDER BY created_at')
    .all(req.sessionId);
  res.json({ items, subtotal: computeSubtotal(items) });
});

cartRouter.delete('/cart/items/:itemId', (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE id = ? AND session_id = ?').run(
    req.params.itemId,
    req.sessionId
  );
  const items = db
    .prepare('SELECT * FROM cart_items WHERE session_id = ? ORDER BY created_at')
    .all(req.sessionId);
  res.json({ items, subtotal: computeSubtotal(items) });
});

cartRouter.delete('/cart', (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE session_id = ?').run(req.sessionId);
  res.json({ items: [], subtotal: 0 });
});
