# Schema dati — Festival Segnale

## 1. Entità e campi

### SEDE (Foglio Google, scheda sedi — copia locale in dati/sedi.csv e dati/sedi.json)
Rappresenta gli spazi fisici in cui si svolgono gli appuntamenti del festival.
- id (testo/numero, chiave primaria): identificativo univoco della sede (es. "1").
- nome (testo): denominazione dello spazio (es. "Officina Nord — Sede centrale").
- indirizzo (testo): via, numero civico e città della sede (es. "Corso Duca degli Abruzzi 24, Torino").

### EVENTO (Foglio Google, scheda eventi — copia locale in dati/eventi.csv e dati/eventi.json)
Rappresenta i singoli appuntamenti in calendario.
- id (testo/numero, chiave primaria): identificativo univoco dell'evento (es. "1").
- titolo (testo): nome dell'appuntamento (es. "Lettere in movimento").
- data (testo, formato ISO AAAA-MM-GG): giorno di svolgimento (es. "2026-06-12").
- orario (testo, formato HH:MM): ora di inizio (es. "10:00").
- categoria (testo): tipologia di appuntamento (es. "Incontro", "Laboratorio", "Mostra").
- descrizione (testo): testo introduttivo sull'attività.
- immagine (testo): percorso relativo dell'illustrazione (es. "assets/lettere-in-movimento.svg").
- immagine_alt (testo): testo alternativo descrittivo per l'accessibilità.
- sede_id (testo/numero, chiave esterna): riferimento all'id della sede ospitante nella scheda sedi (es. "1").

### NOTIZIA (Foglio Google, scheda notizie — feed RSS ANSA Piemonte)
Rappresenta le notizie locali lette tramite la funzione IMPORTFEED di Google Fogli.
- titolo (testo): titolo dell'articolo.
- link (testo): URL diretto all'articolo originale su ANSA Piemonte.
- data (testo): data di pubblicazione estratta dal feed RSS.

## 2. Chiavi e relazione
- Chiavi primarie: id in SEDE e id in EVENTO.
- Chiave esterna: sede_id in EVENTO, che collega ciascun appuntamento alla rispettiva sede (confrontati come stringhe perché nel CSV tutti i campi arrivano come testo).
- Relazione: Una sede può ospitare zero o più eventi; ogni evento si svolge in una sola sede.

## 3. Quantità e gestione
- Quantità: Il dataset attuale contiene 6 eventi, 3 sedi e fino a 5 notizie dinamiche dal feed RSS ANSA Piemonte.
- Chi aggiorna i dati e come: I dati risiedono su un Foglio Google composto da tre schede (eventi, sedi, notizie), ciascuna pubblicata singolarmente sul web in formato CSV. Chi gestisce i contenuti può modificare direttamente le celle sul Foglio Google senza usare Git o modificare il codice HTML/JS; nella cartella dati/ della repository sono conservate le copie CSV (sedi.csv ed eventi.csv).

## 4. Utilizzo nelle pagine
- Programma (programma.html + programma.js): Recupera gli URL CSV pubblicati delle schede eventi e sedi, li analizza tramite la libreria Papa Parse, incrocia sede_id con id come stringhe e genera le schede degli appuntamenti.
- Home (index.html + notizie.js): Recupera l'URL CSV pubblicato della scheda notizie, lo analizza con Papa Parse e mostra al massimo 5 notizie con data formattata in italiano, titolo collegato all'articolo e fonte ben visibile.