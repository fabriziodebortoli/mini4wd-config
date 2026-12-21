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

## Decisioni prese

| Tema | Decisione |
|---|---|
| Telai del primo rilascio | **MS** e **VZ**; poi, se possibile, **FM-A**, **Super FM** e **MA** |
| Interfaccia | **React** (con TypeScript e Vite) |
| Pubblico | Uso interno del **club** |
| Mobile | Non serve subito: si progetta per desktop, senza precludere il mobile |
| Regolamento | Il club usa il **regolamento ufficiale Tamiya** (larghezza max 105 mm, lunghezza max 165 mm) |
| Riservatezza | Il repository è pubblico: dei soci si scrivono **solo le iniziali** (es. "F.D."), mai nomi completi |

## Telai: dati ufficiali Tamiya

Dalla [guida ai telai Tamiya](https://tamiya.com/english/cms/mini4wd_chassis_select.html). Tamiya avverte
che le misure cambiano con gomme e rulli.

| Telaio | Motore | Lunghezza | Larghezza | Passo | Carreggiata ant. / post. | Altezza da terra | Peso |
|---|---|---|---|---|---|---|---|
| MS | centrale, doppio albero | 152 mm | 92 mm | 80 mm | 67 / 69 mm | 4 mm | 124,7 g |
| VZ | posteriore | 158 mm | 98 mm | 80 mm | 59,5 / 65,5 mm | 2,5 mm | 108,3 g |
| FM-A | anteriore | 150 mm | 97 mm | 83 mm | 60 mm | 2,5 mm | 71 g |
| Super FM | anteriore | 144 mm | 90 mm | 83 mm | 64 mm | 5,5 mm | 117,2 g |

Note:
- Alcuni blog riportano valori diversi (es. FM-A lungo 156 mm, Super FM con passo 84 mm): usiamo i dati Tamiya.
- FM-A e Super FM hanno lo stesso passo (83 mm) e motore anteriore: si possono fare insieme.
- Da fonti giapponesi: le viti dei fianchi del VZ (tra ruota anteriore e stay laterale) sono nella stessa
  posizione di quelle dell'FM-A, e la viteria del paraurti anteriore FM-A è uguale a quella dell'MA.

## Da dove prendere le misure

**Il problema:** in rete si trovano facilmente le misure d'insieme (sopra), ma **non le coordinate dei fori**
di telai e piastre, che sono il cuore del configuratore. Né Tamiya né i siti consultati pubblicano disegni
quotati, file DXF o SVG. Le wiki giapponesi (atwiki "ミニ四駆改造マニュアル") descrivono le posizioni dei fori
solo a parole.

Fonti trovate:

| Fonte | Cosa dà | Limiti |
|---|---|---|
| Guida telai Tamiya | Misure d'insieme ufficiali | Niente fori |
| Wiki e blog giapponesi (atwiki, maskichi, miniyonfan) | Descrizioni dei fori, confronti tra telai | Niente coordinate |
| Modelli 3D della community (Thingiverse, Cults3D, MyMiniFactory: telaio MS, licenza CC BY-SA su Cults3D) | Geometria misurabile in un programma CAD | Precisione da verificare; solo MS; serve rispettare la licenza (attribuzione, stessa licenza per i derivati) |
| Schede prodotto delle piastre (Tamiya USA, rivenditori) | Ingombri e diametri dei rulli supportati | Niente fori |

**Proposta:** strategia mista, con il club come risorsa.

1. **Misure d'insieme e passo**: dai dati Tamiya (già raccolti).
2. **Fori e contorni**: **scansione 1:1** dei pezzi reali su scanner piano a 600 dpi, con un righello
   nella scansione per tarare la scala, poi ricalco in Inkscape → SVG → JSON. Controllo a campione col calibro.
   Un pomeriggio al club con i telai e le piastre di tutti dovrebbe bastare per i 4 telai e 15-20 piastre.
3. **Modelli 3D della community**: come verifica incrociata, non come fonte principale.
4. Nel file di ogni telaio e piastra si annota **la fonte e chi ha misurato** (solo iniziali), con un livello di confidenza.

Per facilitare il punto 2 conviene costruire presto un piccolo **strumento di importazione**: si carica l'SVG
ricalcato, si indicano due punti noti per la scala, e lo strumento estrae contorno e fori nel formato dati.

## Funzioni: perimetro

### MVP
- Scelta del telaio (MS, VZ; poi FM-A, Super FM), all'avvio e dal pannello laterale. Cambiare telaio con piastre già montate va gestito (avviso, o tentativo di riposizionarle sugli stessi fori).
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

## Proposta tecnica

| Tema | Proposta | Perché |
|---|---|---|
| Linguaggio | TypeScript | La geometria è delicata: i tipi aiutano |
| Build | Vite | Veloce, sito statico, nessun server |
| UI | React | Deciso |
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

1. **Scansione al club**: FM-A, Super FM e MA li scansiona Fabry con il suo scanner. Chi porta MS e VZ?
2. **Catalogo piastre**: quali 15-20 piastre usa di più il club? Una lista dai soci ci darebbe le priorità.
3. **Nome del progetto**: da tenere indipendente da Tamiya e dal sito di riferimento.
4. **Lingue**: solo italiano, o italiano + inglese fin da subito?
5. **Pubblicazione**: dove lo ospitiamo per il club (GitHub Pages va bene)?
