type Digito = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type Numero = `${Digito}${Digito}${Digito}${Digito}`;

/** P, de pieza, o T, de tornillo, y cuatro cifras: P-0712 */
export type Codigo = `P-${Numero}` | `T-${Numero}`;

export function clase(c: Codigo): 'pieza' | 'tornillo' {
  return c.startsWith('P') ? 'pieza' : 'tornillo';
}
