import { useMemo, useState } from 'react'
import { VistaTelaio } from './componenti/VistaTelaio'
import { mm, mmConSegno, t } from './i18n/it'
import { TELAI } from './modello/catalogo'
import { controllaMisure, REGOLAMENTO_TAMIYA } from './modello/regolamento'
import { GOMME_PREDEFINITE, ingombroSetup, ruote, type Gomme } from './modello/setup'

const regolamento = REGOLAMENTO_TAMIYA

export default function App() {
  const [idTelaio, setIdTelaio] = useState(TELAI[0].id)
  const [gomme, setGomme] = useState<Gomme>(GOMME_PREDEFINITE)
  const telaio = TELAI.find((x) => x.id === idTelaio) ?? TELAI[0]

  const listaRuote = useMemo(() => ruote(telaio, gomme), [telaio, gomme])
  const ingombro = useMemo(() => ingombroSetup(telaio, gomme), [telaio, gomme])
  const esito = controllaMisure(ingombro, regolamento)
  const m = telaio.misure

  const cambiaGomme = (campo: keyof Gomme) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value)
    if (Number.isFinite(v) && v > 0) setGomme((g) => ({ ...g, [campo]: v }))
  }

  return (
    <div className="app">
      <header>
        <h1>{t('titolo')}</h1>
        <p>{t('sottotitolo')}</p>
      </header>

      <aside className="pannello">
        <section>
          <h2>{t('telaio')}</h2>
          <div className="scelta-telaio" role="radiogroup" aria-label={t('telaio')}>
            {TELAI.map((x) => (
              <button
                key={x.id}
                type="button"
                role="radio"
                aria-checked={x.id === telaio.id}
                className={x.id === telaio.id ? 'attivo' : ''}
                onClick={() => setIdTelaio(x.id)}
              >
                {x.nome}
              </button>
            ))}
          </div>
          <p className="dettaglio">
            {t('motore')}: {t(`motore.${telaio.motore}`)}
          </p>
        </section>

        <section>
          <h2>{t('gomme')}</h2>
          <label>
            {t('diametro')} (mm)
            <input type="number" min="20" max="32" step="0.5" value={gomme.diametro} onChange={cambiaGomme('diametro')} />
          </label>
          <label>
            {t('larghezzaGomma')} (mm)
            <input type="number" min="5" max="20" step="0.5" value={gomme.larghezza} onChange={cambiaGomme('larghezza')} />
          </label>
        </section>

        <section>
          <h2>{t('controlloMisure')}</h2>
          <p className="regola">{regolamento.nome}</p>
          <Misura
            nome={t('larghezza')}
            valore={esito.larghezza}
            limite={regolamento.larghezzaMax}
            margine={esito.margineLarghezza}
            ok={esito.larghezzaOk}
          />
          <Misura
            nome={t('lunghezza')}
            valore={esito.lunghezza}
            limite={regolamento.lunghezzaMax}
            margine={esito.margineLunghezza}
            ok={esito.lunghezzaOk}
          />
          <p className={esito.ok ? 'esito ok' : 'esito ko'}>{esito.ok ? t('regolare') : t('fuoriLimite')}</p>
        </section>

        <section>
          <h2>{t('datiTamiya')}</h2>
          <dl className="dati">
            <dt>{t('lunghezzaLarghezza')}</dt>
            <dd>{`${m.lunghezza} × ${m.larghezza} mm`}</dd>
            <dt>{t('passo')}</dt>
            <dd>{`${m.passo} mm`}</dd>
            <dt>{t('carreggiata')}</dt>
            <dd>{`${m.carreggiataAnt} / ${m.carreggiataPost} mm`.replaceAll('.', ',')}</dd>
            <dt>{t('altezzaDaTerra')}</dt>
            <dd>{`${m.altezzaDaTerra} mm`.replace('.', ',')}</dd>
            <dt>{t('peso')}</dt>
            <dd>{`${m.peso} g`.replace('.', ',')}</dd>
          </dl>
          <p className="nota">{t('notaMisureUfficiali')}</p>
          {telaio.sagoma.stato === 'provvisoria' && <p className="avviso">{t('sagomaProvvisoria')}</p>}
        </section>
      </aside>

      <main>
        <VistaTelaio
          telaio={telaio}
          ruote={listaRuote}
          ingombro={ingombro}
          regolamento={regolamento}
          fuoriLimite={!esito.ok}
        />
      </main>
    </div>
  )
}

function Misura(props: { nome: string; valore: number; limite: number; margine: number; ok: boolean }) {
  const quota = Math.min(1, props.valore / props.limite)
  return (
    <div className={props.ok ? 'misura' : 'misura ko'}>
      <div className="riga">
        <span>{props.nome}</span>
        <strong>{mm(props.valore)}</strong>
      </div>
      <div className="barra" aria-hidden="true">
        <div style={{ width: `${quota * 100}%` }} />
      </div>
      <div className="riga piccola">
        <span>{`max ${props.limite} mm`}</span>
        <span>{`${t('margine')} ${mmConSegno(props.margine)}`}</span>
      </div>
    </div>
  )
}
