# Ordina Studio - E-commerce didattico

Negozio fittizio - checkout simulato.
Nessun articolo e realmente in vendita, nessun pagamento reale.

Titolo: Ordina Studio: materiali per la tua postazione
Presentazione: Dodici prodotti dimostrativi per esercitare catalogo, carrello e ordini. Nessun articolo e realmente in vendita.

## Cosa fa
- Catalogo di 12 prodotti, 4 categorie, ricerca e filtro
- Carrello con aggiunta, aumento, diminuzione, rimozione, una sola riga per prodotto
- Checkout simulato con nome ed email fittizi e dichiarazione demo
- Server Express convalida l'ordine, rilegge i prezzi dal database e salva ordine + righe in transazione
- Database PostgreSQL su Neon: tabelle prodotti, ordini, righe_ordine

## Avvio in locale
1. Creare il database su Neon
2. Eseguire db/schema.sql nel SQL Editor di Neon
3. Eseguire db/seed.sql nel SQL Editor di Neon
4. Creare il file .env con:
DATABASE_URL=
5. Installare le dipendenze:
npm install
6. Avviare:
npm start
7. Aprire http://localhost:3544

## Variabile richiesta
DATABASE_URL = connessione pooled di Neon, solo in .env e in Vercel. Non va mai nel frontend e non va mai su GitHub.

## Deploy
- Repository GitHub: ecommerce-ordina-studio
- Deploy su Vercel collegato al branch main di GitHub
- Variabile DATABASE_URL configurata in Vercel per Production

## Prove
Vedi PROVE.md per i tre totali, input alterato rifiutato e aggiornamento da GitHub visibile su Vercel.
