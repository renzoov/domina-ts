// Usa Rayos TS, la chuleta, el generador de tsconfig, Novedades, las fichas y la 404 en la web compilada.
// node pruebas/extras.mjs [ancho] [chromium|webkit|firefox]
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import * as pw from 'playwright';
import { HUELLAS, hechas, huella } from '../herramientas/fichas.mjs';
import { servir } from './servidor.mjs';
const ancho = +(process.argv[2] ?? 1440), motor = process.argv[3] ?? 'chromium', { base, cerrar } = await servir(), b = await pw[motor].launch();
const ctx = await b.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce', ...(motor === 'chromium' ? { permissions: ['clipboard-read', 'clipboard-write'] } : {}) });
let fallos = 0; const ok = (si, t) => { if (!si) fallos++; console.log(si ? '  bien ' : '  MAL  ', t); };
const abre = async (u) => { const p = await ctx.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => ok(false, `${u}: ${e.message}`)); await p.goto(new URL(u, base).href); return p; };
const espera = (p, f, x) => p.waitForFunction(f, x, { timeout: 30000 });
const placa = (p) => p.locator('[data-placa]').innerText();
const partes = {
  async rayos() {
    const p = await abre('rayos'); let vistos = 0;
    for (const e of await p.locator('[data-ej]').all()) { await e.click(); for (const k of ['errores', 'tipos', 'arbol', 'js', 'dts', 'resultado']) { await p.click(`[data-pe=${k}]`); if ((await placa(p)).trim().length > 3) vistos++; } }
    ok(vistos === 48, `${vistos} vistas sin descargar nada`);
    await p.locator('[data-ej]').nth(1).click(); await p.click('.ir'); ok((await p.locator('[data-editor] mark').innerText()).length > 0, 'un error señala su código');
    await p.click('[data-abrir]'); await p.waitForSelector('[data-rayos][data-listo]', { timeout: 90000 }); ok(true, 'el compilador se enciende');
    const pon = async (t) => { await p.click('.cm-content'); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.press('Delete'); await espera(p, () => document.querySelector('[data-estado]').textContent === 'Sin errores'); await p.keyboard.insertText(t); };
    const codigo = "type A = Omit<{ x: number; y: string }, 'x'>;\nexport const n: number = 'uno';\nconsole.log('sale', n);"; await pon(codigo);
    await espera(p, () => document.querySelector('[data-estado]').textContent === '1 error');
    await p.click('[data-pe=errores]'); await espera(p, () => /TS2322/.test(document.querySelector('[data-placa]').textContent)); ok(await p.locator('[data-placa] a[href="/errores#ts2322"]').count() === 1, 'el error enlaza con su explicación');
    for (const [k, r] of [['tipos', 'y: string'], ['arbol', 'TypeAliasDeclaration'], ['js', 'export const n'], ['dts', 'export declare const n: number'], ['resultado', 'sale uno']]) { await p.click(`[data-pe=${k}]`); await espera(p, (r) => document.querySelector('[data-placa]').innerText.includes(r), r).then(() => ok(true, `pestaña ${k}`), async () => ok(false, `pestaña ${k}: ${(await placa(p)).slice(0, 200)}`)); }
    await p.click('[data-pe=arbol]'); await p.locator('.ra button', { hasText: 'StringLiteral' }).last().click(); await espera(p, () => [...document.querySelectorAll('.cm-selectionBackground')].some((x) => x.getBoundingClientRect().width > 20)).then(() => ok(true, 'una rama selecciona su trozo'), () => ok(false, 'una rama selecciona su trozo'));
    await pon('const xs = [1, 2];\nxs[0].toFixed();'); await espera(p, () => document.querySelector('[data-estado]').textContent === 'Sin errores');
    await p.click('[data-ops] summary'); await p.check('[data-op=noUncheckedIndexedAccess]'); await espera(p, () => document.querySelector('[data-estado]').textContent === '1 error'); ok(true, 'las opciones cambian el resultado');
    await p.click('[data-enlace]'); await espera(p, () => location.hash.startsWith('#c=')); const u = p.url(), q = await (await b.newContext()).newPage(); await q.goto(u); await espera(q, () => /xs\[0\]/.test(document.querySelector('[data-editor]').textContent)); ok(await q.locator('[data-op=noUncheckedIndexedAccess]').isChecked(), 'el enlace lleva el código y las opciones'); await q.close();
    const m = await abre('rayos#c=esto-no-vale'); await espera(m, () => /incompleto/.test(document.querySelector('[data-aviso]').textContent)); ok(true, 'un enlace roto se explica');
    const n = await p.locator('[data-cu]').count(); let pasos = 0; for (let i = 0; i < n; i++) { await p.locator('[data-cu]').nth(i).click(); const c = p.locator('[data-resuelto]').nth(i); while (await c.locator('[data-m]').nth(1).isEnabled()) { await c.locator('[data-m]').nth(1).click(); pasos++; } if (await c.locator('li:visible').count() !== await c.locator('li').count()) ok(false, `paso a paso ${i}`); } ok(pasos > 15, `${pasos} pasos de tipos`);
    await p.locator('[data-resuelto]:visible [data-sube]').click(); await espera(p, () => /type Resultado = number/.test(document.querySelector('[data-placa]').innerText)); ok(true, 'un tipo se prueba arriba');
    const l = await abre('el-lenguaje/genericos/restricciones-con-extends'); await l.locator('[data-rayos]').first().click(); await l.waitForURL('**/rayos#c=*'); await espera(l, () => /enlace/.test(document.querySelector('[data-mira]').textContent)); ok(true, 'se llega desde una lección');
  },
  async chuleta() {
    const p = await abre('chuleta'), vis = () => p.locator('[data-ficha]:visible').count(), n = await vis(); ok(n > 50, `${n} trozos`);
    await p.fill('[data-busca]', 'genérico'); const m = await vis(); ok(m > 0 && m < n, `busca sin tildes: ${m}`); await p.fill('[data-busca]', '');
    if (motor === 'chromium') { await p.locator('[data-copia]').first().click(); ok(/let edad/.test(await p.evaluate(() => navigator.clipboard.readText())), 'copia'); await p.emulateMedia({ media: 'print' }); ok(!await p.locator('.lat').isVisible() && await p.locator('article').first().isVisible(), 'se imprime sin el menú'); ok((await p.pdf({ preferCSSPageSize: true })).toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g).length <= 5, 'cabe en pocas hojas'); }
  },
  async tsconfig() {
    const p = await abre('tsconfig'), pon = (k, v) => p.locator(`input[name=${k}][value=${v}]`).check({ force: true }), t = () => p.locator('[data-json]').innerText();
    ok(await p.locator('fieldset:visible').count() === 4, 'preguntas para la web'); await pon('lugar', 'node'); ok(await p.locator('[data-k=jsx]').isHidden() && await p.locator('[data-k=crea]').isVisible(), 'cambian con la respuesta');
    await pon('crea', 'tsc'); await pon('exige', 'mucho'); ok(/"outDir": "dist"/.test(await t()) && /exactOptional/.test(await t()), 'el archivo cambia');
    await p.click('[data-l=outDir]'); ok(/JavaScript/.test(await p.textContent('[data-tip]')) && await p.locator('[data-tip] a').count() === 1, 'cada línea se explica');
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-baja]')]), bajado = await readFile(await d.path(), 'utf8'); ok(d.suggestedFilename() === 'tsconfig.json' && JSON.parse(bajado.replace(/^\s*\/\/.*$/gm, '')).compilerOptions.module === 'nodenext', 'se descarga y se puede leer');
    await p.reload(); ok(/"outDir"/.test(await t()), 'la dirección guarda las respuestas');
  },
  async novedades() {
    const p = await abre('novedades'), vis = () => p.locator('[data-ver]:visible').count(); ok(await vis() === 13, `${await vis()} versiones`); await p.click('[data-v="5.8"]'); ok(await vis() === 4, 'solo las de después'); await p.reload(); ok(await vis() === 4, 'recuerda la tuya'); await p.goto(new URL('novedades#v5.0', base).href); await p.reload(); ok(await vis() === 13, 'con enlace a una versión, todas'); await p.click('[data-v=""]');
  },
  async fichas() {
    const h = hechas(), antes = JSON.parse(readFileSync(HUELLAS, 'utf8')); ok(h.length === 24, `${h.length} fichas`);
    const viejas = h.filter((s) => huella(s) !== antes[s]); ok(!viejas.length, `al día ${viejas.length ? `(ejecuta «npm run fichas»): ${viejas}` : ''}`); ok(h.every((s) => existsSync(`dist/fichas/domina-ts-${s}.pdf`)), 'cada una con su PDF');
    const p = await abre('el-lenguaje'); ok(await p.locator('a[download][href^="/fichas/"]').count() === 13, 'enlazadas en la ruta'); const [d] = await Promise.all([p.waitForEvent('download'), p.locator('a[download]').first().click()]); ok(/^domina-ts-.*\.pdf$/.test(d.suggestedFilename()), 'se descarga');
    const r = await abre('el-lenguaje/genericos/reto'); ok(await r.locator('a[download][href$="genericos.pdf"]').count() === 1, 'enlazada en el Reto');
    if (motor === 'chromium') { const q = await ctx.newPage(); await q.setViewportSize({ width: 947, height: 1300 }); await q.emulateMedia({ media: 'print' }); const mal = []; for (const s of h) { await q.goto(`${base}/ficha/${s}`); mal.push(...await q.evaluate((s) => [...document.querySelectorAll('article')].flatMap((a) => { const t = `${s}: ${a.querySelector('h2').textContent}`, c = a.querySelector('pre code'), r = []; if (c && Math.round(a.querySelector('pre').clientHeight - 18) > Math.ceil(c.textContent.split('\n').length * parseFloat(getComputedStyle(c).lineHeight)) + 3) r.push(`${t}, código partido`); if (a.scrollWidth > a.clientWidth + 1) r.push(`${t}, se sale`); return r; }), s)); } ok(!mal.length, `en papel nada se parte ${mal.join(' | ')}`); }
  },
  async perdida() {
    const p = await ctx.newPage(); p.on('pageerror', (e) => ok(false, e.message)); const r = await p.goto(`${base}/el-lenguaje/genericos/restriciones-con-extend`); ok(r.status() === 404, 'responde 404');
    ok(/restriciones/.test(await p.textContent('.ter')), 'enseña la dirección'); ok(await p.locator('[data-lista] a').first().getAttribute('href') === '/el-lenguaje/genericos/restricciones-con-extends', 'propone la parecida'); await p.click('[data-buscar]'); ok(await p.locator('.busca input').evaluate((x) => x === document.activeElement), 'lleva al buscador');
    await p.goto(`${base}/qzxw`); ok(await p.locator('[data-quiza]').isHidden(), 'sin parecidos, no inventa'); await p.goto(`${base}/<img src=x onerror=alert(1)>`); ok(!await p.locator('.ter img').count(), 'la dirección se enseña como texto');
  },
  async caben() {
    for (const u of ['rayos', 'chuleta', 'tsconfig', 'novedades', 'ficha/genericos', 'no-existe']) { const p = await abre(u); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${u} cabe a ${ancho}`); await p.close(); }
  },
};
await Promise.all(Object.entries(partes).map(async ([n, f]) => { try { await f(); } catch (e) { ok(false, `${n}: ${e.message.split('\n')[0]}`); } }));
console.log(`${ancho}, ${motor}: ${fallos ? `${fallos} FALLOS` : 'todo bien'}`);
await b.close(); cerrar(); process.exit(fallos ? 1 : 0);
