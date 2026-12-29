// Lo que cada etapa del compilador saca de un código: piezas, árbol, nombres, tipos y archivos.
import * as ast from 'ts7/ast';
import { createScanner } from 'ts7/ast/scanner';
import { enNodo } from '../motor/nodo.ts';
import { revisa } from './revisa.ts';
const K = ast.SyntaxKind as any;
/** Los números que comparten dos nombres (el primero y el último de un grupo) salen con el de verdad. */
const REPES: Record<string, string> = { FirstStatement: 'VariableStatement', FirstAssignment: 'EqualsToken', FirstLiteralToken: 'NumericLiteral', FirstBinaryOperator: 'LessThanToken', FirstTemplateToken: 'NoSubstitutionTemplateLiteral', LastTemplateToken: 'TemplateTail', FirstPunctuation: 'OpenBraceToken' };
export const clase = (k: number): string => REPES[K[k]] ?? K[k];
export interface Nodo { n: number; clase: string; texto: string }
export interface Viaje { piezas: { clase: string; texto: string }[]; arbol: Nodo[]; nombres: { nombre: string; que: string; donde: string; usos: number }[]; tipos: { codigo: string; tipo: string }[]; js: string; dts: string }

export async function viaje(codigo: string, espera: number[] = [], donde = 'Viaje'): Promise<Viaje> {
  await revisa(codigo, { espera, donde });
  return (await enNodo()).mirar(codigo, ({ p, ch, sf, api }) => {
    const piezas: Viaje['piezas'] = [], es = createScanner(true);
    es.setText(codigo);
    for (let t; (t = es.scan()) !== K.EndOfFile;) piezas.push({ clase: clase(t), texto: es.getTokenText() });
    const arbol: Nodo[] = [], ids: any[] = [], caros: any[] = [];
    (function visita(n: any, d: number) {
      const hijos: any[] = []; n.forEachChild((h: any) => { hijos.push(h); });
      if (n.kind !== K.EndOfFile) arbol.push({ n: d, clase: clase(n.kind), texto: d && !hijos.length ? n.getText(sf) : '' });
      if (n.kind === K.Identifier) ids.push(n);
      if (/Expression$|Literal$/.test(clase(n.kind)) && n.parent?.kind !== K.LiteralType) caros.push(n);
      hijos.forEach((h) => visita(h, d + 1));
    })(sf, 0);
    const QUE: [number, string][] = [[ast.SyntaxKind.FunctionDeclaration, 'función'], [ast.SyntaxKind.Parameter, 'parámetro'], [ast.SyntaxKind.VariableDeclaration, 'variable'], [ast.SyntaxKind.InterfaceDeclaration, 'interfaz'], [ast.SyntaxKind.TypeAliasDeclaration, 'tipo'], [ast.SyntaxKind.PropertySignature, 'propiedad'], [ast.SyntaxKind.TypeParameter, 'hueco genérico']];
    const nombres: Viaje['nombres'] = [], vistos = new Map<number, Viaje['nombres'][number]>();
    for (const n of ids) {
      const s = ch.getSymbolAtLocation(n), que = QUE.find(([k]) => n.parent.kind === k && n.parent.name === n)?.[1];
      if (!s) continue;
      if (vistos.has(s.id)) { vistos.get(s.id)!.usos++; continue; }
      if (!que) continue;
      let a = n.parent.parent; while (a && (![K.SourceFile, K.FunctionDeclaration, K.ArrowFunction, K.InterfaceDeclaration, K.Block, K.TypeAliasDeclaration].includes(a.kind) || (a.kind === K.Block && a.parent?.kind === K.FunctionDeclaration))) a = a.parent;
      const f = !a || a.kind === K.SourceFile ? 'el archivo' : a.name ? `\`${a.name.text}\`` : 'un bloque', x = { nombre: n.text, que, donde: f, usos: 0 };
      vistos.set(s.id, x); nombres.push(x);
    }
    // De dentro hacia fuera, que es como se calculan
    const tipos = [...ids.filter((n) => n.parent.name === n && /Variable|Parameter|Function/.test(clase(n.parent.kind))), ...caros].sort((a, b) => a.end - b.end || b.pos - a.pos)
      .map((n) => ({ codigo: n.getText(sf), tipo: ch.typeToString(ch.getTypeAtLocation(n), n) as string }));
    const dts = [...p.getDeclarationEmit(['/a.ts']).outputFiles?.values?.() ?? []].map((x: any) => x.text).join('') || String(api.transpileDeclaration(codigo, { compilerOptions: { target: 99, module: 99, declaration: true } }).outputText);
    const js = api.transpileModule(codigo, { compilerOptions: { target: 99, module: 99 } }).outputText;
    return { piezas, arbol, nombres, tipos: tipos.filter((t, i) => tipos.findIndex((x) => x.codigo === t.codigo && x.tipo === t.tipo) === i), js: js.trimEnd(), dts: dts.trimEnd() };
  }, { declaration: true });
}
