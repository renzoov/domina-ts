import type { Producto } from '../datos/producto.ts';

export const lista = (productos: Producto[]): string => productos.map((p) => `- ${p.nombre}`).join('\n');
