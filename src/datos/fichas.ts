// Las fichas para imprimir: una por sección. Las ideas y el dibujo salen del resumen de cada lección, y el código, de su primer bloque corto.
// Aquí solo se escribe el de las lecciones que no tienen uno. '' es «sin código». Un # delante es «no es TypeScript: no se comprueba».
import { getCollection } from 'astro:content';
import { liso, rutas } from './temario';
import { revisa } from '../util/revisa';
const CODIGO: Record<string, string> = {
  'antes-de-empezar/como-leer-un-error-del-compilador': `#error TS2322: Type 'string' is\nnot assignable to type 'number'.\n//    código    lo que hay  →  lo que cabe`,
  'uniones-y-estrechamiento/uniones': `let id: string | number;\nid = 'a1';\nid = 7;`,
  'tipos-a-partir-de-tipos/partial-required-readonly-pick-y-omit': `type Libro = { id: number; titulo: string };\ntype Nuevo = Omit<Libro, 'id'>;\ntype Cambios = Partial<Nuevo>;`,
  'tipos-a-partir-de-tipos/typeof': `const config = { puerto: 80, host: 'local' };\ntype Config = typeof config;`,
  'tipar-el-entorno/colecciones-modernas': `const vistos = new Set<string>();\nconst notas = new Map<string, number>();\nnotas.set('Ana', 9);`,
  'tipar-el-entorno/node-js': `#npm i -D @types/node\n// y en el tsconfig: "types": ["node"]\nimport { readFile } from 'node:fs/promises';`,
  'tipar-el-entorno/promesas-y-async': `async function lee(): Promise<string> {\n  return 'listo';\n}\ntype Dato = Awaited<ReturnType<typeof lee>>;`,
  'programar-con-tipos/la-distribucion-sobre-uniones-y-lo-que-cambio-en-7-1': `type Lista<T> = T extends unknown ? T[] : never;\ntype A = Lista<1 | 2>; // 1[] | 2[]\ntype Junta<T> = [T] extends [unknown] ? T[] : never;\ntype B = Junta<1 | 2>; // (1 | 2)[]`,
  'programar-con-tipos/leer-tipos-y-errores-largos': `type Abre<T> = { [K in keyof T]: T[K] } & {};`,
  'programar-con-tipos/probar-tus-tipos': `type Igual<A, B> =\n  (<T>() => T extends A ? 1 : 2) extends\n  (<T>() => T extends B ? 1 : 2) ? true : false;\nconst v: Igual<Pick<{ a: 1 }, 'a'>, { a: 1 }> = true;`,
  'programar-con-tipos/tuplas-variadicas': `type Suma<T extends unknown[], X> = [...T, X];\ntype R = Suma<[1, 2], 3>; // [1, 2, 3]`,
  'pensar-en-conjuntos/el-mundo-de-los-tipos-y-el-mundo-de-los-valores': `const mesa = { patas: 4 }; // valor\ntype Mesa = typeof mesa;   // tipo`,
  'pensar-en-conjuntos/varianza-con-in-y-out': `interface Da<out T> { lee(): T }\ninterface Pide<in T> { guarda: (x: T) => void }`,
  'objetos/propiedades-de-mas': `const datos = { titulo: 'Aura', extra: 1 };\nconst libro: { titulo: string } = datos; // vale`,
  'modulos/esm-y-commonjs-juntos': `#// ESM\nimport { leer } from './leer.js';\n// CommonJS\nconst { leer } = require('./leer.cjs');`,
  'modulos/exports-en-package-json': `#"exports": {\n  ".": {\n    "types": "./dist/index.d.ts",\n    "default": "./dist/index.js"\n  }\n}`,
  'modulos/extensiones-en-los-imports': `#import { iva } from './cuentas.ts'; // Node directo\nimport { iva } from './cuentas.js'; // con tsc`,
  'modulos/modulo-o-script': `export {}; // con esto, el archivo ya es un módulo`,
  'los-tipos-especiales/errores-en-catch': `try {\n  JSON.parse('{');\n} catch (e) {\n  if (e instanceof Error) console.log(e.message);\n}`,
  'genericos/parametros-const-5-0-y-noinfer': `function fija<const T>(x: T): T {\n  return x;\n}\nconst c = fija(['a', 'b']); // readonly ['a', 'b']`,
  'genericos/relacionar-parametros-con-keyof': `function de<T, K extends keyof T>(o: T, k: K): T[K] {\n  return o[k];\n}`,
  'genericos/restricciones-con-extends': `function largo<T extends { length: number }>(x: T) {\n  return x.length;\n}`,
  'genericos/valores-por-defecto': `interface Caja<T = string> { valor: T }\nconst c: Caja = { valor: 'hola' };`,
  'funciones/parametros-opcionales-por-defecto-y-rest': `function pide(que: string, n = 1, nota?: string) {}\nfunction suma(...ns: number[]) {}`,
  'funciones/sobrecargas-y-cuando-evitarlas': `function parte(x: string): string[];\nfunction parte(x: number): number[];\nfunction parte(x: string | number) {\n  return typeof x === 'string' ? [x] : [x];\n}`,
  'disenar-con-tipos/constructores-que-guian-con-tipos': `class Consulta<Lista extends boolean = false> {\n  de(tabla: string): Consulta<true> {\n    return new Consulta<true>();\n  }\n  lanza(this: Consulta<true>) {}\n}`,
  'datos-de-afuera/el-tipo-que-miente': `const dato: unknown = JSON.parse('{}'); // sin mentir`,
  'datos-de-afuera/formularios-y-variables-de-entorno': `const datos = new FormData();\nconst correo = datos.get('correo');\nif (typeof correo === 'string') correo.trim();`,
  'datos-de-afuera/zod-y-sus-alternativas': `#const Libro = z.object({ titulo: z.string() });\ntype Libro = z.infer<typeof Libro>;\nconst r = Libro.safeParse(dato);`,
  'archivos-d-ts/escribir-tipos-para-una-libreria-sin-tipos': `#declare module 'avisos' {\n  export function avisar(texto: string): void;\n}`,
  'archivos-d-ts/fusion-de-declaraciones': `interface Ajustes { idioma: string }\ninterface Ajustes { tema: string } // se suman`,
  'archivos-d-ts/generar-los-tuyos-e-isolateddeclarations': `#"declaration": true,\n"isolatedDeclarations": true`,
  'archivos-d-ts/que-son-y-como-leerlos': `#export declare function iva(n: number): number;`,
  'archivos-d-ts/types-y-definitelytyped': `#npm i -D @types/lodash`,
  'tsconfig-a-fondo/target-y-lib': `#"target": "es2022",        // qué sintaxis sale\n"lib": ["es2022", "dom"]   // qué existe al ejecutar`,
  'migrar-y-publicar/compatibilidad-de-tipos-entre-versiones': `#"typesVersions": {\n  "<5.4": { "*": ["./antiguo/*"] }\n}`,
  'migrar-y-publicar/de-typescript-5-a-6': `#"ignoreDeprecations": "6.0" // solo mientras subes`,
  'herramientas/depurar-con-source-maps': `#"sourceMap": true\nnode --enable-source-maps dist/app.js`,
  'herramientas/ts-directo-en-node-deno-y-bun': `#node app.ts\ndeno run app.ts\nbun app.ts`,
  'rendimiento-y-typescript-en-go/compilacion-incremental': `#"incremental": true,\n"tsBuildInfoFile": "./node_modules/.cache/tsc"`,
  'rendimiento-y-typescript-en-go/comprobar-en-paralelo': `#npx tsc --checkers 8`,
  'uniones-y-estrechamiento/funciones-de-asercion-asserts': `function exige(x: unknown): asserts x {\n  if (!x) throw new Error('No se cumple');\n}`,
  'tipos-de-todos-los-dias/as-const': `const tallas = ['S', 'M', 'L'] as const;\ntype Talla = (typeof tallas)[number];\n// 'S' | 'M' | 'L'`,
  'tipos-a-partir-de-tipos/record-exclude-extract-y-nonnullable': `type Estado = 'nuevo' | 'pagado' | 'anulado';\ntype Vivo = Exclude<Estado, 'anulado'>;\nconst dias: Record<Vivo, number> = {\n  nuevo: 1,\n  pagado: 3,\n};`,
  'tipos-a-partir-de-tipos/recorrer-objetos': `const stock = { taza: 3, libro: 0 };\nfor (const [k, n] of Object.entries(stock)) {\n  console.log(k, n);\n}`,
  'tipar-el-entorno/angular-y-nestjs': `#@Component({ selector: 'app-tarjeta', template: '' })\nexport class Tarjeta {\n  titulo = input.required<string>();\n  precio = input(0);\n}`,
  'tipar-el-entorno/el-dom': `const b = document.querySelector<HTMLButtonElement>(\n  '#enviar',\n);\nif (b) b.disabled = true;`,
  'programar-con-tipos/cambiar-modificadores-y-renombrar-claves': `type Mutable<T> = { -readonly [K in keyof T]: T[K] };\ntype Con<T> = {\n  [K in keyof T & string as \`con_\${K}\`]: T[K];\n};`,
  'modulos/importar-json-css-y-texto': `#import libro from './libro.json'\n  with { type: 'json' };`,
  'migrar-y-publicar/de-typescript-6-a-7': `#"@typescript/native": "npm:typescript@^7.0.2",\n"typescript":\n  "npm:@typescript/typescript6@^6.0.2"`,
  'migrar-y-publicar/jsdoc-y-checkjs': `#// @ts-check\n/** @param {number} n */\nexport function doble(n) {\n  return n * 2;\n}`,
  'los-tipos-especiales/aserciones-as-y': `const texto = '20';\nconst n = Number(texto); // esto sí lo convierte`,
  'lo-que-typescript-agrega-a-javascript/enum-numerico-y-de-texto': `enum Luz {\n  Roja = 'roja',\n  Verde = 'verde',\n}\nconst luces = Object.values(Luz);`,
  'funciones/callbacks-y-tipado-por-contexto': `function repite(n: number, haz: (i: number) => void){\n  for (let i = 0; i < n; i++) haz(i);\n}\nrepite(3, (i) => console.log(i));`,
  'funciones/desestructurar-parametros-con-tipos': `function crea({ nombre, admin = false }: {\n  nombre: string;\n  admin?: boolean;\n}) {\n  return { nombre, admin };\n}`,
  'disenar-con-tipos/aceptar-mucho-devolver-algo-preciso': `function cuenta(xs: readonly string[]): number {\n  return xs.length;\n}`,
  'disenar-con-tipos/tipos-con-marca-branded': `declare const marca: unique symbol;\ntype Marca<T, N> = T & { readonly [marca]: N };\ntype IdUsuario = Marca<number, 'usuario'>;`,
  'clases/clases-abstractas': `abstract class Figura {\n  abstract area(): number; // hueco\n  mide() { return 'Mide ' + this.area(); }\n}`,
  'clases/implements-y-extends': `interface Suena { sonar(): string }\nclass Cancion implements Suena {\n  sonar() { return 'la, la'; }\n}`,
  'antes-de-empezar/que-es-typescript-y-que-no-es': `const pedido = { precio: 20, cantidad: 3 };\nconst total = pedido.precio * pedido.cantidad;`,
  'antes-de-empezar/que-pasa-con-los-tipos-al-ejecutar': `const p: { edad: unknown } = JSON.parse('{}');\nconst edad = Number(p.edad); // esto sí se ejecuta`,
  'el-compilador-como-herramienta/la-nueva-api': `#import { API } from 'typescript/sync';\nconst api = new API();`,
};
const VACIAS = new Set(['rendimiento-y-typescript-en-go/por-que-se-reescribio-en-go', 'rendimiento-y-typescript-en-go/que-hace-lento-a-un-tipo', 'herramientas/revisar-codigo-escrito-con-ia', 'herramientas/typescript-eslint-y-biome', 'datos-de-afuera/tipos-generados', 'el-compilador-como-herramienta/el-compilador-en-el-navegador', 'el-compilador-como-herramienta/recorre-un-arbol']);
export interface Apunte { n: number; titulo: string; url: string; ideas: string[]; dibujo?: Record<string, any>; codigo: string }
const cuerpos = new Map((await getCollection('lecciones')).map((e) => [e.id, e.body!.replace(/\r/g, '')]));
/** Lo escrito dentro de las llaves de <Esquema>, que son listas de textos */
const props = (t: string) => Object.fromEntries([...t.matchAll(/(\w+)=(?:\{((?:[^{}'"`]|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`]*`)*)\}|"([^"]*)")/g)].map(([, k, js, s]) => [k, js === undefined ? s : Function(`return (${js})`)()]));
async function apunte(l: (typeof rutas)[number]['secciones'][number]['lecciones'][number]): Promise<Apunte> {
  const t = cuerpos.get(l.id)!, res = /<Resumen>([\s\S]*?)<\/Resumen>/.exec(t)?.[1] ?? '', ideas = [...res.matchAll(/^- (.+)/gm)].map((m) => m[1].replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '$1'));
  if (ideas.length < 2) throw new Error(`Ficha: «${l.id}» no tiene ideas en su resumen`);
  const corto = [...t.matchAll(/^```\w*\n([\s\S]*?)^```/gm)].map((m) => m[1].trimEnd()).find((c) => c.split('\n').length <= 10 && c.split('\n').every((x) => x.length <= 53)), propio = CODIGO[l.id];
  if (propio && !propio.startsWith('#')) await revisa(propio, { donde: `Ficha, ${l.id}` });
  if (corto === undefined && propio === undefined && !VACIAS.has(l.id) && !l.id.startsWith('el-viaje-del-codigo/') && !l.id.startsWith('el-comprobador-por-dentro/')) throw new Error(`Ficha: a «${l.id}» le falta un código corto`);
  const e = /<Esquema slot="dibujo" ([\s\S]*?)\/>/.exec(res)?.[1];
  return { n: l.n, titulo: l.titulo, url: l.url, ideas, dibujo: e ? props(e) : undefined, codigo: (propio ?? corto ?? '').replace(/^#/, '') };
}
export const pdf = (slug: string) => `/fichas/domina-ts-${slug}.pdf`;
/** La sección 0 cuenta la historia: no hay nada que consultar después, y no tiene ficha. */
export const fichas = await Promise.all(rutas.flatMap((r, k) => r.secciones.filter((s) => s.n > 0).map(async (s) => ({ k, ruta: r, seccion: s, llano: liso(s.titulo), apuntes: await Promise.all(s.lecciones.filter((l) => !l.reto).map(apunte)) }))));
