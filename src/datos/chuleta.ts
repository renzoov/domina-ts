// La chuleta: lo que se olvida y se busca. Cada trozo pasa por el compilador al construir la página.
import type { Opciones } from '../motor/nucleo';
export interface Nota { /** Qué quieres hacer */ t: string; c: string; /** Código que hace falta para comprobarlo y no se enseña */ antes?: string; espera?: number[]; o?: Opciones; l: string }
export const chuleta: { t: string; notas: Nota[] }[] = [
  { t: 'Lo básico', notas: [
    { t: 'Una variable', c: `let edad: number = 30;\nlet nombre = 'Ana'; // string, sin escribirlo`, l: 'tipos-de-todos-los-dias/anotar-o-dejar-que-infiera' },
    { t: 'Una lista', c: `const notas: number[] = [7, 9];\nconst fija: readonly string[] = ['a', 'b'];`, l: 'tipos-de-todos-los-dias/arrays-y-readonly' },
    { t: 'Una tupla', c: `type Punto = [x: number, y: number];\nconst p: Punto = [3, 4];`, l: 'tipos-de-todos-los-dias/tuplas-con-nombres-y-elementos-opcionales' },
    { t: 'Solo unos valores', c: `type Talla = 'S' | 'M' | 'L';`, l: 'tipos-de-todos-los-dias/tipos-literales' },
    { t: 'Lista de valores que también es tipo', c: `const TALLAS = ['S', 'M', 'L'] as const;\ntype Talla = (typeof TALLAS)[number];`, l: 'tipos-de-todos-los-dias/as-const' },
  ] },
  { t: 'Objetos', notas: [
    { t: 'Describir un objeto', c: `interface Libro {\n  readonly id: number;\n  titulo: string;\n  nota?: string; // puede faltar\n}`, l: 'objetos/describir-un-objeto' },
    { t: 'Añadir a otro', antes: `interface Libro { titulo: string }`, c: `interface Novela extends Libro {\n  capitulos: number;\n}\ntype Prestado = Libro & { hasta: Date };`, l: 'objetos/extender-e-intersecar' },
    { t: 'Claves que no conoces', c: `const precios: Record<string, number> = {};\nprecios['pan'] = 1.2;`, l: 'objetos/claves-dinamicas' },
    { t: 'Una clave por cada opción', c: `type Rol = 'lector' | 'editor';\nconst permisos: Record<Rol, boolean> = {\n  lector: false,\n  editor: true,\n};`, l: 'tipos-a-partir-de-tipos/record-exclude-extract-y-nonnullable' },
    { t: 'Comprobar sin perder detalle', c: `const colores = {\n  fondo: '#080c26',\n  texto: '#fff',\n} satisfies Record<string, string>;\ncolores.fondo; // sugiere las claves`, l: 'los-tipos-especiales/satisfies' },
  ] },
  { t: 'Funciones', notas: [
    { t: 'Parámetros y retorno', c: `function total(precio: number, iva = 0.21): number {\n  return precio * (1 + iva);\n}`, l: 'funciones/parametros-opcionales-por-defecto-y-rest' },
    { t: 'Tipar una función entera', c: `type Compara = (a: number, b: number) => number;\nconst menor: Compara = (a, b) => a - b;`, l: 'funciones/tipar-la-funcion-entera' },
    { t: 'Desestructurar', c: `function saluda({ nombre, edad = 0 }: { nombre: string; edad?: number }) {\n  return \`\${nombre}, \${edad}\`;\n}`, l: 'funciones/desestructurar-parametros-con-tipos' },
    { t: 'Los que quieras', c: `function suma(...ns: number[]) {\n  return ns.reduce((a, b) => a + b, 0);\n}`, l: 'funciones/parametros-opcionales-por-defecto-y-rest' },
    { t: 'Asíncrona', c: `async function lee(url: string): Promise<unknown> {\n  const r = await fetch(url);\n  return r.json();\n}`, l: 'tipar-el-entorno/promesas-y-async' },
  ] },
  { t: 'Estrechar', notas: [
    { t: 'Por el tipo', c: `function ver(x: string | number | Date) {\n  if (typeof x === 'string') return x.trim();\n  if (x instanceof Date) return x.getFullYear();\n  return x.toFixed(2);\n}`, l: 'uniones-y-estrechamiento/estrechar-con-typeof-in-instanceof-e-igualdad' },
    { t: 'Por una propiedad', c: `type Forma =\n  | { tipo: 'circulo'; radio: number }\n  | { tipo: 'cuadrado'; lado: number };\n\nconst area = (f: Forma) =>\n  f.tipo === 'circulo' ? Math.PI * f.radio ** 2 : f.lado ** 2;`, l: 'uniones-y-estrechamiento/uniones-discriminadas' },
    { t: 'Que no falte ningún caso', c: `function nunca(x: never): never {\n  throw new Error(\`Falta \${JSON.stringify(x)}\`);\n}`, l: 'uniones-y-estrechamiento/exhaustividad-con-never' },
    { t: 'Tu propia guarda', c: `const esTexto = (x: unknown): x is string =>\n  typeof x === 'string';`, l: 'uniones-y-estrechamiento/guardas-propias-y-guardas-inferidas' },
    { t: 'O es así, o falla', c: `function exige(x: unknown): asserts x {\n  if (!x) throw new Error('Falta un dato');\n}`, l: 'uniones-y-estrechamiento/funciones-de-asercion-asserts' },
    { t: 'Quitar los vacíos de una lista', c: `const xs = [1, null, 3];\nconst ns = xs.filter((x) => x !== null); // number[]`, l: 'uniones-y-estrechamiento/guardas-propias-y-guardas-inferidas' },
  ] },
  { t: 'null y undefined', notas: [
    { t: 'Leer sin romper', antes: `declare const casa: { patio?: { arbol?: string } };`, c: `const arbol = casa.patio?.arbol ?? 'ninguno';`, l: 'uniones-y-estrechamiento/null-undefined-y-strictnullchecks' },
    { t: 'Un valor si está vacío', c: `let turno: number | undefined;\nturno ??= 1;`, l: 'uniones-y-estrechamiento/la-trampa-de-la-veracidad-0-y' },
    { t: 'Quitarlos de un tipo', c: `type Dato = string | null | undefined;\ntype Seguro = NonNullable<Dato>; // string`, l: 'tipos-a-partir-de-tipos/record-exclude-extract-y-nonnullable' },
  ] },
  { t: 'Genéricos', notas: [
    { t: 'Recordar el tipo', c: `function primero<T>(lista: readonly T[]): T | undefined {\n  return lista[0];\n}`, l: 'genericos/funciones-genericas-e-inferencia' },
    { t: 'Pedirle algo al tipo', c: `function masLargo<T extends { length: number }>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;\n}`, l: 'genericos/restricciones-con-extends' },
    { t: 'Una clave de ese objeto', c: `function lee<T, K extends keyof T>(obj: T, clave: K): T[K] {\n  return obj[clave];\n}`, l: 'genericos/relacionar-parametros-con-keyof' },
    { t: 'Con un valor por defecto', c: `interface Respuesta<T = unknown> {\n  ok: boolean;\n  datos: T;\n}`, l: 'genericos/valores-por-defecto' },
    { t: 'Conservar los literales', c: `function ruta<const T extends readonly string[]>(t: T): T {\n  return t;\n}\nconst r = ruta(['a', 'b']); // readonly ['a', 'b']`, l: 'genericos/parametros-const-5-0-y-noinfer' },
  ] },
  { t: 'Un tipo a partir de otro', notas: [
    { t: 'Sus claves y sus valores', antes: `interface Libro { titulo: string; paginas: number }`, c: `type Clave = keyof Libro; // 'titulo' | 'paginas'\ntype Valor = Libro[keyof Libro]; // string | number`, l: 'tipos-a-partir-de-tipos/keyof' },
    { t: 'De un valor que ya existe', c: `const config = { puerto: 80, host: 'local' };\ntype Config = typeof config;`, l: 'tipos-a-partir-de-tipos/typeof' },
    { t: 'Elegir y quitar propiedades', antes: `interface Libro { id: number; titulo: string; paginas: number }`, c: `type Portada = Pick<Libro, 'titulo'>;\ntype Nuevo = Omit<Libro, 'id'>;\ntype Cambios = Partial<Nuevo>;`, l: 'tipos-a-partir-de-tipos/partial-required-readonly-pick-y-omit' },
    { t: 'Quitar opciones de una unión', c: `type Tecla = 'a' | 'b' | 'Escape';\ntype Letra = Exclude<Tecla, 'Escape'>;`, l: 'tipos-a-partir-de-tipos/record-exclude-extract-y-nonnullable' },
    { t: 'De una función', c: `async function busca(id: number) {\n  return { id, titulo: 'Aura' };\n}\ntype Libro = Awaited<ReturnType<typeof busca>>;\ntype Entrada = Parameters<typeof busca>; // [id: number]`, l: 'tipos-a-partir-de-tipos/returntype-parameters-y-awaited' },
    { t: 'Recorrer un objeto con sus claves', antes: `const precios = { pan: 1, leche: 2 };`, c: `for (const k of Object.keys(precios) as (keyof typeof precios)[]) {\n  precios[k] += 1;\n}`, l: 'tipos-a-partir-de-tipos/recorrer-objetos' },
  ] },
  { t: 'Programar con tipos', notas: [
    { t: 'Condicional', c: `type SiLista<T> = T extends readonly unknown[] ? true : false;`, l: 'programar-con-tipos/tipos-condicionales' },
    { t: 'Sacar una pieza', c: `type Elemento<T> = T extends readonly (infer E)[] ? E : never;`, l: 'programar-con-tipos/infer' },
    { t: 'Recorrer las claves', c: `type Mutable<T> = { -readonly [K in keyof T]: T[K] };`, l: 'programar-con-tipos/cambiar-modificadores-y-renombrar-claves' },
    { t: 'Cambiar el nombre de las claves', c: `type Lectores<T> = {\n  [K in keyof T & string as \`leer\${Capitalize<K>}\`]: () => T[K];\n};`, l: 'programar-con-tipos/cambiar-modificadores-y-renombrar-claves' },
    { t: 'Que la unión no se reparta', c: `type EsNunca<T> = [T] extends [never] ? true : false;`, l: 'programar-con-tipos/la-distribucion-sobre-uniones-y-lo-que-cambio-en-7-1' },
  ] },
  { t: 'Clases', notas: [
    { t: 'Una clase', c: `class Cuenta {\n  #saldo = 0; // privado de verdad\n  constructor(readonly titular: string) {}\n  get saldo() {\n    return this.#saldo;\n  }\n}`, l: 'clases/private-de-typescript-frente-a-de-javascript' },
    { t: 'Cumplir un contrato', c: `interface Guardable {\n  guarda(): void;\n}\nclass Nota implements Guardable {\n  guarda() {}\n}`, l: 'clases/implements-y-extends' },
    { t: 'Cambiar un método heredado', c: `class Base {\n  saluda() { return 'Hola'; }\n}\nclass Otra extends Base {\n  override saluda() { return 'Buenas'; }\n}`, l: 'clases/override-accesores-y-static' },
  ] },
  { t: 'En el navegador', notas: [
    { t: 'Buscar un elemento', c: `const campo = document.querySelector<HTMLInputElement>('#correo');\ncampo?.focus();`, l: 'tipar-el-entorno/el-dom' },
    { t: 'Un evento', c: `document.addEventListener('keydown', (e) => {\n  if (e.key === 'Escape') console.log('Fuera');\n});\nconst alPulsar = (e: MouseEvent) => e.clientX;`, l: 'tipar-el-entorno/eventos' },
    { t: 'Un formulario', antes: `declare const formulario: HTMLFormElement;`, c: `const datos = new FormData(formulario);\nconst correo = datos.get('correo');\nif (typeof correo === 'string') correo.trim();`, l: 'datos-de-afuera/formularios-y-variables-de-entorno' },
  ] },
  { t: 'Datos y errores', notas: [
    { t: 'Un JSON que no conoces', antes: `declare const texto: string;\ndeclare function esLibro(x: unknown): x is { titulo: string };`, c: `const dato: unknown = JSON.parse(texto);\nif (esLibro(dato)) dato.titulo;`, l: 'datos-de-afuera/el-tipo-que-miente' },
    { t: 'Lo que llega a catch', c: `try {\n  JSON.parse('{');\n} catch (e) {\n  const texto = e instanceof Error ? e.message : String(e);\n}`, l: 'los-tipos-especiales/errores-en-catch' },
    { t: 'Salió bien o salió mal', c: `type Resultado<T> =\n  | { ok: true; valor: T }\n  | { ok: false; error: string };`, l: 'disenar-con-tipos/errores-como-valores' },
    { t: 'Dos ids que no se mezclan', c: `type IdLibro = string & { readonly marca: 'libro' };\nconst id = 'a1' as IdLibro;`, l: 'disenar-con-tipos/tipos-con-marca-branded' },
  ] },
  { t: 'Módulos y avisos', notas: [
    { t: 'Importar solo el tipo', antes: '', c: `import type { Libro } from './libro.ts';\nimport { guarda, type Opciones } from './guarda.ts';`, espera: [2307, 2307], l: 'modulos/import-type-y-verbatimmodulesyntax' },
    { t: 'Una variable global tuya', c: `declare global {\n  interface Window { version: string }\n}\nwindow.version = '1.0';`, l: 'archivos-d-ts/declare-y-los-globales' },
    { t: 'Un error que sabes que sale', c: `// @ts-expect-error: probamos un dato malo\nconst n: number = 'doce';`, l: 'los-tipos-especiales/ts-expect-error-y-ts-ignore' },
  ] },
];
/** Órdenes de la terminal */
export const ordenes: [string, string][] = [
  ['npx tsc --init', 'Crea un `tsconfig.json`'],
  ['npx tsc --noEmit', 'Revisa el proyecto sin crear archivos'],
  ['npx tsc --watch', 'Revisa otra vez cada vez que guardas'],
  ['npx tsc --build', 'Construye varios proyectos en orden'],
  ['npx tsc --showConfig', 'Enseña la configuración que queda al final'],
  ['npx tsc --explainFiles', 'Dice por qué entra cada archivo'],
  ['npx tsc --extendedDiagnostics', 'Dice en qué se va el tiempo'],
];
