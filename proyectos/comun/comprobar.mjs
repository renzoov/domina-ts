// Comprueba los pasos del proyecto. «npm run paso 2» mira el 2; «npm run paso», todos.
import { existsSync, readdirSync } from 'node:fs';
const [mayor, menor] = process.versions.node.split('.').map(Number);
if (mayor < 22 || (mayor === 22 && menor < 18)) { console.log(`Tienes Node ${process.versions.node}. Hace falta el 22.18 o uno más nuevo.`); process.exit(1); }
if (!existsSync('node_modules/typescript')) { console.log('Falta instalar TypeScript. Escribe: npm install'); process.exit(1); }
const hay = readdirSync(new URL('pruebas', import.meta.url)).filter((f) => /^paso\d+\.mjs$/.test(f)).length, pide = process.argv[2];
if (pide !== undefined && !(Number(pide) >= 1 && Number(pide) <= hay)) { console.log(`Este proyecto tiene ${hay} pasos. Por ejemplo: npm run paso 1`); process.exit(1); }
let mal = 0;
for (const n of pide ? [Number(pide)] : Array.from({ length: hay }, (_, i) => i + 1)) {
  console.log(`\nPaso ${n}`); let falla = 0;
  for (const [dice, prueba] of (await import(`./pruebas/paso${n}.mjs`)).default) {
    try { await prueba(); console.log(`  ✓ ${dice}`); } catch (e) { falla++; console.log(`  ✗ ${dice}\n    ${(e instanceof Error ? e.message : String(e)).trim().split('\n').slice(0, 8).map((l) => l.slice(0, 300)).join('\n    ')}`); }
  }
  console.log(falla ? `\n${falla === 1 ? 'Falta una' : `Faltan ${falla}`}.` : '\nPaso superado. Márcalo en la web.'); mal += falla;
}
process.exitCode = mal ? 1 : 0;
