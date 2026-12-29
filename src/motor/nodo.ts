// El compilador al construir la web y en las pruebas: se carga una vez del paquete instalado.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { crear, type Motor } from './nucleo.ts';
let motor: Promise<Motor> | undefined;
export const enNodo = () => (motor ??= readFile(createRequire(process.cwd() + '/package.json').resolve('@typescript/typescript-wasip1-wasm/lib/tsc.wasm')).then((b) => WebAssembly.compile(b)).then(crear));
