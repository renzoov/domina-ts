type Hasta<N extends number, L extends number[] = []> =
  L['length'] extends N ? L[number] : Hasta<N, [...L, L['length']]>;

/** Medios grados: de 0 a 719 */
export type Medio = Hasta<720>;

/** Dónde mira la antena: «120:45» */
export type Punto = `${Hasta<180>}:${Hasta<90>}`;

export function gira(desde: Medio, cuanto: number): number {
  return (((desde + cuanto) % 720) + 720) % 720;
}
