// Hace cada proyecto entero en la web, como un alumno: falla, resuelve cada paso, usa su programa y recarga la página.
// node pruebas/proyectos.mjs [ancho] [proyecto]. Con URL=http://localhost:4321 usa el servidor de desarrollo.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';
const ancho = +(process.argv[2] ?? 1440), solo = process.argv[3], { base, cerrar } = process.env.URL ? { base: process.env.URL, cerrar() {} } : await servir(), b = await chromium.launch(), FOTOS = process.env.FOTOS;
let fallos = 0; const ok = (si, t) => { if (!si) fallos++; console.log(si ? '  bien ' : '  MAL  ', t); };
/** Lo que se hace en el programa terminado, y lo que debe decir. */
const USA = {
  async 'control-de-mision'(f) { const pulsa = (t) => f.getByRole('button', { name: t }).click(); await pulsa('despegar'); for (let i = 0; i < 4; i++) await pulsa('subir'); await pulsa('girar'); return [await f.locator('#i').textContent(), await f.locator('#a').textContent()].join(' | ') === 'En órbita, vuelta 1 | Altura máxima: 250 km'; },
  async 'avisos-con-tipos'(f) { await f.getByRole('button', { name: 'avisar alta' }).click(); await f.getByRole('button', { name: 'avisar pago' }).click(); return /^Clientes: 1\. Total: \d+ €$/.test(await f.locator('#i').textContent()) && /primer pago/.test(await f.locator('#l').textContent()); },
  async 'tu-propio-validador'(f) { const dice = (t) => f.locator('#i', { hasText: t }).waitFor(); await f.getByRole('button', { name: 'uno malo' }).click(); await dice('No es un libro'); const l = await f.locator('#l').textContent(); await f.getByRole('button', { name: 'uno bueno' }).click(); await dice('Es un libro'); return l === 'libro.paginas: se esperaba un númerolibro.temas[1]: se esperaba un texto'; },
  async 'un-cliente-para-tu-api'(f) { const dice = (t) => f.locator('#i', { hasText: t }).waitFor(); await dice('GET /libros: bien'); await f.getByRole('button', { name: 'añadir uno' }).click(); await dice('POST /libros: bien'); await f.getByRole('button', { name: 'pedir la lista' }).click(); await dice('GET /libros: bien'); const n = await f.locator('#l li').count(); await f.locator('#s').selectOption('sin red'); await f.getByRole('button', { name: 'pedir la lista' }).click(); await dice('No hay conexión'); return n === 3 && await f.locator('#a').textContent() === 'Intentos: 3'; },
  async 'un-compilador-de-bolsillo'(f) { await f.getByRole('button', { name: 'con errores' }).click(); const e = await f.locator('#e').textContent(); await f.getByRole('button', { name: 'correcto', exact: true }).click(); return e === '2:14 no existe «precoi»\n3:22 no se puede sumar texto y numero' && await f.locator('#a').textContent() === 'Al ejecutarlo → precio: 10   total: 21   nota: "hoy no"'; },
  async 'rutas-que-se-leen-solas'(f) { await f.getByRole('button', { name: '/libros/verne' }).click(); return await f.locator('#i').textContent() === 'Libros de Verne'; },
};
/** Descarga el .zip, lo abre con una herramienta de fuera y devuelve su carpeta. */
const TEMP = mkdtempSync(join(tmpdir(), 'domina-ts-'));
async function baja(p, boton, slug, que) {
  const [d] = await Promise.all([p.waitForEvent('download'), p.locator(boton).click()]), a = join(TEMP, `${slug}-${que}`), f = `${a}.zip`;
  if (d.suggestedFilename() !== `${slug}.zip`) throw new Error(`se descargó ${d.suggestedFilename()}`);
  await d.saveAs(f); mkdirSync(a);
  const r = process.platform === 'win32' ? spawnSync(join(process.env.SystemRoot, 'System32/tar.exe'), ['-xf', f, '-C', a], { encoding: 'utf8' }) : spawnSync('unzip', ['-q', f, '-d', a], { encoding: 'utf8' });
  if (r.status) throw new Error(`el .zip no se abre: ${r.stderr}`);
  return join(a, slug);
}
/** Abre index.html como un archivo suelto y usa el programa. */
async function abierta(ctx, carpeta, slug, di, foto) {
  const p = await ctx.newPage(); p.on('pageerror', (e) => di(false, `página descargada: ${e.message}`));
  await p.goto(pathToFileURL(join(carpeta, 'index.html')).href);
  const bien = await USA[slug](p), fuera = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (foto && FOTOS) await p.screenshot({ path: `${FOTOS}/${slug}-descargado-${ancho}.png` });
  await p.close(); return bien && fuera <= 0;
}
const slugs = readdirSync(new URL('../src/content/proyectos', import.meta.url)).map((f) => f.replace('.yaml', '')).filter((s) => !solo || s === solo);
await Promise.all(slugs.map(async (slug) => {
  const ctx = await b.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce' }), p = await ctx.newPage(); p.setDefaultTimeout(40000);
  const di = (si, t) => ok(si, `${slug}: ${t}`);
  p.on('pageerror', (e) => di(false, e.message));
  try {
    const url = new URL(`/proyectos/${slug}`, base).href, marco = (k) => p.frameLocator(`[data-marco=${k}] iframe`);
    await p.goto(url);
    di(USA[slug] && await USA[slug](marco('modelo')), 'el programa terminado funciona sin escribir nada');
    if (FOTOS) await p.screenshot({ path: `${FOTOS}/${slug}-${ancho}.png`, fullPage: true });
    di(await abierta(ctx, await baja(p, '[data-descarga=vista]', slug, 'modelo'), slug, di, true), 'el programa terminado se descarga con su pantalla');
    const { pasos } = JSON.parse(await p.locator('[data-datos]').textContent()), escribe = async (r, t) => { await r.locator('.cm-content').click(); await p.keyboard.press('ControlOrMeta+a'); await p.evaluate((t) => { const d = new DataTransfer(); d.setData('text/plain', t); document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, t); };
    for (const [i, x] of pasos.entries()) {
      const r = p.locator(`[data-paso="${x.id}"]`), comprobar = r.locator('[data-comprobar]');
      if (!i) await r.locator('[data-abrir]').click();
      await r.locator('.cm-content').waitFor(); await p.waitForFunction((id) => !document.querySelector(`[data-paso="${id}"] [data-comprobar]`).disabled, x.id);
      if (i === 1) { await p.locator('[data-marco=mio]').scrollIntoViewIfNeeded(); await marco('mio').locator('#i').waitFor(); di((await marco('mio').locator('#i').textContent()).length > 5, 'con el paso 2 a medias se ve lo que ya funcionaba'); if (FOTOS) { await p.waitForTimeout(400); await p.screenshot({ path: `${FOTOS}/${slug}-medias-${ancho}.png` }); } }
      if (i < 2) { // Fallar dos veces ofrece la solución
        for (let k = 0; k < 2; k++) { await comprobar.click(); await r.locator('.nota.no').waitFor(); await p.waitForFunction((id) => !document.querySelector(`[data-paso="${id}"] [data-comprobar]`).disabled, x.id); }
        if (FOTOS && i === 1) await p.screenshot({ path: `${FOTOS}/${slug}-falla-${ancho}.png`, fullPage: true });
        await r.locator('[data-solucion]').click();
      } else await escribe(r, x.solucion);
      await comprobar.click();
      try { await r.locator('.nota:not(.no) b').waitFor({ timeout: 20000 }); } catch { di(false, `paso ${i + 1}: ${await r.locator('.nota').textContent()}`); break; }
      const fuera = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (fuera > 0) di(false, `se sale ${fuera}px en el paso ${i + 1}`);
      await r.locator('[data-sigue]').click();
    }
    di(await p.locator('[data-fin]').isVisible(), `los ${pasos.length} pasos, resueltos`);
    await p.waitForTimeout(1200); di(await USA[slug](marco('mio')), 'mi programa funciona igual que el modelo');
    if (FOTOS) await p.screenshot({ path: `${FOTOS}/${slug}-fin-${ancho}.png`, fullPage: true });
    { const c = await baja(p, '[data-fin] [data-descarga]', slug, 'mio'), s = spawnSync(process.execPath, [join(c, `${slug}.ts`)], { encoding: 'utf8' });
      di(!s.status && s.stdout.trim(), `Node ejecuta el .ts: ${(s.stdout || s.stderr).trim().split('\n').at(-1)}`);
      di(await abierta(ctx, c, slug, di), 'la página descargada funciona igual');
      const a = spawnSync(process.execPath, [join(c, 'actualizar.mjs')], { encoding: 'utf8' }); di(!a.status && await abierta(ctx, c, slug, di), `y también tras actualizar.mjs ${a.status ? a.stderr : ''}`); }
    await p.reload(); di(await p.locator('[data-cuenta]').textContent() === `${pasos.length} de ${pasos.length}` && (await p.locator('[data-hoja]').textContent()).trim() === pasos.map((x) => x.solucion).join('\n\n'), 'al volver, todo sigue ahí');
    await p.goto(new URL('/proyectos', base).href); di(/Terminado/.test(await p.locator(`[data-slug="${slug}"]`).textContent()), 'su tarjeta dice que está terminado');
  } catch (e) { di(false, e.message.split('\n')[0]); }
}));
console.log(`${ancho}: ${slugs.length} proyectos, ${fallos ? `${fallos} FALLOS` : 'todo bien'}`); rmSync(TEMP, { recursive: true, force: true }); await b.close(); await cerrar(); process.exitCode = fallos ? 1 : 0;
