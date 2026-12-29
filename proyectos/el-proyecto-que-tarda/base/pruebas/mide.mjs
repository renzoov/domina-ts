// Mide lo que cuesta un archivo, él solo.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { cierto, tsc } from './ayuda.mjs';
export function mide(archivo) {
  const d = '.comprobar'; mkdirSync(d, { recursive: true });
  try {
    writeFileSync(`${d}/tsconfig.json`, JSON.stringify({ extends: '../tsconfig.json', compilerOptions: { types: [] }, include: [], files: [`../${archivo}`] }));
    const { sale } = tsc('-p', d, '--extendedDiagnostics'), n = (x) => Number(new RegExp(`^${x}:\\s+([\\d.]+)`, 'm').exec(sale)?.[1] ?? NaN);
    const r = { tipos: n('Types'), segundos: n('Check time') }; cierto(r.tipos > 0, `No se pudo medir ${archivo}`); return r;
  } finally { rmSync(d, { recursive: true, force: true }); }
}
