import { compila, igual, trae } from './ayuda.mjs';
import { con } from './taller.mjs';
const de = async (l) => (await trae('src/buscar.ts')).buscar(l).map((h) => `${h.archivo}:${h.linea} ${h.nombre}`).join(', ');
export default [
  ['Encuentra un `any` escrito y otro que llega sin avisar', async () => con({ 'a.ts': "const a: any = 1;\nconst b = JSON.parse('1');\nconst c = 1;" }, async (d) => igual(await de([`${d}/a.ts`]), `${d}/a.ts:1 a, ${d}/a.ts:2 b`))],
  ['No se confunde con `unknown`, ni con la palabra «any»', async () => con({ 'a.ts': "const a: unknown = 1; // any\nconst any = 'any';" }, async (d) => igual(await de([`${d}/a.ts`]), ''))],
  ['Sigue el tipo de un archivo a otro', async () => con({ 'a.ts': "export const lee = () => JSON.parse('1');", 'b.ts': "import { lee } from './a.ts';\nconst dato = lee();" }, async (d) => igual(await de([`${d}/a.ts`, `${d}/b.ts`]), `${d}/b.ts:2 dato`))],
  ['En la tienda hay dos', async () => igual(await de(['tienda/api.ts', 'tienda/dinero.ts', 'tienda/pedido.ts']), 'tienda/api.ts:9 cliente, tienda/pedido.ts:4 total')],
  ['No queda ningún error', compila],
];
