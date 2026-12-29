// El tsconfig generado, en HTML. Lo usan la página al construirse y el navegador al cambiar una respuesta.
import { escribe, type Hecho, type Linea } from '../datos/tsconfig';
import { enLinea, escapar, pintaJson } from './pinta';
type Urls = Record<string, string>;
export const lineasDe = (h: Hecho): Linea[] => [h.include, ...h.partes.flatMap((p) => p.lineas)];
export const enlace = (x: Linea, urls: Urls) => `<a href="${urls[x.l]}">Ver la lección<span class="oculto"> de ${escapar(x.k)}</span></a>`;
/** Cada opción es un botón. Las que no estaban en `antes` llegan señaladas. */
export const archivo = (h: Hecho, antes?: Set<string>) => { const hay = new Set(lineasDe(h).map((l) => l.k)); return escribe(h).trimEnd().split('\n').map((t) => { const k = t.match(/^ {2,4}"(\w+)":/)?.[1]; return k && hay.has(k) ? `<button type="button" data-l="${k}"${antes && !antes.has(t.replace(/,$/, '')) ? ' class="nueva"' : ''}>${pintaJson(t)}</button>` : `${pintaJson(t)}\n`; }).join(''); };
export const explica = (h: Hecho, urls: Urls) => [{ t: 'Qué archivos entran', lineas: [h.include] }, ...h.partes].map((p) => `<h3>${p.t}</h3><dl>${p.lineas.map((l) => `<div><dt>${escapar(`${l.k}: ${typeof l.v === 'string' ? l.v : JSON.stringify(l.v)}`)}</dt><dd>${enLinea(l.dice)} ${enlace(l, urls)}</dd></div>`).join('')}</dl>`).join('');
export const avisa = (h: Hecho) => h.avisos.map((a) => `<li>${enLinea(a)}</li>`).join('');
