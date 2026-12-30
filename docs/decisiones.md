# domina-ts: decisiones

Acordadas el 2026-12-27 en una sesión de preguntas y respuestas (grill-me, una pregunta a la vez). El temario está en [`temario.md`](temario.md). Desde ahora este documento es la referencia; `ideas/domina-ts.md` queda como historia.

## Producto

- Web de la familia domina-*, en español, para aprender **TypeScript a fondo**. Sin cuentas ni servidor.
- **Público:** quien ya sabe JavaScript, con enlaces a domina-js para lo que falte.
- **Versión base: TypeScript 7**, con insignias de versión en las novedades.
- **Lo que la distingue:** muestra lo que piensa el compilador, porque los tipos desaparecen al ejecutar.
- **Estructura de domina-css:** menú lateral, tres rutas arriba y práctica a la derecha. El diseño es nuevo.
- Patrones y SOLID van en domina-patrones; arquitectura, en domina-arquitectura. De React, Vue, Angular y NestJS, solo cómo se tipan.
- En la web se dice «ruta», no «línea».

## Publicación

- **Se publica solo con todo completo:** las 25 secciones, las páginas de apoyo y los proyectos. Se construye por rutas y el usuario revisa cada una.
- Repositorio `renzoov/domina-ts` y dirección `domina-ts.pages.dev`, si está libre.
- Commits y subidas a GitHub, solo cuando el usuario los pida. Cloudflare Pages lo conecta el usuario.
- MIT para el código y CC BY 4.0 para el contenido, sin mencionarlas en el pie.
- Plantilla de reporte de errores, mapa del sitio, `robots.txt` e imagen para redes.
- `.claude/` y `skills-lock.json` quedan fuera del repositorio.

## Lecciones

Los bloques con (*) van siempre:

1. **Míralo** (*): un código que falla o sorprende, antes de explicar.
2. **Pruébalo** (*): se cambia una sola cosa y se ve cómo responde el compilador.
3. **La idea** (*): la explicación a detalle, en párrafos cortos y con gráficos.
4. **El código** (*): editor con errores subrayados, el tipo de cada variable y el resultado al ejecutar.
5. **Predice:** ¿qué tipo queda aquí?, ¿lo acepta o da error?
6. **¿Por qué no compila?** (*): un mensaje de error real, en palabras sencillas, y cómo se arregla. Lo explica `PorQue`: el mensaje en español, por qué pasa y el arreglo, que se comprueba con el compilador.
7. **Ahora lo entiendes** (*): vuelve el código del principio, corregido y explicado.
8. **En resumen** (*): de 3 a 5 ideas y un resumen dibujado.

- **Historia (sección 0):** pregunta, gráfico, relato con fuentes y resumen.
- **Configuración y herramientas:** «El código» muestra archivos y la salida de la terminal.
- Los libros son solo un mapa de temas: nada se copia.

## Ejercicios

De 3 a 4 por lección, en «¡A practicar!»; se desbloquean al acertar.

1. **Elige la respuesta.**
2. **Sé el compilador:** línea por línea, qué tipo queda o si da error.
3. **Haz que compile:** sin errores y con el resultado esperado al ejecutar. No valen `any`, `as` ni `@ts-ignore`, salvo que la lección trate de ellos.
4. **Reto de tipos:** se escribe un tipo y las pruebas comprueban tipos. Sobre todo desde la sección 10.
5. **Detective:** compila, pero falla al ejecutar porque un tipo miente.
6. **Ordena:** pasos o hechos.
7. **Autoevaluación:** 4 preguntas antes de cada Reto.

- Vale cualquier solución correcta. Hay pistas por pasos, y la solución se ve después de intentarlo.
- El **Reto** de cada sección mezcla varios y cierra con un «Haz que compile» o un «Reto de tipos» grande. La sección 0 usa solo preguntas y ordenar hechos.

## Rayos TS

- **En las lecciones:** errores, tipo de cada variable, JavaScript emitido y resultado.
- **En `/rayos`:** editor libre con pestañas Tipos, Árbol, `.d.ts` y Opciones. Las lecciones llevan «Abrir en Rayos». El código se comparte con un enlace, sin servidor.
- Los tipos condicionales y genéricos paso a paso solo llevan ejemplos preparados y comprobados.

## Motor

Se usa **TypeScript 7.1 en WebAssembly** si cumple todo:

- Funciona en Chrome, Firefox y Safari, también con la memoria de un teléfono.
- La descarga no pasa de unos 10 MB comprimidos.
- Tras escribir, los errores salen en menos de medio segundo en una computadora normal.
- Da errores, tipo de cada variable, árbol, JavaScript y `.d.ts`.
- Su licencia permite publicarlo y sus archivos caben en Cloudflare Pages.

Si falla en algo, se usa la **6.0**. En ese caso, los ejemplos y ejercicios se comprueban también con la 7 al compilar la web, y lo exclusivo de la 7.1 se muestra ya calculado y con un aviso. En ambos casos, el motor va detrás de una pieza propia para poder cambiarlo.

## Prueba técnica (2026-12-28)

TypeScript 7.1.2 (`typescript/wasm`) frente a 6.0.3, dentro de un Worker, en Chromium 156, Firefox 157 y WebKit 27.2 de escritorio. Prototipos en [`prueba-tecnica/`](prueba-tecnica/README.md).

| Medida | 7.1 | 6.0 | Límite |
|---|---|---|---|
| Descarga comprimida | unos 10 MB | unos 1,1 MB | unos 10 MB |
| Errores tras escribir (mediana / peor de 120) | 31 a 36 ms / 59 a 380 ms | sin medir aparte | 500 ms |
| Todo a la vez: errores, tipos, JS y `.d.ts` | 143 a 413 ms, un caso de 687 | 28 a 127 ms | |
| Arranque, sin contar la descarga | 1,4 a 3,6 s | 0,6 a 1,1 s | |
| Memoria extra del navegador | 380 a 425 MB | 149 a 233 MB | la de un teléfono |

- La 7.1 da todo lo que pide Rayos TS. En el ejemplo de prueba, los códigos de error coinciden con los de la 6.0.
- La memoria del compilador se queda en 72 MB tras 120 cambios: no crece sin parar.
- El archivo pesa 53,7 MB y Cloudflare Pages admite 25 MiB por archivo: va en tres trozos comprimidos con brotli al máximo. Solo Firefox los descomprime de serie; para los demás hace falta `brotli-dec-wasm` (0,2 MB).
- Licencia Apache 2.0: se puede publicar, con su licencia y su `NOTICE`. La entrada `wasm` es experimental: versión fija.
- **Elegida la 7.1 (2026-12-28).** En un Android real, con Chrome 159 y por wifi: 3,6 s desde cero hasta la primera revisión, con la descarga (0,9 s) incluida; errores tras escribir en 50 ms (el peor, 71) y todo a la vez en 79 ms (el peor, 170). No se cerró. En la 6.0: 30 y 33 ms.
- **Sin probar en un iPhone.** El motor va detrás de una pieza propia, así que se puede cambiar a la 6.0 si allí falla. Comprobarlo antes de publicar.
- En Rayos, calcular solo la pestaña abierta.

**Ejecución aislada:** iframe `sandbox="allow-scripts"` con política de contenido. En los tres navegadores, el código no lee el progreso guardado ni la página, no sale a la red ni cambia la dirección de la web.

- Sin DOM, corre en un Worker dentro del iframe: un bucle infinito se corta a los 1,5 s sin trabar la página.
- Con DOM, cada bucle lleva una guarda puesta con el árbol del compilador, también si no tiene llaves. La página se traba 1 s, hasta que salta.

## Código de los ejemplos

- **En español, sin tildes ni ñ:** todo lo que inventamos. En inglés, lo del lenguaje y las librerías.
- Genéricos `T`, `K` y `V` cuando son costumbre; si se confunden, un nombre completo como `TDatos`.
- Comentarios y textos con tildes.
- Mensajes del compilador: el original en inglés y la explicación en español.
- Una lección de la sección 1 explica la convención.

## Comprobación automática

- Al construir la web, `src/util/revisa.ts` pasa cada ejemplo por el compilador. Si un error no es el que la lección anuncia, la web no se construye.
- `src/util/ejercicios.ts` resuelve cada ejercicio: el inicio no puede estar resuelto y la solución tiene que pasar.
- `node pruebas/muestra.mjs [chromium|firefox|webkit] [ancho] [parte]` recorre la web compilada en un navegador.
- El código de varias líneas de una lección va arriba, con `export const`: dentro de un componente, MDX le quita la sangría.

## Teléfono

- Lecciones y ejercicios se pueden terminar enteros. El código arriba; debajo, pestañas de Errores, Tipos y Resultado.
- Los tipos se ven al tocar. Fila de signos: `{ } < > : ; | & = ? [ ] ( )`.
- El compilador se descarga solo al tocar un editor, con aviso de su tamaño la primera vez. Leer no lo necesita.
- Si el teléfono no puede con él, se avisa y se puede seguir con lo demás.
- Los proyectos en `.zip` son solo para computadora.

## Páginas

- **De la familia:** Glosario, Novedades (5.0 a 7.1), Mi progreso (hace de temario), fichas en PDF por sección, buscador y 404.
- **Propias:** ¿Cuál uso?, Errores del compilador (unos 60 códigos para empezar), chuleta y generador de `tsconfig`. Las dos últimas se hacen al final.

**Portada**, con el menú lateral de siempre:

1. **Entrada:** un JavaScript recibe sus tipos y aparece un error escondido.
2. **¿Por qué TypeScript?:** tres problemas reales y qué hace con cada uno.
3. **Pruébalo aquí:** un error para arreglar.
4. **Quién lo creó:** Anders Hejlsberg, 2012, Microsoft; el nombre del lenguaje y el suyo, siempre animados. Enlaces a domina-csharp y a la sección 0.
5. **El camino:** las tres rutas, Proyectos y Rayos TS.

## Proyectos

- Entran en la publicación. Cuántos y cuáles los elige el usuario al terminar las rutas; la sugerencia es unos 9, tres por ruta.
- Mesa de trabajo como en domina-css: pasos, editor y resultado. Los que no caben en el navegador van en `.zip`.
- **Página de inicio:** `/proyectos` (2026-12-29), con la lista en `src/datos/proyectos.ts`. El usuario dio paso a los 9 el mismo día. Se sigue lo común a la familia: número, dibujo, temas, dónde se hace, estado y sección para prepararse. Las muestras de código pasan por el compilador. Va sin la barra de lecciones ni las rutas, como en las demás webs: cabecera con el logo y «Volver a las lecciones» (`proyectos` en `Base`).
- **Mesa de trabajo:** `/proyectos/<slug>` (2026-12-29). Cada paso añade un trozo a un solo programa; al lado se ve el programa terminado y el del alumno, funcionando en un marco aislado. La guía es `src/content/proyectos/<slug>.yaml`; al ponerle `slug` en `src/datos/proyectos.ts`, se publica.
- **Pruebas de cada paso:** código que debe compilar, código que **no** debe compilar (`falla`, con su error) y lo que debe escribir (`sale`). Al construir se resuelven todas con la solución, y ningún paso puede venir resuelto. `pruebas/proyectos.mjs` hace los proyectos enteros en el navegador.
- **Descarga de los del navegador** (2026-12-30): un `.zip` con `index.html` (la misma pantalla, todo dentro para que se abra incluso sin descomprimir), el `.ts`, `actualizar.mjs` y `LEEME.md`. Lo pidió el usuario: solo con el `.ts` no servía. Se descarga lo que se está viendo; si el código no compila, va solo el `.ts`. Está en `src/util/pagina-programa.ts`.
- **Hechos:** los nueve (2026-12-29). Seis se construyen en el navegador y tres se descargan. El código de los primeros se guarda aparte del avance, en `domina-ts:codigo`.
- **Los que se descargan** (`rescatar-un-proyecto`, `el-proyecto-que-tarda`, `cazador-de-any`): la guía está en `src/content/descargables/<slug>.yaml` y el código en `proyectos/<slug>`: `base/` es lo que se descarga y `soluciones/pasoN/`, lo que cambia en cada paso (`borra.json` dice qué archivos desaparecen). `proyectos/comun` lleva el comprobador, `npm run paso N`.
- **Si cambia algo en `proyectos/`:** ejecutar `npm run proyectos [slug]`. Hace cada paso con el `tsc` real: tiene que fallar antes de la solución y pasar después. Guarda el resultado en `src/datos/descargables.json`; la web no se construye si está anticuado. El `.zip` se genera al construir.
- **Comprobación de los descargables:** `node pruebas/descargables.mjs [ancho]`.

## Diseño

- **Solo modo oscuro** y **sin Impeccable**. Explicaciones animadas con GSAP; se respeta «reducir movimiento».
- **Diseño elegido: Cohete** (2026-12-28): los tipos descartados se sueltan como etapas. Bocetos anteriores en `docs/bocetos/descartados`.
- **Paleta y letra: las originales de Cohete** (2026-12-28): azul noche `#080c26`, naranja `#ff8440`, amarillo `#ffe066` y celeste `#6fc8ff`; Rubik y, en el código, IBM Plex Mono. Valores completos en `docs/bocetos/comun/paletas.js`.
- **Logo:** los signos `< >` celestes con el cohete en medio (2026-12-28), con una versión simple para la pestaña. Está en `docs/bocetos/comun/logos.js`.
- **Pie:** como en la familia (2026-12-28). Primero una franja animada delgada, el paseo lunar con un cohete que cruza despacio; debajo, logo, nombre y frase, y al final @renzoov pequeño y animado, con GitHub. Está en `docs/bocetos/comun/pies.js`.
- **Imagen para redes:** el logo al centro con el nombre, la frase y planetas (2026-12-28). Es `public/og.png`; sale de `docs/bocetos/redes.html?n=1`.
- **Rondas, siempre con varias propuestas:** 10 bocetos (portada y lección completa), paleta y tipografía, logo y favicon, pie, imagen para redes.
- Bocetos con textos y código reales y legibles, menú lateral, rutas y práctica visibles. Ideas distintas entre sí. Sin 3D, sin cristal y sin colores pastel. Ninguno parecido a las webs de la familia. No se copia el logo oficial.

## Fases

- [x] **1. Prueba técnica:** motor y ejecución aislada. Hecha el 2026-12-28, con un Android real.
- [x] **2. Diseño**, por rondas. Cerrado el 2026-12-28.
- [x] **3. Muestra:** la estructura y las lecciones 5.3, 12.3 y 14.3. Revisada el 2026-12-28.
- [ ] **4. Rutas 1, 2 y 3**, con revisión del usuario al terminar cada una. Ruta 1 escrita el 2026-12-28 (14 secciones, 111 lecciones y 14 Retos), ruta 2 el mismo día (7, 56 y 7) y ruta 3 el 2026-12-29 (4, 21 y 4). Falta la revisión del usuario.
- [x] **5. Rayos TS, chuleta y generador de `tsconfig`.** Hechos el 2026-12-29, con Novedades, las fichas en PDF y la 404. Falta la revisión del usuario.
- [x] **6. Proyectos.** Los nueve, el 2026-12-29. Falta la revisión del usuario.
- [ ] **7. Revisión final y publicación.** Hechos README, licencias y lo de Google (2026-12-29). Publicada en https://domina-ts.pages.dev el mismo día, con el código de Search Console puesto. Quedan los pasos del usuario: probar en un iPhone, y verificar y enviar el mapa en Search Console (`docs/publicar.md`).

## Cambios de la revisión de la muestra

- **Botones de las rutas:** propuesta 3 de `docs/bocetos/rutas.html`, «Trayectoria». Un cohete viaja por una línea de puntos hasta la ruta en la que estás.
- **Reportar un error:** el enlace a GitHub va antes de «Marcar como leída».

## Páginas de apoyo (2026-12-29)

- **Hechas:** `/errores`, `/cual-uso`, `/glosario` y `/progreso`, enlazadas en «Para el camino».
- **Errores del compilador:** 65 códigos en `src/datos/errores.ts`, cada uno con un código que lo da y otro arreglado. Se comprueban los dos al construir. Se busca por número, por palabras o pegando el mensaje entero; `/errores#ts2322` abre una ficha.
- **¿Cuál uso?:** 12 decisiones en `src/datos/cual.ts`. Unas preguntas de sí o no señalan la opción; todas se ven también sin responder. Sus códigos se comprueban.
- **Glosario:** 89 términos en `src/datos/glosario.ts`, con su nombre en inglés y su lección.
- **Mi progreso:** hace de temario. Un planeta por sección, que se enciende al superar su Reto; copia del avance para llevarla a otro equipo. No sale en los buscadores.
- Si un enlace a una lección no existe, la web no se construye.
- **Comprobación:** `node pruebas/apoyo.mjs [ancho]`.

## Lo que se añadió con la ruta 1

- **Gráficos** (`src/components/grafico`): `Cabe`, `Conjuntos`, `Encaja`, `Estados`, `Lado`, `Linea`, `Mapa`, `Recorre` y `Tubo`, más `Esquema` para el dibujo de cada resumen. Los que enseñan tipos o errores los sacan del compilador al construir.
- **Ejercicios:** nuevo tipo `ordena`; las preguntas de opciones admiten dos respuestas o más.
- **Orden de trabajo:** primero todo el contenido. README, licencias, prueba en un iPhone real y publicación, al final.
- **Comprobaciones:** `pruebas/lecciones.mjs [seccion]` abre las lecciones en desarrollo; `pruebas/recorrido.mjs [ancho]` recorre la web compilada, pulsa los gráficos y busca desbordes, textos encimados y enlaces rotos.

## Lo que se añadió con la ruta 2

- **Contenido:** secciones 14 a 20, 56 lecciones y un Reto por sección.
- **Proyectos de varios archivos:** `src/util/proyecto.ts` compila cada ejemplo con el `tsc` real al construir, y falla si los errores no son los esperados. Con `seis` usa TypeScript 6, para comparar versiones.
- **Gráficos:** `Proyecto`, `Resuelve`, `Plano`, `Frontera`, `Arbol`, `Puestos` y `Migra`. `Recorre` admite `texto`, para lo que no es TypeScript.
- **Ejercicios:** las preguntas de opciones admiten `texto`, un contenido que se enseña sin comprobar.
- **Dependencias de desarrollo:** `@types/react` y `expect-type`, para comprobar los ejemplos de React y de pruebas de tipos.
- **Resultado de los editores:** al construir se ejecutan con las mismas piezas del navegador que usan los ejemplos (`URL`, `FormData`…). Si falta alguna, la construcción se detiene.
- **Comprobaciones:** `pruebas/graficos.mjs [ancho]` pulsa los gráficos de la ruta 2; `pruebas/editores.mjs [carpeta]` repite cada editor en el navegador y compara el resultado con el de la construcción.

## Lo que se añadió con la ruta 3

- **Contenido:** secciones 21 a 24, 21 lecciones y un Reto por sección. Con ellas, las 188 lecciones del temario están escritas.
- **Gráficos:** `Viaje` (piezas, árbol, nombres, tipos y archivos de un código), `Flujo` (grafo de flujo de control), `Medidor` (tipos o instanciaciones que crea un código), `Carrera` (tiempos publicados) y `Charla` (conversación con el servidor del lenguaje). Salvo `Carrera`, todo lo que enseñan sale del compilador al construir.
- **Piezas:** `mirar` en `src/motor/nucleo.ts` abre el programa y su checker; `src/util/viaje.ts` recoge cada etapa; `src/util/servidor.ts` habla con `tsc --lsp`. En los proyectos, `enlaza` admite otro nombre: `typescript=ts7`.
- **Medidas escritas a mano:** las tablas de 23.1 (`if` frente a `switch`), 23.2, 23.3 y 23.5 se midieron con la 7.1.2 el 2026-12-29. Si cambia la versión, hay que repetirlas.
- **Los ejemplos que usan la API cierran con `api.close()`**, y no con `using`, porque Node 22 no lo entiende.
- **Comprobaciones:** `pruebas/graficos.mjs` pulsa también los gráficos de la ruta 3.

## Rayos TS, chuleta, tsconfig, Novedades, fichas y 404 (2026-12-29)

- **Rayos TS (`/rayos`):** pestañas Errores, Tipos, Árbol, JavaScript, `.d.ts` y Resultado, más las opciones del compilador. Solo se calcula la que está abierta. Los ejemplos de `src/datos/rayos.ts` ya vienen resueltos: se miran sin descargar el compilador. En Tipos, cada alias se abre y enseña lo que tiene dentro.
- **Un tipo, paso a paso:** seis ejemplos. Al construir se comprueba que cada paso sea el mismo tipo que el primero (`src/util/iguales.ts`).
- **Compartir:** el código va comprimido detrás de `#c=` (`src/util/enlace.ts`). Cada editor de las lecciones lleva «Abrir en Rayos TS».
- **Chuleta (`/chuleta`):** se busca, se copia y se imprime. Cada trozo de `src/datos/chuleta.ts` pasa por el compilador.
- **Generador (`/tsconfig`):** las reglas están en `src/datos/tsconfig.ts`. Al construir, todas las combinaciones compilan un proyecto pequeño con el `tsc` real. Las respuestas quedan en la dirección.
- **Novedades (`/novedades`):** de la 5.0 a la 7.1, en `src/datos/novedades.ts`. Fechas y contenido, contrastados con los anuncios oficiales el 2026-12-29.
- **Fichas:** `src/datos/fichas.ts` toma las ideas y el dibujo del resumen de cada lección. `npm run fichas` crea los PDF en `public/fichas`. **Si cambia el resumen o el primer código de una lección, hay que ejecutarlo:** `pruebas/extras.mjs` avisa.
- **404:** enseña la dirección como un error de TypeScript y propone las páginas que más se parecen.
- **Google:** datos de schema.org en `Base.astro` (`ficha` y `migas`), código de verificación en `GOOGLE` (`src/datos/sitio.ts`) y `npm run google`, que repasa la web compilada. Los pasos, en `docs/publicar.md`.
- **Comprobación:** `node pruebas/extras.mjs [ancho] [chromium|webkit|firefox]`. Las capturas del README salen de `node herramientas/imagenes.mjs`.
