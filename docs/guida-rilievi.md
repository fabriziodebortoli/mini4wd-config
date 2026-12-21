# Guida ai rilievi: scansione di telai e piastre

Obiettivo: ottenere **contorno e posizione dei fori** di telai e piastre con precisione di circa ±0,2 mm.
Tu fai scansioni e qualche misura col calibro. L'estrazione di contorni e fori dalle immagini la faccio io:
**non serve ricalcare niente a mano**.

## Cosa serve

- Scanner piano (va bene qualunque scanner A4)
- **Calibro** (anche economico, digitale o a nonio)
- **Righello d'acciaio** o una squadra da almeno 15 cm, con tacche ben leggibili
- Un **panno nero** o un cartoncino nero opaco grande come il piano dello scanner
- Un foglio bianco A4
- Un cacciavite: i telai vanno smontati

## 1. Preparare i pezzi

**Telai**
- Smonta tutto: motore, ingranaggi, alberi, ruote, paraurti e stay montati, coperchio batterie, batterie.
- Resta solo la **vasca del telaio nudo**.
- Se paraurti anteriore e posteriore sono pezzi separati (es. VZ), scansionali anche **a parte**.
- Pulisci la superficie: polvere e grasso sul vetro diventano falsi "fori".

**Piastre e stay**
- Niente viti, rulli o distanziali montati.
- Una piastra per scansione, o al massimo 3-4 ben distanziate tra loro (almeno 2 cm).

## 2. Impostare lo scanner

| Impostazione | Valore |
|---|---|
| Risoluzione | **600 dpi** (non di più: file enormi senza guadagno reale) |
| Colore | Colori o scala di grigi |
| Formato file | **PNG o TIFF**, **mai JPEG** (sfoca i bordi) |
| Scala / zoom | **100 %** |
| Ritaglio automatico | **Spento** |
| Raddrizzamento automatico | **Spento** |
| Correzioni (nitidezza, descreen, rimozione polvere) | **Spente** |
| Area | Tutto il piano |

Se il programma dello scanner ha una modalità "foto" o "documento", scegli quella che lascia
modificare le opzioni sopra (di solito "avanzata" o "professionale").

## 3. Come appoggiare i pezzi

```
 ┌───────────────────────────────────────────┐
 │ ═══ righello orizzontale ════════════════ │
 │ ║                                         │
 │ ║        ┌──────────────┐                 │
 │ r        │              │                 │
 │ i        │    PEZZO     │                 │
 │ g        │  (pancia in  │                 │
 │ h        │    giù)      │                 │
 │ e        └──────────────┘                 │
 │ l                                         │
 │ l                                         │
 │ o                                         │
 └───────────────────────────────────────────┘
```

- **Telaio a pancia in giù**: il fondo piatto appoggiato sul vetro. È la faccia più vicina al vetro
  quella che viene misurata con precisione; il resto del telaio è fuori fuoco ed è normale.
  (Io poi specchio l'immagine per avere la vista dall'alto.)
- **Piastre** appoggiate piatte. Per le piastre in carbonio con un lato lucido, quel lato in giù.
- **Muso del telaio verso il bordo superiore** dello scanner, più dritto possibile
  (non serve perfetto: correggo io la rotazione).
- **Due righelli**: uno **orizzontale** e uno **verticale**, appoggiati vicino al pezzo con le tacche
  sul vetro. Servono a tarare la scala in entrambe le direzioni (molti scanner non sono identici in X e Y).
- Non premere il pezzo e non chiudere il coperchio con forza.

## 4. Due scansioni per ogni pezzo

1. **Sfondo nero**: coperchio aperto, panno nero sopra il pezzo (appoggiato, senza schiacciare).
   I fori passanti escono neri e netti: è la scansione principale.
2. **Sfondo bianco**: foglio bianco sopra il pezzo al posto del panno.
   Serve per i bordi e per i pezzi scuri (carbonio, telai neri).

Se un telaio è **nero** o una piastra è **in carbonio**, la scansione su sfondo bianco diventa la principale.

**Controllo prima di passare al pezzo successivo**: apri l'immagine e zooma sui fori.
Devono vedersi cerchi netti, senza sbavature né mosso. Se no, rifai.

## 5. Misure col calibro (per verificare la scala)

Per ogni **telaio** compila la scheda in `rilievi/<telaio>/misure.md` (c'è un modello in
[`rilievi/MODELLO-misure.md`](../rilievi/MODELLO-misure.md)):

- Lunghezza totale del telaio nudo
- Larghezza massima
- **Interasse tra i fori degli assi** anteriore e posteriore (centro-centro: misura bordo esterno-bordo
  esterno e sottrai un diametro)
- Distanza centro-centro tra **i due fori del paraurti anteriore**
- Distanza centro-centro tra **i due fori del paraurti posteriore**
- Diametro di un foro per viti

Per ogni **piastra** bastano: lunghezza, larghezza, distanza tra i due fori più lontani.

Tre misure buone valgono più di dieci frettolose: misura ogni quota due volte.

Nel campo "Rilevato da" scrivi **solo le iniziali** (es. `F.D.`): il repository è pubblico, quindi
niente nomi e cognomi dei soci, né nei file né nei messaggi di commit.

## 6. Nomi dei file

```
rilievi/
  fm-a/
    telaio-nero.png            # sfondo nero
    telaio-bianco.png          # sfondo bianco
    paraurti-ant-nero.png      # se separato
    misure.md
  super-fm/
    ...
  piastre/
    15452-ar-frp-wide-rear-nero.png
    15452-ar-frp-wide-rear-bianco.png
    misure.md
```

- Tutto minuscolo, trattini al posto degli spazi.
- Per le piastre, metti il **codice Tamiya** davanti se lo conosci (è stampato sulla confezione).

## 7. Come mandarmi i file

Il modo più semplice: su GitHub, nel repository, apri il branch di lavoro, entra nella cartella
`rilievi`, poi **Add file → Upload files** e trascina la cartella del telaio. Fai il commit sullo stesso branch.

Se i file superano i 25 MB l'uno (succede con TIFF a colori), salvali in PNG o in scala di grigi.

## Ordine consigliato

1. **FM-A** (prova generale: ci serve per mettere a punto l'estrazione automatica)
2. Mi mandi solo quello, io controllo qualità e precisione, e ti dico se c'è da cambiare qualcosa
3. Super FM, MA e poi le piastre
4. MS e VZ dai soci del club, con la stessa procedura
