import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from './db/pool.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send('Server attivo');
});

app.get('/api/prodotti', async (req, res) => {
  try {
    const r = await pool.query('SELECT id, nome, categoria, descrizione, prezzo_cents, disponibile FROM prodotti ORDER BY id');
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ errore: 'Errore nel caricamento del catalogo. Riprova più tardi' });
  }
});

app.post('/api/ordini', async (req, res) => {
  const body = req.body || {};
  console.log('ORDINE RICEVUTO:', JSON.stringify(body));
  const customer_name = typeof body.customer_name === 'string' ? body.customer_name.trim() : (typeof body.nome === 'string' ? body.nome.trim() : '');
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const consenso_demo = body.consenso_demo ?? body.consenso ?? body.demo;
  const linesRaw = body.lines || body.items || body.righe || body.carrello || body.prodotti || [];

  if (!customer_name || customer_name.length < 2 || customer_name.length > 80) {
    return res.status(400).json({ errore: 'Scrivi un nome da 2 a 80 caratteri' });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120;
  if (!emailOk) {
    return res.status(400).json({ errore: 'Scrivi una email valida' });
  }
  if (consenso_demo !== true && consenso_demo !== 'true' && consenso_demo !== 1 && consenso_demo !== 'on') {
    return res.status(400).json({ errore: 'Metti la spunta demo per continuare' });
  }
  if (!Array.isArray(linesRaw) || linesRaw.length === 0) {
    return res.status(400).json({ errore: 'Il carrello è vuoto' });
  }

  const lines = linesRaw.map(l => {
    const pidRaw = l.product_id ?? l.id ?? l.prodotto_id ?? l.productId;
    const qRaw = l.quantity ?? l.quantita ?? l.qty ?? l.qta ?? 1;
    return { product_id: String(pidRaw), quantity: Number(qRaw) };
  });

  const ids = [];
  for (const l of lines) {
    if (!l.product_id || l.product_id === 'undefined' || l.product_id === 'null') return res.status(400).json({ errore: 'Riga ordine non valida' });
    if (!Number.isInteger(l.quantity) || l.quantity < 1 || l.quantity > 10) return res.status(400).json({ errore: 'Quantità deve essere un numero intero da 1 a 10' });
    if (ids.includes(l.product_id)) return res.status(400).json({ errore: 'Prodotto duplicato nel carrello' });
    ids.push(l.product_id);
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const r = await client.query('SELECT id, nome, prezzo_cents, disponibile FROM prodotti WHERE id = ANY($1)', [ids]);
    console.log('Prodotti trovati:', r.rows.length, 'di', ids.length, ids);
    if (r.rows.length !== ids.length) {
      await client.query('ROLLBACK');
      return res.status(400).json({ errore: 'Prodotto non trovato' });
    }
    const mappa = {};
    for (const p of r.rows) mappa[p.id] = p;

    for (const l of lines) {
      if (!mappa[l.product_id].disponibile) {
        await client.query('ROLLBACK');
        return res.status(409).json({ errore: 'Un prodotto non è più disponibile. Aggiorna il carrello' });
      }
    }

    let subtotale = 0;
    for (const l of lines) {
      subtotale += mappa[l.product_id].prezzo_cents * l.quantity;
    }
    const spedizione = subtotale >= 5000 ? 0 : 500;
    const totale = subtotale + spedizione;

    const ins = await client.query(
      'INSERT INTO ordini (customer_name, email, stato, subtotale_cents, spedizione_cents, totale_cents) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id',
      [customer_name, email, 'simulato', subtotale, spedizione, totale]
    );
    const orderId = ins.rows[0].id;

    for (const l of lines) {
      await client.query(
        'INSERT INTO righe_ordine (order_id, product_id, nome_prodotto, prezzo_unitario_cents, quantity) VALUES ($1,$2,$3,$4,$5)',
        [orderId, l.product_id, mappa[l.product_id].nome, mappa[l.product_id].prezzo_cents, l.quantity]
      );
    }

    await client.query('COMMIT');
    res.status(201).json({
      id: orderId,
      order_id: orderId,
      subtotale_cents: subtotale,
      spedizione_cents: spedizione,
      totale_cents: totale,
      messaggio: 'Ordine demo registrato. Nessun pagamento effettuato'
    });
  } catch (e) {
    try { await client.query('ROLLBACK'); } catch {}
    console.error('ERRORE ORDINE:', e);
    res.status(500).json({ errore: 'Ordine demo non salvato. Riprova più tardi' });
  } finally {
    client.release();
  }
});

export default app;

if (process.env.VERCEL !== '1') {
  const PORT = 3544;
  app.listen(PORT, () => console.log(`Server in ascolto su http://localhost:${PORT}`));
}