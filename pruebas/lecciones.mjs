// Pide cada lección al servidor de desarrollo y dice cuál falla y por qué: node pruebas/lecciones.mjs [seccion] [puerto]
import { readdir } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const [, , solo = '', puerto = '4321'] = process.argv, RAIZ = new URL('../src/content/lecciones/', import.meta.url), RUTAS = ['el-lenguaje', 'typescript-en-el-dia-a-dia', 'por-dentro'];
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// En qué ruta está cada sección, según el temario
const de = {}; let k = -1; for (const l of readFileSync(new URL('../docs/temario.md', import.meta.url), 'utf8').split(/\r?\n/)) { if (/^## Ruta \d/.test(l)) k++; const m = l.match(/^\*\*\d+\. (.+?)\*\* \(/); if (m) de[slug(m[1])] = RUTAS[k]; }
const urls = [];
for (const s of await readdir(RAIZ)) if (!solo || s === solo) for (const f of await readdir(new URL(`${s}/`, RAIZ))) urls.push(`/${de[s]}/${s}/${f.replace('.mdx', '')}`);
const espera = (ms) => new Promise((r) => setTimeout(r, ms)), total = urls.length, malas = [];
const pide = async (u) => { const r = await fetch(`http://localhost:${puerto}${u}`), t = await r.text(); return r.status === 200 && t.includes('data-leida') && t.includes('data-practica=') ? '' : `${r.status}`; };
await Promise.all([1, 2, 3].map(async () => { for (let u; (u = urls.shift());) if (await pide(u)) { await espera(1500); const e = await pide(u); if (e) malas.push([u, e]); } }));
if (malas.length) {
  // El motivo está en el registro del servidor
  const log = execSync('npx astro dev logs', { maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('\n').filter((l) => l.includes('"level":"error"')).map((l) => { try { return JSON.parse(l).message; } catch { return ''; } });
  malas.forEach(([u, e]) => console.log(`MAL ${u} (${e})`));
  // Cada lección con fallo suele dejar un mensaje con el código culpable
  const utiles = [...new Set(log.slice(-60).reverse().filter((l) => !/Required|UnknownContentCollection/.test(l)).map((l) => l.split(/\n\s*(?:Hint|Stack trace|at )/)[0].slice(0, 700)))];
  console.log(utiles.slice(0, Math.min(malas.length + 1, 8)).join('\n----\n'));
}
console.log(`${total - malas.length} bien, ${malas.length} mal`); process.exit(malas.length ? 1 : 0);
