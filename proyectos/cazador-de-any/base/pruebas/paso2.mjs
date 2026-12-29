import { API } from 'typescript/sync';
import { compila, igual, trae } from './ayuda.mjs';
import { con } from './taller.mjs';
const de = async (codigo) => con({ 'a.ts': codigo }, async (d) => { const { nombresDe } = await trae('src/nombres.ts'), api = new API(); try { return nombresDe(api.createProgram([`${d}/a.ts`], {}).getSourceFile(`${d}/a.ts`)).map((n) => `${n.linea} ${n.texto}`).join(', '); } finally { api.close(); } });
export default [
  ['Encuentra variables, con su línea', async () => igual(await de('const a = 1;\n\nlet b = 2, c = 3;'), '1 a, 3 b, 3 c')],
  ['Encuentra parámetros, también dentro de otras funciones', async () => igual(await de('function f(x: number) {\n  return [1].map((y) => y + x);\n}'), '1 x, 2 y')],
  ['Encuentra los nombres que salen al desestructurar', async () => igual(await de('const { a, b: c } = { a: 1, b: 2 };\nfunction f([d]: number[]) {}'), '1 a, 1 c, 2 d')],
  ['No da los nombres de funciones, tipos ni propiedades', async () => igual(await de('interface P { a: number }\ntype T = P;\nfunction f() { return { b: 1 }; }'), '')],
  ['No queda ningún error', compila],
];
