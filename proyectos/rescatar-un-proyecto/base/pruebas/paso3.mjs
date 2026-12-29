import { existsSync } from 'node:fs';
import { cierto, compila, igual, lanza, modulo, sonda } from './ayuda.mjs';
export default [
  ['`dinero` y `catalogo` son archivos `.ts`, y los viejos no están', () => { for (const f of ['dinero', 'catalogo']) cierto(existsSync(`src/${f}.ts`) && !existsSync(`src/${f}.js`), `Mira src/${f}`); }],
  ['`catalogo.ts` exporta el tipo `Producto`', () => igual(sonda("import type { Producto } from '../src/catalogo.ts';\nconst p: Producto = { id: 'a', nombre: 'A', precio: 1, existencias: 0 };\nconst m: Producto = { id: 'a', nombre: 'A', precio: '1', existencias: 0 };").join(), '2322', 'La tercera línea, y solo ella, debe dar el error')],
  ['`euros` solo acepta números', () => cierto(sonda("import { euros } from '../src/dinero.ts';\neuros('850');").includes(2345), "El compilador deja pasar euros('850')")],
  ['No queda ningún error', compila],
  ['La tienda sigue vendiendo', () => { const r = lanza(modulo('tienda'), 'taza:1,libreta:2'); igual(r.sale || r.error, '1 x Taza: 8.50 €\n2 x Libreta: 12.00 €\nTotal: 20.50 €'); }],
];
