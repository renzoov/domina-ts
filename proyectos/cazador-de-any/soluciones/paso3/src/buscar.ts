import { API, ModuleKind, ScriptTarget, TypeFlags } from 'typescript/sync';
import { nombresDe } from './nombres.ts';

export interface Hallazgo {
  archivo: string;
  linea: number;
  nombre: string;
}

/** Las variables y los parámetros de esos archivos que son `any`. */
export function buscar(archivos: string[]): Hallazgo[] {
  const api = new API();
  const foto = api.createSnapshot({
    createPrograms: [{
      rootFiles: archivos,
      compilerOptions: { strict: true, noEmit: true, module: ModuleKind.NodeNext, target: ScriptTarget.ES2024, allowImportingTsExtensions: true, types: ['node'] },
    }],
  });
  const { program, checker } = foto.getProjects()[0]!;
  const hallazgos: Hallazgo[] = [];
  for (const archivo of archivos) {
    const fuente = program.getSourceFile(archivo);
    if (!fuente) continue;
    for (const { texto, linea, nodo } of nombresDe(fuente)) {
      const tipo = checker.getTypeAtLocation(nodo);
      if (tipo && tipo.flags & TypeFlags.Any) hallazgos.push({ archivo, linea, nombre: texto });
    }
  }

  api.close();
  return hallazgos;
}
