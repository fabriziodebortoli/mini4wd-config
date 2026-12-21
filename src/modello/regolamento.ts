import { dimensioni, type Ingombro } from '../geometria/geometria'

export interface Regolamento {
  id: string
  nome: string
  larghezzaMax: number
  lunghezzaMax: number
  altezzaDaTerraMin: number
}

/** Regolamento ufficiale Tamiya, quello usato dal club. */
export const REGOLAMENTO_TAMIYA: Regolamento = {
  id: 'tamiya',
  nome: 'Regolamento ufficiale Tamiya',
  larghezzaMax: 105,
  lunghezzaMax: 165,
  altezzaDaTerraMin: 1,
}

export interface EsitoControllo {
  larghezza: number
  lunghezza: number
  margineLarghezza: number
  margineLunghezza: number
  larghezzaOk: boolean
  lunghezzaOk: boolean
  ok: boolean
}

/** Il limite è incluso: 105,0 mm è regolare, 105,1 no. Tolleranza di un millesimo per gli arrotondamenti. */
const TOLLERANZA = 1e-3

export function controllaMisure(ingombro: Ingombro, regolamento: Regolamento): EsitoControllo {
  const { larghezza, lunghezza } = dimensioni(ingombro)
  const margineLarghezza = regolamento.larghezzaMax - larghezza
  const margineLunghezza = regolamento.lunghezzaMax - lunghezza
  const larghezzaOk = margineLarghezza >= -TOLLERANZA
  const lunghezzaOk = margineLunghezza >= -TOLLERANZA
  return {
    larghezza,
    lunghezza,
    margineLarghezza,
    margineLunghezza,
    larghezzaOk,
    lunghezzaOk,
    ok: larghezzaOk && lunghezzaOk,
  }
}
