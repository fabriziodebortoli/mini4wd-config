import { describe, expect, it } from 'vitest'
import {
  areaConSegno,
  arrotondaDecimo,
  centro,
  dimensioni,
  eVuoto,
  INGOMBRO_VUOTO,
  ingombroCerchio,
  ingombroPunti,
  puntoNelPoligono,
  unisci,
  type Punto,
} from './geometria'

const quadrato: Punto[] = [[0, 0], [10, 0], [10, 10], [0, 10]]

describe('ingombri', () => {
  it('calcola l’ingombro di un insieme di punti', () => {
    expect(ingombroPunti([[1, 2], [-3, 5], [4, -1]])).toEqual({ minX: -3, minY: -1, maxX: 4, maxY: 5 })
  })

  it('tratta l’elenco vuoto come ingombro vuoto con dimensioni nulle', () => {
    expect(eVuoto(ingombroPunti([]))).toBe(true)
    expect(dimensioni(INGOMBRO_VUOTO)).toEqual({ larghezza: 0, lunghezza: 0 })
  })

  it('unisce più ingombri, ignorando quelli vuoti', () => {
    const a = ingombroPunti([[0, 0], [2, 2]])
    const b = ingombroCerchio(10, 0, 3)
    expect(unisci(a, INGOMBRO_VUOTO, b)).toEqual({ minX: 0, minY: -3, maxX: 13, maxY: 3 })
  })

  it('misura larghezza (x) e lunghezza (y) e trova il centro', () => {
    const r = { minX: -52.5, minY: -82.5, maxX: 52.5, maxY: 82.5 }
    expect(dimensioni(r)).toEqual({ larghezza: 105, lunghezza: 165 })
    expect(centro(r)).toEqual([0, 0])
  })
})

describe('poligoni', () => {
  it('calcola l’area con il segno del verso di percorrenza', () => {
    expect(areaConSegno(quadrato)).toBe(100)
    expect(areaConSegno([...quadrato].reverse())).toBe(-100)
  })

  it('riconosce i punti dentro e fuori', () => {
    expect(puntoNelPoligono([5, 5], quadrato)).toBe(true)
    expect(puntoNelPoligono([15, 5], quadrato)).toBe(false)
    expect(puntoNelPoligono([5, -0.1], quadrato)).toBe(false)
  })

  it('funziona con poligoni concavi', () => {
    const elle: Punto[] = [[0, 0], [10, 0], [10, 4], [4, 4], [4, 10], [0, 10]]
    expect(puntoNelPoligono([2, 8], elle)).toBe(true)
    expect(puntoNelPoligono([8, 8], elle)).toBe(false)
  })
})

it('arrotonda al decimo di millimetro', () => {
  expect(arrotondaDecimo(104.96)).toBe(105)
  expect(arrotondaDecimo(-0.04)).toBe(-0)
  expect(arrotondaDecimo(80.25)).toBe(80.3)
})
