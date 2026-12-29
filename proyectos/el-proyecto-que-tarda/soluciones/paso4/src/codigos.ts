/** P, de pieza, o T, de tornillo, y cuatro cifras: P-0712 */
export type Codigo = `P-${number}` | `T-${number}`;

export function esCodigo(texto: string): texto is Codigo {
  return /^[PT]-\d{4}$/.test(texto);
}

export function clase(c: Codigo): 'pieza' | 'tornillo' {
  return c.startsWith('P') ? 'pieza' : 'tornillo';
}
