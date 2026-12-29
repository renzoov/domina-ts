// Lo que enseña cada pestaña de Rayos TS. Lo usan la página al construirse y el navegador al escribir.
import type { Abierto, Falla, Rama, Tipo } from '../motor/nucleo';
import { escapar, pinta } from './pinta';
export interface Rayos { errores?: Falla[]; tipos?: Tipo[]; abiertos?: Abierto[]; arbol?: { ramas: Rama[]; mas: boolean }; js?: string; dts?: string; sale?: { t: string; mal?: boolean }[] }
export const cuentaErrores = (n: number) => (n ? `${n} ${n > 1 ? 'errores' : 'error'}` : 'Sin errores');
const cod = (t: string, vacio: string) => (t.trim() ? `<pre class="cod" tabindex="0"><code>${pinta(t)}</code></pre>` : `<p>${vacio}</p>`);
/** `{ a: 1; b: 2; }` en varias líneas. Solo parte el primer nivel. */
export function abre(t: string): string {
  if (!/^\{ .* \}$/s.test(t) || t.length < 44) return t;
  let n = 0, fuera = '', q = '';
  for (const c of t.slice(2, -2)) { if (q) { if (c === q) q = ''; } else if (/["'`]/.test(c)) q = c; else if (/[({[<]/.test(c)) n++; else if (/[)}\]]/.test(c) || (c === '>' && !fuera.endsWith('='))) n--; fuera += c === ';' && !n && !q ? ';\n' : c; }
  return `{\n${fuera.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => `  ${l}`).join('\n')}\n}`;
}
/** `conocidos` son los códigos que se explican en /errores */
export const vistas = {
  errores: (d: Rayos, conocidos: number[]) => (d.errores!.length ? `<ol>${d.errores!.slice(0, 30).map((e) => `<li><button type="button" class="ir" data-ini="${e.ini}" data-fin="${e.fin}">Línea ${e.linea}</button> <span class="ts">TS${e.codigo}</span>${conocidos.includes(e.codigo) ? ` <a href="/errores#ts${e.codigo}">Qué significa</a>` : ''}<span class="fm" lang="en">${escapar(e.texto)}</span></li>`).join('')}</ol>` : '<p>Sin errores. El compilador no tiene nada que decir.</p>'),
  tipos(d: Rayos) {
    const vistos = new Set<string>(), l = d.tipos!.filter((t) => t.nombre !== t.tipo && !['console', 'log'].includes(t.nombre) && !vistos.has(t.nombre + t.tipo) && vistos.add(t.nombre + t.tipo)), ab = d.abiertos ?? [], con = new Set(ab.map((a) => a.nombre));
    return (ab.length ? `<h3>Tus tipos, abiertos</h3>${ab.map((a) => `<pre class="cod" tabindex="0"><code>${pinta(`type ${a.nombre} = ${abre(a.dentro)}`)}</code></pre>`).join('')}` : '')
      + (l.length ? `<h3>Cada nombre y su tipo</h3><dl>${l.filter((t) => !con.has(t.nombre)).map((t) => `<div><dt>${escapar(t.nombre)}</dt><dd>${escapar(t.tipo)}</dd></div>`).join('')}</dl>` : '<p>Aquí no hay ninguna variable.</p>');
  },
  arbol: (d: Rayos) => `<p>Toca una rama para ver su trozo de código.</p><div class="ra" lang="en">${d.arbol!.ramas.map((r) => `<button type="button" data-ini="${r.ini}" data-fin="${r.fin}"><i>${'│ '.repeat(r.n)}</i><b>${r.clase}</b>${r.texto ? ` <span class="st">${escapar(r.texto.length > 60 ? `${r.texto.slice(0, 60)}…` : r.texto)}</span>` : ''}</button>`).join('')}</div>${d.arbol!.mas ? '<p>Hay más ramas. Para verlas, deja menos código.</p>' : ''}`,
  js: (d: Rayos) => cod(d.js!.replace(/^"use strict";\n/, '').trimEnd(), 'No queda nada: todo eran tipos.'),
  dts: (d: Rayos) => cod(/^export \{\};?$/.test(d.dts!.trim()) ? '' : d.dts!, 'Está vacío, porque no exportas nada. Escribe <code>export</code> delante de una función o un tipo.'),
  resultado: (d: Rayos) => (d.sale!.length ? `<pre>${d.sale!.map((l) => `<span${l.mal ? ' class="mal"' : ''}>${escapar(l.t)}</span>`).join('\n')}</pre>` : '<p>El programa no escribió nada. Prueba con <code>console.log</code>.</p>'),
};
