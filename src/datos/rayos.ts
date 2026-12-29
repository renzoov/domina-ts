// Rayos TS: ejemplos para empezar, opciones del compilador y tipos resueltos paso a paso.
// Todo se comprueba al construir la página: los errores de cada ejemplo y que cada paso sea el mismo tipo que el final.
import type { Opciones } from '../motor/nucleo';
export interface Ejemplo { t: string; /** Qué mirar */ dice: string; codigo: string; espera?: number[]; o?: Opciones; /** Pestaña que se abre */ ve: Vista; l: string }
export type Vista = 'errores' | 'tipos' | 'arbol' | 'js' | 'dts' | 'resultado';
export const ejemplos: Ejemplo[] = [
  { t: 'Una lista con huecos', ve: 'tipos', dice: 'Mira el tipo de `conLunas`: `filter` ha entendido la comprobación y ya no hay huecos.', l: 'uniones-y-estrechamiento/guardas-propias-y-guardas-inferidas', codigo: `interface Planeta {
  nombre: string;
  lunas?: number;
}
const planetas: Planeta[] = [
  { nombre: 'Marte', lunas: 2 },
  { nombre: 'Venus' },
];

const lunas = planetas.map((p) => p.lunas);
const conLunas = lunas.filter((n) => n !== undefined);

console.log(conLunas.map((n) => n * 2));` },
  { t: 'Un caso olvidado', ve: 'errores', espera: [2322], dice: 'Falta un estado en el `switch`. El error lo da `never`, al final. Añade el caso y desaparece.', l: 'uniones-y-estrechamiento/exhaustividad-con-never', codigo: `type Vuelo =
  | { estado: 'en espera' }
  | { estado: 'volando'; km: number }
  | { estado: 'aterrizado'; hora: string };

function cuenta(v: Vuelo): string {
  switch (v.estado) {
    case 'en espera':
      return 'Aún no sale';
    case 'volando':
      return \`Lleva \${v.km} km\`;
    default: {
      const nadie: never = v;
      return nadie;
    }
  }
}

console.log(cuenta({ estado: 'volando', km: 120 }));` },
  { t: 'Tipos por dentro', ve: 'tipos', dice: 'Los tipos de utilidad, abiertos: qué objeto queda después de cada uno.', l: 'tipos-a-partir-de-tipos/partial-required-readonly-pick-y-omit', codigo: `interface Libro {
  id: number;
  titulo: string;
  autor: string;
  nota?: string;
}

type Nuevo = Omit<Libro, 'id'>;
type Cambios = Partial<Nuevo>;
type Ficha = Pick<Libro, 'titulo' | 'autor'> & { leido: boolean };
type Lectores = {
  [K in keyof Libro as \`leer\${Capitalize<K>}\`]: () => Libro[K];
};

const cambio: Cambios = { nota: 'Prestado a Ana' };
console.log(Object.keys(cambio));` },
  { t: 'Lo que se borra', ve: 'js', dice: 'Casi todo desaparece en el JavaScript. El `enum` no: se convierte en código.', l: 'lo-que-typescript-agrega-a-javascript/sintaxis-borrable-y-erasablesyntaxonly', codigo: `enum Rol {
  Lector = 'lector',
  Editor = 'editor',
}
interface Persona {
  nombre: string;
  rol: Rol;
}
type Saludo = \`Hola, \${string}\`;

const saluda = (p: Persona): Saludo => \`Hola, \${p.nombre}\`;
const ana = { nombre: 'Ana', rol: Rol.Editor } satisfies Persona;

console.log(saluda(ana));` },
  { t: 'Lo que se publica', ve: 'dts', dice: 'En el `.d.ts` solo está lo que exportas, sin el cuerpo de las funciones.', l: 'archivos-d-ts/generar-los-tuyos-e-isolateddeclarations', codigo: `const IVA = 0.21;

export interface Linea {
  precio: number;
  cantidad: number;
}

/** Suma las líneas, con el IVA incluido. */
export function total(lineas: Linea[]) {
  return lineas.reduce((s, l) => s + l.precio * l.cantidad, 0) * (1 + IVA);
}

export const vacia = { lineas: [] as Linea[], creada: new Date() };` },
  { t: 'El árbol', ve: 'arbol', dice: 'Así queda tu texto después de leerlo. Toca una rama y verás qué trozo de código es.', l: 'el-viaje-del-codigo/escaner-y-parser', codigo: `const doble = (n: number) => n * 2;

if (doble(4) > 5) {
  console.log('Más de cinco');
}` },
  { t: 'Leer fuera de la lista', ve: 'errores', espera: [2532], o: { noUncheckedIndexedAccess: true }, dice: 'Con `noUncheckedIndexedAccess` encendida. Apágala en Opciones: el error se va y el fallo se queda.', l: 'tsconfig-a-fondo/mas-alla-de-strict', codigo: `const nombres = ['Ana', 'Luis'];

const tercero = nombres[2].toUpperCase();
console.log(tercero);` },
  { t: 'Un genérico que aprende', ve: 'tipos', dice: 'Toca `agrupa` en la última línea: ahí ves con qué tipos se ha rellenado.', l: 'genericos/funciones-genericas-e-inferencia', codigo: `function agrupa<T, K extends PropertyKey>(lista: T[], clave: (x: T) => K) {
  const grupos = {} as Record<K, T[]>;
  for (const x of lista) {
    (grupos[clave(x)] ??= []).push(x);
  }
  return grupos;
}

const notas = [4, 7, 9, 3];
const listas = agrupa(notas, (n) => (n >= 5 ? 'aprobado' : 'suspenso'));

console.log(listas.aprobado);` },
];
/** Interruptores: su nombre, si viene encendido y qué hace */
export const opciones: { k: string; de: boolean; dice: string }[] = [
  { k: 'strict', de: true, dice: 'Enciende de golpe todas las comprobaciones estrictas.' },
  { k: 'noImplicitAny', de: true, dice: 'Avisa si algo se queda en `any` sin que lo pidas.' },
  { k: 'strictNullChecks', de: true, dice: '`null` y `undefined` dejan de caber en cualquier sitio.' },
  { k: 'strictPropertyInitialization', de: true, dice: 'Cada propiedad de una clase necesita su valor.' },
  { k: 'useUnknownInCatchVariables', de: true, dice: 'Lo que llega a `catch` es `unknown`.' },
  { k: 'noUncheckedIndexedAccess', de: false, dice: 'Leer `lista[0]` puede dar `undefined`.' },
  { k: 'exactOptionalPropertyTypes', de: false, dice: 'Opcional es que puede faltar, no que valga `undefined`.' },
  { k: 'noImplicitReturns', de: false, dice: 'Todos los caminos de una función devuelven algo.' },
  { k: 'noFallthroughCasesInSwitch', de: false, dice: 'Un `case` no puede caer en el siguiente.' },
  { k: 'noImplicitOverride', de: false, dice: 'Para cambiar un método heredado hay que escribir `override`.' },
  { k: 'noPropertyAccessFromIndexSignature', de: false, dice: 'Las claves dinámicas se leen con corchetes.' },
  { k: 'noUnusedLocals', de: false, dice: 'Señala las variables que no usas.' },
  { k: 'noUnusedParameters', de: false, dice: 'Señala los parámetros que no usas.' },
  { k: 'erasableSyntaxOnly', de: false, dice: 'Prohíbe lo que no se borra sin más, como `enum`.' },
  { k: 'isolatedDeclarations', de: false, dice: 'Lo que exportas lleva su tipo escrito.' },
  { k: 'experimentalDecorators', de: false, dice: 'Usa los decoradores antiguos, los de Angular y NestJS.' },
];
/** Un tipo que se resuelve paso a paso. `define` lo declara, `pasos[0].x` es el uso y el último, el resultado. */
export interface Resuelto { t: string; define: string; /** Tipos de apoyo que no se enseñan */ pasos: { x: string; dice: string }[]; l: string }
export const resueltos: Resuelto[] = [
  { t: 'Condicional', l: 'programar-con-tipos/la-distribucion-sobre-uniones-y-lo-que-cambio-en-7-1', define: `type SoloTexto<T> = T extends string ? T : never;`, pasos: [
    { x: `SoloTexto<'a' | 'b' | 7>`, dice: 'Le pasas una unión de tres opciones.' },
    { x: `SoloTexto<'a'> | SoloTexto<'b'> | SoloTexto<7>`, dice: 'Como `T` está sola delante de `extends`, la unión se reparte: una pregunta por opción.' },
    { x: `('a' extends string ? 'a' : never) | ('b' extends string ? 'b' : never) | (7 extends string ? 7 : never)`, dice: 'Cada opción ocupa el lugar de `T`.' },
    { x: `'a' | 'b' | never`, dice: "`'a'` y `'b'` son textos y se quedan. El `7` no lo es: sale `never`." },
    { x: `'a' | 'b'`, dice: '`never` no tiene ningún valor. En una unión, desaparece.' } ] },
  { t: 'infer', l: 'programar-con-tipos/infer', define: `type Elemento<T> = T extends (infer E)[] ? E : T;`, pasos: [
    { x: `Elemento<Date[]>`, dice: 'Quieres saber qué hay dentro de esa lista.' },
    { x: `Date[] extends (infer E)[] ? E : Date[]`, dice: '`Date[]` ocupa el lugar de `T`. Falta saber qué es `E`.' },
    { x: `Date`, dice: 'Para que encaje con `Date[]`, `E` tiene que ser `Date`. Es la respuesta.' } ] },
  { t: 'Mapeado', l: 'programar-con-tipos/tipos-mapeados', define: `type Opcional<T> = { [K in keyof T]?: T[K] };\ntype Libro = { titulo: string; paginas: number };`, pasos: [
    { x: `Opcional<Libro>`, dice: 'Un tipo mapeado recorre las claves, como un bucle.' },
    { x: `{ [K in 'titulo' | 'paginas']?: Libro[K] }`, dice: '`keyof Libro` son sus dos claves.' },
    { x: `{ titulo?: Libro['titulo']; paginas?: Libro['paginas'] }`, dice: 'Una vuelta por cada clave. El `?` se añade en todas.' },
    { x: `{ titulo?: string; paginas?: number }`, dice: 'Se busca el tipo de cada una. Es lo mismo que hace `Partial`.' } ] },
  { t: 'Pick y keyof', l: 'tipos-a-partir-de-tipos/partial-required-readonly-pick-y-omit', define: `type Toma<T, K extends keyof T> = { [P in K]: T[P] };\ntype Libro = { titulo: string; paginas: number; leido: boolean };`, pasos: [
    { x: `Toma<Libro, 'titulo' | 'leido'>`, dice: 'Pides dos de las tres claves. `K extends keyof T` impide pedir una que no exista.' },
    { x: `{ [P in 'titulo' | 'leido']: Libro[P] }`, dice: 'El bucle solo pasa por las claves que diste.' },
    { x: `{ titulo: Libro['titulo']; leido: Libro['leido'] }`, dice: 'Dos vueltas.' },
    { x: `{ titulo: string; leido: boolean }`, dice: 'El resultado: un objeto con menos cosas.' } ] },
  { t: 'Plantilla', l: 'programar-con-tipos/plantillas-de-literales', define: `type Aviso<T extends string> = \`al\${Capitalize<T>}\`;`, pasos: [
    { x: `Aviso<'abrir' | 'cerrar'>`, dice: 'Una plantilla de texto, pero con tipos.' },
    { x: `\`al\${Capitalize<'abrir'>}\` | \`al\${Capitalize<'cerrar'>}\``, dice: 'Con una unión, sale un texto por cada opción.' },
    { x: `\`al\${'Abrir'}\` | \`al\${'Cerrar'}\``, dice: '`Capitalize` pone la primera letra en mayúscula.' },
    { x: `'alAbrir' | 'alCerrar'`, dice: 'Se juntan los trozos.' } ] },
  { t: 'Recursivo', l: 'programar-con-tipos/tipos-recursivos-y-sus-limites', define: `type Hondo<T> = T extends (infer E)[] ? Hondo<E> : T;`, pasos: [
    { x: `Hondo<number[][]>`, dice: 'Una lista de listas. El tipo se llama a sí mismo.' },
    { x: `Hondo<number[]>`, dice: '`number[][]` es una lista. Se quita una capa y se vuelve a preguntar.' },
    { x: `Hondo<number>`, dice: '`number[]` también lo es. Otra capa menos.' },
    { x: `number`, dice: '`number` no es una lista. Aquí se para.' } ] },
];
