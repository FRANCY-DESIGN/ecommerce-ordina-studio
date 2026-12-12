INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P01', 'Quaderno A5', 'Carta', 'Quaderno a righe con copertina dimostrativa color petrolio, per annotazioni quotidiane', 1200, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P02', 'Planner settimanale', 'Carta', 'Blocco con sette aree giornaliere e spazio per tre priorità, senza date prestampate', 1800, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P03', 'Blocco idee', 'Carta', 'Fogli bianchi per schizzi e appunti, prodotto presente ma non ordinabile nella demo', 600, false)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P04', 'Penna gel', 'Scrittura', 'Penna dimostrativa con tratto uniforme e corpo verde, senza marchio', 500, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P05', 'Set matite', 'Scrittura', 'Tre matite per appunti e disegni, rappreentate come insieme e vendute come un solo prodotto demo', 800, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P06', 'Evidenziatori', 'Scrittura','Set di tre evidenziatori in colori distinti per organizzare le note' , 900, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P07', 'Astuccio semplice', 'Organizzazione','Contenitore illustrativo per strumenti di scrittura con forma essenziale' , 1500, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P08', 'Cartella documenti', 'Organizzazione', 'Cartella per raccogliere schede e fogli, con etichetta frontale dimostrativa»', 1000, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P09', 'Organizer da tavolo', 'Organizzazione', 'Tre scomparti per separare fogli, penne e piccoli mateiriali della postazione', 2400, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P10', 'Clip colorate', 'Accessori', 'Confezione demo di clip per distinguere gruppi di fogli, la confezione conta come una unità', 600, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P11', 'Righello', 'Accessori', 'Righello illustrativo per il lavoro di studio , con tacche schematiche e senza misure certificate', 700, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO prodotti (id, nome, categoria, descrizione, prezzo_cents, disponibile)
VALUES ('P12', 'Segnalibro', 'Accessori', 'Segnalibro dimostrativo con etichetta, presente nel catalogo ma non ordinabile', 400,  false)
ON CONFLICT (id) DO NOTHING;