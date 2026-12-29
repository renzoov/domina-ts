import type { Producto } from './datos/producto.ts';

export interface Linea { producto: Producto; cantidad: number }

export function total(lineas: Linea[]): number {
  let suma = 0;
  for (const { producto, cantidad } of lineas) suma += producto.precio * cantidad;
  return suma;
}
