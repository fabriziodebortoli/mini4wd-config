# Mini4WD Config

Configuratore web per Mini 4WD, **in italiano**, per progettare il setup di stay, piastre e rulli
su diversi telai, con controllo delle misure da regolamento (larghezza 105 mm, lunghezza 165 mm).

> Stato: **base del sito pronta**: scelta tra MS e VZ, gomme regolabili, vista dall'alto in scala
> e controllo 105 × 165 mm. Le sagome dei telai sono segnaposto in attesa delle scansioni.
> Decisi: telai MS e VZ (poi FM-A, Super FM e MA), React, uso per il club, desktop prima del mobile,
> regolamento ufficiale Tamiya.

> **Riservatezza:** il repository è pubblico. Dei soci del club si scrivono solo le iniziali (es. `F.D.`),
> mai nome e cognome: nei file, nei commit, nelle issue e nelle pull request.

## Avvio

Serve Node.js 20 o successivo.

```sh
npm install
npm run dev      # sito in locale su http://localhost:5173
npm test         # test di geometria, regolamento e file dei telai
npm run build    # versione da pubblicare in dist/
```

## Struttura

- `data/telai/`: un file JSON per telaio (convenzioni in [`data/telai/README.md`](data/telai/README.md))
- `src/geometria/`: calcoli geometrici in mm, senza React
- `src/modello/`: telai, regolamento, setup (ruote e ingombro)
- `src/componenti/`: interfaccia React; i testi stanno in `src/i18n/it.ts`

## Documenti

- [`docs/analisi-riferimento.md`](docs/analisi-riferimento.md): analisi del configuratore preso come riferimento
- [`docs/brainstorming.md`](docs/brainstorming.md): idee, perimetro, domande aperte e proposta tecnica
- [`docs/guida-rilievi.md`](docs/guida-rilievi.md): come scansionare e misurare telai e piastre
- [`CLAUDE.md`](CLAUDE.md): regole per gli assistenti AI (lingua, riservatezza, regolamento)

## Prossimi passi

1. Scansioni dell'FM-A e strumento di importazione da scansione a JSON
2. Sagome e fori reali di MS e VZ
3. Catalogo piastre con aggancio ai fori, poi rulli
