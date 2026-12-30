# domina.ts

**Aprende TypeScript viendo lo que piensa el compilador.** Un curso gratis, en español y sin cuentas, de tu primer tipo al compilador por dentro. TypeScript 7 corre en tu navegador: cambias un ejemplo y ves al momento sus errores, sus tipos y el JavaScript que sale.

**Sitio:** https://domina-ts.pages.dev

![Portada de domina.ts: el título «Despega con solo lo necesario», el temario a la izquierda y un cohete que suelta los tipos que ya no pueden ser](docs/imagenes/portada.webp)

## Contenido

- [Qué tiene el curso](#qué-tiene-el-curso)
- [Cómo es una lección](#cómo-es-una-lección)
- [Rayos TS](#rayos-ts)
- [El temario](#el-temario)
- [Proyectos](#proyectos)
- [Páginas de apoyo](#páginas-de-apoyo)
- [Cómo está hecho](#cómo-está-hecho)
- [Trabajar en el proyecto](#trabajar-en-el-proyecto)
- [Reportar un error](#reportar-un-error)
- [Licencia](#licencia)

## Qué tiene el curso

| | |
|---|---|
| **3 rutas** | El lenguaje, TypeScript en el día a día y Por dentro |
| **25 secciones** | Cada una termina con un Reto y, menos la de historia, tiene su ficha en PDF |
| **188 lecciones** | Cortas, con un gráfico para ver la idea antes de leerla |
| **632 ejercicios** | 309 de elegir, 150 de hacer que compile, 69 de adivinar el tipo, 40 de detective, 34 retos de tipos y 30 de ordenar |
| **9 proyectos** | 6 se hacen en el navegador y 3 se descargan con sus pruebas |
| **65 errores** | Los mensajes del compilador, explicados y con su arreglo |
| **89 términos** | En un glosario con su nombre en inglés |

El curso está al día con **TypeScript 7.1**. Todo el código pasa por el compilador al construir la web: si un ejemplo da un error que la lección no anuncia, no se publica.

## Cómo es una lección

Abre con una pregunta y algo que tocar. Luego vienen la idea, un ejemplo que puedes cambiar, un error explicado y un resumen. A la derecha, siempre a mano, el cuadro **«¡A practicar!»**, con ejercicios que se corrigen solos.

![La lección «Uniones discriminadas»: el gráfico a la izquierda y, a la derecha, el cuadro de ejercicios](docs/imagenes/leccion.webp)

## Rayos TS

Un editor libre para mirar tu código como lo ve el compilador: errores, el tipo de cada variable, tus tipos abiertos por dentro, el árbol, el JavaScript, el `.d.ts` y el resultado. El código viaja dentro del enlace cuando lo compartes: no hay servidor.

La primera vez se descargan unos 10 MB, y solo si te pones a escribir.

![Rayos TS: el código a la izquierda y, a la derecha, qué queda dentro de cada tipo](docs/imagenes/rayos.webp)

## El temario

**Ruta 1 · El lenguaje** (111 lecciones)

| # | Sección | Lecciones | # | Sección | Lecciones |
|---|---|---|---|---|---|
| 0 | De 2012 a TypeScript 7 | 6 | 7 | Pensar en conjuntos | 7 |
| 1 | Antes de empezar | 7 | 8 | Clases | 10 |
| 2 | Tipos de todos los días | 7 | 9 | Lo que TypeScript agrega a JavaScript | 6 |
| 3 | Objetos | 8 | 10 | Genéricos | 8 |
| 4 | Funciones | 8 | 11 | Tipos a partir de tipos | 8 |
| 5 | Uniones y estrechamiento | 9 | 12 | Programar con tipos | 11 |
| 6 | Los tipos especiales | 7 | 13 | Diseñar con tipos | 9 |

**Ruta 2 · TypeScript en el día a día** (56 lecciones)

| # | Sección | Lecciones | # | Sección | Lecciones |
|---|---|---|---|---|---|
| 14 | `tsconfig` a fondo | 9 | 18 | Tipar el entorno | 9 |
| 15 | Módulos | 9 | 19 | Herramientas | 8 |
| 16 | Archivos `.d.ts` | 7 | 20 | Migrar y publicar | 8 |
| 17 | Datos de afuera | 6 |  |  |  |

**Ruta 3 · Por dentro** (21 lecciones)

| # | Sección | Lecciones | # | Sección | Lecciones |
|---|---|---|---|---|---|
| 21 | El viaje del código | 5 | 23 | Rendimiento y TypeScript en Go | 5 |
| 22 | El comprobador por dentro | 6 | 24 | El compilador como herramienta | 5 |

El temario completo, lección a lección, está en [`docs/temario.md`](docs/temario.md).

## Proyectos

![La página de proyectos: tarjetas numeradas, cada una con su dibujo](docs/imagenes/proyectos.webp)

| # | Proyecto | Qué hace | Dónde |
|---|---|---|---|
| 1 | Control de misión | Un cohete en la rampa no puede girar, y uno en órbita no puede despegar. Que ni siquiera se pueda escribir. | Navegador |
| 2 | Avisos con tipos | Un emisor de eventos en el que cada aviso trae sus propios datos. Si te equivocas de nombre, no compila. | Navegador |
| 3 | Rutas que se leen solas | Escribes `/libros/:autor` y el compilador ya sabe que llega un `autor`. El tipo lee el texto por ti. | Navegador |
| 4 | Tu propio validador | Describes el dato una sola vez. De ahí salen el tipo y la comprobación, para que nunca se contradigan. | Navegador |
| 5 | Un cliente para tu API | Cada dirección sabe qué pide y qué devuelve. Y si la red falla, el tipo te obliga a contar con ello. | Navegador |
| 6 | Rescatar un proyecto en JavaScript | Una tienda que funciona, casi siempre. Pásala a TypeScript archivo por archivo, sin que deje de vender. | Tu PC |
| 7 | Un compilador de bolsillo | Un lenguaje diminuto, hecho por ti: lee el texto, arma el árbol y señala el primer tipo que no encaja. | Navegador |
| 8 | El proyecto que tarda | Siete archivos pequeños que tardan varios segundos en comprobarse. Mide, encuentra los tipos culpables y bájalo a décimas. | Tu PC |
| 9 | Cazador de `any` | Un programa que lee otro programa. Recorre su árbol, pregunta el tipo de cada variable y señala dónde se coló un `any`. | Tu PC |

Los del **navegador** se construyen paso a paso: cada paso se comprueba con código que debe compilar y con código que no debe.

![El proyecto «Control de misión»: los pasos, el editor y el programa funcionando](docs/imagenes/taller.webp)

Se descargan en un `.zip` con `index.html`, que se abre con doble clic y se ve igual que en la web, y tu código en TypeScript.

Los del **PC** se descargan en un `.zip`. Abres la carpeta en tu editor y `npm run paso 1` te dice si el paso está bien.

## Páginas de apoyo

- **[¿Cuál uso?](https://domina-ts.pages.dev/cual-uso):** ¿`interface` o `type`? ¿`any` o `unknown`? Unas preguntas de sí o no y sales de dudas.
- **[Errores del compilador](https://domina-ts.pages.dev/errores):** pega tu mensaje y mira qué significa y cómo se arregla.
- **[Chuleta](https://domina-ts.pages.dev/chuleta):** lo que se olvida, para copiar o imprimir.
- **[Tu tsconfig](https://domina-ts.pages.dev/tsconfig):** unas preguntas y te llevas el archivo, con cada línea explicada.
- **[Novedades](https://domina-ts.pages.dev/novedades):** qué trajo cada versión, de la 5.0 a la 7.1. Elige la tuya y verás qué ganas al actualizar.
- **[Glosario](https://domina-ts.pages.dev/glosario)** y **[Mi progreso](https://domina-ts.pages.dev/progreso)**, que se guarda solo en tu navegador.

![El generador de tsconfig: las preguntas a la izquierda y el archivo a la derecha](docs/imagenes/tsconfig.webp)

![Novedades: TypeScript 5.5, con el código de antes y el de ahora](docs/imagenes/novedades.webp)

## Cómo está hecho

- [Astro](https://astro.build) 7 con MDX. Genera páginas estáticas.
- [TypeScript](https://www.typescriptlang.org) 7.1 en WebAssembly, en un hilo aparte del navegador.
- [CodeMirror](https://codemirror.net) 6 para el editor.
- Las animaciones, en canvas y SVG, con [GSAP](https://gsap.com).
- Las fuentes Rubik e IBM Plex Mono.

## Trabajar en el proyecto

Necesitas Node.js 22.23.4 o más nuevo.

```bash
npm install
npm run dev         # servidor de desarrollo
npm run build       # comprueba cada ejemplo y los tipos, y genera la web en dist/
npm run preview     # sirve dist/ para revisarla
npm run proyectos   # hace los proyectos descargables, paso a paso, con el tsc real
npm run fichas      # construye la web y genera las fichas en PDF
npm run google      # repasa dist/ con lo que mira un buscador
```

La primera vez, `dev` y `build` comprimen el compilador para el navegador y tardan alrededor de un minuto más.

```text
src/content/lecciones/   una lección por archivo .mdx, en la carpeta de su sección
src/content/proyectos/   la guía de cada proyecto del navegador
src/components/          lección, gráficos y portada
src/datos/               proyectos, glosario, errores, chuleta, novedades y tsconfig
src/motor/               el compilador, en el navegador y al construir
src/guiones/             editor, ejercicios, Rayos TS y progreso
proyectos/<slug>/        código de partida y soluciones de los descargables
herramientas/            preparan el compilador, los proyectos, las fichas y las imágenes
pruebas/                 usan la web compilada en un navegador de verdad
docs/                    temario, decisiones y cómo se publica
```

Para agregar una lección, añádela a [`docs/temario.md`](docs/temario.md), que es de donde sale el menú, y crea su `.mdx` con el nombre que da su título. Las decisiones del curso están en [`docs/decisiones.md`](docs/decisiones.md).

La web se publica en **Cloudflare Pages** desde la rama `main`. Los pasos, también los de Google, están en [`docs/publicar.md`](docs/publicar.md).

## Reportar un error

Al final de cada lección hay un enlace que abre el formulario con la página ya puesta. También puedes [abrir un _issue_](https://github.com/renzoov/domina-ts/issues/new/choose) por un error en una lección, un problema del sitio o una sugerencia.

## Licencia

- **El código**, bajo licencia [MIT](LICENSE).
- **El contenido educativo**, bajo [CC BY 4.0](LICENSE-CONTENIDO.md): puedes copiarlo y adaptarlo si das crédito a domina.ts.
- **El compilador de TypeScript** es de Microsoft, con licencia Apache 2.0. Al construir se copia a `public/motor/` con su licencia y sus avisos.
