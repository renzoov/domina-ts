// Proyectos de ejemplo con varios archivos: se escriben en una carpeta temporal y los compila el `tsc` de verdad (TypeScript 7).
// El resultado se guarda en node_modules/.cache por el contenido del proyecto, para no repetirlo en cada construcción.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpus, tmpdir } from 'node:os';
import { mkdir, mkdtemp, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
export interface Pedido { archivos: Record<string, string>; /** Compilar con TypeScript 6 */ seis?: boolean; /** Lo que va detrás de `tsc` */ args?: string[]; /** Paquetes de verdad que se enlazan en su node_modules. Con otro nombre: `typescript=ts7` */ enlaza?: string[]; /** Archivo que se ejecuta con Node al terminar, con sus opciones delante */ corre?: string; /** Archivos creados que interesa enseñar */ sale?: string[] }
export interface Resultado { salida: string; codigos: number[]; corre?: string; sale: Record<string, string> }
const pide = createRequire(join(process.cwd(), 'package.json')), CACHE = join(process.cwd(), 'node_modules/.cache/domina-ts'), VERSION = '6';
/** El tsc de TypeScript 7 y sus primeros argumentos. */
export const ordenTsc = (): [string, string[]] => {
  try { return [pide.resolve(`@typescript/typescript-${process.platform}-${process.arch}/lib/tsc${process.platform === 'win32' ? '.exe' : ''}`), []]; } catch { return [process.execPath, [join(process.cwd(), 'node_modules/ts7/bin/tsc')]]; }
};
const lanza = (cmd: string, args: string[], cwd: string) => new Promise<string>((si, no) => execFile(cmd, args, { cwd, timeout: 30000, windowsHide: true, env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, NO_COLOR: '1' } as any }, (e, a, b) => (e && ((e as any).killed || typeof e.code === 'string') ? no(e) : si(a + b))));
let libres = Math.max(2, Math.min(4, cpus().length >> 1));
const cola: (() => void)[] = [];
const turno = async <T,>(f: () => Promise<T>) => { if (libres > 0) libres--; else await new Promise<void>((r) => cola.push(r)); try { return await f(); } finally { const s = cola.shift(); if (s) s(); else libres++; } };
const enCurso = new Map<string, Promise<Resultado>>();

export function compila(p: Pedido): Promise<Resultado> {
  const id = createHash('sha256').update(JSON.stringify([VERSION, pide('ts7/package.json').version, process.versions.node.split('.')[0], p])).digest('hex').slice(0, 24);
  if (!enCurso.has(id)) enCurso.set(id, readFile(join(CACHE, `${id}.json`), 'utf8').then(JSON.parse, () => turno(() => haz(p, id))));
  return enCurso.get(id)!;
}
async function haz(p: Pedido, id: string): Promise<Resultado> {
  const raiz = await realpath(await mkdtemp(join(tmpdir(), 'domina-')));
  try {
    for (const [f, t] of Object.entries(p.archivos)) { const d = resolve(raiz, f); if (!d.startsWith(raiz)) throw new Error(`Ruta fuera del proyecto: ${f}`); await mkdir(dirname(d), { recursive: true }); await writeFile(d, t); }
    for (const e of p.enlaza ?? []) { const [como, de = como] = e.split('='), d = join(raiz, 'node_modules', como); await mkdir(dirname(d), { recursive: true }); await symlink(join(process.cwd(), 'node_modules', de), d, 'junction'); }
    // Nunca se enseña una ruta de este equipo
    const limpia = (t: string) => { let s = t.replaceAll('\\', '/').replace(/\r/g, ''); for (const r of new Set([raiz, raiz.replace(/^([A-Z]):/, (x) => x.toLowerCase())])) s = s.replaceAll(new RegExp(r.replaceAll('\\', '/').replace(/[.*+?^${}()|[\]]/g, '\\$&'), 'gi'), '/proyecto'); return s.replaceAll(process.cwd().replaceAll('\\', '/'), '').replace(/\S*node_modules\/@typescript\/[^\s(]*\/lib\/(?=lib\.)/g, '').trimEnd(); };
    const [cmd, antes] = p.seis ? [process.execPath, [pide.resolve('typescript/lib/tsc.js')]] as [string, string[]] : ordenTsc(), salida = limpia(await lanza(cmd, [...antes, ...(p.args ?? []), '--pretty', 'false'], raiz));
    const corre = p.corre && limpia(await lanza(process.execPath, p.corre.split(' '), raiz)).replace(/file:\/\/\/?(?=\/proyecto)/g, '').replace(/^node:internal[^\n]*\n(?:    [^\n]*\n)+\n/m, '').replace(/\n    at (?:async )?[^\n]*node:internal[^\n]*/g, '').replace(/\n+Node\.js v[\d.]+$/, '');
    const sale: Record<string, string> = {};
    for (const f of p.sale ?? []) sale[f] = await readFile(join(raiz, f), 'utf8').then((t) => t.replace(/\r/g, '').trimEnd(), async () => { throw new Error(`No se creó ${f}. Hay: ${(await readdir(raiz, { recursive: true })).filter((x) => !x.startsWith('node_modules')).join(', ')}\n${salida}`); });
    const r = { salida, codigos: [...salida.matchAll(/error TS(\d+)/g)].map((m) => +m[1]), corre, sale };
    await mkdir(CACHE, { recursive: true }); await writeFile(join(CACHE, `${id}.json`), JSON.stringify(r));
    return r;
  } finally { await rm(raiz, { recursive: true, force: true, maxRetries: 3 }); }
}
/** Compila y exige justo esos errores. */
export async function proyecto(p: Pedido, espera: number[], donde: string) {
  const r = await compila(p);
  if ([...r.codigos].sort().join() !== [...espera].sort().join()) throw new Error(`${donde}: se esperaban los errores [${espera}] y dio [${r.codigos}]\n${r.salida}`);
  // `ts7` es solo el nombre con el que lo instala esta web
  return { ...r, salida: r.salida.replaceAll('/node_modules/ts7/', '/node_modules/typescript/') };
}
/** Dónde subrayar en cada archivo, a partir de lo que escribe tsc. */
export function subraya(salida: string, archivo: string, texto: string) {
  return [...salida.matchAll(/^(.+?)\((\d+),(\d+)\): error TS(\d+): (.*)$/gm)].filter((m) => m[1] === archivo).map((m) => {
    const ini = texto.split('\n').slice(0, +m[2] - 1).join('\n').length + (+m[2] > 1 ? 1 : 0) + +m[3] - 1, t = texto.slice(ini).match(/^("[^"\n]*"|'[^'\n]*'|[\w$]+|.)/)?.[0] ?? ' ';
    return { codigo: +m[4], ini, fin: ini + t.length, linea: +m[2], texto: m[5] };
  });
}
