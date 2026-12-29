import { readdirSync } from 'node:fs';

/** Los .ts y .tsx de una carpeta y de las de dentro, en orden: tienda/api.ts */
export function archivosDe(carpeta: string): string[] {
  return readdirSync(carpeta, { recursive: true, encoding: 'utf8' })
    .map((f) => `${carpeta}/${f.replaceAll('\\', '/')}`)
    .filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.d.ts') && !f.split('/').includes('node_modules'))
    .sort();
}
