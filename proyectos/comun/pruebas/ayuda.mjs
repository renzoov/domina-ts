// Lo que usan las comprobaciones. No hace falta tocarlo.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const TSC = 'node_modules/typescript/bin/tsc';
// De un programa roto, solo se enseña qué pasó
export const lanza = (...args) => { const r = spawnSync(process.execPath, args, { encoding: 'utf8', env: { ...process.env, NO_COLOR: '1', NODE_NO_WARNINGS: '1' } }); const error = (r.stderr ?? '').replaceAll('\r', '').trim(); return { codigo: r.status, sale: (r.stdout ?? '').replaceAll('\r', '').trim(), error: /^\w*Error.*: .+$/m.exec(error)?.[0] ?? error }; };
export const tsc = (...args) => lanza(TSC, ...args);
export const igual = (sale, espera, que = 'Debe salir') => { if (sale !== espera) throw new Error(`${que}: ${JSON.stringify(espera)}\nY sale: ${JSON.stringify(sale)}`); };
export const cierto = (si, mensaje) => { if (!si) throw new Error(mensaje); };
export const lee = (f) => { cierto(existsSync(f), `No encuentro ${f}`); return readFileSync(f, 'utf8').replaceAll('\r', ''); };
export const compila = () => { const r = tsc('--noEmit', '--pretty', 'false'); if (r.codigo) throw new Error(`tsc encuentra errores:\n${r.sale || r.error}`); };
/** Las opciones del tsconfig.json, tal como las entiende el compilador. */
export const opciones = () => JSON.parse(tsc('--showConfig').sale).compilerOptions ?? {};
/** src/nombre.ts o, si aún no se ha pasado, src/nombre.js */
export const modulo = (nombre) => { const f = ['ts', 'js'].map((x) => `src/${nombre}.${x}`).find((x) => existsSync(x)); cierto(f, `No encuentro src/${nombre}.ts`); return f; };
export const trae = (f) => import(pathToFileURL(resolve(f)).href);
/** Comprueba un trozo de código junto al tuyo y devuelve los números de error que da. */
export function sonda(codigo) {
  const d = '.comprobar'; mkdirSync(d, { recursive: true });
  try {
    writeFileSync(`${d}/sonda.ts`, codigo); writeFileSync(`${d}/tsconfig.json`, JSON.stringify({ extends: '../tsconfig.json', include: [], files: ['sonda.ts'] }));
    const r = tsc('-p', d, '--noEmit', '--pretty', 'false');
    return r.sale.split('\n').filter((l) => /^\.comprobar[\\/]sonda\.ts/.test(l)).map((l) => Number(/error TS(\d+)/.exec(l)?.[1]));
  } finally { rmSync(d, { recursive: true, force: true }); }
}
/** Los .ts de una carpeta, sin comentarios ni textos, para buscar atajos. */
export function sinAtajos(carpeta) {
  for (const f of readdirSync(carpeta).filter((x) => x.endsWith('.ts'))) {
    const todo = lee(`${carpeta}/${f}`); cierto(!/@ts-(ignore|expect-error|nocheck)/.test(todo), `En ${carpeta}/${f} hay un @ts-…, que apaga la revisión`);
    const m = /\bany\b|\bas\b(?!\s+const)|[\w)\]]!(?!=)/.exec(todo.replace(/\/\*[\s\S]*?\*\/|\/\/.*|'[^'\n]*'|"[^"\n]*"|`[^`]*`/g, '""').replace(/^import .*$/gm, ''));
    cierto(!m, `En ${carpeta}/${f} hay un «${m?.[0]}». Aquí se trata de arreglar el tipo, no de callarlo`);
  }
}
