import type { APIRoute } from 'astro';
import { PROYECTOS } from '../datos/proyectos';
import { abiertas, rutas } from '../datos/temario';
export const GET: APIRoute = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', ...rutas.map((r) => `/${r.slug}`), ...abiertas.map((t) => t.leccion.url), '/proyectos', ...PROYECTOS.flatMap((p) => (p.slug ? [`/proyectos/${p.slug}`] : [])), '/rayos', '/cual-uso', '/errores', '/chuleta', '/tsconfig', '/novedades', '/glosario'].map((u) => `<url><loc>${new URL(u, site).href}</loc></url>`).join('')}</urlset>`, { headers: { 'content-type': 'application/xml' } });
