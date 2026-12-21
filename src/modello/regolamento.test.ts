import { describe, expect, it } from 'vitest'
import { controllaMisure, REGOLAMENTO_TAMIYA } from './regolamento'

const ingombro = (larghezza: number, lunghezza: number) => ({
  minX: -larghezza / 2,
  maxX: larghezza / 2,
  minY: -lunghezza / 2,
  maxY: lunghezza / 2,
})

describe('controllo misure Tamiya (105 × 165 mm)', () => {
  it('accetta un setup entro i limiti e riporta i margini', () => {
    const e = controllaMisure(ingombro(100, 160), REGOLAMENTO_TAMIYA)
    expect(e.ok).toBe(true)
    expect(e.margineLarghezza).toBe(5)
    expect(e.margineLunghezza).toBe(5)
  })

  it('considera regolare un setup esattamente al limite', () => {
    expect(controllaMisure(ingombro(105, 165), REGOLAMENTO_TAMIYA).ok).toBe(true)
  })

  it('segnala separatamente larghezza e lunghezza fuori limite', () => {
    const largo = controllaMisure(ingombro(105.2, 150), REGOLAMENTO_TAMIYA)
    expect(largo).toMatchObject({ ok: false, larghezzaOk: false, lunghezzaOk: true })
    expect(largo.margineLarghezza).toBeCloseTo(-0.2)

    const lungo = controllaMisure(ingombro(90, 166), REGOLAMENTO_TAMIYA)
    expect(lungo).toMatchObject({ ok: false, larghezzaOk: true, lunghezzaOk: false })
  })
})
