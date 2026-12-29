// ¿Cuál uso?: decisiones habituales. Unas preguntas de sí o no llevan a una respuesta; todas están a la vista.
import type { Opciones } from '../motor/nucleo';
/** La respuesta de una rama: otra pregunta, o el número de una de las salidas */
export type Rama = { p: string; si: Rama; no: Rama } | number;
export interface Salida { v: string; dice: string; codigo: string; /** Errores que enseña a propósito */ espera?: number[]; o?: Opciones; l: string }
export interface Decision { id: string; t: string; dice: string; rama: Rama; salidas: Salida[] }
export const decisiones: Decision[] = [
  { id: 'interface-o-type', t: '¿`interface` o `type`?', dice: 'Para un objeto sirven las dos. Elige una para tu equipo y cambia solo cuando haga falta.',
    rama: { p: '¿Es una unión, una tupla, una función o un tipo calculado a partir de otro?', si: 1, no: { p: '¿Es un objeto que otros van a extender o ampliar?', si: 0, no: 2 } },
    salidas: [
      { v: '`interface`', dice: 'Se extiende con `extends`, que avisa si algo choca, y se puede ampliar desde otro archivo. Es lo normal en una librería.', codigo: `interface Libro {\n  titulo: string;\n}\ninterface Novela extends Libro {\n  capitulos: number;\n}`, l: 'objetos/interface-y-type' },
      { v: '`type`', dice: 'Es la única que puede nombrar una unión o el resultado de una operación.', codigo: `type Estado = 'libre' | 'prestado';\ntype Par = [number, number];\ntype Claves = keyof { titulo: string; paginas: number };`, l: 'tipos-de-todos-los-dias/alias-de-tipos' },
      { v: 'La que ya use tu proyecto', dice: 'Para un objeto suelto no hay diferencia que notes. Vale más que todo el código se parezca.', codigo: `type Punto = { x: number; y: number };\ninterface OtroPunto { x: number; y: number }\n\nconst p: Punto = { x: 1, y: 2 };\nconst o: OtroPunto = p;`, l: 'objetos/interface-y-type' },
    ] },
  { id: 'enum-o-union', t: '¿`enum`, unión de textos u objeto `as const`?', dice: 'Una lista cerrada de valores: estados, roles, colores.',
    rama: { p: '¿Necesitas la lista al ejecutar, para recorrerla o validar con ella?', si: 1, no: { p: '¿El código ya usa `enum` por todas partes?', si: 2, no: 0 } },
    salidas: [
      { v: 'Unión de textos', dice: 'Lo más sencillo: se escribe el texto, el editor lo sugiere y no deja nada en el JavaScript.', codigo: `type Rol = 'lector' | 'editor';\n\nfunction entra(rol: Rol) {\n  return rol === 'editor';\n}\nentra('editor');`, l: 'uniones-y-estrechamiento/uniones' },
      { v: 'Lista u objeto `as const`', dice: 'Una sola fuente: de los valores sale el tipo. La lista existe al ejecutar y se puede recorrer.', codigo: `const ROLES = ['lector', 'editor'] as const;\ntype Rol = (typeof ROLES)[number];\n\nconst esRol = (x: string): x is Rol =>\n  ROLES.some((r) => r === x);`, l: 'lo-que-typescript-agrega-a-javascript/objetos-as-const-como-alternativa' },
      { v: '`enum`, de texto', dice: 'Si ya está en el proyecto, sigue igual y usa los de texto, que se leen mejor al depurar. No funciona con `erasableSyntaxOnly`.', codigo: `enum Rol {\n  Lector = 'lector',\n  Editor = 'editor',\n}\nconst mio: Rol = Rol.Editor;`, l: 'lo-que-typescript-agrega-a-javascript/enum-numerico-y-de-texto' },
    ] },
  { id: 'any-unknown-never', t: '¿`any`, `unknown` o un genérico?', dice: 'No sabes qué tipo va a llegar.',
    rama: { p: '¿Lo que devuelves depende del tipo de lo que entra?', si: 1, no: { p: '¿Estás migrando código antiguo y no puedes arreglarlo hoy?', si: 2, no: 0 } },
    salidas: [
      { v: '`unknown`', dice: 'Admite cualquier cosa, pero obliga a comprobar antes de usarla.', codigo: `function largo(x: unknown): number {\n  return typeof x === 'string' ? x.length : 0;\n}`, l: 'los-tipos-especiales/unknown' },
      { v: 'Un genérico', dice: 'Recuerda el tipo que entra y lo usa en lo que sale.', codigo: `function primero<T>(lista: readonly T[]): T | undefined {\n  return lista[0];\n}\nconst n = primero([8, 9]);`, l: 'genericos/por-que-existen' },
      { v: '`any`, con fecha de caducidad', dice: 'Apaga las comprobaciones y se contagia. Déjalo escrito y con una nota, para volver a por él.', codigo: `// PENDIENTE: describir la respuesta del servidor antiguo\nfunction viejo(datos: any) {\n  return datos.lista[0].nombre;\n}`, l: 'los-tipos-especiales/any' },
    ] },
  { id: 'anotar-satisfies-as', t: '¿Anotar, `satisfies` o `as`?', dice: 'Quieres decir de qué tipo es un valor.',
    rama: { p: '¿Sabes algo que TypeScript no tiene forma de comprobar?', si: 2, no: { p: '¿Quieres comprobarlo sin perder el detalle de lo que escribiste?', si: 1, no: 0 } },
    salidas: [
      { v: 'Anotar, con `:`', dice: 'Lo de siempre: la variable **es** de ese tipo, y podrá recibir cualquier valor que quepa.', codigo: `type Color = string | number[];\n\nlet fondo: Color = 'azul';\nfondo = [0, 0, 255];`, l: 'tipos-de-todos-los-dias/anotar-o-dejar-que-infiera' },
      { v: '`satisfies`', dice: 'Comprueba que cumple, y conserva el tipo exacto. Ideal para configuraciones.', codigo: `type Color = string | number[];\n\nconst tema = {\n  fondo: 'azul',\n  borde: [0, 0, 255],\n} satisfies Record<string, Color>;\ntema.fondo.toUpperCase();`, l: 'los-tipos-especiales/satisfies' },
      { v: '`as`', dice: 'No comprueba nada: es una promesa tuya. Si puedes escribir un `if`, es mejor.', codigo: `const lienzo = document.querySelector('#mapa') as HTMLCanvasElement;\nlienzo.getContext('2d');`, l: 'los-tipos-especiales/aserciones-as-y' },
    ] },
  { id: 'opcional-o-undefined', t: '¿`?`, `| undefined` o `| null`?', dice: 'Un dato que a veces no está.',
    rama: { p: '¿Quieres que quien crea el objeto tenga que decidirlo siempre?', si: { p: '¿El valor viene de una base de datos o de un JSON que ya usa `null`?', si: 2, no: 1 }, no: 0 },
    salidas: [
      { v: 'Opcional, con `?`', dice: 'La propiedad puede no estar escrita. Lo normal en opciones y ajustes.', codigo: `interface Opciones { ancho?: number }\nconst o: Opciones = {};`, l: 'objetos/opcional-no-es-lo-mismo-que-undefined-exactoptionalpropertytypes' },
      { v: '`| undefined`', dice: 'Hay que escribirla, aunque sea para decir que no hay. Evita olvidos cuando se añade una propiedad nueva.', codigo: `interface Pedido { cupon: string | undefined }\nconst p: Pedido = { cupon: undefined };`, l: 'objetos/opcional-no-es-lo-mismo-que-undefined-exactoptionalpropertytypes' },
      { v: '`| null`', dice: 'Un «no hay» a propósito. `null` se guarda en JSON; `undefined` desaparece.', codigo: `interface Ficha { baja: string | null }\nconst f: Ficha = { baja: null };\nJSON.stringify(f);`, l: 'uniones-y-estrechamiento/null-undefined-y-strictnullchecks' },
    ] },
  { id: 'opcionales-o-union', t: '¿Un tipo con opcionales o una unión?', dice: 'Un objeto que cambia de forma según el caso.',
    rama: { p: '¿Hay propiedades que solo tienen sentido juntas, o en un estado concreto?', si: 1, no: 0 },
    salidas: [
      { v: 'Un tipo con opcionales', dice: 'Cada dato puede faltar por su cuenta, sin relación con los demás.', codigo: `interface Perfil {\n  nombre: string;\n  web?: string;\n  ciudad?: string;\n}`, l: 'objetos/describir-un-objeto' },
      { v: 'Unión discriminada', dice: 'Un caso por estado, con una etiqueta en común. Lo imposible no se puede escribir.', codigo: `type Carga =\n  | { estado: 'cargando' }\n  | { estado: 'listo'; datos: string[] }\n  | { estado: 'error'; motivo: string };\n\nconst ver = (c: Carga) => (c.estado === 'listo' ? c.datos.length : 0);`, l: 'disenar-con-tipos/uniones-en-lugar-de-muchos-opcionales' },
    ] },
  { id: 'union-sobrecarga-generico', t: '¿Unión, sobrecargas o genérico?', dice: 'Una función que acepta varios tipos.',
    rama: { p: '¿Devuelve siempre lo mismo, llegue lo que llegue?', si: 0, no: { p: '¿Lo que devuelve es del mismo tipo que entra, o lo contiene?', si: 1, no: 2 } },
    salidas: [
      { v: 'Unión en el parámetro', dice: 'Una sola firma. Es la que mejor se entiende y la que mejores errores da.', codigo: `function largo(x: string | string[]): number {\n  return x.length;\n}`, l: 'uniones-y-estrechamiento/uniones' },
      { v: 'Genérico', dice: 'El tipo viaja de la entrada a la salida.', codigo: `function envuelve<T>(valor: T) {\n  return { valor };\n}\nconst caja = envuelve('hola');`, l: 'genericos/funciones-genericas-e-inferencia' },
      { v: 'Sobrecargas', dice: 'Unos pocos casos con resultados distintos. De la más concreta a la más general.', codigo: `function lee(id: number): string;\nfunction lee(ids: number[]): string[];\nfunction lee(x: number | number[]) {\n  return Array.isArray(x) ? x.map(String) : String(x);\n}\nconst uno = lee(1);`, l: 'funciones/sobrecargas-y-cuando-evitarlas' },
    ] },
  { id: 'readonly-o-as-const', t: '¿`const`, `readonly` o `as const`?', dice: 'Algo que no debe cambiar.',
    rama: { p: '¿Quieres proteger lo que hay dentro, y no solo el nombre de la variable?', si: { p: '¿Es un valor fijo, escrito ahí mismo?', si: 2, no: 1 }, no: 0 },
    salidas: [
      { v: '`const`', dice: 'La variable no apunta a otra cosa. Lo de dentro sí puede cambiar.', codigo: `const notas = [7, 9];\nnotas.push(10);`, l: 'tipos-de-todos-los-dias/tipos-literales' },
      { v: '`readonly`', dice: 'Una promesa en un tipo: aquí no se escribe. Ponlo en los parámetros que solo lees.', codigo: `function media(notas: readonly number[]) {\n  return notas.reduce((a, b) => a + b, 0) / notas.length;\n}`, l: 'tipos-de-todos-los-dias/arrays-y-readonly' },
      { v: '`as const`', dice: 'Todo de solo lectura, hasta el fondo, y con los valores exactos como tipo.', codigo: `const RUTAS = { inicio: '/', ayuda: '/ayuda' } as const;\ntype Ruta = (typeof RUTAS)[keyof typeof RUTAS];\nconst r: Ruta = '/ayuda';`, l: 'tipos-de-todos-los-dias/as-const' },
    ] },
  { id: 'private-o-almohadilla', t: '¿`private` o `#`?', dice: 'Una propiedad de una clase que no debe tocarse desde fuera.',
    rama: { p: '¿Trabajas con Angular, NestJS o una clase que ya usa `private`?', si: 0, no: 1 },
    salidas: [
      { v: '`private`', dice: 'Solo lo vigila TypeScript: al ejecutar, la propiedad está a la vista. Sigue la costumbre de tu herramienta.', codigo: `class Cuenta {\n  private saldo = 50;\n  ver() { return this.saldo; }\n}`, l: 'clases/private-de-typescript-frente-a-de-javascript' },
      { v: '`#`', dice: 'Privada de verdad, también al ejecutar. Es de JavaScript.', codigo: `class Cuenta {\n  #saldo = 50;\n  ver() { return this.#saldo; }\n}`, l: 'clases/private-de-typescript-frente-a-de-javascript' },
    ] },
  { id: 'record-map-indice', t: '¿`Record`, índice o `Map`?', dice: 'Una colección de claves y valores.',
    rama: { p: '¿Conoces todas las claves de antemano?', si: 0, no: { p: '¿Se añaden y se quitan a menudo, o las claves no son textos?', si: 2, no: 1 } },
    salidas: [
      { v: '`Record` con una unión', dice: 'Exige todas las claves. Si la unión crece, te avisa de la que falta.', codigo: `type Dia = 'sabado' | 'domingo';\nconst abre: Record<Dia, number> = { sabado: 10, domingo: 12 };`, l: 'tipos-a-partir-de-tipos/record-exclude-extract-y-nonnullable' },
      { v: 'Firma de índice', dice: 'Claves de texto que no conoces. Con `noUncheckedIndexedAccess` te recuerda que alguna puede faltar.', o: { noUncheckedIndexedAccess: true }, codigo: `const visitas: { [pagina: string]: number } = {};\nvisitas['/inicio'] = (visitas['/inicio'] ?? 0) + 1;`, l: 'objetos/claves-dinamicas' },
      { v: '`Map`', dice: 'Hecho para esto: cuenta, recorre en orden y admite cualquier clave.', codigo: `const edades = new Map<string, number>();\nedades.set('Ana', 31);\nconst n = edades.get('Ana') ?? 0;`, l: 'tipar-el-entorno/colecciones-modernas' },
    ] },
  { id: 'validar-datos', t: '¿`as`, validador propio o Zod?', dice: 'Datos que llegan de fuera: una API, un formulario, un archivo.',
    rama: { p: '¿Los datos los escribe tu propio programa y no pueden venir mal?', si: 0, no: { p: '¿Es una forma pequeña, en uno o dos sitios?', si: 1, no: 2 } },
    salidas: [
      { v: 'Anotar y seguir', dice: 'Solo si controlas los dos lados. Si algún día cambia uno, nadie te avisará.', codigo: `interface Ajustes { tema: string }\nconst texto = JSON.stringify({ tema: 'oscuro' });\nconst a: Ajustes = JSON.parse(texto);`, l: 'datos-de-afuera/el-tipo-que-miente' },
      { v: 'Una guarda tuya', dice: 'Unas líneas, sin instalar nada. Comprueba cada propiedad que vayas a usar.', codigo: `interface Libro { titulo: string }\n\nconst esLibro = (x: unknown): x is Libro =>\n  typeof x === 'object' && x !== null &&\n  'titulo' in x && typeof x.titulo === 'string';`, l: 'datos-de-afuera/escribe-tu-propio-validador' },
      { v: 'Una librería de esquemas', dice: 'Escribes el esquema una vez, y de ahí salen la comprobación, los mensajes y el tipo. Zod es la más usada. Así funciona por dentro:', codigo: `const texto = (x: unknown) => { if (typeof x !== 'string') throw new Error('No es un texto'); return x; };\nconst objeto = <T extends Record<string, (x: unknown) => unknown>>(forma: T) =>\n  (x: any) => Object.fromEntries(Object.entries(forma).map(([k, f]) => [k, f(x?.[k])])) as { [K in keyof T]: ReturnType<T[K]> };\n\nconst leeLibro = objeto({ titulo: texto });\ntype Libro = ReturnType<typeof leeLibro>;`, l: 'datos-de-afuera/zod-y-sus-alternativas' },
    ] },
  { id: 'lanzar-o-result', t: '¿Lanzar un error o devolver un `Result`?', dice: 'Una función que puede salir mal.',
    rama: { p: '¿Es un fallo esperado, que quien llama debería tratar?', si: { p: '¿Basta con saber que no hay resultado, sin el motivo?', si: 1, no: 0 }, no: 2 },
    salidas: [
      { v: '`Result`', dice: 'El fallo está en el tipo, y no se puede usar el valor sin mirar antes.', codigo: `type Result<T> = { ok: true; valor: T } | { ok: false; error: string };\n\nfunction edad(t: string): Result<number> {\n  const n = Number(t);\n  return n > 0 ? { ok: true, valor: n } : { ok: false, error: 'No es una edad' };\n}`, l: 'disenar-con-tipos/errores-como-valores' },
      { v: '`| undefined`', dice: 'Como hacen `find` y `Map.get`. Lo más ligero.', codigo: `const libros = [{ id: 1, titulo: 'Aura' }];\nconst busca = (id: number) => libros.find((l) => l.id === id);\nconst t = busca(2)?.titulo;`, l: 'uniones-y-estrechamiento/null-undefined-y-strictnullchecks' },
      { v: '`throw`', dice: 'Para lo que no debería pasar nunca: un error de programación o algo que no tiene arreglo ahí.', codigo: `function divide(a: number, b: number) {\n  if (b === 0) throw new RangeError('No se divide entre cero');\n  return a / b;\n}`, l: 'los-tipos-especiales/errores-en-catch' },
    ] },
];
