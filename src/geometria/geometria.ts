// Geometria piana in millimetri. Asse x a destra, asse y verso il posteriore (come in SVG).

export type Punto = readonly [number, number]

export interface Ingombro {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

export const INGOMBRO_VUOTO: Ingombro = {
  minX: Infinity,
  minY: Infinity,
  maxX: -Infinity,
  maxY: -Infinity,
}

export function ingombroPunti(punti: readonly Punto[]): Ingombro {
  return punti.reduce<Ingombro>(
    (r, [x, y]) => ({
      minX: Math.min(r.minX, x),
      minY: Math.min(r.minY, y),
      maxX: Math.max(r.maxX, x),
      maxY: Math.max(r.maxY, y),
    }),
    INGOMBRO_VUOTO,
  )
}

export function ingombroCerchio(cx: number, cy: number, raggio: number): Ingombro {
  return { minX: cx - raggio, minY: cy - raggio, maxX: cx + raggio, maxY: cy + raggio }
}

export function unisci(...ingombri: Ingombro[]): Ingombro {
  return ingombri.reduce(
    (a, b) => ({
      minX: Math.min(a.minX, b.minX),
      minY: Math.min(a.minY, b.minY),
      maxX: Math.max(a.maxX, b.maxX),
      maxY: Math.max(a.maxY, b.maxY),
    }),
    INGOMBRO_VUOTO,
  )
}

export function eVuoto(r: Ingombro): boolean {
  return r.minX > r.maxX || r.minY > r.maxY
}

export function dimensioni(r: Ingombro): { larghezza: number; lunghezza: number } {
  if (eVuoto(r)) return { larghezza: 0, lunghezza: 0 }
  return { larghezza: r.maxX - r.minX, lunghezza: r.maxY - r.minY }
}

export function centro(r: Ingombro): Punto {
  return [(r.minX + r.maxX) / 2, (r.minY + r.maxY) / 2]
}

/** Area con segno (formula di Gauss): positiva se i punti girano in senso orario nello schermo. */
export function areaConSegno(poligono: readonly Punto[]): number {
  let somma = 0
  for (let i = 0; i < poligono.length; i++) {
    const [x1, y1] = poligono[i]
    const [x2, y2] = poligono[(i + 1) % poligono.length]
    somma += x1 * y2 - x2 * y1
  }
  return somma / 2
}

/** Punto dentro il poligono (ray casting). I punti sul bordo possono dare l'uno o l'altro esito. */
export function puntoNelPoligono([px, py]: Punto, poligono: readonly Punto[]): boolean {
  let dentro = false
  for (let i = 0, j = poligono.length - 1; i < poligono.length; j = i++) {
    const [xi, yi] = poligono[i]
    const [xj, yj] = poligono[j]
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) dentro = !dentro
  }
  return dentro
}

/** Arrotonda al decimo di millimetro, la precisione utile per i controlli da regolamento. */
export function arrotondaDecimo(mm: number): number {
  return Math.round(mm * 10) / 10
}
