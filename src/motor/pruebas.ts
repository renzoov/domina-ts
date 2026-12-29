// Corrige los ejercicios. Lo usan el navegador y la compilación de la web, que resuelve cada uno antes de publicarlo.
import type { Falla, Motor } from './nucleo.ts';
export interface Prueba { si: string; da: string }
export interface Nota { si: string; da: string; bien: boolean; sale: string }
const IGUAL = 'type __Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;';
/** El código sin comentarios ni textos: ahí no cuentan las palabras vetadas. */
export const pelado = (c: string) => c.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g, "''");
export const vetado = (codigo: string, veto: string) => pelado(codigo).match(new RegExp(veto))?.[0];

/** Comprueba que cada tipo sea exactamente el que se pide. */
export function probarTipos(m: Pick<Motor, 'revisar'>, codigo: string, pruebas: Prueba[]): { errores: Falla[]; notas: Nota[] } {
  const extra = pruebas.map((p, i) => `declare const __s${i}: ${p.si};\ndeclare const __c${i}: __Igual<${p.si}, ${p.da}>;`).join('\n');
  const r = m.revisar(`${codigo}\n;${IGUAL}\n${extra}`, { tipos: true }), de = (n: string) => r.tipos!.find((t) => t.nombre === n)?.tipo ?? '?';
  return { errores: r.errores.filter((e) => e.ini < codigo.length), notas: pruebas.map((p, i) => ({ ...p, bien: de(`__c${i}`) === 'true', sale: de(`__s${i}`) })) };
}
