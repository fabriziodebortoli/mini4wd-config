# Dati dei telai

Un file JSON per telaio. Il formato è definito in `src/modello/telaio.ts` e controllato da
`validaTelaio()` (i test lo eseguono su tutti i file di questa cartella).

## Convenzioni

- Unità: **millimetri**. Origine al **centro del telaio**, a metà del passo.
- Asse **x** verso destra, asse **y** verso il **posteriore** (il muso è a y negativa), come in SVG.
- Vista **dall'alto**.
- `misure`: dati d'insieme ufficiali Tamiya. Larghezza e lunghezza ufficiali includono paraurti e
  rulli di serie.
- `sagoma.stato`:
  - `provvisoria`: segnaposto, non usare per misure reali;
  - `rilevata`: ricavata da scansione e verificata col calibro.
- `fori`: `{ "id", "x", "y", "diametro" }`. Vuoto finché il telaio non è stato rilevato.
- `fonte.misuratoDa`: **solo iniziali** (es. `"F.D."`), mai nome e cognome: il repository è pubblico.
