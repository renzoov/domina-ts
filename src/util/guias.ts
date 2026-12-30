// Resuelve cada paso de un proyecto antes de publicarlo y prepara el programa terminado, que se enseña sin bajar el compilador.
import type { Guia } from '../content.config';
import { enNodo } from '../motor/nodo.ts';
import { corregir, unir } from '../motor/pasos.ts';
import { vetado } from '../motor/pruebas.ts';
import { corre } from './revisa.ts';
export async function resolverGuia(slug: string, g: Guia): Promise<{ modelo: string; programa: string }> {
  const m = await enNodo(), taller = { revisar: m.revisar, correr: corre };
  const mal: string[] = [];
  for (const [i, p] of g.pasos.entries()) {
    const donde = `Proyecto ${slug}, paso «${p.id}»`, antes = unir(g.pasos.slice(0, i).map((x) => x.solucion)), v = vetado(p.solucion, p.veto);
    const a = await corregir(taller, antes, p.inicio, p.pruebas), b = await corregir(taller, antes, p.solucion, p.pruebas);
    if (!a.errores.length && a.notas.every((n) => n.bien)) throw new Error(`${donde}: ya está resuelto de entrada`);
    if (v || b.errores.length) throw new Error(`${donde}: la solución no vale: ${v ?? ''} ${b.errores.map((e) => `L${e.linea} TS${e.codigo} ${e.texto}`).join('\n')}`);
    b.notas.forEach((n, k) => { const q = p.pruebas[k]; if (!n.bien || (q.falla && n.errores.some((e) => e.codigo !== q.falla))) mal.push(`${donde}: con la solución no pasa «${q.dice}». Sale «${n.sale}» ${n.errores.map((e) => `TS${e.codigo} ${e.texto}`).join('\n')}`); });
  }
  if (mal.length) throw new Error(mal.join('\n'));
  const u = m.revisar(unir([...g.pasos.map((p) => p.solucion), g.uso]), { js: true });
  if (u.errores.length || !(await corre(u.correr!)).length) throw new Error(`Proyecto ${slug}: el uso no vale. ${u.errores.map((e) => e.texto)}`);
  const r = m.revisar(unir(g.pasos.map((p) => p.solucion)), { js: true }), js = `${m.conGuardas(r.correr!)}\n;${g.vista}`;
  new Function(`return (async()=>{${js}\n})`);
  // `programa` va sin guardas ni pantalla: es lo que se descarga
  return { modelo: js, programa: r.correr! };
}
