// En la web compilada, vuelve a comprobar cada editor dentro del navegador: tiene que dar el mismo resultado que se calculó al construir.
// node pruebas/editores.mjs [carpeta de dist]
import { chromium } from 'playwright';
import { readdirSync, readFileSync } from 'node:fs';
import { servir } from './servidor.mjs';
const zona = process.argv[2] ?? 'typescript-en-el-dia-a-dia', { base, cerrar } = await servir(), b = await chromium.launch(), ctx = await b.newContext();
const urls = readdirSync('dist/' + zona, { recursive: true }).map(String).filter((f) => f.endsWith('.html') && /data-cuadro/.test(readFileSync(`dist/${zona}/${f}`, 'utf8'))).map((f) => `${zona}/${f.replaceAll('\\', '/').replace(/(\/index)?\.html$/, '')}`);
let n = 0, fallos = 0; const junta = (t) => t.replace(/\s+/g, ' ').trim();
await Promise.all([0, 1, 2].map(async (k) => {
  for (const u of urls.filter((_, i) => i % 3 === k)) {
    const p = await ctx.newPage(); await p.goto(new URL(u, base).href);
    for (const c of await p.locator('[data-cuadro]:has([data-pe="resultado"])').all()) {
      const antes = junta(await c.locator('[data-sal="resultado"]').textContent()), estado = await c.locator('[data-estado]').textContent(), nombre = await c.locator('.cab b').first().textContent(); n++;
      try {
        await c.locator('[data-abrir]').click(); await c.locator('.cm-content').click({ timeout: 25000 }); await p.keyboard.press('ControlOrMeta+End'); await p.keyboard.type('\n// otra vez');
        await c.locator('[data-pe="resultado"]').click(); await p.waitForTimeout(900);
        await p.waitForFunction(([e, t, s]) => e.querySelector('[data-sal="resultado"]').textContent.replace(/\s+/g, ' ').trim() === t && e.querySelector('[data-estado]').textContent === s, [await c.elementHandle(), antes, estado], { timeout: 12000 });
      } catch { fallos++; console.log('MAL', u, nombre, '\n  antes:', antes.slice(0, 200), '\n  ahora:', junta(await c.locator('[data-sal="resultado"]').textContent()).slice(0, 200), await c.locator('[data-estado]').textContent()); }
    }
    await p.close();
  }
}));
console.log(`${zona}: ${n} editores, ${fallos} fallos`); await b.close(); cerrar(); process.exit(fallos ? 1 : 0);
