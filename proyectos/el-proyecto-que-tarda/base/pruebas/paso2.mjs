import { cierto, igual, lanza, trae } from './ayuda.mjs';
const f = (ph, ts, path, name = 'checkSourceFile') => ({ name, ph, ts, args: { path } });
const da = async (l) => (await trae('medidor/traza.ts')).porArchivo(l).map((x) => `${x.archivo} ${x.ms}`).join(', ');
export default [
  ['Junta el principio y el final de un archivo', async () => igual(await da([f('B', 1000, 'a.ts'), f('E', 4000, 'a.ts')]), 'a.ts 3')],
  ['No se lía con dos archivos a la vez', async () => igual(await da([f('B', 0, 'a.ts'), f('B', 1000, 'b.ts'), f('E', 3000, 'a.ts'), f('E', 9000, 'b.ts')]), 'b.ts 8, a.ts 3')],
  ['Solo cuenta `checkSourceFile`', async () => igual(await da([f('B', 0, 'a.ts', 'parse'), f('E', 9000, 'a.ts', 'parse'), f('B', 9000, 'a.ts'), f('E', 9500, 'a.ts'), { name: 'process_name', ph: 'M', ts: 0 }]), 'a.ts 0.5')],
  ['`npm run medir` señala los archivos de la estación', () => { const { sale } = lanza('medidor/medir.ts'); cierto(/\d+ ms {2}eventos\.ts/.test(sale), `Esto es lo que dice:\n${sale}`); }],
];
