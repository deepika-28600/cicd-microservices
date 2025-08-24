import express from 'express';
import fetch from 'node-fetch';

const app = express();
const port = process.env.PORT || 3001;
const USER_URL = process.env.USER_URL || 'http://user-service:8000/users/1';

app.get('/orders/health', (req, res) => res.json({ ok: true, service: 'order-service' }));
app.get('/orders/sample', async (req, res) => {
  try {
    const r = await fetch(USER_URL);
    const user = await r.json();
    res.json({ orderId: 42, user });
  } catch (e) {
    res.status(500).json({ error: e.toString() });
  }
});

app.listen(port, () => console.log(`Order service on ${port}`));
