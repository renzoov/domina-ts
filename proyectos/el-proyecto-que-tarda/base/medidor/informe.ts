export interface Informe {
  tipos: number;
  instanciaciones: number;
  /** Segundos que tarda la fase de comprobar */
  comprobar: number;
}

/** Lee el texto que escribe `tsc --extendedDiagnostics`. */
export function leerInforme(texto: string): Informe {
  return { tipos: 0, instanciaciones: 0, comprobar: 0 };
}
