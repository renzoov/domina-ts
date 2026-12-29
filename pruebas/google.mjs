// Repasa la web compilada con lo que mira un buscador: títulos, descripciones, direcciones, enlaces, datos y mapa del sitio.
// node pruebas/google.mjs
import { existsSync, globSync, readFileSync } from 'node:fs';
const D = 'dist', SITIO = 'https://domina-ts.pages.dev', mal = [], avisos = [];
const lee = (f) => readFileSync(`${D}/${f}`, 'utf8'), sin = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const uno = (h, r) => { const m = h.match(r); return m && sin(m[1]); };
const paginas = new Map(globSync('**/*.html', { cwd: D }).map((f) => f.replaceAll('\\', '/')).map((f) => {
  const h = lee(f), url = `/${f.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')}`;
  return [url, { f, h, t: uno(h, /<title>([^<]*)/), d: uno(h, /<meta name="description" content="([^"]*)"/), c: uno(h, /<link rel="canonical" href="([^"]*)"/), no: /<meta name="robots" content="noindex"/.test(h), ids: new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => sin(m[1]))) }];
}));
const mapa = new Set([...lee('sitemap.xml').matchAll(/<loc>([^<]*)/g)].map((m) => m[1])), publicas = [...paginas].filter(([, p]) => !p.no);
for (const k of ['t', 'd']) { const v = new Map(); for (const [u, p] of publicas) { if (!p[k]) mal.push(`${u}: sin ${k === 't' ? 'título' : 'descripción'}`); else if (v.has(p[k])) mal.push(`${u}: ${k === 't' ? 'título' : 'descripción'} igual que ${v.get(p[k])}`); v.set(p[k], u); } }
let datos = 0, enlaces = 0;
for (const [u, p] of paginas) {
  const es = SITIO + (u === '/' ? '/' : u);
  if (!/<html lang="es"/.test(p.h)) mal.push(`${u}: sin idioma`);
  if (!/<meta name="viewport"/.test(p.h)) mal.push(`${u}: sin viewport`);
  const h1 = (p.h.match(/<h1[\s>]/g) ?? []).length; if (h1 !== 1) mal.push(`${u}: ${h1} títulos h1`);
  if (/<img(?![^>]*\salt=)/.test(p.h)) mal.push(`${u}: una imagen sin alt`);
  if (p.no) { if (mapa.has(es)) mal.push(`${u}: no quiere salir en Google, pero está en el mapa`); }
  else {
    if (p.c !== es) mal.push(`${u}: su dirección principal es ${p.c}`);
    if (!mapa.has(es)) mal.push(`${u}: falta en el mapa`);
    if (p.t?.length > 75) avisos.push(`${u}: título de ${p.t.length} letras`);
    if (p.d && (p.d.length > 170 || p.d.length < 50)) avisos.push(`${u}: descripción de ${p.d.length} letras`);
    const j = uno(p.h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    try { const x = JSON.parse(j); if (!x['@graph'].length || x['@graph'].some((g) => !g['@type'])) throw 0; datos++; } catch { mal.push(`${u}: datos estructurados`); }
  }
  for (const m of p.h.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    const href = sin(m[1]); if (/^(https?:|mailto:|blob:)/.test(href)) { if (!href.startsWith(SITIO)) continue; }
    enlaces++;
    const x = new URL(href, es), ruta = decodeURI(x.pathname);
    if (/\.\w+$/.test(ruta)) { if (!existsSync(D + ruta)) mal.push(`${u}: no existe ${ruta}`); continue; }
    const q = paginas.get(ruta); if (!q) { mal.push(`${u}: enlace roto a ${ruta}`); continue; }
    const id = decodeURIComponent(x.hash.slice(1)); if (id && !id.startsWith('c=') && !q.ids.has(id)) mal.push(`${u}: ${ruta} no tiene #${id}`);
  }
}
for (const l of mapa) if (!paginas.has(l.slice(SITIO.length) || '/')) mal.push(`mapa: ${l} no existe`);
if (!paginas.has('/404')) mal.push('falta 404.html');
if (!lee('robots.txt').includes(`Sitemap: ${SITIO}/sitemap.xml`)) mal.push('robots.txt no enseña el mapa');
// Ninguna página pública se queda sin que otra la enlace
const llegan = new Set([...paginas].flatMap(([u, p]) => [...p.h.matchAll(/<a\s[^>]*?href="(\/[^"#]*)/g)].map((m) => m[1]).filter((x) => x !== u)));
for (const [u] of publicas) if (!llegan.has(u)) mal.push(`${u}: ninguna página la enlaza`);
console.log(`${publicas.length} páginas para Google, ${paginas.size - publicas.length} que no salen, ${mapa.size} en el mapa, ${datos} con datos estructurados y ${enlaces} enlaces revisados`);
if (avisos.length) console.log(`Avisos (${avisos.length}):\n  ${avisos.slice(0, 40).join('\n  ')}`);
console.log(mal.length ? `${mal.length} FALLOS:\n  ${[...new Set(mal)].slice(0, 40).join('\n  ')}` : 'todo bien'); process.exitCode = mal.length ? 1 : 0;
