import type { Hallazgo } from './buscar.ts';

/** Una línea por hallazgo, en columnas, y al final la cuenta. */
export function informe(hallazgos: Hallazgo[], archivos: number): string {
  const cuenta = `${hallazgos.length || 'Ningún'} any en ${archivos} ${archivos === 1 ? 'archivo' : 'archivos'}`;
  if (!hallazgos.length) return cuenta;

  const filas = hallazgos.map((h) => ({ sitio: `${h.archivo}:${h.linea}`, nombre: h.nombre }));
  const ancho = (textos: string[]) => Math.max(...textos.map((t) => t.length)) + 2;
  const a = ancho(filas.map((f) => f.sitio));
  const b = ancho(filas.map((f) => f.nombre));
  return [...filas.map((f) => `${f.sitio.padEnd(a)}${f.nombre.padEnd(b)}any`), '', cuenta].join('\n');
}
