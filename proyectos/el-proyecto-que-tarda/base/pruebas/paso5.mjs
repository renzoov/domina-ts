import { cierto, compila, igual, lanza, sonda, trae } from './ayuda.mjs';
import { mide } from './mide.mjs';
export default [
  ['`angulos.ts` crea menos de 3000 tipos', () => { const { tipos } = mide('src/angulos.ts'); cierto(tipos < 3000, `Crea ${tipos}`); }],
  ['`medio` da el número si vale, y lanza un `RangeError` si no', async () => { const { medio } = await trae('src/angulos.ts'); cierto(medio, 'Falta exportar medio'); igual(`${medio(0)} ${medio(719)}`, '0 719'); for (const n of [-1, 720, 1.5, NaN]) { let e; try { medio(n); } catch (x) { e = x; } cierto(e instanceof RangeError, `medio(${n}) no lanza un RangeError`); } }],
  ['`gira` da la vuelta, y no acepta un número sin comprobar', async () => { const { gira, medio } = await trae('src/angulos.ts'); igual(gira(medio(700), 40), 20); igual(gira(medio(10), -20), 710); cierto(sonda("import { gira } from '../src/angulos.ts';\ngira(9999, 1);").length === 1, 'El compilador deja pasar gira(9999, 1)'); }],
  ['La estación dice lo mismo que el primer día', () => { const r = lanza('src/estacion.ts'); igual(r.sale || r.error, 'radio-00: prioridad 3\nRepuesto P-0712: pieza\nAntena en 120:45. El panel gira hasta 20'); }],
  ['No queda ningún error', compila],
  ['El proyecto entero crea menos de 40.000 tipos', () => { const { sale } = lanza('medidor/medir.ts'), n = Number(/^Tipos: (\d+)$/m.exec(sale)?.[1]); cierto(n < 40000, `Crea ${n}`); }],
];
