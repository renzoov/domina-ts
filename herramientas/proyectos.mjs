// Hace cada proyecto de computadora paso a paso, como un alumno: antes de cada solución el paso falla; después, se supera.
// npm run proyectos [slug]. Guarda lo que se ha visto en src/datos/descargables.json; la web no se construye si está anticuado.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { descargable } from '../src/util/descargables.ts';
const SALE = 'src/datos/descargables.json', solo = process.argv[2], datos = (() => { try { return JSON.parse(readFileSync(SALE, 'utf8')); } catch { return {}; } })();
const slugs = readdirSync('proyectos').filter((s) => s !== 'comun'), haz = slugs.filter((s) => !solo || s === solo);
let mal = 0, libres = 4;
const corre = (cwd, ...a) => new Promise((si) => { const p = spawn(process.execPath, ['comprobar.mjs', ...a], { cwd, env: { ...process.env, NO_COLOR: '1' } }); let t = ''; p.stdout.on('data', (x) => { t += x; }); p.stderr.on('data', (x) => { t += x; }); p.on('close', (c) => { const barras = cwd.replaceAll('\\', '/'); for (const r of [`file:///${barras}/`, `file://${barras}/`, `${barras}/`, `${cwd}\\`, `${cwd}/`]) t = t.replaceAll(r, ''); if (t.includes(cwd.split(/[\\/]/).at(-1))) mal++, console.log('  MAL   queda una ruta de este equipo'); si({ c, t: t.replaceAll('\r', '').trim() }); }); });
const cola = [], turno = async (f) => { if (libres > 0) libres--; else await new Promise((r) => cola.push(r)); try { return await f(); } finally { const x = cola.shift(); if (x) x(); else libres++; } };
const ENLACES = [['typescript', 'ts7'], ['@types/node', '@types/node']];
/** Una carpeta con el proyecto tal como queda tras los pasos que se digan. */
async function en(d, hasta, f) {
  const raiz = realpathSync(mkdtempSync(join(tmpdir(), 'domina-pr-')));
  const pon = (l) => { for (const [n, t] of Object.entries(l)) { mkdirSync(dirname(join(raiz, n)), { recursive: true }); writeFileSync(join(raiz, n), t); } };
  const avanza = ({ cambia, borra }) => { pon(cambia); for (const n of borra) rmSync(join(raiz, n)); };
  try {
    pon(d.base); d.pasos.slice(0, hasta).forEach(avanza);
    for (const [como, de] of ENLACES) { mkdirSync(dirname(join(raiz, 'node_modules', como)), { recursive: true }); symlinkSync(resolve('node_modules', de), join(raiz, 'node_modules', como), 'junction'); }
    return await f((...a) => corre(raiz, ...a), avanza);
  } finally { // Primero los enlaces, para no tocar nunca lo que hay al otro lado
    for (const [como] of ENLACES) rmSync(join(raiz, 'node_modules', como), { force: true, recursive: false }); rmSync(raiz, { recursive: true, force: true });
  }
}
await Promise.all(haz.map(async (slug) => {
  const d = descargable(slug), no = (t) => { mal++; console.log(`  MAL   ${slug}: ${t.slice(0, 700)}`); };
  const visto = await Promise.all([...d.pasos.map((p, i) => turno(() => en(d, i, async (paso, avanza) => {
    const antes = await paso(i + 1); if (!antes.c) no(`el paso ${i + 1} está resuelto de entrada`);
    avanza(p); const r = await paso(i + 1); if (r.c) no(`paso ${i + 1}, con la solución:\n${r.t}`);
    return { antes: antes.t, comprueba: [...r.t.matchAll(/^  [✓✗] (.+)$/gm)].map((m) => m[1]) };
  }))), turno(() => en(d, d.pasos.length, async (paso) => { const r = await paso(); if (r.c) no(`al final no pasan todas:\n${r.t}`); }))]);
  datos[slug] = { huella: d.huella, pasos: visto.slice(0, -1) }; console.log(`  hecho ${slug}: ${d.pasos.length} pasos`);
}));
if (!mal) writeFileSync(SALE, JSON.stringify(Object.fromEntries(slugs.filter((s) => datos[s]).map((s) => [s, datos[s]])), null, 1) + '\n');
process.exitCode = mal ? 1 : 0;
