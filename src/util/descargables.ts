// Los proyectos que se hacen en la computadora: carpetas en proyectos/<slug>. base/ es lo que se descarga; soluciones/pasoN, lo que cambia en cada paso.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
export type Archivos = Record<string, string>;
const lee = (d: string): Archivos => (existsSync(d) ? Object.fromEntries(readdirSync(d, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e): [string, string] => { const f = join(e.parentPath, e.name); return [f.slice(d.length + 1).replaceAll('\\', '/'), readFileSync(f, 'utf8').replaceAll('\r\n', '\n')]; }).sort(([a], [b]) => (a < b ? -1 : 1))) : {});
export interface Descargable { base: Archivos; pasos: { cambia: Archivos; borra: string[] }[]; /** Cambia si cambia cualquier archivo */ huella: string }
export function descargable(slug: string): Descargable {
  const d = join(process.cwd(), 'proyectos'), base = { ...lee(join(d, 'comun')), ...lee(join(d, slug, 'base')) }, borra = JSON.parse(readFileSync(join(d, slug, 'soluciones/borra.json'), 'utf8'));
  const pasos = Array.from({ length: Object.keys(base).filter((f) => /^pruebas\/paso\d+\.mjs$/.test(f)).length }, (_, i) => ({ cambia: lee(join(d, slug, `soluciones/paso${i + 1}`)), borra: borra[i + 1] ?? [] }));
  return { base, pasos, huella: createHash('sha256').update(JSON.stringify([base, pasos])).digest('hex').slice(0, 16) };
}
