import { readdirSync } from 'node:fs';
import { cierto, compila, igual, lanza, sonda } from './ayuda.mjs';
export default [
  ['En `src` ya no hay ningún `.js`', () => { const q = readdirSync('src').filter((f) => f.endsWith('.js')); cierto(!q.length, `Quedan: ${q.join(', ')}`); }],
  ['`cupones.ts` exporta el tipo `Cupon`, y solo hay dos clases', () => igual(sonda("import type { Cupon } from '../src/cupones.ts';\nconst a: Cupon = { clase: 'porcentaje', valor: 10 };\nconst b: Cupon = { clase: 'fijo', valor: 10 };\nconst c: Cupon = { clase: 'porcentage', valor: 10 };").filter((n) => n === 2322 || n === 2820).length, 1, 'Errores que debe dar una clase mal escrita')],
  ['No queda ningún error', compila],
  ['El cupón DESPEGUE descuenta un 10 %', () => igual(lanza('src/tienda.ts', 'taza:2', 'DESPEGUE').sale, '2 x Taza: 17.00 €\nDescuento: -1.70 €\nTotal: 15.30 €')],
  ['LUNA descuenta 5 €, y nunca más de lo que cuesta', async () => { igual(lanza('src/tienda.ts', 'taza:1', 'LUNA').sale, '1 x Taza: 8.50 €\nDescuento: -5.00 €\nTotal: 3.50 €'); igual((await import('../src/cupones.ts')).descuento('LUNA', 300), 300); }],
];
