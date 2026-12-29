# Publicar la web y llevarla a Google

## 1. Antes de publicar

```bash
npm run fichas                          # construye la web y deja las fichas al día
npm run google                          # títulos, descripciones, enlaces, datos y mapa del sitio
node pruebas/extras.mjs                 # Rayos TS, chuleta, tsconfig, Novedades, fichas y 404
node pruebas/extras.mjs 390 webkit      # lo mismo, con el motor de Safari
```

En un **iPhone real**: abre una lección, pulsa «Editar», escribe, resuelve un ejercicio de código y abre Rayos TS. Mira que la página no se recargue sola, que es lo que hace Safari cuando le falta memoria. Para verla antes de publicar, el teléfono y el ordenador tienen que estar en la misma red; `npx astro preview --host` dice la dirección.

## 2. Cloudflare Pages

1. En [dash.cloudflare.com](https://dash.cloudflare.com), **Workers & Pages › Create › Pages › Connect to Git**. Elige `renzoov/domina-ts`.
2. Rellena:

   | Campo | Valor |
   |---|---|
   | Nombre del proyecto | `domina-ts` (de él sale la dirección) |
   | Rama de producción | `main` |
   | Framework preset | Ninguno |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

3. **Save and Deploy.** La versión de Node la lee de `.node-version`. No hacen falta variables. La primera construcción tarda varios minutos.
4. Al terminar, comprueba [domina-ts.pages.dev](https://domina-ts.pages.dev), una lección, una dirección inventada (tiene que salir la 404) y [/sitemap.xml](https://domina-ts.pages.dev/sitemap.xml).

Desde entonces, cada `push` a `main` publica. Las demás ramas crean una vista previa, que Cloudflare ya marca para que Google no la guarde.

Si el nombre `domina-ts` estuviera ocupado, la dirección sería otra. Cámbiala en `astro.config.mjs` (`site`), `src/datos/sitio.ts`, `public/robots.txt`, `pruebas/google.mjs`, las licencias y el README, y ejecuta `npm run fichas`, porque también sale en los PDF.

## 3. Google Search Console

1. Entra en [search.google.com/search-console](https://search.google.com/search-console) y añade una propiedad de tipo **Prefijo de la URL**: `https://domina-ts.pages.dev`. La de tipo «Dominio» no sirve, porque `pages.dev` no es tuyo.
2. Elige **Etiqueta HTML**. Copia solo lo que va en `content="…"`.
3. Pégalo en `GOOGLE`, en `src/datos/sitio.ts`, y publica. Cuando la web nueva esté en línea, pulsa **Verificar**. Deja la etiqueta puesta: Google la vuelve a mirar.
4. En **Sitemaps**, escribe `sitemap.xml` y envíalo.
5. En **Inspección de URLs**, pega la portada y pide su indexación. Haz lo mismo con las tres rutas, `/rayos` y `/errores`. El resto lo encuentra solo por los enlaces y el mapa.

Aparecer tarda entre unos días y varias semanas, y no está garantizado que Google guarde todas las páginas. Lo que más ayuda es que otras webs la enlacen: las hermanas, tu perfil y el repositorio de GitHub.

Lo mismo vale para Bing: en [bing.com/webmasters](https://www.bing.com/webmasters) se puede importar lo hecho en Google.

## Qué lleva ya cada página

- Título y descripción propios, dirección principal (`canonical`) e imagen para compartir.
- Datos de schema.org: la portada como `WebSite`, cada ruta como `Course`, cada lección como `LearningResource` y el camino de cada página.
- `robots.txt` y `sitemap.xml`. Las páginas nuevas entran solas si son lecciones o proyectos; las demás se añaden en `src/pages/sitemap.xml.ts`.
- No salen en Google, a propósito: la 404, Mi progreso y las fichas en versión web.
- El mapa no lleva fechas de cambio. Google solo les hace caso si son exactas, y al construir no se conocen.
