import { areaConSegno, puntoNelPoligono, type Punto } from '../geometria/geometria'

export type PosizioneMotore = 'centrale' | 'posteriore' | 'anteriore'
export type StatoSagoma = 'provvisoria' | 'rilevata'

export interface Foro {
  id: string
  x: number
  y: number
  diametro: number
}

/** Un telaio come file di dati (vedi data/telai/README.md per le convenzioni). */
export interface Telaio {
  id: string
  nome: string
  motore: PosizioneMotore
  misure: {
    lunghezza: number
    larghezza: number
    passo: number
    carreggiataAnt: number
    carreggiataPost: number
    altezzaDaTerra: number
    peso: number
  }
  sagoma: {
    stato: StatoSagoma
    contorno: Punto[]
  }
  fori: Foro[]
  fonte: {
    misure: string
    sagoma: string
    misuratoDa: string | null
  }
}

const POSIZIONI: readonly string[] = ['centrale', 'posteriore', 'anteriore']
const STATI: readonly string[] = ['provvisoria', 'rilevata']
/** Solo iniziali, es. "F.D." o "F.D.B.": il repository è pubblico. */
const INIZIALI = /^(\p{Lu}\.){1,4}$/u

const positivo = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0
const numero = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n)

/** Controlla un telaio letto da JSON. Restituisce l'elenco degli errori, vuoto se è valido. */
export function validaTelaio(dato: unknown): string[] {
  const errori: string[] = []
  if (typeof dato !== 'object' || dato === null) return ['il telaio deve essere un oggetto']
  const t = dato as Partial<Telaio>

  if (typeof t.id !== 'string' || !/^[a-z0-9-]+$/.test(t.id))
    errori.push('id mancante o non valido (solo minuscole, cifre e trattini)')
  if (typeof t.nome !== 'string' || t.nome.trim() === '') errori.push('nome mancante')
  if (typeof t.motore !== 'string' || !POSIZIONI.includes(t.motore))
    errori.push(`motore deve essere uno tra: ${POSIZIONI.join(', ')}`)

  const m = t.misure
  if (!m) errori.push('misure mancanti')
  else {
    for (const chiave of [
      'lunghezza',
      'larghezza',
      'passo',
      'carreggiataAnt',
      'carreggiataPost',
      'altezzaDaTerra',
      'peso',
    ] as const) {
      if (!positivo(m[chiave])) errori.push(`misure.${chiave} deve essere un numero positivo`)
    }
    if (positivo(m.passo) && positivo(m.lunghezza) && m.passo >= m.lunghezza)
      errori.push('il passo deve essere minore della lunghezza')
  }

  const s = t.sagoma
  if (!s) errori.push('sagoma mancante')
  else {
    if (!STATI.includes(s.stato)) errori.push(`sagoma.stato deve essere uno tra: ${STATI.join(', ')}`)
    const c = s.contorno
    if (!Array.isArray(c) || c.length < 3) errori.push('sagoma.contorno deve avere almeno 3 punti')
    else if (!c.every((p) => Array.isArray(p) && p.length === 2 && numero(p[0]) && numero(p[1])))
      errori.push('ogni punto del contorno deve essere [x, y] in mm')
    else if (Math.abs(areaConSegno(c)) < 1) errori.push('il contorno ha area nulla')
  }

  if (!Array.isArray(t.fori)) errori.push('fori deve essere un elenco (anche vuoto)')
  else {
    const visti = new Set<string>()
    t.fori.forEach((f, i) => {
      if (typeof f?.id !== 'string' || f.id === '') errori.push(`foro ${i}: id mancante`)
      else if (visti.has(f.id)) errori.push(`foro ${f.id}: id ripetuto`)
      else visti.add(f.id)
      if (!numero(f?.x) || !numero(f?.y)) errori.push(`foro ${i}: coordinate non valide`)
      if (!positivo(f?.diametro)) errori.push(`foro ${i}: diametro non valido`)
      if (s && Array.isArray(s.contorno) && numero(f?.x) && numero(f?.y)
        && !puntoNelPoligono([f.x, f.y], s.contorno))
        errori.push(`foro ${f.id ?? i}: fuori dalla sagoma`)
    })
  }

  const fonte = t.fonte
  if (!fonte || typeof fonte.misure !== 'string' || typeof fonte.sagoma !== 'string')
    errori.push('fonte.misure e fonte.sagoma sono obbligatorie')
  else if (fonte.misuratoDa !== null && (typeof fonte.misuratoDa !== 'string' || !INIZIALI.test(fonte.misuratoDa)))
    errori.push('fonte.misuratoDa deve contenere solo iniziali (es. "F.D.") oppure null')

  return errori
}
