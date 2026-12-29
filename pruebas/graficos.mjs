// Pulsa en la web compilada los gráficos que no son de botones simples: pestañas de archivos, árbol de clases, plano y migración.
// node pruebas/graficos.mjs [ancho]
import { chromium } from 'playwright';
import { readdirSync, readFileSync } from 'node:fs';
import { servir } from './servidor.mjs';
const ancho = +(process.argv[2] ?? 1440), { base, cerrar } = await servir(), b = await chromium.launch();
const MARCAS = /data-(proyecto|arbol|migra|plano)\b/, SEC = 'dist/typescript-en-el-dia-a-dia/';
const urls = readdirSync(SEC, { recursive: true }).map(String).filter((f) => f.endsWith('.html') && MARCAS.test(readFileSync(SEC + f, 'utf8'))).map((f) => 'typescript-en-el-dia-a-dia/' + f.replaceAll('\\', '/').replace(/(\/index)?\.html$/, ''));
let pulsados = 0, fallos = 0;
await Promise.all([0, 1, 2, 3].map(async (k) => {
  const p = await b.newPage({ viewport: { width: ancho, height: 900 } }), errores = []; p.on('pageerror', (e) => errores.push(e.message));
  for (const u of urls.filter((_, i) => i % 4 === k)) {
    errores.length = 0; await p.goto(new URL(u, base).href); await p.waitForTimeout(150);
    const r = await p.evaluate(async () => {
      const mal = [], ve = (e) => e.offsetParent !== null, ancho = () => document.documentElement.scrollWidth - innerWidth; let n = 0;
      const pulsa = (b) => { b.click(); n++; if (ancho() > 0) mal.push('desborde con ' + b.textContent.trim()); };
      const una = (c, t) => { const h = [...c.querySelectorAll('[data-hoja]')].filter(ve).length; if (h !== 1) mal.push(`${h} hojas a la vista tras ${t}`); };
      for (const c of document.querySelectorAll('[data-proyecto]')) for (const v of [null, ...c.querySelectorAll('.seg button')]) { if (v) pulsa(v); for (const f of [...c.querySelectorAll('.pro-a button')].filter(ve)) { pulsa(f); una(c, f.textContent); } }
      for (const c of document.querySelectorAll('[data-arbol]')) for (const x of c.querySelectorAll('.arb button')) { pulsa(x); if ([...c.querySelectorAll('[data-caso]')].filter(ve).length !== 1) mal.push('árbol'); }
      for (const c of document.querySelectorAll('[data-plano]')) for (const x of c.querySelectorAll('.seg button')) { pulsa(x); if (!c.querySelector('.pz.on')) mal.push('plano sin ' + x.textContent); }
      for (const c of document.querySelectorAll('[data-migra]')) { const s = [...c.querySelectorAll('[data-m]')][1]; for (let i = 0; i < c.querySelectorAll('[data-caso]').length; i++) { for (const f of [...c.querySelectorAll('.mig-f button')].filter(ve)) { pulsa(f); una(c, f.textContent); } if (!s.disabled) pulsa(s); } if ([...c.querySelectorAll('[data-caso]')].findIndex(ve) !== c.querySelectorAll('[data-caso]').length - 1) mal.push('la migración no llega al final'); }
      return { n, mal };
    });
    pulsados += r.n; const mal = [...r.mal, ...errores]; if (mal.length) { fallos++; console.log('MAL', u, mal.slice(0, 4)); }
  }
}));
console.log(`${ancho}: ${urls.length} páginas, ${pulsados} pulsaciones, ${fallos} fallos`);
await b.close(); cerrar(); process.exit(fallos ? 1 : 0);
