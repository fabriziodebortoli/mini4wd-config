import { ingombroPunti, unisci, type Ingombro, type Punto } from '../geometria/geometria'
import type { Telaio } from './telaio'

export interface Gomme {
  /** Diametro esterno in mm. */
  diametro: number
  /** Larghezza del battistrada in mm. */
  larghezza: number
}

export const GOMME_PREDEFINITE: Gomme = { diametro: 24, larghezza: 10 }

export interface Ruota {
  id: 'ant-sx' | 'ant-dx' | 'post-sx' | 'post-dx'
  /** Rettangolo visto dall'alto: x da minX a maxX (battistrada), y da minY a maxY (diametro). */
  ingombro: Ingombro
}

/**
 * Le quattro ruote viste dall'alto. Gli assi stanno a ±passo/2 dall'origine; la carreggiata è misurata
 * tra i centri dei battistrada.
 */
export function ruote(telaio: Telaio, gomme: Gomme): Ruota[] {
  const { passo, carreggiataAnt, carreggiataPost } = telaio.misure
  const r = gomme.diametro / 2
  const w = gomme.larghezza / 2
  const ruota = (id: Ruota['id'], cx: number, cy: number): Ruota => ({
    id,
    ingombro: { minX: cx - w, maxX: cx + w, minY: cy - r, maxY: cy + r },
  })
  return [
    ruota('ant-sx', -carreggiataAnt / 2, -passo / 2),
    ruota('ant-dx', carreggiataAnt / 2, -passo / 2),
    ruota('post-sx', -carreggiataPost / 2, passo / 2),
    ruota('post-dx', carreggiataPost / 2, passo / 2),
  ]
}

/** Ingombro totale del setup visto dall'alto: sagoma del telaio più le ruote. */
export function ingombroSetup(telaio: Telaio, gomme: Gomme): Ingombro {
  const contorno: readonly Punto[] = telaio.sagoma.contorno
  return unisci(ingombroPunti(contorno), ...ruote(telaio, gomme).map((r) => r.ingombro))
}
