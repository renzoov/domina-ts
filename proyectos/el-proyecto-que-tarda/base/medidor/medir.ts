// Comprueba el proyecto con el compilador de verdad y enseña qué ha costado.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { leerInforme } from './informe.ts';
import { porArchivo } from './traza.ts';

const { stdout } = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', '--extendedDiagnostics', '--incremental', 'false', '--generateTrace', 'traza'], { encoding: 'utf8' });
const informe = leerInforme(stdout);
console.log(`Comprobar: ${informe.comprobar} s`);
console.log(`Tipos: ${informe.tipos}`);
console.log(`Instanciaciones: ${informe.instanciaciones}\n`);

const costes = porArchivo(JSON.parse(readFileSync('traza/trace.json', 'utf8')));
for (const { archivo, ms } of costes.slice(0, 5)) console.log(`${ms.toFixed(0).padStart(6)} ms  ${basename(archivo)}`);
if (!costes.length) console.log('Los archivos llegan en el paso 2.');
