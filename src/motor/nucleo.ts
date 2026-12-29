// Pieza propia alrededor del compilador: es lo único que conoce su API. La usan el navegador (trabajador.ts) y la compilación de la web (nodo.ts).
// Para cambiar a otra versión de TypeScript basta con reescribir este archivo.
import { API } from 'ts7/sync';
import { WasmTransport, instantiateWasm } from 'ts7/wasm';
import * as ast from 'ts7/ast';

export interface Falla { codigo: number; ini: number; fin: number; linea: number; texto: string }
export interface Tipo { ini: number; fin: number; nombre: string; tipo: string }
export interface Revision { errores: Falla[]; tipos?: Tipo[]; js?: string; /** Lo mismo que `js`, pero con los decoradores y `using` traducidos: no todos los navegadores los entienden */ correr?: string }
/** Opciones de tsconfig que puede cambiar una lección. Las demás son siempre las mismas. */
export type Opciones = Record<string, boolean>;
export interface Pedido { opciones?: Opciones; tipos?: boolean; js?: boolean }

const BASE = { strict: true, target: 99, module: 99, moduleResolution: 100, lib: ['lib.esnext.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'], moduleDetection: 3, noEmitOnError: false };
const RUTA = '/a.ts', K = ast.SyntaxKind;
const BUCLES = new Set<number>([K.ForStatement, K.ForInStatement, K.ForOfStatement, K.WhileStatement, K.DoStatement]);

/** Los números que comparten dos nombres (el primero y el último de un grupo) salen con el de verdad. */
const REPES: Record<string, string> = { FirstStatement: 'VariableStatement', FirstAssignment: 'EqualsToken', FirstLiteralToken: 'NumericLiteral', FirstBinaryOperator: 'LessThanToken', FirstTemplateToken: 'NoSubstitutionTemplateLiteral', LastTemplateToken: 'TemplateTail', FirstPunctuation: 'OpenBraceToken' };
export const clase = (k: number): string => REPES[(K as any)[k]] ?? (K as any)[k];
export interface Rama { /** Profundidad */ n: number; clase: string; texto: string; ini: number; fin: number }
/** Un tipo con nombre y lo que hay dentro */
export interface Abierto { nombre: string; dentro: string }

/** Une un mensaje con los que lo explican, uno por línea. */
const texto = (d: any, n = 0): string => ['  '.repeat(n) + (d.text ?? d.messageText ?? d.message), ...(d.messageChain ?? []).map((x: any) => texto(x, n + 1))].join('\n');

export async function crear(modulo: WebAssembly.Module) {
  const transport = new WasmTransport({ instance: await instantiateWasm(modulo), cwd: '/' }), api = new API({ transport } as any) as any;
  let previa: any;
  /** Revisa un archivo como lo haría `tsc`. */
  function revisar(codigo: string, { opciones = {}, tipos, js }: Pedido = {}): Revision {
    (transport as any).setFile(RUTA, codigo);
    const foto = api.createSnapshot({ fileNotifications: { changed: [RUTA] }, createPrograms: [{ rootFiles: [RUTA], compilerOptions: { ...BASE, ...opciones } }] });
    const p = foto.operation.createdPrograms[0];
    const linea = (pos: number) => codigo.slice(0, pos).split('\n').length;
    const vistos = new Set<string>(), errores: Falla[] = [];
    for (const d of [...p.getSyntacticDiagnostics(RUTA), ...p.getSemanticDiagnostics(RUTA)]) {
      const ini = d.start ?? d.pos ?? 0, fin = d.end ?? ini + (d.length ?? 1), clave = `${d.code}:${ini}`;
      if (vistos.has(clave)) continue;
      vistos.add(clave);
      errores.push({ codigo: d.code, ini, fin: Math.max(fin, ini + 1), linea: linea(ini), texto: texto(d) });
    }
    const r: Revision = { errores: errores.sort((a, b) => a.ini - b.ini) };
    if (tipos) {
      const sf = p.getSourceFile(RUTA), ids: any[] = [];
      (function visita(n: any) { if (n.kind === K.Identifier) ids.push(n); n.forEachChild(visita); })(sf);
      const ch = foto.getProjects()[0].checker, ts = ch.getTypeAtLocation(ids);
      r.tipos = ids.flatMap((n, i) => { const ini = n.getStart(sf); return ts[i] ? [{ ini, fin: n.end, nombre: n.text, tipo: ch.typeToString(ts[i], n) }] : []; });
    }
    if (js) {
      const sale = (target: number) => api.transpileModule(codigo, { compilerOptions: { target, module: 99, removeComments: false, ...opciones } }).outputText.replace(/^export \{\};\n?/m, '');
      r.js = sale(99);
      r.correr = /^\s*@\w|\busing\s+\w+\s*=/m.test(r.js!) ? sale(9) : r.js;
      // Se ejecuta suelto, sin módulos: `export` sobra
      r.correr = r.correr!.replace(/^export \{\};?\s*$/gm, '').replace(/^export (?:default )?(?=(?:async |abstract )?(?:function|class|const|let|var)\b)/gm, '');
    }
    previa?.dispose?.();
    previa = foto;
    return r;
  }
  /** Pone una guarda en cada bucle, para que ninguno trabe la página. */
  function conGuardas(js: string): string {
    const sf = api.createSourceFile('/x.js', js), raiz = sf.sourceFile ?? sf, pon: [number, number, string][] = [];
    (function visita(n: any) { if (BUCLES.has(n.kind)) pon.push([n.statement.end, 1, '}'], [n.statement.getStart(raiz), 0, '{__g();']); n.forEachChild(visita); })(raiz);
    return pon.sort((a, b) => b[0] - a[0] || a[1] - b[1]).reduce((o, [i, , t]) => o.slice(0, i) + t + o.slice(i), js);
  }
  /** Abre el compilador por dentro: `f` recibe el programa, su comprobador y el árbol. Lo usan los gráficos de la ruta 3. */
  function mirar<T>(codigo: string, f: (x: { p: any; ch: any; sf: any; api: any }) => T, opciones: Record<string, unknown> = {}): T {
    (transport as any).setFile(RUTA, codigo);
    const foto = api.createSnapshot({ fileNotifications: { changed: [RUTA] }, createPrograms: [{ rootFiles: [RUTA], compilerOptions: { ...BASE, ...opciones } }] });
    try { const p = foto.operation.createdPrograms[0]; return f({ p, ch: foto.getProjects()[0].checker, sf: p.getSourceFile(RUTA), api }); } finally { foto.dispose?.(); }
  }
  /** El árbol del código, de arriba abajo. Se corta en `tope` nodos. */
  function arbol(codigo: string, tope = 1500): { ramas: Rama[]; mas: boolean } {
    const hecho = api.createSourceFile('/x.ts', codigo), sf = hecho.sourceFile ?? hecho, ramas: Rama[] = [];
    let mas = false;
    (function visita(n: any, d: number) {
      if (n.kind === K.EndOfFile) return;
      if (ramas.length >= tope) { mas = true; return; }
      const hijos: any[] = []; n.forEachChild((h: any) => { hijos.push(h); });
      const ini = d ? n.getStart(sf) : 0;
      ramas.push({ n: d, clase: clase(n.kind), texto: d && !hijos.length ? codigo.slice(ini, n.end) : '', ini, fin: n.end });
      hijos.forEach((h) => visita(h, d + 1));
    })(sf, 0);
    return { ramas, mas };
  }
  /** Lo que se publica de un archivo: solo lo que exporta. */
  const dts = (codigo: string, opciones: Opciones = {}): string => mirar(codigo, ({ p }) => [...p.getDeclarationEmit([RUTA]).outputFiles?.values?.() ?? []].map((x: any) => x.text).join('').trimEnd(), { ...opciones, declaration: true });
  /** Abre los tipos con nombre: `Partial<Libro>` sale como el objeto que es. Los que tienen huecos no se pueden abrir. */
  const abiertos = (codigo: string, opciones: Opciones = {}): Abierto[] => mirar(codigo, ({ ch, sf }) => {
    const l: Abierto[] = [];
    sf.forEachChild((n: any) => {
      if (n.kind !== K.TypeAliasDeclaration || n.typeParameters?.length) return;
      const t = ch.getTypeAtLocation(n.name), cruce = n.type.kind === K.IntersectionType || t.flags & 2097152;
      const props: any[] = cruce && t.flags & (524288 | 2097152) ? ch.getPropertiesOfType(t) : [];
      // 1: sin recortar. 8388608: por dentro, y no por su nombre
      l.push({ nombre: n.name.text, dentro: props.length ? `{ ${props.map((s) => `${s.name}${s.flags & 16777216 ? '?' : ''}: ${ch.typeToString(ch.getTypeOfSymbolAtLocation(s, n), n, 1)};`).join(' ')} }` : ch.typeToString(t, n, 8388608 | 1) });
    });
    return l;
  }, opciones);
  return { revisar, conGuardas, mirar, arbol, dts, abiertos };
}
export type Motor = Awaited<ReturnType<typeof crear>>;
