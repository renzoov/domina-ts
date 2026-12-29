import type { Linea } from '../carrito.ts';
import { euros } from '../dinero.ts';

export const recibo = (lineas: Linea[]): string =>
  lineas.map(({ producto, cantidad }) => `${cantidad} x ${producto.nombre}: ${euros(producto.precio * cantidad)}`).join('\n');
