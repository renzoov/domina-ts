// Los proyectos, en orden: tres por ruta. Lista aprobada el 2026-12-29 (docs/decisiones.md · Proyectos).
export interface Proyecto {
  /** Tiene guía en src/content/proyectos/<slug>.yaml o, si se descarga, en src/content/descargables/<slug>.yaml. Sin él, sale «En camino» */ slug?: string;
  titulo: string; resumen: string; temas: string[];
  /** Sección que conviene haber leído */ antes: number;
  /** Se hace en el navegador; si no, en tu computadora con un .zip */ web: boolean;
  /** Dibujo de 240 × 130. Clases en proyectos.astro: l línea, c color de la ruta, r relleno, b blanco, ok, no y mv (se mueve al señalar) */ dibujo: string;
  /** Solo el grande de cada ruta: código que pasa por el compilador, o texto de la terminal */
  muestra?: { antes?: string; codigo: string; espera?: number[]; texto?: boolean; dice: string };
}
const caja = (x: number, y: number, w: number, h: number, c: string) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
const t = (x: number, y: number, s: string, c = '') => `<text class="${c}" x="${x}" y="${y}">${s}</text>`;
export const PROYECTOS: Proyecto[] = [
  // Ruta 1
  { slug: 'control-de-mision', titulo: 'Control de misión', antes: 5, web: true, temas: ['Uniones', 'Estrechamiento', '`never`'], resumen: 'Un cohete en la rampa no puede girar, y uno en órbita no puede despegar. Que ni siquiera se pueda escribir.',
    dibujo: `<path class="l" d="M22 108C70 108 96 30 204 30"/><circle class="c" cx="22" cy="108" r="7"/><circle class="c" cx="98" cy="66" r="7"/><circle class="c" cx="204" cy="30" r="7"/>${t(38, 122, 'rampa')}${t(114, 84, 'vuelo')}${t(160, 58, 'órbita')}<g class="mv"><path class="r" d="M58 74l22-12-8 23-5-6z"/><path class="l" d="M62 82l-8 9"/></g>` },
  { slug: 'avisos-con-tipos', titulo: 'Avisos con tipos', antes: 10, web: true, temas: ['Genéricos', '`keyof`', 'Callbacks'], resumen: 'Un emisor de eventos en el que cada aviso trae sus propios datos. Si te equivocas de nombre, no compila.',
    dibujo: `<path class="l" d="M64 65C110 65 120 24 166 24M64 65h102M64 65c46 0 56 41 102 41"/><circle class="r mv" cx="46" cy="65" r="18"/><path class="b" d="M46 57v16M38 65h16"/>${[24, 65, 106].map((y, i) => caja(166, y - 14, 62, 28, 'c') + t(175, y + 5, ['alta', 'pago', 'baja'][i])).join('')}` },
  { slug: 'rutas-que-se-leen-solas', titulo: 'Rutas que se leen solas', antes: 12, web: true, temas: ['Plantillas de literales', '`infer`', 'Recursivos'], resumen: 'Escribes `/libros/:autor` y el compilador ya sabe que llega un `autor`. El tipo lee el texto por ti.',
    dibujo: `${caja(12, 16, 216, 38, 'c')}${t(24, 40, '/libros/')}<text class="k" x="88" y="40">:autor</text>${t(140, 40, '/')}<text class="k" x="148" y="40">:titulo</text><path class="l" d="M112 58v20M176 58v20"/><g class="mv">${caja(78, 82, 66, 32, 'r')}${caja(150, 82, 72, 32, 'r')}<text class="s" x="89" y="103">autor</text><text class="s" x="158" y="103">titulo</text></g>`,
    muestra: { antes: 'type Datos<R extends string> = R extends `${string}:${infer P}/${infer Resto}` ? { [K in P]: string } & Datos<Resto> : R extends `${string}:${infer P}` ? { [K in P]: string } : {};\ndeclare function ruta<R extends string>(camino: R, ver: (d: Datos<R>) => string): void;\n',
      codigo: "ruta('/libros/:autor/:titulo',\n  (d) => d.titulo);\n\nruta('/libros/:autor',\n  (d) => d.titulo);", espera: [2339], dice: 'La segunda ruta no tiene `:titulo`. Nadie escribió ese tipo: sale del texto.' } },
  // Ruta 2
  { slug: 'tu-propio-validador', titulo: 'Tu propio validador', antes: 17, web: true, temas: ['Datos de afuera', 'Inferencia', 'Mensajes claros'], resumen: 'Describes el dato una sola vez. De ahí salen el tipo y la comprobación, para que nunca se contradigan.',
    dibujo: `<path class="l" d="M10 65h60M170 65h60"/>${caja(76, 14, 88, 102, 'c')}<path class="b" d="M96 40h30M96 65h30M96 90h30"/><path class="ok" d="M138 40l5 5 9-10M138 65l5 5 9-10"/><path class="no" d="M139 85l10 10M149 85l-10 10"/><circle class="r mv" cx="34" cy="65" r="13"/>`,
    muestra: { antes: "type Regla<T> = { leer(x: unknown): T };\ndeclare const texto: () => Regla<string>, numero: () => Regla<number>;\ndeclare function objeto<F extends Record<string, Regla<unknown>>>(forma: F): Regla<{ [K in keyof F]: F[K] extends Regla<infer T> ? T : never }>;\ntype Tipo<R> = R extends Regla<infer T> ? T : never;\n",
      codigo: "const Libro = objeto({\n  titulo: texto(),\n  paginas: numero(),\n});\ntype Libro = Tipo<typeof Libro>;\n\nconst libro: Libro = {\n  titulo: 'Momo',\n  paginas: '302',\n};", espera: [2322], dice: 'El tipo `Libro` sale de las reglas. Si cambias una regla, cambia él.' } },
  { slug: 'un-cliente-para-tu-api', titulo: 'Un cliente para tu API', antes: 18, web: true, temas: ['`fetch`', 'Promesas', 'Errores como valores'], resumen: 'Cada dirección sabe qué pide y qué devuelve. Y si la red falla, el tipo te obliga a contar con ello.',
    dibujo: `${caja(10, 34, 62, 62, 'c')}${caja(168, 34, 62, 62, 'c')}<path class="b" d="M10 50h62M182 52h34M182 65h34M182 78h20"/><path class="l" d="M78 54h84M162 78H78"/><path class="ok" d="M154 47l8 7-8 7"/><path class="no" d="M86 71l-8 7 8 7"/><circle class="r mv" cx="112" cy="54" r="8"/>` },
  { slug: 'rescatar-un-proyecto', titulo: 'Rescatar un proyecto en JavaScript', antes: 20, web: false, temas: ['`checkJs`', '`strict`', 'JSDoc'], resumen: 'Una tienda que funciona, casi siempre. Pásala a TypeScript archivo por archivo, sin que deje de vender.',
    dibujo: `${[[10, 14], [10, 74], [74, 14], [74, 74]].map(([x, y], i) => caja(x, y, 54, 42, i === 2 ? 'r mv' : 'l') + `<text class="${i === 2 ? 's' : ''}" x="${x + 15}" y="${y + 27}">.${i === 2 ? 'ts' : 'js'}</text>`).join('')}<path class="c" d="M140 65h26M158 56l9 9-9 9"/>${[14, 74].map((y) => caja(176, y, 54, 42, 'r') + `<text class="s" x="191" y="${y + 27}">.ts</text>`).join('')}` },
  // Ruta 3
  { slug: 'un-compilador-de-bolsillo', titulo: 'Un compilador de bolsillo', antes: 22, web: true, temas: ['Escáner', 'Árbol', 'Comprobador'], resumen: 'Un lenguaje diminuto, hecho por ti: lee el texto, arma el árbol y señala el primer tipo que no encaja.',
    dibujo: `${t(8, 70, 'a + 1')}<path class="l" d="M62 65h22M150 46l-26 40M150 46l26 40M196 65h12"/><circle class="r mv" cx="150" cy="38" r="17"/><circle class="c" cx="122" cy="94" r="15"/><circle class="c" cx="178" cy="94" r="15"/><text class="s" x="146" y="43">+</text>${t(118, 99, 'a')}${t(174, 99, '1')}<path class="ok" d="M212 65l6 7 12-14"/>` },
  { slug: 'el-proyecto-que-tarda', titulo: 'El proyecto que tarda', antes: 23, web: false, temas: ['Trazas', '`--extendedDiagnostics`', 'Tipos caros'], resumen: 'Siete archivos pequeños que tardan varios segundos en comprobarse. Mide, encuentra los tipos culpables y bájalo a décimas.',
    dibujo: `<circle class="c" cx="52" cy="70" r="38"/><path class="b" d="M44 20h16M52 22v10M52 70l16-16"/>${[[30, 100, 'l'], [56, 34, 'l'], [82, 118, 'no'], [108, 20, 'l']].map(([y, w, c]) => `<path class="${c} an" d="M108 ${y}h${w}"/>`).join('')}` },
  { slug: 'cazador-de-any', titulo: 'Cazador de `any`', antes: 24, web: false, temas: ['API del compilador', 'Recorrer el árbol', 'Terminal'], resumen: 'Un programa que lee otro programa. Recorre su árbol, pregunta el tipo de cada variable y señala dónde se coló un `any`.',
    dibujo: `<path class="l an" d="M16 28h70M16 52h118M16 76h52M16 100h94"/><path class="no an" d="M100 28h36"/><g class="mv"><circle class="c" cx="150" cy="62" r="36"/><path class="c" d="M176 88l34 32"/><text class="g" x="125" y="70">any</text></g>`,
    muestra: { texto: true, codigo: '$ node cazador.ts tienda\n\ntienda/api.ts:9     cliente  any\ntienda/pedido.ts:4  total    any\n\n2 any en 14 archivos', dice: 'Así responderá el tuyo, en cualquier proyecto que le des.' } },
];
