/** Un suceso de trace.json. Trae más datos; estos son los que hacen falta. */
export interface Suceso {
  name: string;
  /** B, empieza. E, termina */
  ph: string;
  /** Cuándo, en millonésimas de segundo */
  ts: number;
  args?: { path?: string };
}

export interface Coste {
  archivo: string;
  ms: number;
}

/** Cuánto costó cada archivo, del más caro al más barato. */
export function porArchivo(sucesos: Suceso[]): Coste[] {
  return [];
}
