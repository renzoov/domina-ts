// Lee el tsconfig.json de los ejemplos y escribe la salida como lo hace `tsc --pretty false`.
import type { Falla, Opciones } from './nucleo.ts';
export const PIEZAS = ['noImplicitAny', 'strictNullChecks', 'strictFunctionTypes', 'strictBindCallApply', 'strictPropertyInitialization', 'strictBuiltinIteratorReturn', 'noImplicitThis', 'useUnknownInCatchVariables'];
const lugar = (t: string, i: number) => { const l = t.slice(0, i).split('\n'); return `${l.length},${l.at(-1)!.length + 1}`; };
export function leerConfig(t: string): { opciones: Opciones; fallas: string[] } {
  let o: Record<string, unknown>;
  try { o = JSON.parse(t.replace(/\/\/[^\n]*/g, '').replace(/,(\s*[}\]])/g, '$1')).compilerOptions ?? {}; } catch { return { opciones: {}, fallas: ['Este tsconfig.json no se puede leer. Revisa comas, comillas y llaves.'] }; }
  const opciones: Opciones = {}, fallas: string[] = [];
  for (const k of ['strict', ...PIEZAS]) if (typeof o[k] === 'boolean') opciones[k] = o[k];
  const nulos = opciones.strictNullChecks ?? opciones.strict ?? true;
  if (opciones.strictPropertyInitialization && !nulos) fallas.push(`tsconfig.json(${lugar(t, t.indexOf('"strictPropertyInitialization"'))}): error TS5052: Option 'strictPropertyInitialization' cannot be specified without specifying option 'strictNullChecks'.`);
  const siempre = t.match(/"alwaysStrict"\s*:\s*(?=false)/);
  if (siempre) fallas.push(`tsconfig.json(${lugar(t, siempre.index! + siempre[0].length)}): error TS5108: Option 'alwaysStrict=false' has been removed. Please remove it from your configuration.`);
  return { opciones, fallas };
}
export const salidaTsc = (archivo: string, codigo: string, errores: Falla[]) => errores.map((e) => `${archivo}(${lugar(codigo, e.ini)}): error TS${e.codigo}: ${e.texto}`);
