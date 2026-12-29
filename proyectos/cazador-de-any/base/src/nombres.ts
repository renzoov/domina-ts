import type { Node, SourceFile } from 'typescript/ast';

export interface Nombre {
  texto: string;
  /** Contando desde 1 */
  linea: number;
  /** El nodo del nombre. Hará falta para preguntar su tipo */
  nodo: Node;
}

/** Las variables y los parámetros de un archivo, en el orden en que aparecen. */
export function nombresDe(archivo: SourceFile): Nombre[] {
  return [];
}
