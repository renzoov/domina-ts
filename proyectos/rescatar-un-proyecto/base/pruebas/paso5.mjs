import { cierto, compila, igual, lanza, opciones, sinAtajos } from './ayuda.mjs';
const tienda = (...a) => { const r = lanza('src/tienda.ts', ...a); return r.sale || r.error; };
export default [
  ['`strict` está encendido, y ya no hace falta `allowJs`', () => { const o = opciones(); cierto(o.strict === true, 'En tsconfig.json, strict sigue apagado'); cierto(!o.allowJs && !o.checkJs, 'Quita allowJs y checkJs de tsconfig.json'); cierto(o.noImplicitAny !== false && o.strictNullChecks !== false, 'Hay una opción de strict apagada aparte'); }],
  ['No queda ningún error', compila],
  ['Sin atajos: ni `any`, ni `as`, ni `!`', () => sinAtajos('src')],
  ['Un producto que no existe se explica, y no rompe la tienda', () => igual(tienda('globo:1'), 'No existe: globo')],
  ['Todo lo demás sigue igual', () => { igual(tienda('cohete:1'), 'Agotado: cohete'); igual(tienda('taza:2,taza:1,libreta:1', 'DESPEGUE'), '3 x Taza: 25.50 €\n1 x Libreta: 6.00 €\nDescuento: -3.15 €\nTotal: 28.35 €'); }],
];
