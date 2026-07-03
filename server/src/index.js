import express from 'express';
import cors from 'cors';
import './db.js';
import { catalogRouter } from './routes/catalog.routes.js';
import { cartRouter } from './routes/cart.routes.js';
import { ordersRouter } from './routes/orders.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api', catalogRouter);
app.use('/api', cartRouter);
app.use('/api', ordersRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
