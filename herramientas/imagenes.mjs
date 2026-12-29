// Las capturas del README, sacadas de la web compilada. node herramientas/imagenes.mjs
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { servir } from '../pruebas/servidor.mjs';
const { base, cerrar } = await servir(), b = await chromium.launch(); mkdirSync('docs/imagenes', { recursive: true });
const saca = async (nombre, ruta, antes) => {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
  await p.goto(base + ruta, { waitUntil: 'networkidle' }); await antes?.(p); await p.waitForTimeout(500);
  await sharp(await p.screenshot()).resize(1440).webp({ quality: 84 }).toFile(`docs/imagenes/${nombre}.webp`); await p.close(); console.log(nombre);
};
await Promise.all([
  saca('portada', '/'),
  saca('leccion', '/el-lenguaje/uniones-y-estrechamiento/uniones-discriminadas'),
  saca('rayos', '/rayos', async (p) => { await p.locator('[data-ej]').nth(2).click(); }),
  saca('proyectos', '/proyectos'),
  saca('taller', '/proyectos/control-de-mision'),
  saca('tsconfig', '/tsconfig'),
  saca('novedades', '/novedades', async (p) => { await p.locator('[id="v5.5"]').scrollIntoViewIfNeeded(); await p.evaluate(() => document.getElementById('v5.5').scrollIntoView()); }),
]);
await b.close(); cerrar();
