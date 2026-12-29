// Buscador de una página de apoyo: enseña solo las fichas que tienen lo escrito, sin distinguir tildes.
import { todos, uno } from './comun';
export const llano = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** `cumple` recibe lo escrito y dice qué fichas valen; sin él, tienen que estar todas las palabras. */
export function filtro(nombre: [string, string], cumple?: (q: string, fichas: HTMLElement[]) => HTMLElement[] | string) {
  const campo = uno<HTMLInputElement>('[data-busca]'), hay = uno('[data-hay]'), fichas = todos('[data-ficha]'), grupos = todos('[data-grupo]'), textos = new Map(fichas.map((f) => [f, llano(f.dataset.ficha!)]));
  const palabras = (q: string) => { const ps = llano(q).split(/\s+/).filter(Boolean); return fichas.filter((f) => ps.every((p) => textos.get(f)!.includes(p))); };
  const pinta = () => {
    const q = campo.value.trim(), r = q && cumple ? cumple(q, fichas) : palabras(q), si = new Set(typeof r === 'string' ? [] : r);
    fichas.forEach((f) => { f.hidden = !si.has(f); }); grupos.forEach((g) => { g.hidden = !todos('[data-ficha]', g).some((f) => !f.hidden); });
    hay.textContent = typeof r === 'string' ? r : !q ? '' : si.size ? `${si.size} ${nombre[si.size === 1 ? 0 : 1]}` : 'Nada tiene esas palabras. Prueba con una sola.';
    return si;
  };
  campo.addEventListener('input', pinta);
  return { limpia: () => { campo.value = ''; pinta(); }, pinta, palabras };
}
