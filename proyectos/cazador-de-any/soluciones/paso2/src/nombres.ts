import type { Node, SourceFile } from 'typescript/ast';
import { isBindingElement, isIdentifier, isParameterDeclaration, isVariableDeclaration } from 'typescript/ast/is';

export interface Nombre {
  texto: string;
  /** Contando desde 1 */
  linea: number;
  /** El nodo del nombre. Hará falta para preguntar su tipo */
  nodo: Node;
}

/** Las variables y los parámetros de un archivo, en el orden en que aparecen. */
export function nombresDe(archivo: SourceFile): Nombre[] {
  const nombres: Nombre[] = [];
  const visita = (nodo: Node) => {
    if ((isVariableDeclaration(nodo) || isParameterDeclaration(nodo) || isBindingElement(nodo)) && nodo.name && isIdentifier(nodo.name)) {
      const { line } = archivo.getLineAndCharacterOfPosition(nodo.name.getStart(archivo));
      nombres.push({ texto: nodo.name.text, linea: line + 1, nodo: nodo.name });
    }
    nodo.forEachChild(visita);
  };
  visita(archivo);
  return nombres;
}
