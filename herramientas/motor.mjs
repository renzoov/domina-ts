// Prepara el compilador para el navegador: 3 trozos comprimidos, porque Cloudflare Pages admite 25 MiB por archivo.
// Se ejecuta antes de compilar la web. Si ya están hechos para esta versión, no repite el trabajo.
import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { brotliCompress, constants as K } from 'node:zlib';
const PAQUETE = 'node_modules/@typescript/typescript-wasip1-wasm', FICHA = 'src/datos/motor.json', N = 3;
const { version } = JSON.parse(await readFile(`${PAQUETE}/package.json`, 'utf8')), destino = `public/motor/${version}`;
const listo = await Promise.all(Array.from({ length: N }, (_, i) => stat(`${destino}/${i}.bin`))).then((x) => x.reduce((a, s) => a + s.size, 0), () => 0);
if (listo) await writeFile(FICHA, JSON.stringify({ version, trozos: N, bytes: listo }) + '\n');
else {
  console.log('Comprimiendo el compilador. Solo pasa la primera vez y tarda alrededor de un minuto.');
  const wasm = await readFile(`${PAQUETE}/lib/tsc.wasm`), n = Math.ceil(wasm.length / N), aprieta = promisify(brotliCompress);
  const trozos = await Promise.all(Array.from({ length: N }, (_, i) => aprieta(wasm.subarray(i * n, (i + 1) * n), { params: { [K.BROTLI_PARAM_QUALITY]: 11, [K.BROTLI_PARAM_LGWIN]: 24 } })));
  await rm('public/motor', { recursive: true, force: true });
  await mkdir(destino, { recursive: true });
  await Promise.all(trozos.map((t, i) => writeFile(`${destino}/${i}.bin`, t)));
  for (const f of ['LICENSE', 'NOTICE.txt']) await cp(`${PAQUETE}/${f}`, `${destino}/${f === 'LICENSE' ? 'LICENSE.txt' : f}`);
  await writeFile(FICHA, JSON.stringify({ version, trozos: N, bytes: trozos.reduce((a, t) => a + t.length, 0) }) + '\n');
  console.log('Listo.');
}
