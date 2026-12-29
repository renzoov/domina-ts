import { compila, igual, trae } from './ayuda.mjs';
const de = async (l, n) => (await trae('src/informe.ts')).informe(l, n);
export default [
  ['Pone los hallazgos en columnas', async () => igual(await de([{ archivo: 'tienda/api.ts', linea: 9, nombre: 'cliente' }, { archivo: 'tienda/pedido.ts', linea: 4, nombre: 'total' }], 14), 'tienda/api.ts:9     cliente  any\ntienda/pedido.ts:4  total    any\n\n2 any en 14 archivos')],
  ['Con un solo archivo, lo dice en singular', async () => igual(await de([{ archivo: 'a.ts', linea: 1, nombre: 'x' }], 1), 'a.ts:1  x  any\n\n1 any en 1 archivo')],
  ['Si no hay ninguno, solo da la cuenta', async () => igual(await de([], 3), 'Ningún any en 3 archivos')],
  ['No queda ningún error', compila],
];
