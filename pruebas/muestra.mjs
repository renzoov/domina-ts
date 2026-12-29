// Recorre la web compilada en un navegador real: node pruebas/muestra.mjs [chromium|firefox|webkit] [ancho] [parte]
import * as pw from 'playwright';
import { servir } from './servidor.mjs';
const [, , nav = 'chromium', ancho = '1440', parte = 'todo'] = process.argv, FOTOS = process.env.FOTOS;
const L = { estrechar: '/el-lenguaje/uniones-y-estrechamiento/estrechar-con-typeof-in-instanceof-e-igualdad', condicional: '/el-lenguaje/programar-con-tipos/tipos-condicionales', strict: '/typescript-en-el-dia-a-dia/tsconfig-a-fondo/strict-pieza-por-pieza' };
const { base, cerrar } = await servir(), b = await pw[nav].launch(), movil = +ancho < 900;
const ctx = await b.newContext({ viewport: { width: +ancho, height: movil ? 844 : 900 }, hasTouch: movil, reducedMotion: 'no-preference' });
let fallos = 0;
const ok = (si, t) => { if (!si) fallos++; console.log(si ? '  bien ' : '  MAL  ', t); };
const abre = async (u) => { const p = await ctx.newPage(); p.on('pageerror', (e) => ok(false, `error de JS: ${e.message}`)); p.on('console', (m) => { if (m.type() === 'error') ok(false, `consola: ${m.text()}`); }); p.on('response', (r) => { if (r.status() >= 400 && !u.includes('no-existe')) ok(false, `${r.status()} ${r.url()}`); }); await p.goto(base + u); return p; };
const escribe = async (p, zona, texto) => { await p.locator(`${zona} .cm-content`).click(); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.press('Delete'); await p.locator(`${zona} .cm-content`).fill(texto); };
const espera = async (p, f, arg, t) => { try { await p.waitForFunction(f, arg, { timeout: 25000 }); ok(true, t); } catch { ok(false, t); } };
const partes = {
  async paginas() {
    for (const u of ['/', '/el-lenguaje', '/typescript-en-el-dia-a-dia', '/por-dentro', ...Object.values(L)]) {
      const p = await abre(u);
      await p.waitForTimeout(500);
      const r = await p.evaluate(async () => {
        const rotos = []; for (const a of new Set([...document.querySelectorAll('a[href^="/"]')].map((x) => x.getAttribute('href')))) if (!(await fetch(a)).ok) rotos.push(a);
        const salen = [...document.querySelectorAll('.todo *')].filter((e) => { const q = e.getBoundingClientRect(); return q.width && q.right > innerWidth + 1 && !e.closest('pre,table,.pes,.signos,svg,.seg'); }).map((e) => e.className || e.tagName).slice(0, 4);
        const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
        return { rotos, salen, ancho: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length, repes: ids.filter((x, i) => ids.indexOf(x) !== i) };
      });
      ok(!r.rotos.length && !r.salen.length && r.ancho <= 0 && r.h1 === 1 && !r.repes.length, `${u} ${JSON.stringify(r)}`);
      if (FOTOS) { const n = u.split('/').at(-1) || 'portada'; for (let y = 0; y < await p.evaluate(() => document.documentElement.scrollHeight); y += 700) { await p.evaluate((q) => scrollTo(0, q), y); await p.waitForTimeout(60); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(700); await p.screenshot({ path: `${FOTOS}/${n.slice(0, 14)}-${ancho}.png`, fullPage: true }); }
      await p.close();
    }
  },
  async estrechar() {
    const p = await abre(L.estrechar), t = '[data-cuadro]';
    ok(await p.locator('script[src*=motor], [data-listo]').count() === 0, 'leer no descarga el compilador');
    await p.locator('.modo .seg button').nth(2).click(); await espera(p, () => document.querySelector('.modo [data-tipo]').textContent === 'string', 0, 'typeof deja string');
    const q = p.locator('.et:not(.modo)'); for (let i = 0; i < 3; i++) await q.getByRole('button', { name: 'Siguiente' }).click();
    ok(await q.locator('[data-tipo]').textContent() === 'number', 'al final queda number');
    await p.locator(`${t} .ver`, { hasText: 'animal' }).nth(2).click(); ok(await p.locator(`${t} [data-tip]`).textContent() === 'animal: Pez', 'tocar animal enseña Pez');
    const antes = Date.now(); await p.locator(`${t} [data-abrir]`).click();
    await espera(p, () => document.querySelector('[data-cuadro]').dataset.listo === '', 0, 'el compilador se enciende'); console.log('       tarda', Date.now() - antes, 'ms');
    await escribe(p, t, "const a: number = 'x';\nconsole.log(a, [1, { b: 2 }]);");
    await espera(p, () => document.querySelector('[data-estado]').textContent === '1 error' && /not assignable/.test(document.querySelector('[data-sal=errores]').textContent), 0, 'sale el error al escribir');
    await espera(p, () => document.querySelector('[data-sal=resultado]').textContent === 'x [ 1, { b: 2 } ]', 0, 'y el resultado');
    await espera(p, () => document.querySelector('[data-cuadro] .cm-lintRange-error'), 0, 'el error se subraya');
    await escribe(p, t, 'while (true) {}'); await espera(p, () => /Tardó más/.test(document.querySelector('[data-sal=resultado]').textContent), 0, 'un bucle infinito se corta');
    await escribe(p, t, "for (;;) { document.title = 'x'; }"); await espera(p, () => /no terminaba/.test(document.querySelector('[data-sal=resultado]').textContent), 0, 'y también con la página'); ok(!/^x$/.test(await p.title()), 'el código no toca la web');
    await escribe(p, t, "try { localStorage.getItem('x'); console.log('LEIDO'); } catch { console.log('cerrado'); }"); await espera(p, () => /cerrado|ReferenceError/.test(document.querySelector('[data-sal=resultado]').textContent), 0, 'el código no lee el progreso');
    await p.getByRole('button', { name: 'Volver al original' }).click(); await espera(p, () => /Nemo nada/.test(document.querySelector('[data-sal=resultado]').textContent) && document.querySelector('[data-estado]').textContent === 'Sin errores', 0, 'vuelve al original');
    const e = (id) => p.locator(`#ej-${id}`), sig = (id) => e(id).locator('[data-sig]').click();
    await e('objeto').locator('.ops button').nth(0).click(); ok(/Todavía no/.test(await e('objeto').locator('.nota').textContent()), 'una respuesta mala se avisa');
    await e('objeto').locator('.ops button').nth(1).click(); await sig('objeto');
    for (const o of ['string | string[]', 'string', 'string[]']) await e('compilador').getByRole('button', { name: o, exact: true }).click();
    await sig('compilador'); await e('compila').locator('[data-abrir]').click(); await espera(p, () => !document.querySelector('#ej-compila [data-comprobar]').disabled, 0, 'el ejercicio se abre');
    const c = '#ej-compila', bien = "interface Pez { nadar(): string }\ninterface Ave { volar(): string }\nfunction mover(animal: Pez | Ave) {\n  if ('volar' in animal) return animal.volar();\n  return animal.nadar();\n}";
    const nota = (re, t) => espera(p, ([s, r]) => new RegExp(r).test(document.querySelector(`${s} .nota`).textContent), [c, re], t);
    await e('compila').locator('[data-comprobar]').click(); await nota('Pista', 'fallar da una pista');
    await escribe(p, c, bien.replace('Pez | Ave)', 'any)')); await e('compila').locator('[data-comprobar]').click(); await nota('no vale', 'no acepta any');
    await escribe(p, c, bien); await e('compila').locator('[data-comprobar]').click(); await nota('Correcto', 'acepta otra solución correcta');
    await sig('compila'); await e('detective').locator('.li-b').nth(1).click(); ok(await p.locator('[data-cuenta]').textContent() === '4 de 4', 'cuatro de cuatro');
    await p.reload(); await espera(p, () => document.querySelector('[data-cuenta]').textContent === '4 de 4' && document.querySelector('[data-leida]').checked, 0, 'el avance se guarda'); await p.close();
  },
  async condicional() {
    const p = await abre(L.condicional); await p.locator('.pb .seg button').nth(1).click(); ok(/no/.test(await p.locator('.pb [data-caso]:not([hidden]) .queda').textContent()), '42 no es un texto');
    const g = p.locator('[data-condicional]'); await g.scrollIntoViewIfNeeded(); await g.locator('.seg button').nth(1).click(); for (let i = 0; i < 3; i++) await g.getByRole('button', { name: 'Siguiente' }).click(); await p.waitForTimeout(1100);
    ok(await g.locator('[data-exp]').textContent() === "'no'", 'el gráfico termina en no'); if (FOTOS) await g.screenshot({ path: `${FOTOS}/grafico-cond-${ancho}.png` });
    const e = (id) => p.locator(`#ej-${id}`), sig = (id) => e(id).locator('[data-sig]').click(); await e('leer').locator('.ops button').nth(2).click(); await sig('leer');
    for (const o of ['number[]', "{ texto: 'hola'; }", 'string[][]']) await e('compilador').getByRole('button', { name: o, exact: true }).click(); await sig('compilador');
    for (const [id, c] of [['sin-nulo', 'type SinNulo<T> = T extends null ? never : T extends undefined ? never : T;'], ['nombre', "type Nombre<T> = T extends number ? 'numero' : T extends string ? 'texto' : 'otro';"]]) {
      await e(id).locator('[data-abrir]').click(); await espera(p, (i) => !document.querySelector(`#ej-${i} [data-comprobar]`).disabled, id, `${id} se abre`);
      await e(id).locator('[data-comprobar]').click(); await espera(p, (i) => document.querySelector(`#ej-${i} .prs .mal small`), id, 'dice qué da cada prueba');
      await escribe(p, `#ej-${id}`, c); await e(id).locator('[data-comprobar]').click(); await espera(p, (i) => /Correcto/.test(document.querySelector(`#ej-${i} .nota`).textContent), id, `${id}: vale otra solución`); await e(id).locator('[data-sig]').click();
    } await p.close();
  },
  async strict() {
    const p = await abre(L.strict), g = p.locator('[data-interruptores]'); await g.scrollIntoViewIfNeeded(); await g.locator('.fi-l i').nth(0).click(); ok(/7 de 8/.test(await g.locator('[data-cuantas]').textContent()) && await g.locator('[data-hoja]:not([hidden]) [data-no]').isVisible(), 'apagar una pieza calla el error');
    if (FOTOS) await g.screenshot({ path: `${FOTOS}/grafico-strict-${ancho}.png` });
    await g.locator('.maes i').click(); await g.locator('.maes i').click(); ok(/[08] de 8/.test(await g.locator('[data-cuantas]').textContent()), 'el interruptor general mueve todas');
    await p.locator('[data-archivos] [data-abrir]').click(); await espera(p, () => document.querySelector('[data-archivos]').dataset.listo === '', 0, 'los archivos se abren');
    const c = (o) => escribe(p, '[data-config]', `{ "compilerOptions": { ${o} } }`), sale = (re, t) => espera(p, (r) => new RegExp(r).test(document.querySelector('[data-salida]').textContent), re, t);
    await c('"strict": false'); await sale('^\\(sin errores', 'strict false calla todo'); await c('"noImplicitAny": false'); await sale('^pedidos.ts\\(3,13\\): error TS18048[^\\n]*$', 'sin noImplicitAny queda uno');
    await c('"alwaysStrict": false'); await sale('TS5108', 'alwaysStrict false avisa');
    if (FOTOS) await p.locator('[data-archivos]').screenshot({ path: `${FOTOS}/archivos-${ancho}.png` });
    const e = (id) => p.locator(`#ej-${id}`); await e('pieza').locator('.ops button').nth(1).click(); await e('pieza').locator('[data-sig]').click(); await e('gana').locator('.ops button').nth(2).click(); await e('gana').locator('[data-sig]').click();
    await e('compila').locator('[data-abrir]').click(); await espera(p, () => !document.querySelector('#ej-compila [data-comprobar]').disabled, 0, 'compila se abre'); for (let i = 0; i < 2; i++) { await e('compila').locator('[data-comprobar]').click(); await p.waitForTimeout(500); }
    await e('compila').locator('[data-solucion]').click(); await e('compila').locator('[data-comprobar]').click(); await espera(p, () => /Correcto/.test(document.querySelector('#ej-compila .nota').textContent), 0, 'la solución pasa'); await e('compila').locator('[data-sig]').click(); await e('detective').locator('.li-b').nth(2).click(); ok(await p.locator('[data-cuenta]').textContent() === '4 de 4', 'cuatro de cuatro'); await p.close();
  },
};
await Promise.all((parte === 'todo' ? Object.keys(partes) : [parte]).map(async (k) => { try { await partes[k](); } catch (e) { ok(false, `${k}: ${e.message.split('\n').slice(0, 4).join(' ')}`); } }));
console.log(nav, ancho, parte, fallos ? `${fallos} FALLOS` : 'todo bien'); await b.close(); cerrar(); process.exit(fallos ? 1 : 0);
