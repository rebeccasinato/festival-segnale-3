const statoNotizie = document.getElementById('stato-notizie');
const elencoNotizie = document.getElementById('elenco-notizie');

const URL_NOTIZIE =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQfPv42LgzRpSSxRHJSmRG53H-fZjnYE45R3YmRupI-jUihW8PzxQBlub_ZX_0IxVNzZ-jkArMv2ycN/pub?gid=421378169&single=true&output=csv';

function formattaDataItaliana(stringaData) {
  if (!stringaData) return '';
  const data = new Date(stringaData);
  if (Number.isNaN(data.getTime())) {
    return stringaData;
  }
  return data.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

async function caricaNotizie() {
  statoNotizie.textContent = 'Caricamento delle notizie da Torino...';
  elencoNotizie.innerHTML = '';

  try {
    const risposta = await fetch(URL_NOTIZIE);

    if (!risposta.ok) {
      throw new Error('Errore nel recupero delle notizie');
    }

    const testoCsv = await risposta.text();

    if (testoCsv.trim().startsWith('<!DOCTYPE') || testoCsv.trim().startsWith('<html')) {
      throw new Error('Scheda notizie non pubblicata in CSV');
    }

    const risultato = Papa.parse(testoCsv, {
      header: true,
      skipEmptyLines: true
    });

    // Filtra eventuali righe senza titolo o data e limita a massimo 5 notizie
    const notizieValide = risultato.data
      .filter((riga) => riga.titolo && riga.link && riga.data)
      .slice(0, 5);

    if (notizieValide.length === 0) {
      statoNotizie.textContent = 'Nessuna notizia disponibile al momento.';
      return;
    }

    statoNotizie.textContent = '';

    notizieValide.forEach((notizia) => {
      const voce = document.createElement('li');
      const dataFormattata = formattaDataItaliana(notizia.data.trim());

      const collegamento = document.createElement('a');
      collegamento.href = notizia.link.trim();
      collegamento.target = '_blank';
      collegamento.rel = 'noopener';
      collegamento.textContent = notizia.titolo.trim();

      const infoData = document.createElement('span');
      infoData.className = 'event-meta';
      infoData.textContent = ` — ${dataFormattata}`;

      voce.appendChild(collegamento);
      voce.appendChild(infoData);
      elencoNotizie.appendChild(voce);
    });
  } catch (errore) {
    console.error(errore);
    statoNotizie.textContent = 'Notizie da Torino al momento non disponibili.';
  }
}

caricaNotizie();