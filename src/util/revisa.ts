// Al construir la web, cada ejemplo pasa por el compilador. Si un error no es el que la lección anuncia, no se publica.
import { correrNodo } from '../motor/correrNodo.ts';
import type { Opciones, Revision } from '../motor/nucleo.ts';
import { enNodo } from '../motor/nodo.ts';
export async function revisa(codigo: string, { espera = [], opciones, donde = 'Ejemplo' }: { espera?: number[]; opciones?: Opciones; donde?: string } = {}): Promise<Required<Revision>> {
  const r = (await enNodo()).revisar(codigo, { opciones, tipos: true, js: true }) as Required<Revision>;
  const da = r.errores.map((e) => e.codigo), igual = [...da].sort().join() === [...espera].sort().join();
  if (!igual) throw new Error(`${donde}: se esperaban los errores [${espera}] y dio [${da}]\n${r.errores.map((e) => `L${e.linea} TS${e.codigo} ${e.texto}`).join('\n')}\n---\n${codigo}`);
  return r;
}
export const corre = correrNodo;
/** El tipo de la aparición número `vez` (desde 1) de una variable. */
export function tipoDe(r: Revision, nombre: string, vez = 1) {
  const t = r.tipos!.filter((x) => x.nombre === nombre)[vez - 1];
  if (!t) throw new Error(`No hay una aparición ${vez} de «${nombre}»`);
  return t;
}
/** Variables que vale la pena tocar: sin repetir el nombre de lo que ya se ve escrito como tipo. */
export const tocables = (r: Revision, codigo: string) => r.tipos!.filter((t) => !['console', 'log'].includes(t.nombre) && t.tipo !== t.nombre && !new RegExp(`\\b(interface|type|class)\\s+${t.nombre}\\b`).test(codigo));
