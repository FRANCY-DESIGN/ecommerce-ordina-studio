# REGISTRO_AI - Ordina Studio

## Obiettivo
Capire e completare il flusso browser -> server Express -> database Neon -> Vercel, e documentare le prove.

## Aiuto AI usato
- Ho chiesto all'AI di spiegarmi i passaggi di Vercel e Neon passo passo, con parole semplici.
- Ho chiesto all'AI di aiutarmi a capire gli errori (verifica email Vercel, DATABASE_URL, deploy).
- Ho chiesto all'AI di preparare i testi di README.md, PROVE.md, REGISTRO_AI.md e RISORSE.md da incollare su GitHub.

## Decisioni mie
- Ho scelto io di fare l'ordine di prova E09 da 34,00 euro.
- Ho verificato io sul sito che catalogo, carrello e ordine funzionassero.
- Ho deciso io di non mettere mai la connection string DATABASE_URL nel frontend, nei prompt pubblici o su GitHub. L'ho messa solo in .env e in Vercel.
- Ho usato solo dati fittizi: nome ed email demo, nessun dato reale, nessun pagamento reale.

## File toccati con l'AI
- README.md, PROVE.md, REGISTRO_AI.md, RISORSE.md: testi preparati con l'AI e incollati da me su GitHub.
- server.js, public/index.html, public/script.js, db/schema.sql, db/seed.sql: scritti da me con aiuto AI per la logica.

## Prove
- Vedi PROVE.md: tre totali, input alterato rifiutato, verifica SQL, aggiornamento GitHub -> Vercel.
- Non ho incollato nei prompt la connection string, email reali o dump del database.

## Limiti
- L'AI non ha visto il mio database. Le verifiche SQL le ho fatte io in Neon.
- L'AI non ha fatto il deploy al posto mio. Ho cliccato io Deploy e Commit su Vercel e GitHub.
