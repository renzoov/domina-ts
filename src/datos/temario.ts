// El temario se lee de docs/temario.md, que es la única fuente. Una lección está publicada si existe su .mdx.
import fuente from '../../docs/temario.md?raw';
import { getCollection } from 'astro:content';
import { slug } from '../util/slug';

export interface Leccion { n: number; titulo: string; slug: string; url: string; id: string; publicada: boolean; reto?: boolean; /** Versión de TypeScript que trajo la novedad */ version?: string }
export interface Seccion { n: number; titulo: string; slug: string; lecciones: Leccion[] }
export interface Ruta { titulo: string; slug: string; lema: string; secciones: Seccion[] }

const LEMAS = ['De tu primer tipo a programar con ellos.', 'Configurar, validar datos, probar, migrar y publicar.', 'Qué hace el compilador con tu código.'];
/** Título sin marcas, para el buscador, el navegador y las direcciones. */
export const liso = (t: string) => t.replace(/[`*]/g, '');
const publicadas = new Set((await getCollection('lecciones')).map((e) => e.id));
export const rutas: Ruta[] = [];
for (const l of fuente.split(/\r?\n/)) {
  let m;
  if ((m = l.match(/^## Ruta \d+ · (.+)$/))) rutas.push({ titulo: m[1], slug: slug(m[1]), lema: LEMAS[rutas.length], secciones: [] });
  else if ((m = l.match(/^\*\*(\d+)\. (.+?)\*\* \(\d+ lecci/))) rutas.at(-1)!.secciones.push({ n: +m[1], titulo: m[2], slug: slug(m[2]), lecciones: [] });
  else if ((m = l.match(/^(\d+)\. (.+?)(?: \[([\d. y]+)\])?$/)) && rutas.at(-1)?.secciones.length) {
    const r = rutas.at(-1)!, s = r.secciones.at(-1)!, titulo = m[2].replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '$1'), corto = slug(titulo.split(': ')[0]);
    // Dos lecciones con el mismo inicio usan el título completo
    const sl = s.lecciones.some((x) => x.slug === corto) ? slug(titulo) : corto, id = `${s.slug}/${sl}`;
    // Una versión en mitad del título tampoco se enseña ahí
    const dentro = titulo.match(/ \[([\d.]+)\]/);
    s.lecciones.push({ n: +m[1], titulo: titulo.replace(/ \[[\d.]+\]/, ''), slug: sl, version: m[3] ?? dentro?.[1], id, url: `/${r.slug}/${id}`, publicada: publicadas.has(id) });
  }
}
// Cada sección cierra con un Reto. No cuenta como lección y aparece cuando está escrito.
for (const r of rutas) for (const s of r.secciones) {
  const id = `${s.slug}/reto`;
  if (publicadas.has(id)) s.lecciones.push({ n: s.lecciones.length + 1, titulo: `Reto: ${s.titulo}`, slug: 'reto', id, url: `/${r.slug}/${id}`, publicada: true, reto: true });
}
export const todas = rutas.flatMap((r, k) => r.secciones.flatMap((s) => s.lecciones.map((l) => ({ ruta: k, seccion: s, leccion: l }))));
for (const id of publicadas) if (!todas.some((t) => t.leccion.id === id)) throw new Error(`La lección «${id}» no está en docs/temario.md`);
export const abiertas = todas.filter((t) => t.leccion.publicada);
/** Una lección por su «seccion/tema», para enlazarla. Si no existe, la web no se construye. */
export const leccion = (id: string) => abiertas.find((t) => t.leccion.id === id) ?? (() => { throw new Error(`No hay ninguna lección «${id}»`); })();
export const cuenta = (r: Ruta) => r.secciones.reduce((a, s) => a + s.lecciones.filter((x) => !x.reto).length, 0);
export const totales = { secciones: rutas.flatMap((r) => r.secciones).length, lecciones: todas.filter((t) => !t.leccion.reto).length };
if (totales.secciones !== 25 || totales.lecciones !== 188) throw new Error(`El temario se leyó mal: ${JSON.stringify(totales)}`);
