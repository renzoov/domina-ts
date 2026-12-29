import { cierto, compila, igual, lanza } from './ayuda.mjs';
import { con } from './taller.mjs';
const caza = (...a) => lanza('cazador.ts', ...a);
export default [
  ['Caza los dos de la tienda, y termina con el código 1', () => { const r = caza('tienda'); igual(r.sale || r.error, 'tienda/api.ts:9     cliente  any\ntienda/pedido.ts:4  total    any\n\n2 any en 14 archivos'); igual(r.codigo, 1, 'El código de salida'); }],
  ['Con una carpeta limpia, termina con el código 0', async () => con({ 'a.ts': 'export const a = 1;' }, (d) => { const r = caza(d); igual(r.sale || r.error, 'Ningún any en 1 archivo'); igual(r.codigo, 0, 'El código de salida'); })],
  ['Si la carpeta no existe, lo explica y termina con el 2', () => { const r = caza('tiendaza'); igual(r.error, 'No existe la carpeta «tiendaza»'); igual(r.codigo, 2, 'El código de salida'); }],
  ['Sin carpeta, dice cómo se usa', () => { const r = caza(); igual(r.error, 'Uso: node cazador.ts <carpeta>'); igual(r.codigo, 2, 'El código de salida'); }],
  ['El cazador, por dentro, está limpio', () => { const r = caza('src'); cierto(r.codigo === 0, r.sale || r.error); }],
  ['No queda ningún error', compila],
];
