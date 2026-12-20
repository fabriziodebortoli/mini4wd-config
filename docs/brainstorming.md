# Brainstorming

## Obiettivo

Un configuratore Mini 4WD **in italiano** che permetta di **scegliere il telaio** e poi montarci sopra
stay, piastre e rulli, controllando le misure da regolamento. Come riferimento funzionale c'è il
simulatore analizzato in [`analisi-riferimento.md`](analisi-riferimento.md), che però gestisce solo il telaio MS.

## L'idea chiave: il telaio diventa un dato

Ogni telaio è un file di dati, non codice. L'applicazione legge il file e si adatta.

```jsonc
// bozza: chassis/ms.json
{
  "id": "ms",
  "nome": "MS",
  "famiglia": "doppio albero",          // motore centrale
  "passo": 80,                          // mm, assi a ±passo/2
  "carreggiataMin": 43.5,               // distanza interna gomme, mm
  "contorno": [[0,-69], [8,-69], ...],  // poligono in mm, origine al centro
  "fori": [{ "id": "F1", "x": 16, "y": -50.5, "d": 2 }, ...],
  "tagliParaurti": { "anteriore": [-78,-40], "posteriore": [40,78] },
  "disegno": "ms.svg",                  // grafica di dettaglio (facoltativa)
  "modello3d": "ms.glb"                 // facoltativo
}
```

Stessa cosa per le piastre, con un **id stabile** e l'elenco dei telai compatibili:

```jsonc
{
  "id": "ar-frp-wide-rear",
  "nome": "Stay posteriore larga FRP (AR)",
  "codice": "15xxx",                    // codice prodotto, se noto
  "materiale": "FRP",                   // FRP | carbonio | alluminio
  "spessore": 1.5,
  "contorno": [...], "asole": [...], "fori": [[x, y, r], ...],
  "telai": ["ms", "ma", "ar", "vz"]     // vuoto = universale
}
```

## Telai da considerare

Le misure vanno **verificate** su schede tecniche o con rilievi. Questa è solo la lista dei candidati.

| Telaio | Tipo | Priorità proposta |
|---|---|---|
| MS / MS rinforzato | doppio albero, motore centrale | 1: c'è già il riferimento |
| MA | doppio albero | 1 |
| VZ | motore posteriore | 2 |
| AR | motore posteriore | 2 |
| FM-A | motore anteriore | 2 |
| Super II | motore posteriore, classico | 3 |
| Super TZ-X | motore posteriore, classico | 3 |
| Super-XX / Super-X | motore posteriore, classico | 3 |

Domanda: partiamo da **MS + MA** (stessa famiglia, cambia poco) o da **MS + un motore posteriore**
(per mettere alla prova il modello dati fin da subito)?

## Funzioni: perimetro

### MVP
- Scelta del telaio, all'avvio e dal pannello laterale. Cambiare telaio con piastre già montate va gestito (avviso, o tentativo di riposizionarle sugli stessi fori).
- Catalogo piastre filtrato per telaio, con ricerca.
- Disegno vista dall'alto, griglia millimetrata, zoom e pan.
- Aggiungi, sposta, ruota, specchia, duplica, elimina una piastra.
- Aggancio ai fori.
- Gomme (diametro, carreggiata) e rulli (Ø 9 / 13 / 17 / 19).
- Controllo misure 105 × 165 mm.
- Salvataggio locale, esportazione e importazione JSON, annulla/ripeti.
- Tutta l'interfaccia in italiano, con i18n pronta per aggiungere l'inglese.

### Dopo l'MVP
- Taglio paraurti, taglio carbonio dritto e a L, nuovi fori.
- Gruppi di piastre.
- Stampa PDF in scala 1:1 (dima) e scheda di lavorazione.
- Link condivisibile: setup codificato nell'URL, senza backend.
- Vista 3D e AR.

### Idee nuove (oltre il riferimento)
- **Confronto tra telai**: lo stesso setup su due telai affiancati.
- **Altezza da terra**: il regolamento dà anche un minimo (1 mm), utile con piastre basse e rulli.
- **Rulli a doppio livello** e piattelli/stabilizzatori, con quota in altezza.
- **Peso stimato** dal materiale e dall'area della piastra.
- **Distinta dei pezzi** del setup, con codici prodotto.
- **Editor dei dati**: una pagina per tracciare un telaio o una piastra nuovi partendo da una foto o da un SVG, così il catalogo cresce senza scrivere codice.
- **Regolamenti selezionabili**: Tamiya standard, open, gare di club con limiti propri.

## Proposta tecnica (da decidere)

| Tema | Proposta | Perché |
|---|---|---|
| Linguaggio | TypeScript | La geometria è delicata: i tipi aiutano |
| Build | Vite | Veloce, sito statico, nessun server |
| UI | Svelte oppure React | Svelte è più leggero, React ha più librerie. Da scegliere |
| Disegno | SVG, 1 unità = 1 mm | Come il riferimento: preciso, stampabile, facile da esportare |
| Geometria | Modulo puro, separato dalla UI, con test (Vitest) | Ritagli, distanze, ingombro, aggancio sono la parte dove gli errori costano |
| Dati | JSON in `data/telai/` e `data/piastre/`, validati con uno schema | Aggiungere un telaio non richiede codice |
| i18n | Chiavi di traduzione, `it` come lingua base | Evitare il difetto del riferimento |
| Stato | Store unico + cronologia per annulla/ripeti | Il setup serializzato è anche il formato di salvataggio |
| Pubblicazione | Hosting statico (GitHub Pages, Netlify o simili) | Nessun costo di backend |

Struttura proposta:

```
src/
  geometria/     # poligoni, ritagli, distanze, ingombro, aggancio (+ test)
  modello/       # tipi: Telaio, Piastra, Setup; caricamento e validazione dati
  ui/            # componenti: catalogo, disegno, pannelli
  i18n/          # it.json (base), en.json
data/
  telai/         # ms.json, ma.json, ...
  piastre/       # una per file oppure un catalogo unico
docs/
```

## Domande aperte

1. **Pubblico**: uso personale, il team di un club o un sito pubblico? Cambia quanto curare la grafica e se serve un backend per i setup condivisi.
2. **Dispositivi**: in pista si usa il telefono. L'MVP deve funzionare bene su mobile da subito?
3. **Telai del primo rilascio**: quali, e in che ordine?
4. **Misure**: chi le raccoglie e da dove (schede Tamiya, calibro, scansione)? È la parte più lunga del progetto.
5. **Catalogo piastre**: partiamo da poche piastre comuni (10–15) o puntiamo subito al catalogo completo?
6. **Marchi**: nome e grafica del progetto vanno tenuti indipendenti da Tamiya e dal sito di riferimento. Hai già un nome in mente?
7. **Stack UI**: Svelte o React? Hai preferenze o vincoli (per esempio riuso di competenze nel team)?
8. **Lingue**: solo italiano, o italiano + inglese fin da subito?
