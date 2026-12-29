import { readdirSync } from 'node:fs';
import { cierto, compila, igual, lanza, modulo, opciones, trae } from './ayuda.mjs';
const tienda = (...a) => lanza(modulo('tienda'), ...a).sale;
export default [
  ['El compilador revisa también los `.js`', () => cierto(!readdirSync('src').some((f) => f.endsWith('.js')) || opciones().checkJs === true, 'En tsconfig.json, checkJs sigue apagado')],
  ['No queda ningún error', compila],
  ['El cohete, que está agotado, ya no se vende', () => igual(tienda('cohete:1'), 'Agotado: cohete')],
  ['La taza se sigue vendiendo', async () => { igual((await trae(modulo('catalogo'))).agotado('taza'), false); igual(tienda('taza:1'), '1 x Taza: 8.50 €\nTotal: 8.50 €'); }],
];
