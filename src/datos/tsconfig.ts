// Generador de tsconfig: unas preguntas y el archivo que sale, con el porqué de cada línea.
// Al construir la página, todas las combinaciones se compilan con el `tsc` real y con un proyecto de verdad.
export interface Pregunta { k: string; p: string; dice?: string; /** Solo se pregunta si se cumple */ si?: (r: Respuestas) => boolean; ops: { v: string; t: string; dice: string }[] }
export type Respuestas = Record<string, string>;
export const preguntas: Pregunta[] = [
  { k: 'lugar', p: '¿Dónde se va a ejecutar?', ops: [
    { v: 'web', t: 'En el navegador', dice: 'Con Vite u otro empaquetador' },
    { v: 'node', t: 'En Node', dice: 'Un servidor o un programa de terminal' },
    { v: 'libreria', t: 'Es una librería', dice: 'La usarán otros proyectos' } ] },
  { k: 'jsx', p: '¿Usas React?', si: (r) => r.lugar === 'web', ops: [
    { v: 'no', t: 'No', dice: 'Sin JSX' }, { v: 'si', t: 'Sí', dice: 'Archivos `.tsx`' } ] },
  { k: 'crea', p: '¿Quién crea el JavaScript?', si: (r) => r.lugar === 'node', ops: [
    { v: 'nadie', t: 'Nadie', dice: 'Node ejecuta los `.ts` directamente' }, { v: 'tsc', t: 'tsc', dice: 'Lo deja en la carpeta `dist`' } ] },
  { k: 'dom', p: '¿La librería toca la página?', si: (r) => r.lugar === 'libreria', ops: [
    { v: 'no', t: 'No', dice: 'Funciona en cualquier sitio' }, { v: 'si', t: 'Sí', dice: 'Usa `document`, eventos…' } ] },
  { k: 'exige', p: '¿Cuánto quieres que exija?', ops: [
    { v: 'normal', t: 'Lo normal', dice: '`strict` y poco más' }, { v: 'mucho', t: 'Mucho', dice: 'Todas las que pillan fallos de verdad' }, { v: 'poco', t: 'Estoy migrando', dice: 'Hay JavaScript, y se pasa poco a poco' } ] },
  { k: 'alias', p: '¿Quieres importar con `@/`?', si: (r) => r.lugar === 'web', ops: [
    { v: 'no', t: 'No', dice: 'Rutas normales' }, { v: 'si', t: 'Sí', dice: '`@/precio` en vez de `../../precio`' } ] },
];
export interface Linea { k: string; v: unknown; dice: string; l: string }
export interface Parte { t: string; lineas: Linea[] }
export interface Hecho { include: Linea; partes: Parte[]; /** Lo que falta fuera de este archivo */ avisos: string[] }
const T = 'tsconfig-a-fondo/', M = 'modulos/';
/** Las preguntas que tocan con lo contestado hasta ahora */
export const tocan = (r: Respuestas) => preguntas.filter((p) => !p.si || p.si(r));
export function arma(r: Respuestas): Hecho {
  const web = r.lugar === 'web', node = r.lugar === 'node', lib = r.lugar === 'libreria', emite = lib || (node && r.crea === 'tsc'), migra = r.exige === 'poco', mucho = r.exige === 'mucho';
  const donde: Linea[] = [
    ...(emite ? [{ k: 'target', v: 'es2022', dice: lib ? 'El JavaScript que prometes a quien la use. Uno de hace unos años funciona en todas partes.' : 'El año del JavaScript que se escribe. Cualquier Node de hoy lo entiende.', l: `${T}target-y-lib` }] : []),
    { k: 'module', v: web ? 'esnext' : 'nodenext', dice: web ? 'Los `import` se dejan como están y los junta el empaquetador.' : 'Los módulos funcionan como en Node: mira el `package.json` y pide la extensión.', l: `${M}module-y-moduleresolution` },
    ...(web ? [{ k: 'moduleResolution', v: 'bundler', dice: 'Busca los archivos como tu empaquetador: sin extensión obligatoria.', l: `${M}module-y-moduleresolution` }] : []),
    { k: 'lib', v: [emite ? 'es2022' : 'esnext', ...(web || r.dom === 'si' ? ['dom'] : [])], dice: web || r.dom === 'si' ? 'Lo que existe al ejecutar: el lenguaje y la página (`document`, `fetch`…).' : 'Lo que existe al ejecutar: solo el lenguaje. Así `document` da error, porque allí no hay página.', l: `${T}target-y-lib` },
    { k: 'types', v: node ? ['node'] : [], dice: node ? 'Los tipos de Node: `process`, `node:fs`… Desde la 6 hay que nombrarlos.' : 'Ningún paquete `@types` se cuela sin pedirlo. Los que importas se encuentran igual.', l: 'archivos-d-ts/types-y-definitelytyped' },
    ...(r.jsx === 'si' ? [{ k: 'jsx', v: 'react-jsx', dice: 'Entiende el JSX sin que importes React en cada archivo.', l: 'tipar-el-entorno/jsx-y-react' }] : []),
    ...(r.alias === 'si' ? [{ k: 'paths', v: { '@/*': ['./src/*'] }, dice: '`@/precio` es `src/precio`. Solo lo sabe TypeScript: repítelo en el empaquetador.', l: `${M}alias-sin-baseurl` }] : []),
    ...(web ? [{ k: 'resolveJsonModule', v: true, dice: 'Un `.json` importado llega con sus tipos.', l: `${M}importar-json-css-y-texto` }] : []),
  ];
  const crea: Linea[] = emite ? [
    { k: 'rootDir', v: 'src', dice: 'De aquí sale la forma de la carpeta final.', l: `${T}emitir-o-solo-comprobar` },
    { k: 'outDir', v: 'dist', dice: 'Donde se deja el JavaScript, aparte de tu código.', l: `${T}emitir-o-solo-comprobar` },
    { k: 'sourceMap', v: true, dice: 'Al depurar ves tu TypeScript, y no lo que salió.', l: 'herramientas/depurar-con-source-maps' },
    ...(lib ? [{ k: 'declaration', v: true, dice: 'Crea los `.d.ts`: sin ellos, quien la use no tiene tipos.', l: 'archivos-d-ts/generar-los-tuyos-e-isolateddeclarations' }, { k: 'declarationMap', v: true, dice: '«Ir a la definición» lleva al código original.', l: 'migrar-y-publicar/publicar-una-libreria-con-sus-tipos' }] : []),
    { k: 'noEmitOnError', v: !migra, dice: migra ? 'Crea el JavaScript aunque queden errores, para no parar el proyecto. Quítalo al acabar.' : 'Si hay un error, no se crea nada.', l: `${T}emitir-o-solo-comprobar` },
  ] : [
    { k: 'noEmit', v: true, dice: node ? '`tsc` solo revisa. Node quita los tipos y ejecuta.' : '`tsc` solo revisa. El JavaScript lo crea el empaquetador.', l: `${T}emitir-o-solo-comprobar` },
    ...(node ? [{ k: 'allowImportingTsExtensions', v: true, dice: "Los imports llevan `.ts`, que es lo que Node busca: `'./saludo.ts'`.", l: `${M}extensiones-en-los-imports` }] : []),
  ];
  const cuidado: Linea[] = [
    ...(emite && migra ? [] : [{ k: 'verbatimModuleSyntax', v: true, dice: 'Los imports de tipos se marcan con `type`. Lo demás se queda tal como lo escribes.', l: `${M}import-type-y-verbatimmodulesyntax` }]),
    ...(emite ? [] : [{ k: 'erasableSyntaxOnly', v: true, dice: 'Nada de `enum` ni de lo que no se pueda borrar: quien ejecuta tu código solo borra tipos.', l: 'lo-que-typescript-agrega-a-javascript/sintaxis-borrable-y-erasablesyntaxonly' }]),
    ...(lib && mucho ? [{ k: 'isolatedDeclarations', v: true, dice: 'Lo que exportas lleva su tipo escrito. Así no cambia sin que te des cuenta.', l: 'archivos-d-ts/generar-los-tuyos-e-isolateddeclarations' }] : []),
  ];
  const exige: Linea[] = [
    { k: 'strict', v: true, dice: 'Viene encendido desde la 6. Escrito, el archivo se explica solo.', l: `${T}strict-pieza-por-pieza` },
    ...(migra ? [
      { k: 'noImplicitAny', v: false, dice: 'De momento, deja pasar lo que no tiene tipo. Es lo primero que hay que quitar.', l: 'migrar-y-publicar/subir-a-strict-sin-frenar-al-equipo' },
      { k: 'allowJs', v: true, dice: 'Los `.js` y los `.ts` conviven y se importan entre ellos.', l: 'migrar-y-publicar/plan-para-migrar-un-proyecto' },
      { k: 'checkJs', v: false, dice: 'Los `.js` no se revisan. Enciéndelo archivo a archivo con `// @ts-check`.', l: 'migrar-y-publicar/jsdoc-y-checkjs' },
    ] : [{ k: 'noUncheckedIndexedAccess', v: true, dice: '`lista[0]` puede no existir, y te obliga a mirarlo.', l: `${T}mas-alla-de-strict` }]),
    ...(mucho ? [
      { k: 'exactOptionalPropertyTypes', v: true, dice: 'Una propiedad opcional puede faltar, pero no valer `undefined`.', l: 'objetos/opcional-no-es-lo-mismo-que-undefined-exactoptionalpropertytypes' },
      { k: 'noImplicitReturns', v: true, dice: 'Avisa si un camino de la función se olvida de devolver.', l: `${T}mas-alla-de-strict` },
      { k: 'noFallthroughCasesInSwitch', v: true, dice: 'Avisa si un `case` cae en el siguiente sin querer.', l: `${T}mas-alla-de-strict` },
      { k: 'noImplicitOverride', v: true, dice: 'Un método que tapa a otro lo dice con `override`.', l: 'clases/override-accesores-y-static' },
    ] : []),
    { k: 'skipLibCheck', v: true, dice: 'No revisa los `.d.ts` de las librerías. No los vas a arreglar tú, y se gana tiempo.', l: `${T}recetas` },
  ];
  const avisos = [
    ...(web ? ['¿Empezaste con Next, Astro o Vue? Traen su propio `tsconfig`. Parte de ese y copia de aquí solo lo que te falte.'] : ['En el `package.json`, pon `"type": "module"`.']),
    ...(node ? ['Instala los tipos de Node: `npm i -D @types/node`.'] : []),
    ...(node && r.crea === 'nadie' ? ['Node ejecuta `.ts` sin opciones desde la 22.18.'] : []),
    ...(r.jsx === 'si' ? ['Instala los tipos de React: `npm i -D @types/react @types/react-dom`.'] : []),
    ...(r.alias === 'si' ? ['Pon el mismo alias en tu empaquetador. Si no, compila aquí y falla al abrir la página.'] : []),
    ...(lib ? ['En el `package.json`, `exports` dice qué archivos se pueden importar y dónde están sus tipos.'] : []),
  ];
  return { include: { k: 'include', v: ['src'], dice: 'Entra lo que hay en `src`. Lo que esos archivos importan, también.', l: `${T}que-archivos-entran` }, partes: [{ t: 'Dónde se ejecuta', lineas: donde }, { t: 'Quién crea el JavaScript', lineas: crea }, ...(cuidado.length ? [{ t: 'Cómo se escribe', lineas: cuidado }] : []), { t: 'Cuánto exige', lineas: exige }], avisos };
}
const valor = (v: unknown) => JSON.stringify(v).replace(/([,:])(?=\S)/g, '$1 ').replace(/^\{/, '{ ').replace(/\}$/, ' }');
export function escribe(h: Hecho): string {
  const n = h.partes.reduce((a, p) => a + p.lineas.length, 0); let i = 0;
  return `{\n  "include": ${valor(h.include.v)},\n  "compilerOptions": {\n${h.partes.map((p) => `    // ${p.t}\n${p.lineas.map((l) => `    "${l.k}": ${valor(l.v)}${++i < n ? ',' : ''}`).join('\n')}`).join('\n\n')}\n  }\n}\n`;
}
/** Todas las combinaciones de respuestas posibles */
export function combinaciones(r: Respuestas = {}): Respuestas[] {
  const falta = tocan(r).find((p) => !(p.k in r));
  return falta ? falta.ops.flatMap((o) => combinaciones({ ...r, [falta.k]: o.v })) : [r];
}
/** Un proyecto pequeño que usa lo que cada respuesta promete */
export function muestra(r: Respuestas): { archivos: Record<string, string>; enlaza: string[] } {
  const ext = r.lugar === 'web' ? '' : r.crea === 'nadie' ? '.ts' : '.js', archivos: Record<string, string> = { 'tsconfig.json': escribe(arma(r)), 'package.json': '{ "type": "module" }' };
  archivos['src/precio.ts'] = `export interface Precio { valor: number }\nexport function total(p: Precio): number {\n  return p.valor * 1.21;\n}\n`;
  const de = r.alias === 'si' ? '@/precio' : `./precio${ext}`;
  if (r.lugar === 'web') { archivos['src/datos.json'] = '{ "valor": 10 }'; archivos['src/main.ts'] = `import datos from './datos.json';\nimport { type Precio, total } from '${de}';\n\nconst p: Precio = datos;\nconst h1 = document.querySelector('h1');\nif (h1) h1.textContent = String(total(p));\n`; }
  else if (r.lugar === 'node') archivos['src/main.ts'] = `import { readFileSync } from 'node:fs';\nimport { type Precio, total } from '${de}';\n\nconst p: Precio = { valor: Number(process.argv[2] ?? 1) };\nconsole.log(total(p), readFileSync(process.argv[1] ?? '', 'utf8').length);\n`;
  else archivos['src/index.ts'] = `import { type Precio, total } from '${de}';\n\nexport { total, type Precio };\n${r.dom === 'si' ? "export function pinta(p: Precio): void {\n  document.body.textContent = String(total(p));\n}\n" : ''}`;
  if (r.jsx === 'si') archivos['src/Boton.tsx'] = `export function Boton({ texto }: { texto: string }) {\n  return <button type="button">{texto}</button>;\n}\n`;
  if (r.exige === 'poco') { archivos['src/viejo.js'] = `export function doble(n) {\n  return n * 2;\n}\n`; archivos['src/usa.ts'] = `import { doble } from './viejo${r.lugar === 'web' ? '' : '.js'}';\n\nexport const cuatro: number = doble(2);\nexport function sinTipo(x) {\n  return x;\n}\n`; }
  return { archivos, enlaza: [...(r.lugar === 'node' ? ['@types/node', 'undici-types'] : []), ...(r.jsx === 'si' ? ['@types/react', 'csstype'] : [])] };
}
