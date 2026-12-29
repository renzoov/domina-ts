// Usa las páginas de apoyo en la web compilada: proyectos, errores, ¿cuál uso?, glosario y progreso.
// node pruebas/apoyo.mjs [ancho]
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';
const ancho = +(process.argv[2] ?? 1440), { base, cerrar } = await servir(), b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce' });
let fallos = 0; const ok = (si, t) => { if (!si) fallos++; console.log(si ? '  bien ' : '  MAL  ', t); };
const abre = async (u) => { const p = await ctx.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', (e) => ok(false, `${u}: ${e.message}`)); await p.goto(new URL(u, base).href); return p; };
const vistas = (p) => p.locator('[data-ficha]:visible').evaluateAll((f) => f.map((x) => x.id));
const partes = {
  async proyectos() {
    const p = await abre('proyectos'), c = await p.locator('.mis > li').evaluateAll((l) => l.map((x) => { const { left, top, right, bottom } = x.getBoundingClientRect(); return { left, top, right, bottom }; }));
    ok(c.length === 9, `${c.length} proyectos`);
    ok(!c.some((x, i) => c.some((y, k) => k > i && Math.min(x.right, y.right) - Math.max(x.left, y.left) > 1 && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 1)), 'ninguna tarjeta tapa a otra');
    ok(!await p.locator('.lat, .top nav').count(), 'sin la barra de lecciones'); await p.click('.vuelve'); await p.waitForURL(new URL('/', base).href); ok(await p.locator('.lat').count() === 1, 'vuelve a las lecciones'); await p.click('.pro'); await p.waitForURL('**/proyectos'); ok(true, 'el botón de arriba lleva a Proyectos');
  },
  async errores() {
    const p = await abre('errores'), busca = async (t) => { await p.fill('[data-busca]', t); return vistas(p); }, n = (await vistas(p)).length;
    ok(n > 60, `${n} errores a la vista`);
    ok((await busca('2345')).join() === 'ts2345', 'por número');
    ok((await busca("src/a.ts:3:1 - error TS18048: 'x' is possibly 'undefined'.")).join() === 'ts18048', 'pegando la línea de tsc');
    ok((await busca("Property 'precio' is missing in type 'Mesa' but required in type 'Mueble'.")).join() === 'ts2741', 'pegando el mensaje, con otros nombres');
    ok((await busca('promesa')).includes('ts1064'), 'por una palabra en español');
    ok(!(await busca('99999')).length && /todavía no/.test(await p.textContent('[data-hay]')), 'uno que no está');
    ok(!(await busca('zzz qqq')).length, 'algo sin sentido');
    ok((await busca('')).length === n, 'al borrar vuelven todos');
    const q = await abre('errores#ts2532'); ok(await q.locator('#ts2532').evaluate((d) => d.open && d.getBoundingClientRect().top < innerHeight), 'el enlace abre su ficha');
  },
  async cual() {
    const p = await abre('cual-uso'); let caminos = 0, mal = [];
    for (const s of await p.locator('[data-cual]').all()) {
      const rama = JSON.parse(await s.getAttribute('data-cual')), rutas = []; (function r(x, c) { if (typeof x === 'number') rutas.push([c, x]); else { r(x.si, [...c, 'si']); r(x.no, [...c, 'no']); } })(rama, []);
      for (const [c, fin] of rutas) { for (const x of c) await s.locator(`[data-${x}]`).click(); const e = await s.locator('.ops-c li').evaluateAll((l) => l.map((x, i) => x.classList.contains('esta') ? i : -1).filter((i) => i >= 0)); if (e.join() !== String(fin)) mal.push(`${await s.getAttribute('id')} ${c}`); caminos++; await s.locator('[data-otra]').click(); }
    }
    ok(caminos > 24 && !mal.length, `${caminos} caminos llevan a su respuesta ${mal}`);
  },
  async glosario() {
    const p = await abre('glosario'), n = (await vistas(p)).length; ok(n > 80, `${n} palabras`);
    await p.fill('[data-busca]', 'narrowing'); ok((await vistas(p)).includes('estrechamiento'), 'en inglés');
    await p.fill('[data-busca]', 'union'); ok((await vistas(p)).includes('union-discriminada'), 'sin tildes');
    ok(await p.locator('[data-grupo]:visible').evaluateAll((g) => g.every((x) => x.querySelector('[data-ficha]:not([hidden])'))), 'sin letras vacías');
  },
  async progreso() {
    const p = await abre('progreso'), num = (k) => p.textContent(`[data-n=${k}]`); ok(await num('lec') === '0' && await p.textContent('[data-sigue]') === 'Empezar', 'empieza en cero');
    const de = await p.locator('[data-nave]').evaluate((x) => x.getBoundingClientRect().x);
    await p.evaluate(() => { const l = [...document.querySelectorAll('[data-id][data-ejs]')].slice(0, 100); localStorage.setItem('domina-ts', JSON.stringify({ v: 1, leidas: Object.fromEntries(l.map((x) => [x.dataset.id, '2026-12-29'])), ej: Object.fromEntries(l.flatMap((x) => JSON.parse(x.dataset.ejs)).map((i) => [i, 1])) })); document.dispatchEvent(new Event('domina:progreso')); });
    const lec = +await num('lec'), reto = +await num('reto'); ok(lec + reto === 100 && await p.locator('.pla .on').count() === reto, `${lec} lecciones y ${reto} planetas encendidos`);
    ok(await p.locator('[data-nave]').evaluate((x) => x.getBoundingClientRect().x) > de + 60, 'el cohete avanza'); ok(await p.textContent('[data-sigue]') === 'Continuar', 'dice por dónde seguir');
    const [baja] = await Promise.all([p.waitForEvent('download'), p.click('[data-baja]')]), copia = await readFile(await baja.path());
    await p.click('[data-borra]'); ok(await num('lec') === String(lec), 'pregunta antes de borrar'); await p.click('[data-no]'); await p.click('[data-borra]'); await p.click('[data-borra]'); ok(await num('lec') === '0', 'borra');
    await p.setInputFiles('[data-sube]', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"web":"otra"}') }); await p.waitForFunction(() => /no es una copia/.test(document.querySelector('[data-aviso]').textContent)); ok(await num('lec') === '0', 'rechaza un archivo ajeno');
    await p.setInputFiles('[data-sube]', { name: 'c.json', mimeType: 'application/json', buffer: copia }); await p.waitForFunction(() => /se ha sumado/.test(document.querySelector('[data-aviso]').textContent)); ok(await num('lec') === String(lec), 'recupera la copia');
    if (process.env.FOTOS) { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${process.env.FOTOS}/progreso-lleno-${ancho}.png` }); }
  },
};
for (const [n, f] of Object.entries(partes)) try { await f(); } catch (e) { ok(false, `${n}: ${e.message.split('\n')[0]}`); }
console.log(`${ancho}: ${fallos ? `${fallos} FALLOS` : 'todo bien'}`);
await b.close(); await cerrar(); process.exitCode = fallos ? 1 : 0;
