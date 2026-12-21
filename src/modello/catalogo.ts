import { validaTelaio, type Telaio } from './telaio'

const file = import.meta.glob<unknown>('../../data/telai/*.json', { eager: true, import: 'default' })

/** Carica e valida tutti i telai di data/telai. Un file non valido blocca l'avvio con un errore chiaro. */
export function caricaTelai(sorgenti: Record<string, unknown> = file): Telaio[] {
  const telai = Object.entries(sorgenti).map(([percorso, dato]) => {
    const errori = validaTelaio(dato)
    if (errori.length > 0) throw new Error(`${percorso}:\n- ${errori.join('\n- ')}`)
    return dato as Telaio
  })
  return telai.sort((a, b) => a.nome.localeCompare(b.nome, 'it'))
}

export const TELAI: Telaio[] = caricaTelai()
