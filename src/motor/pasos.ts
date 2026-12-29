// Corrige un paso de un proyecto. Lo usan el navegador y la compilación de la web, que resuelve todos los pasos antes de publicarlos.
import type { Falla, Pedido, Revision } from './nucleo.ts';
export interface PruebaPaso { /** Qué se comprueba, en español */ dice: string; codigo: string; /** No debe compilar. Es el código del error que da con la solución */ falla?: number; /** Lo que debe escribir */ sale?: string }
export interface Hecho { bien: boolean; sale: string; errores: Falla[] }
interface Taller { revisar(codigo: string, mas: Pedido): Revision | Promise<Revision>; correr(js: string): Promise<{ t: string }[]> }
const IGUAL = 'type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;\n';
export const unir = (trozos: string[]) => trozos.map((t) => t.trimEnd()).filter(Boolean).join('\n\n');
/** `antes` son los pasos anteriores. Los errores del paso llevan su sitio contado desde el paso; los de antes, uno negativo. */
export async function corregir(t: Taller, antes: string, codigo: string, pruebas: PruebaPaso[]): Promise<{ errores: Falla[]; notas: Hecho[] }> {
  const pre = antes ? `${antes}\n\n` : '', todo = pre + codigo, saltos = pre.split('\n').length - 1;
  const errores = (await t.revisar(todo, {})).errores.map((e) => ({ ...e, ini: e.ini - pre.length, fin: e.fin - pre.length, linea: e.linea - saltos }));
  if (errores.length) return { errores, notas: [] };
  const notas: Hecho[] = [];
  for (const p of pruebas) {
    const r = await t.revisar(`${todo}\n;{\n${p.codigo.includes('Igual<') ? IGUAL : ''}${p.codigo}\n}`, { js: p.sale !== undefined });
    if (p.falla) { notas.push({ bien: r.errores.length > 0, sale: '', errores: r.errores }); continue; }
    const sale = p.sale !== undefined && !r.errores.length ? (await t.correr(r.correr!)).map((l) => l.t).join('\n') : '';
    notas.push({ bien: !r.errores.length && sale === (p.sale ?? ''), sale, errores: r.errores });
  }
  return { errores, notas };
}
