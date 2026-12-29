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
  const empezo = new Map<string, number>();
  const costes: Coste[] = [];
  for (const { name, ph, ts, args } of sucesos) {
    const archivo = args?.path;
    if (name !== 'checkSourceFile' || !archivo) continue;
    if (ph === 'B') empezo.set(archivo, ts);
    if (ph === 'E') costes.push({ archivo, ms: (ts - (empezo.get(archivo) ?? ts)) / 1000 });
  }
  return costes.sort((a, b) => b.ms - a.ms);
}
