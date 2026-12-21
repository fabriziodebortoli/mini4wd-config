import { useState } from 'react'
import { centro, type Ingombro } from '../geometria/geometria'
import { t } from '../i18n/it'
import type { Regolamento } from '../modello/regolamento'
import type { Ruota } from '../modello/setup'
import type { Telaio } from '../modello/telaio'

interface Props {
  telaio: Telaio
  ruote: Ruota[]
  ingombro: Ingombro
  regolamento: Regolamento
  fuoriLimite: boolean
}

const BORDO = 25 // mm di spazio attorno al riquadro del regolamento

/** Vista dall'alto in scala: 1 unità SVG = 1 mm. */
export function VistaTelaio({ telaio, ruote, ingombro, regolamento, fuoriLimite }: Props) {
  const [zoom, setZoom] = useState(1)
  const [cx, cy] = centro(ingombro)
  const L = regolamento.larghezzaMax
  const H = regolamento.lunghezzaMax
  const riquadro = { x: cx - L / 2, y: cy - H / 2 }

  const w = (L + 2 * BORDO) / zoom
  const h = (H + 2 * BORDO) / zoom
  const viewBox = `${cx - w / 2} ${cy - h / 2} ${w} ${h}`
  const { passo } = telaio.misure
  const punti = telaio.sagoma.contorno.map(([x, y]) => `${x},${y}`).join(' ')
  const provvisoria = telaio.sagoma.stato === 'provvisoria'

  // Griglia: 1 mm sottile, 10 mm marcata, allineata all'origine del telaio.
  const gx0 = Math.floor((cx - 150) / 10) * 10
  const gy0 = Math.floor((cy - 150) / 10) * 10

  return (
    <div className="vista">
      <svg viewBox={viewBox} role="img" aria-label={`${t('telaio')} ${telaio.nome}`}>
        <defs>
          <pattern id="griglia1" width="1" height="1" patternUnits="userSpaceOnUse" x={gx0} y={gy0}>
            <path d="M1 0H0V1" className="griglia-fine" />
          </pattern>
          <pattern id="griglia10" width="10" height="10" patternUnits="userSpaceOnUse" x={gx0} y={gy0}>
            <rect width="10" height="10" fill="url(#griglia1)" />
            <path d="M10 0H0V10" className="griglia-marcata" />
          </pattern>
        </defs>
        <rect x={gx0} y={gy0} width="300" height="300" fill="url(#griglia10)" />

        <rect
          x={riquadro.x}
          y={riquadro.y}
          width={L}
          height={H}
          className={fuoriLimite ? 'riquadro fuori' : 'riquadro'}
        />
        <text x={cx} y={riquadro.y - 3} className="quota">{`${L} mm`}</text>
        <text
          x={riquadro.x + L + 4}
          y={cy}
          className="quota"
          transform={`rotate(90 ${riquadro.x + L + 4} ${cy})`}
        >{`${H} mm`}</text>
        <text x={cx} y={riquadro.y - 10} className="anteriore">{`▲ ${t('anteriore')}`}</text>

        <polygon points={punti} className={provvisoria ? 'sagoma provvisoria' : 'sagoma'} />
        {telaio.fori.map((f) => (
          <circle key={f.id} cx={f.x} cy={f.y} r={f.diametro / 2} className="foro" />
        ))}

        {[-passo / 2, passo / 2].map((y) => (
          <line key={y} x1={-45} x2={45} y1={y} y2={y} className="asse" />
        ))}
        {ruote.map(({ id, ingombro: r }) => (
          <rect
            key={id}
            x={r.minX}
            y={r.minY}
            width={r.maxX - r.minX}
            height={r.maxY - r.minY}
            rx="1.5"
            className="ruota"
          />
        ))}

        <rect
          x={ingombro.minX}
          y={ingombro.minY}
          width={ingombro.maxX - ingombro.minX}
          height={ingombro.maxY - ingombro.minY}
          className="ingombro"
        />
      </svg>
      <div className="zoom">
        <button type="button" onClick={() => setZoom((z) => Math.max(0.5, z / 1.25))} aria-label={t('riduci')}>−</button>
        <span>{Math.round(zoom * 100)}%</span>
        <button type="button" onClick={() => setZoom((z) => Math.min(4, z * 1.25))} aria-label={t('ingrandisci')}>+</button>
        <button type="button" onClick={() => setZoom(1)}>{t('adatta')}</button>
      </div>
    </div>
  )
}
