// Los proyectos de computadora en la web: baja cada .zip, lo descomprime y comprueba que arranca; luego marca los pasos como un alumno.
// node pruebas/descargables.mjs [ancho]. Las soluciones se prueban aparte, con «npm run proyectos».
import { execFile } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import { servir } from './servidor.mjs';
const ancho = +(process.argv[2] ?? 1440), { base, cerrar } = process.env.URL ? { base: process.env.URL, cerrar() {} } : await servir(), b = await chromium.launch(), FOTOS = process.env.FOTOS;
const ARRANCA = { 'rescatar-un-proyecto': ['src/tienda.js', /Total: 23\.00 €/], 'el-proyecto-que-tarda': ['src/estacion.ts', /prioridad 1|prioridad \d/], 'cazador-de-any': ['cazador.ts', /Aquí se cazarán/] };
// Sin bloquear: mientras uno compila, los demás siguen con el navegador
const lanza = (orden, args, cwd) => new Promise((si) => execFile(orden, args, { cwd, encoding: 'utf8' }, (e, stdout, stderr) => si({ status: e ? 1 : 0, stdout, stderr })));
let fallos = 0; const slugs = readdirSync('src/content/descargables').map((f) => f.replace('.yaml', ''));
await Promise.all(slugs.map(async (slug) => {
  const di = (si, t) => { if (!si) fallos++; console.log(si ? '  bien ' : '  MAL  ', `${slug}: ${t}`); }, ctx = await b.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce' }), p = await ctx.newPage(), dir = mkdtempSync(join(tmpdir(), 'domina-zip-'));
  p.setDefaultTimeout(20000); p.on('pageerror', (e) => di(false, e.message));
  try {
    await p.goto(new URL(`/proyectos/${slug}`, base).href); await p.waitForFunction(() => document.querySelector('.fich button').tabIndex === 0);
    const [baja] = await Promise.all([p.waitForEvent('download'), p.locator('.baja > .bt').click()]), f = join(dir, 'p.zip'); await baja.saveAs(f);
    const x = await lanza(process.platform === 'win32' ? join(process.env.SystemRoot, 'System32/tar.exe') : 'unzip', process.platform === 'win32' ? ['-xf', f, '-C', dir] : ['-q', f, '-d', dir]);
    const c = join(dir, slug); di(!x.status && baja.suggestedFilename() === `${slug}.zip`, `el .zip se abre: ${readdirSync(c).join(' ')} ${x.stderr}`);
    const s = await lanza(process.execPath, [ARRANCA[slug][0]], c); di(ARRANCA[slug][1].test(s.stdout), `el programa arranca: ${(s.stdout || s.stderr).trim().split('\n').at(-1)}`);
    const sin = await lanza(process.execPath, ['comprobar.mjs', '1'], c); di(/Falta instalar TypeScript/.test(sin.stdout), 'sin instalar, lo dice');
    mkdirSync(join(c, 'node_modules/@types'), { recursive: true }); symlinkSync(resolve('node_modules/ts7'), join(c, 'node_modules/typescript'), 'junction'); symlinkSync(resolve('node_modules/@types/node'), join(c, 'node_modules/@types/node'), 'junction');
    const con = await lanza(process.execPath, ['comprobar.mjs', '1'], c); di(con.status === 1 && /Faltan? /.test(con.stdout), 'el paso 1 está por hacer');
    if (FOTOS) await p.screenshot({ path: `${FOTOS}/${slug}-${ancho}.png`, fullPage: true });
    const n = await p.locator('[data-paso]').count();
    for (let i = 0; i < n; i++) {
      const r = p.locator('[data-paso]').nth(i); if (!(await r.isVisible())) di(false, `no se ve el paso ${i + 1}`);
      await r.locator('[data-pista]').click(); await r.locator('[data-pista]').click(); if (await r.locator('[data-pistas] li:visible').count() < 2) di(false, `faltan pistas en el paso ${i + 1}`);
      await r.locator('[data-solucion]').click(); if (!(await r.locator('[data-sol] .cod').count())) di(false, `el paso ${i + 1} no enseña solución`);
      await r.locator('.term summary').click();
      const fuera = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (fuera > 0) di(false, `se sale ${fuera}px en el paso ${i + 1}`);
      if (FOTOS && i === 1) await p.screenshot({ path: `${FOTOS}/${slug}-abierto-${ancho}.png`, fullPage: true });
      await r.locator('[data-hecho]').click(); await r.locator('[data-sigue]').click();
    }
    di(await p.locator('[data-fin]').isVisible(), `los ${n} pasos, marcados`);
    await p.reload(); await p.waitForFunction((n) => document.querySelector('[data-cuenta]').textContent === `${n} de ${n}`, n); await p.goto(new URL('/proyectos', base).href); di(/Terminado/.test(await p.locator(`[data-slug="${slug}"]`).textContent()), 'al volver sigue marcado, y su tarjeta lo dice');
  } catch (e) { di(false, e.message.split('\n')[0]); }
  finally { for (const x of ['typescript', '@types/node']) rmSync(join(dir, slug, 'node_modules', x), { force: true, recursive: false }); rmSync(dir, { recursive: true, force: true }); }
}));
console.log(`${ancho}: ${slugs.length} descargables, ${fallos ? `${fallos} FALLOS` : 'todo bien'}`); await b.close(); await cerrar(); process.exitCode = fallos ? 1 : 0;
