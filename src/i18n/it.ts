// Testi dell'interfaccia. L'italiano è la lingua di base; altre lingue avranno le stesse chiavi.
export const it = {
  titolo: 'Configuratore Mini 4WD',
  sottotitolo: 'Setup di telai, piastre e rulli',
  telaio: 'Telaio',
  motore: 'Motore',
  'motore.centrale': 'centrale (doppio albero)',
  'motore.posteriore': 'posteriore',
  'motore.anteriore': 'anteriore',
  gomme: 'Gomme',
  diametro: 'Diametro',
  larghezzaGomma: 'Larghezza',
  controlloMisure: 'Controllo misure',
  larghezza: 'Larghezza',
  lunghezza: 'Lunghezza',
  margine: 'margine',
  regolare: 'Regolare',
  fuoriLimite: 'Fuori limite',
  datiTamiya: 'Dati ufficiali Tamiya',
  passo: 'Passo',
  carreggiata: 'Carreggiata ant. / post.',
  altezzaDaTerra: 'Altezza da terra',
  peso: 'Peso',
  lunghezzaLarghezza: 'Lunghezza × larghezza',
  notaMisureUfficiali: 'Le misure ufficiali includono paraurti e rulli di serie.',
  sagomaProvvisoria:
    'Sagoma provvisoria: è un segnaposto in attesa delle scansioni. Contano passo, carreggiata e gomme.',
  fonte: 'Fonte',
  anteriore: 'ANTERIORE',
  ingrandisci: 'Ingrandisci',
  riduci: 'Riduci',
  adatta: 'Adatta',
} as const

export type ChiaveTesto = keyof typeof it

export function t(chiave: ChiaveTesto): string {
  return it[chiave]
}

const formatoMm = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** "102,3 mm" */
export function mm(valore: number): string {
  return `${formatoMm.format(valore)} mm`
}

/** "+2,7 mm" / "−0,3 mm" */
export function mmConSegno(valore: number): string {
  const v = Math.round(valore * 10) / 10
  return `${v > 0 ? '+' : v < 0 ? '−' : ''}${mm(Math.abs(v))}`
}
