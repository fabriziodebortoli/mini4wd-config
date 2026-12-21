import { describe, expect, it } from 'vitest'
import { caricaTelai, TELAI } from './catalogo'
import { validaTelaio, type Telaio } from './telaio'

const base = (): Telaio => structuredClone(TELAI.find((t) => t.id === 'ms')!)

describe('file dei telai in data/telai', () => {
  it('sono tutti validi e comprendono MS e VZ', () => {
    expect(TELAI.map((t) => t.id)).toEqual(expect.arrayContaining(['ms', 'vz']))
  })

  it('riportano le misure ufficiali Tamiya', () => {
    const ms = TELAI.find((t) => t.id === 'ms')!
    const vz = TELAI.find((t) => t.id === 'vz')!
    expect(ms.misure).toMatchObject({ lunghezza: 152, larghezza: 92, passo: 80, carreggiataAnt: 67, carreggiataPost: 69 })
    expect(vz.misure).toMatchObject({ lunghezza: 158, larghezza: 98, passo: 80, carreggiataAnt: 59.5, carreggiataPost: 65.5 })
  })

  it('hanno una sagoma lunga quanto il telaio ufficiale', () => {
    for (const t of TELAI) {
      const ys = t.sagoma.contorno.map(([, y]) => y)
      expect(Math.max(...ys) - Math.min(...ys)).toBeCloseTo(t.misure.lunghezza)
    }
  })
})

describe('validaTelaio', () => {
  it('accetta un telaio corretto', () => {
    expect(validaTelaio(base())).toEqual([])
  })

  it('rifiuta valori non oggetto', () => {
    expect(validaTelaio(null)).toHaveLength(1)
  })

  it('richiede misure positive e un passo minore della lunghezza', () => {
    const t = base()
    t.misure.peso = -1
    t.misure.passo = 200
    expect(validaTelaio(t)).toEqual(
      expect.arrayContaining([
        'misure.peso deve essere un numero positivo',
        'il passo deve essere minore della lunghezza',
      ]),
    )
  })

  it('richiede un contorno con area', () => {
    const t = base()
    t.sagoma.contorno = [[0, 0], [1, 1], [2, 2]]
    expect(validaTelaio(t)).toContain('il contorno ha area nulla')
  })

  it('controlla i fori: id unici, diametro e posizione dentro la sagoma', () => {
    const t = base()
    t.fori = [
      { id: 'a', x: 0, y: 0, diametro: 2 },
      { id: 'a', x: 0, y: 10, diametro: 0 },
      { id: 'b', x: 500, y: 0, diametro: 2 },
    ]
    expect(validaTelaio(t)).toEqual(
      expect.arrayContaining(['foro a: id ripetuto', 'foro 1: diametro non valido', 'foro b: fuori dalla sagoma']),
    )
  })

  it('accetta per misuratoDa solo iniziali, perché il repository è pubblico', () => {
    const t = base()
    t.fonte.misuratoDa = 'F.D.'
    expect(validaTelaio(t)).toEqual([])
    t.fonte.misuratoDa = 'Mario Rossi'
    expect(validaTelaio(t)).toContain('fonte.misuratoDa deve contenere solo iniziali (es. "F.D.") oppure null')
  })
})

it('caricaTelai segnala il file non valido', () => {
  expect(() => caricaTelai({ 'rotto.json': { id: 'X' } })).toThrow(/rotto\.json/)
})
