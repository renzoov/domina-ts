// node cazador.ts tienda
import { existsSync } from 'node:fs';
import { archivosDe } from './src/archivos.ts';
import { buscar } from './src/buscar.ts';
import { informe } from './src/informe.ts';

const carpeta = process.argv[2];
if (!carpeta) {
  console.error('Uso: node cazador.ts <carpeta>');
  process.exitCode = 2;
} else if (!existsSync(carpeta)) {
  console.error(`No existe la carpeta «${carpeta}»`);
  process.exitCode = 2;
} else {
  const archivos = archivosDe(carpeta);
  const hallazgos = buscar(archivos);
  console.log(informe(hallazgos, archivos.length));
  process.exitCode = hallazgos.length ? 1 : 0;
}
