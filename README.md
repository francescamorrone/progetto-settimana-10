<div align="center">

<img src="src/assets/mascotte-felice.svg" alt="Mascotte luna, espressione felice" width="180" />

# Nebula Meteo

**Il meteo per chi guarda le stelle: ti dice se stanotte il cielo è buono.**

</div>

App meteo per l'osservazione del cielo, in React + Vite. Oltre a temperatura, vento e umidità calcola uno **Stargazing Score** (0-100) per le ore notturne dei prossimi cinque giorni, mostra la fase lunare e una mappa dell'inquinamento luminoso. Identità visiva, tipografia e mascotte sono originali.

## Indice

- [Design](#design)
- [Funzionalità](#funzionalità)
- [Tecnologie](#tecnologie)
- [API utilizzate](#api-utilizzate)
- [Stargazing Score](#stargazing-score)
- [Inquinamento luminoso](#inquinamento-luminoso)
- [Fase lunare](#fase-lunare)
- [Avvio](#avvio)
- [Struttura](#struttura)
- [Limiti e sviluppi futuri](#limiti-e-sviluppi-futuri)

<div align="center">
<img src="src/assets/screen-preferiti.png" width="1200" />
<img src="src/assets/screen-cerca.png" width="1200" />
<img src="src/assets/screen-mappa.png" width="1200" />
<img src="src/assets/screen-dettagli.png" width="1200" />
<img src="src/assets/screen-login.png" width="1200" />
<img src="src/assets/screen-profilo-utente.png" width="1200" />
<img src="src/assets/screen-errore.png" width="1200" />
</div>

## Design

### Direzione estetica


Regole:

1. **Due famiglie a contrasto**: *Instrument Serif* per i titoli, *JetBrains Mono* per testo e dati.
2. **Bianco e nero texturizzato**, con grana di sfondo.
3. **Un solo accento**, il blu `#3a65f1`, riservato a punteggio, stati attivi e barre dei titoli.
4. **Tema scuro unico**, con foto di cielo stellato di sfondo.

Le card delle città hanno bordo smussato ed effetto vetro (sfocatura, riflesso diagonale, luce sul bordo): si staccano dalla foto senza coprirla.

### Mascotte

Una luna-personaggio che rende l'app riconoscibile. Realizzata in quattro passaggi: schizzi a matita, vettoriale di prova per verificare la resa a piccole dimensioni, versione inchiostrata con contorno e crateri tratteggiati a mano (esportata in SVG), espressioni.

<div align="center">

| Felice | Triste |
| :---: | :---: |
| <img src="src/assets/mascotte-felice.svg" alt="Luna felice" width="140" /> | <img src="src/assets/mascotte-triste.svg" alt="Luna triste" width="140" /> |
| schermate vuote, logo | errori, "Città non trovata" |

</div>

Compare nel logo in navbar, nel favicon, nelle schermate vuote, negli errori, nella 404 e nel login. L'animazione di fluttuazione si disattiva con "riduci animazioni" attivo nel sistema.


## Funzionalità

- **Preferiti** (`/`): mini-card delle città salvate, con temperatura, condizioni, paese e ora locale. I preferiti restano nel browser.
- **Ricerca** (`/search`): un campo di ricerca che interroga l'API solo all'invio del modulo e mostra fino a 3 città corrispondenti. Se non trova nulla compare la luna triste con "Città non trovata!".
- **Dettaglio città** (`/meteo/:citta`):
  - quattro card: vento, probabilità di pioggia, temperatura, umidità;
  - **Stargazing Score** con grafico delle ore notturne, punteggio della prossima fascia buia e momento migliore;
  - fase lunare con un consiglio sull'osservazione;
  - barra laterale con nome, paese, ora locale, temperatura, previsioni dei prossimi giorni, alba e tramonto;
  - pulsante per aggiungere o rimuovere la città dai preferiti.
- **Mappa** (`/mappa`): inquinamento luminoso e nuvolosità sovrapposti a una mappa, con i marker delle città preferite.
- **Login e profilo** (`/login`, `/profilo`): accesso con le API di DummyJSON e pagina del profilo con i dati utente.
- **Pagina 404** con ritorno alla home.

## Tecnologie

| Ambito | Strumenti |
| --- | --- |
| Base | React 19, Vite 8 |
| Routing | react-router |
| Interfaccia | React-Bootstrap / Bootstrap 5.3, CSS con variabili |
| Grafici | Recharts |
| Mappa | Leaflet, react-leaflet |
| Icone | react-icons (segnaposto) |
| Qualità | oxlint |

## API utilizzate

Le chiamate sono centralizzate in `src/config.js` e passano tutte da un unico hook, `useFetch`, che gestisce caricamento ed errori. Gli errori HTTP vengono mostrati in italiano (per esempio "Errore 401: mancata autenticazione") con la mascotte triste.

| API | Endpoint | Dove e come viene usata |
| --- | --- | --- |
| **OpenWeatherMap, Geocoding** | `/geo/1.0/direct?q=…&limit=3` | Ricerca: trasforma il nome inserito in coordinate e restituisce al massimo 3 risultati. Nella pagina di dettaglio, se mancano le coordinate nell'indirizzo, la stessa chiamata viene fatta con `limit=1`. |
| **OpenWeatherMap, Current Weather** | `/data/2.5/weather?lat=…&lon=…&units=metric&lang=it` | Temperatura, descrizione e icona nelle card; vento, umidità e temperatura nel dettaglio; alba e tramonto; ora locale (`dt` + `timezone`). Il vento arriva in m/s e viene mostrato in km/h (× 3,6). |
| **OpenWeatherMap, 5 Day / 3 Hour Forecast** | `/data/2.5/forecast?lat=…&lon=…` | Dati dello Stargazing Score (fasce notturne), probabilità di pioggia e riepilogo dei prossimi giorni. |
| **OpenWeatherMap, Weather Maps** | `tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png` | Livello opzionale della nuvolosità sulla mappa. |
| **NASA GIBS (VIIRS Black Marble)** | `gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/…` | Livello dell'inquinamento luminoso sulla mappa (vedi sotto). |
| **OpenStreetMap** | `tile.openstreetmap.org/{z}/{x}/{y}.png` | Mappa di base. |
| **DummyJSON** | `POST /auth/login`, `GET /auth/me` | Il login invia username e password e riceve i dati utente con il token, che viene salvato nel browser. Il profilo chiama `/auth/me` con l'intestazione `Authorization: Bearer <token>`. |

### Dettagli sulle richieste

- **Lingua e unità**: tutte le chiamate OpenWeatherMap usano `units=metric` e `lang=it`.
- **Ora locale**: l'orario di una città si calcola sommando `timezone` (secondi di scarto dal fuso UTC) al timestamp `dt` restituito dall'API, e leggendo il risultato in UTC. Così ogni città mostra la propria ora, non quella dell'utente.
- **Previsioni giornaliere**: l'API fornisce una previsione ogni 3 ore. Per i "prossimi giorni" raggruppo le fasce per data locale, prendo minima e massima della temperatura, la probabilità di pioggia più alta e l'icona della fascia più vicina a mezzogiorno.

## Stargazing Score

Va da 0 a 100 e viene calcolato per ogni fascia di tre ore **notturna** (`sys.pod === 'n'`) della previsione a 5 giorni. Ogni fattore è normalizzato tra 0 e 1 e produce una penalità:

```
penalità = 0,50 · nuvole + 0,20 · (1 − visibilità) + 0,15 · umidità + 0,15 · vento
score    = 100 · (1 − penalità)
```

| Fattore | Dato OpenWeatherMap | Normalizzazione | Peso |
| --- | --- | --- | --- |
| Nuvolosità | `clouds.all` (%) | `valore / 100` | 50% |
| Visibilità | `visibility` (m) | `min(valore, 10000) / 10000`, invertita; se assente vale 10 km | 20% |
| Umidità | `main.humidity` (%) | `valore / 100` | 15% |
| Vento | `wind.speed` (m/s) | `min(valore, 15) / 15` | 15% |

**Esempio**: nuvole 20%, visibilità 10 km, umidità 60%, vento 3 m/s → `0,5 · 0,2 + 0,2 · 0 + 0,15 · 0,6 + 0,15 · 0,2 = 0,22` → **score 78 (Ottimo)**.

| Score | Giudizio |
| --- | --- |
| 75 o più | Ottimo |
| 55-74 | Buono |
| 35-54 | Discreto |
| meno di 35 | Scarso |

Il grafico (Recharts) mostra l'andamento nelle sole fasce notturne. Il numero grande è lo score della **prossima fascia buia**, con sotto il **momento migliore** previsto. Se nei cinque giorni non ci sono ore di buio (estate vicino al Circolo Polare) l'app lo segnala al posto del grafico.

> I pesi sono scelti a mano: è un'**euristica**, non un modello calibrato su misure reali. Serve a confrontare notti e città, non come valore scientifico.

## Inquinamento luminoso

Non entra nello Stargazing Score, che descrive solo il meteo. La luce artificiale è un fattore quasi fisso e ha una pagina dedicata, la **mappa** (`/mappa`).

- Base OpenStreetMap, con sopra le immagini notturne NASA *VIIRS Black Marble* (via GIBS): le aree più luminose corrispondono a un cielo meno buio.
- Livello opzionale con la **nuvolosità attuale** di OpenWeatherMap.
- **Marker** delle città preferite, collegati alla pagina di dettaglio.
- Pannello in alto a destra per attivare e disattivare i livelli.


## Fase lunare

Calcolata nel codice (`src/utils/moon.js`), senza API:

1. Riferimento: luna nuova del 6 gennaio 2000, 18:14 UTC; mese sinodico di 29,530588853 giorni.
2. Frazione del ciclo trascorsa: 0 = luna nuova, 0,5 = luna piena.
3. Illuminazione: `(1 − cos(2π · frazione)) / 2`, in percentuale.
4. Ciclo diviso in 8 fasi, ciascuna con la sua icona.

| Illuminazione | Consiglio |
| --- | --- |
| fino al 15% | Ottimo: ideale per Via Lattea, nebulose e galassie |
| fino al 40% | Buono: si vedono bene anche gli oggetti deboli |
| fino al 70% | Discreto: meglio pianeti e stelle luminose |
| oltre il 70% | Poco adatto agli oggetti deboli, ottima al telescopio |

La fase lunare **non** modifica lo score.

## Avvio

Servono Node.js e una chiave gratuita di [OpenWeatherMap](https://openweathermap.org/api).

```bash
npm install
echo "VITE_OWM_KEY=la_tua_chiave" > .env
npm run dev
```


## Struttura

```
src/
├── assets/          mascotte SVG, foto del cielo
├── components/      Mascotte, Minicard, StargazingChart, MoonCard, SidebarMeteo, ErrorAlert…
├── context/         AuthContext
├── hooks/           useFetch, useFavorites
├── pages/           Home, Search, MeteoDetails, Mappa, Login, Profilo, NotFound
├── styles/          styles.css (variabili, temi, componenti)
├── utils/           stargazing.js, moon.js, forecast.js
├── config.js        URL delle API e utilità
└── App.jsx          rotte
```

## Limiti e sviluppi futuri

- **Icone**: meteo e lunari sono segnaposto, da sostituire con icone illustrate nello stile della mascotte.
- **Mascotte**: due espressioni; prevista una reazione allo Stargazing Score (sorridente con cielo limpido, coperta dalle nuvole con cielo chiuso).
- **Inquinamento luminoso**: solo visivo; da ricavarne un valore per località (stima su scala di Bortle) da usare come fattore dello score.
- **Login**: dimostrazione con utenti finti, non protegge dati reali.
