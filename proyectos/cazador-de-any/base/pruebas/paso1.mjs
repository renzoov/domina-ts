import { cierto, compila, igual, trae } from './ayuda.mjs';
import { con } from './taller.mjs';
const de = async (c) => (await trae('src/archivos.ts')).archivosDe(c);
export default [
  ['Encuentra los 14 archivos de la tienda', async () => igual((await de('tienda')).length, 14, 'Debe encontrar')],
  ['Los da con su ruta, con `/`, y en orden', async () => con({ 'b.ts': '', 'a/z.ts': '', 'a/c.tsx': '' }, async (d) => igual((await de(d)).join(' '), `${d}/a/c.tsx ${d}/a/z.ts ${d}/b.ts`))],
  ['Se salta `node_modules`, los `.d.ts` y lo que no es TypeScript', async () => con({ 'a.ts': '', 'b.d.ts': '', 'c.js': '', 'd.json': '', 'node_modules/x/e.ts': '', 'f/node_modules/g.ts': '' }, async (d) => igual((await de(d)).join(' '), `${d}/a.ts`))],
  ['No queda ningún error', compila],
];
