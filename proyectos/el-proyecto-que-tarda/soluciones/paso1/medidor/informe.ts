export interface Informe {
  tipos: number;
  instanciaciones: number;
  /** Segundos que tarda la fase de comprobar */
  comprobar: number;
}

const cifra = (texto: string, nombre: string): number =>
  Number(new RegExp(`^${nombre}:\\s+([\\d.]+)`, 'm').exec(texto)?.[1] ?? 0);

/** Lee el texto que escribe `tsc --extendedDiagnostics`. */
export function leerInforme(texto: string): Informe {
  return {
    tipos: cifra(texto, 'Types'),
    instanciaciones: cifra(texto, 'Instantiations'),
    comprobar: cifra(texto, 'Check time'),
  };
}
