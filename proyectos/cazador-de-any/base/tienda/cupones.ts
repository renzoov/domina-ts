export type Cupon = { clase: 'porcentaje'; valor: number } | { clase: 'fijo'; valor: number };

export function descuento(cupon: Cupon, total: number): number {
  return cupon.clase === 'fijo' ? Math.min(cupon.valor, total) : Math.round((total * cupon.valor) / 100);
}
