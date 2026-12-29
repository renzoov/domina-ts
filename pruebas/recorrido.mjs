// Abre todas las páginas de la web compilada, pulsa cada botón de los gráficos y busca desbordes, enlaces rotos y errores.
// node pruebas/recorrido.mjs [ancho]
import { readdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';
const ancho = +(process.argv[2] ?? 1440), { base, cerrar } = await servir(), b = await chromium.launch();
const urls = readdirSync(new URL('../dist', import.meta.url), { recursive: true }).map((f) => '/' + f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html')).map((f) => f.replace(/(index)?\.html$/, ''));
const ctx = await b.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce' }), enlaces = new Set();
let mal = 0, clics = 0, ordenados = 0, i = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  const p = await ctx.newPage(); let u = ''; const falla = (t) => { mal++; console.log('MAL', u, t); };
  p.on('pageerror', (e) => falla(e.message)); p.on('console', (m) => { if (m.type() === 'error') falla(m.text()); });
  while (i < urls.length) {
    u = urls[i++]; await p.goto(base + u, { waitUntil: 'load' });
    const r = await p.evaluate(async () => {
      const ve = (d) => { const x = document.documentElement.scrollWidth - innerWidth; if (x > 0) salen.push(`${d}: ${x}px`); }, salen = []; ve('página');
      const bs = [...document.querySelectorAll('.prosa .panel .seg button')];
      for (const b of bs) { b.click(); await new Promise(requestAnimationFrame); const q = b.closest('.panel'); ve(`${q.querySelector('.cab')?.textContent} › ${b.textContent}`); }
      const orden = []; // Los de ordenar se resuelven tocando hasta acertar
      for (const ya of document.querySelectorAll('.ya.or')) { const ej = ya.closest('[data-ej]'), caja = ej.closest('[data-practica]'), ficha = caja.querySelectorAll('.fich button')[[...caja.querySelectorAll('[data-ej]')].indexOf(ej)]; ficha.disabled = false; ficha.click(); const ops = ya.parentElement.querySelector('.ops'); let k = 0; while (ops.children.length && k < 60) ops.children[k++ % ops.children.length].click(); orden.push(ya.children.length >= 3 && !ops.children.length); }
      const pisan = []; for (const g of document.querySelectorAll('.prosa .panel svg')) { const c = [...g.querySelectorAll('text')].map((t) => [t.textContent, t.getBoundingClientRect()]).filter(([, q]) => q.width); c.forEach(([t, q], k) => c.slice(k + 1).forEach(([t2, o]) => { if (Math.min(q.right, o.right) - Math.max(q.left, o.left) > 2 && Math.min(q.bottom, o.bottom) - Math.max(q.top, o.top) > 6) pisan.push(`${t} × ${t2}`); })); }
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
      return { orden, salen, n: bs.length, repes: ids.filter((x, k) => ids.indexOf(x) !== k), h1: document.querySelectorAll('h1').length, crudo: [...document.querySelectorAll('.prosa :is(.di, .esq, .cab)')].map((e) => { const c = e.cloneNode(true); c.querySelectorAll('code, pre').forEach((x) => x.remove()); return c.textContent; }).filter((t) => /\*\*|`/.test(t)).map((t) => t.slice(0, 90)), pisan, as: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0]) };
    });
    clics += r.n; ordenados += r.orden.length; r.as.forEach((a) => enlaces.add(a));
    if (r.orden.includes(false)) falla('no se pudo ordenar'); if (r.salen.length || r.repes.length || r.h1 !== 1 || r.crudo.length || r.pisan.length) falla(JSON.stringify({ salen: r.salen, repes: r.repes, h1: r.h1, crudo: r.crudo, pisan: r.pisan }));
  }
}));
for (const a of enlaces) if (a && !(await fetch(base + a)).ok) { mal++; console.log('MAL enlace', a); }
console.log(`${ancho}: ${urls.length} páginas, ${clics} botones, ${enlaces.size} enlaces, ${ordenados} de ordenar, ${mal} fallos`);
await b.close(); await cerrar(); process.exitCode = mal || !urls.length ? 1 : 0;
