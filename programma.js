const statoProgramma = document.getElementById('stato-programma');
const grigliaEventi = document.getElementById('griglia-eventi');

const URL_EVENTI =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQfPv42LgzRpSSxRHJSmRG53H-fZjnYE45R3YmRupI-jUihW8PzxQBlub_ZX_0IxVNzZ-jkArMv2ycN/pub?gid=1984143598&single=true&output=csv';

const URL_SEDI =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQfPv42LgzRpSSxRHJSmRG53H-fZjnYE45R3YmRupI-jUihW8PzxQBlub_ZX_0IxVNzZ-jkArMv2ycN/pub?gid=636338284&single=true&output=csv';

function formattaData(dataIso) {
  const mappaDate = {
    '2026-06-12': 'Venerdì 12 giugno',
    '2026-06-13': 'Sabato 13 giugno'
  };
  return mappaDate[dataIso] || dataIso;
}

function analizzaCsv(testoCsv) {
  // Se la scheda non è pubblicata, Google restituisce una pagina HTML di login invece del CSV
  if (testoCsv.trim().startsWith('<!DOCTYPE') || testoCsv.trim().startsWith('<html')) {
    throw new Error('La risposta ricevuta non è un CSV valido');
  }

  const risultato = Papa.parse(testoCsv, {
    header: true,
    skipEmptyLines: true
  });

  return risultato.data;
}

async function caricaProgramma() {
  // 1. Stato CARICAMENTO
  statoProgramma.textContent = 'Caricamento del programma...';
  grigliaEventi.innerHTML = '';

  try {
    const [rispostaEventi, rispostaSedi] = await Promise.all([
      fetch(URL_EVENTI),
      fetch(URL_SEDI)
    ]);

    if (!rispostaEventi.ok || !rispostaSedi.ok) {
      throw new Error('Errore nel recupero dei fogli CSV');
    }

    const testoEventi = await rispostaEventi.text();
    const testoSedi = await rispostaSedi.text();

    const datiEventi = analizzaCsv(testoEventi);
    const datiSedi = analizzaCsv(testoSedi);

    // 2. Stato VUOTO
    if (!Array.isArray(datiEventi) || datiEventi.length === 0) {
      statoProgramma.textContent = 'Nessun evento in programma.';
      return;
    }

    // Pulisce il messaggio di caricamento prima di mostrare le schede
    statoProgramma.textContent = '';

    // 3. Stato SUCCESSO (nel CSV id e sede_id arrivano entrambi come testo, es. "1")
    datiEventi.forEach((evento) => {
      const sedeIdEvento = String(evento.sede_id || '').trim();
      const sedeTrovata = datiSedi.find(
        (sede) => String(sede.id || '').trim() === sedeIdEvento
      );
      const nomeSede = sedeTrovata ? sedeTrovata.nome : 'Sede da definire';

      const card = document.createElement('article');
      card.className = 'event-card';

      card.innerHTML = `
        <img src="${evento.immagine}" alt="${evento.immagine_alt}" width="900" height="600">
        <div class="event-body">
          <p class="event-meta">${formattaData(evento.data)} · ${evento.orario} · ${evento.categoria}</p>
          <h3>${evento.titolo}</h3>
          <p>${evento.descrizione}</p>
          <p class="event-place"><strong>Sede:</strong> ${nomeSede}</p>
        </div>
      `;

      grigliaEventi.appendChild(card);
    });
  } catch (errore) {
    // 4. Stato ERRORE
    console.error(errore);
    statoProgramma.textContent = 'Il programma non è disponibile. Riprova più tardi.';
  }
}

caricaProgramma();