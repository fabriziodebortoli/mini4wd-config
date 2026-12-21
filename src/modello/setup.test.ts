import { describe, expect, it } from 'vitest'
import { dimensioni } from '../geometria/geometria'
import { TELAI } from './catalogo'
import { controllaMisure, REGOLAMENTO_TAMIYA } from './regolamento'
import { ingombroSetup, ruote } from './setup'

const ms = TELAI.find((t) => t.id === 'ms')!
const vz = TELAI.find((t) => t.id === 'vz')!

describe('ruote', () => {
  it('mette gli assi a ±passo/2 e le ruote sulla carreggiata', () => {
    const [antSx, antDx, postSx, postDx] = ruote(ms, { diametro: 24, larghezza: 10 })
    expect(antSx.ingombro).toEqual({ minX: -38.5, maxX: -28.5, minY: -52, maxY: -28 })
    expect(antDx.ingombro.minX).toBe(28.5)
    expect(postSx.ingombro).toEqual({ minX: -39.5, maxX: -29.5, minY: 28, maxY: 52 })
    expect(postDx.ingombro.maxX).toBe(39.5)
  })

  it('usa carreggiate diverse davanti e dietro (VZ)', () => {
    const [antSx, , postSx] = ruote(vz, { diametro: 24, larghezza: 10 })
    expect(antSx.ingombro.minX).toBe(-34.75)
    expect(postSx.ingombro.minX).toBe(-37.75)
  })
})

describe('ingombro del setup', () => {
  it('somma sagoma e ruote: la larghezza la danno le ruote posteriori', () => {
    const r = ingombroSetup(ms, { diametro: 24, larghezza: 10 })
    expect(dimensioni(r)).toEqual({ larghezza: 79, lunghezza: 152 })
  })

  it('il telaio nudo con gomme di serie rientra nel regolamento Tamiya', () => {
    for (const t of TELAI) {
      expect(controllaMisure(ingombroSetup(t, { diametro: 26, larghezza: 12 }), REGOLAMENTO_TAMIYA).ok).toBe(true)
    }
  })
})
