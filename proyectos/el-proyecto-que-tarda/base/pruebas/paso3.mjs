import { readFileSync } from 'node:fs';
import { cierto, compila, igual, sonda, trae } from './ayuda.mjs';
import { mide } from './mide.mjs';
export default [
  ['Las prioridades no han cambiado', async () => { const { prioridad } = await trae('src/eventos.ts'); for (const [tipo, n] of Object.entries(JSON.parse(readFileSync(new URL('prioridades.json', import.meta.url), 'utf8')))) igual(prioridad({ tipo, valor: 1 }), n, tipo); igual(prioridad({ tipo: 'motor-99', valor: 1 }), 0, 'motor-99'); }],
  ['Un evento inventado sigue sin compilar', () => cierto(sonda("import type { Evento } from '../src/eventos.ts';\nconst e: Evento = { tipo: 'motor-100', valor: 1 };").length === 1, 'El compilador deja pasar motor-100')],
  ['Comprobar `eventos.ts` cuesta, como mucho, la cuarta parte', () => { const antes = mide('pruebas/original/eventos.ts').segundos, ahora = mide('src/eventos.ts').segundos; cierto(ahora < antes / 4, `Antes: ${antes} s. Ahora: ${ahora} s`); }],
  ['No queda ningún error', compila],
];
