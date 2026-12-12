// Ordina Studio - script giusto - PEZZO 1
const prodotti = [
{id:"P01", nome:"Quaderno A5", categoria:"Carta", prezzo_cents:1200, disponibile:true, descrizione:"Quaderno a righe con copertina dimostrativa color petrolio, per annotazioni quotidiane"},
{id:"P02", nome:"Planner settimanale", categoria:"Carta", prezzo_cents:1800, disponibile:true, descrizione:"Blocco con sette aree giornaliere e spazio per tre priorità, senza date prestampate"},
{id:"P03", nome:"Blocco appunti A4", categoria:"Carta", prezzo_cents:900, disponibile:false, descrizione:"Blocco appunti A4 dimostrativo"},
{id:"P04", nome:"Penna gel", categoria:"Scrittura", prezzo_cents:500, disponibile:true, descrizione:"Penna gel dimostrativa"},
{id:"P05", nome:"Set matite", categoria:"Scrittura", prezzo_cents:800, disponibile:true, descrizione:"Set matite dimostrative"},
{id:"P06", nome:"Evidenziatori", categoria:"Scrittura", prezzo_cents:900, disponibile:true, descrizione:"Set evidenziatori dimostrativi"},
{id:"P07", nome:"Scatola portaoggetti", categoria:"Organizzazione", prezzo_cents:1500, disponibile:true, descrizione:"Scatola portaoggetti dimostrativa"},
{id:"P08", nome:"Cartelletta", categoria:"Organizzazione", prezzo_cents:700, disponibile:true, descrizione:"Cartelletta dimostrativa"},
{id:"P09", nome:"Organizer da tavolo", categoria:"Organizzazione", prezzo_cents:2400, disponibile:true, descrizione:"Organizer da tavolo dimostrativo"},
{id:"P10", nome:"Lampada da tavolo", categoria:"Accessori", prezzo_cents:2800, disponibile:true, descrizione:"Lampada da tavolo dimostrativa"},
{id:"P11", nome:"Astuccio", categoria:"Accessori", prezzo_cents:1400, disponibile:true, descrizione:"Astuccio dimostrativo"},
{id:"P12", nome:"Segnalibro", categoria:"Accessori", prezzo_cents:300, disponibile:false, descrizione:"Segnalibro dimostrativo"},
];
const CHIAVE = "ordina-studio-carrello";
let carrello = [];
try { carrello = JSON.parse(localStorage.getItem(CHIAVE)) || []; } catch(e){ alert("Carrello danneggiato, riparto da vuoto"); localStorage.removeItem(CHIAVE); carrello=[]; }
function euro(c){ return (c/100).toFixed(2); }
function trova(id){ return prodotti.find(p=>p.id===id); }
function salva(){ localStorage.setItem(CHIAVE, JSON.stringify(carrello)); }
function mostraProdotti(){
  const testo = document.getElementById("cerca").value.trim().toLowerCase();
  const cat = document.getElementById("categoria").value;
  const lista = document.getElementById("lista-prodotti");
  lista.innerHTML = "";
  const filtrati = prodotti.filter(p=>{
    return p.nome.toLowerCase().includes(testo) && (cat==="tutte" || p.categoria===cat);
  });
  document.getElementById("conteggio").textContent = filtrati.length + " prodotti trovati";
  document.getElementById("nessun-risultato").style.display = filtrati.length===0 ? "block" : "none";
  filtrati.forEach(p=>{
    const d = document.createElement("div");
    d.innerHTML = `<h3>${p.id} - ${p.nome}</h3><p>${p.categoria} - € ${euro(p.prezzo_cents)}</p><p>${p.descrizione}</p><p>${p.disponibile ? "Disponibile nella demo" : "Non disponibile nella demo"}</p>`;
    const b = document.createElement("button");
    b.textContent = "Aggiungi al carrello";
    b.disabled = !p.disponibile;
    b.onclick = ()=>aggiungi(p.id);
    d.appendChild(b);
    lista.appendChild(d);
  });
  mostraCarrello();
}
function aggiungi(id){
  let riga = carrello.find(r=>r.product_id===id);
  if(riga){ if(riga.quantity>=10){ alert("Massimo 10 per prodotto"); return; } riga.quantity++; }
  else { if(carrello.length>=12){ alert("Massimo 12 prodotti diversi"); return; } carrello.push({product_id:id, quantity:1}); }
  salva(); mostraCarrello();
}
function mostraCarrello(){
  const div = document.getElementById("lista-carrello");
  div.innerHTML = "";
  if(carrello.length===0){ div.textContent = "Il carrello è vuoto. Scegli un prodotto disponibile dal catalogo"; }
  let subtotale = 0;
  carrello.forEach(riga=>{
    const p = trova(riga.product_id);
    if(!p) return;
    subtotale += p.prezzo_cents * riga.quantity;
    const d = document.createElement("div");
    d.innerHTML = `<b>${p.nome}</b> - € ${euro(p.prezzo_cents)} x ${riga.quantity} = € ${euro(p.prezzo_cents*riga.quantity)} `;
    const meno = document.createElement("button"); meno.textContent="-"; meno.onclick=()=>{ riga.quantity--; if(riga.quantity<=0) carrello=carrello.filter(r=>r!==riga); salva(); mostraCarrello(); };
    const piu = document.createElement("button"); piu.textContent="+"; piu.onclick=()=>{ if(riga.quantity<10){ riga.quantity++; salva(); mostraCarrello(); } };
    const x = document.createElement("button"); x.textContent="X"; x.onclick=()=>{ carrello=carrello.filter(r=>r!==riga); salva(); mostraCarrello(); };
    d.appendChild(meno); d.appendChild(piu); d.appendChild(x);
    div.appendChild(d);
  });
  const spedizione = subtotale>=5000 ? 0 : (subtotale===0 ? 0 : 500);
  const totale = subtotale + spedizione;
  document.getElementById("subtotale").textContent = euro(subtotale);
  document.getElementById("spedizione").textContent = euro(spedizione);
  document.getElementById("totale").textContent = euro(totale);
  document.getElementById("riep-prodotti").textContent = euro(subtotale);
  document.getElementById("riep-spedizione").textContent = euro(spedizione);
  document.getElementById("riep-totale").textContent = euro(totale);
}
document.getElementById("cerca").addEventListener("input", mostraProdotti);
document.getElementById("categoria").addEventListener("change", mostraProdotti);
document.getElementById("svuota").addEventListener("click", ()=>{ carrello=[]; salva(); mostraCarrello(); });
document.getElementById("ordina").addEventListener("click", async ()=>{
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const consenso = document.getElementById("consenso_demo").checked;
  const msg = document.getElementById("messaggio-ordine");
  if(!nome || !email || !consenso){ msg.textContent="Scrivi nome, email e metti la spunta demo"; return; }
  if(carrello.length===0){ msg.textContent="Il carrello è vuoto"; return; }
  const btn = document.getElementById("ordina"); btn.disabled=true; msg.textContent="Attendi...";
  try{
    const res = await fetch("/api/ordini", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({customer_name:nome, email:email, consenso_demo:true, lines:carrello})});
    if(res.status===409){ msg.textContent="Un prodotto non è più disponibile, aggiorna il carrello"; btn.disabled=false; return; }
    if(!res.ok){ msg.textContent="Ordine demo non salvato. Riprova più tardi"; btn.disabled=false; return; }
    const dati = await res.json();
    msg.textContent = "Ordine demo registrato. Nessun pagamento effettuato. Ordine n. " + dati.id + " - Totale € " + euro(dati.totale_cents);
    carrello=[]; localStorage.removeItem(CHIAVE); mostraCarrello();
  }catch(e){ msg.textContent="Errore di rete. Verifica prima di ripetere, l'ordine potrebbe essere stato creato"; }
  btn.disabled=false;
});
document.getElementById("ordina").disabled=false;
mostraProdotti();