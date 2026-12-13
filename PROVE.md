# PROVE - Ordina Studio

Prove eseguite davvero su sito Vercel + database Neon.

## 1. Tre totali numerici nel carrello

Prova E09 - carrello + ordine vero:
- Carrello: 2x P01 Quaderno A5 + 1x P04 Penna
- Subtotale: 29,00 euro (2900 centesimi)
- Spedizione: 5,00 euro (500 centesimi)
- Totale: 34,00 euro (3400 centesimi)
- Esito: checkout fatto davvero, 201, ordine registrato, ID ricevuto dal server

Prova E10 - solo totale nel carrello, SENZA checkout:
- Carrello: 1x P09 + 1x P02 + 1x P05, quantita 1 ciascuno
- Subtotale: 50,00 euro
- Spedizione: 0,00 euro
- Totale: 50,00 euro
- Esito: totale visto nel carrello nel browser, nessun ordine salvato per E10. E10 serve solo a verificare la soglia spedizione gratuita.

Prova E11 - solo totale nel carrello, SENZA checkout:
- Carrello: 4x P01
- Subtotale: 48,00 euro
- Spedizione: 5,00 euro
- Totale: 53,00 euro
- Esito: totale visto nel carrello nel browser, nessun ordine salvato per E11. E11 serve solo a verificare il totale con quantita 4.

Solo E09 e stato inviato come ordine. E10 e E11 sono verifiche di totale nel carrello, come chiede il PDF.

## 2. Browser
- Catalogo: 12 prodotti visibili, ricerca e filtro categoria funzionano
- Carrello: aggiunta, aumento, diminuzione, rimozione, una sola riga per prodotto
- Checkout demo: nome ed email fittizi, spunta demo, conferma con ID ordine
- Dopo ricarica: catalogo torna dall'API, ordine resta nel database

## 3. API
- GET /api/prodotti: restituisce 12 prodotti
- POST /api/ordini valido: 201 con ID, subtotale, spedizione, totale

## 4. Input alterato rifiutato
- Prova: inviato ordine con prezzo unitario alterato e totale alterato a 1 centesimo
- Esito atteso e ottenuto: server ignora i prezzi inviati, rilegge i prezzi da SQL e registra comunque il totale corretto (es. 3400 per E09)
- Prova prodotto non disponibile: P03 non si puo aggiungere, server risponde 409 e non salva ordine
- Prova carrello vuoto / quantita 0: server risponde 400 e non salva ordine

## 5. SQL - Database Neon
Query eseguite nel SQL Editor sullo stesso database di Production:
SELECT count(*) FROM prodotti; -- atteso 12
SELECT count(*) FROM ordini;
SELECT count(*) FROM righe_ordine;
SELECT id, subtotale_cents, spedizione_cents, totale_cents FROM ordini ORDER BY id DESC LIMIT 5;
Esito: ordine E09 presente con subtotale 2900, spedizione 500, totale 3400 e 2 righe collegate (P01 quantita 2, P04 quantita 1).

## 6. Aggiornamento da GitHub visibile su Vercel
- Modifica testuale fatta su GitHub (README.md)
- Nuovo commit su main
- Vercel ha fatto nuovo deploy Ready
- Testo aggiornato visibile in produzione
- Ordine precedente ancora presente nel database, nessun seed distruttivo

## Dati
Solo dati fittizi. Nessun pagamento reale. Checkout simulato.
