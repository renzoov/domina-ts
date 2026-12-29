// El compilador vive aquí, en otro hilo, para que la página no se trabe.
import { crear, type Motor } from './nucleo.ts';
import { probarTipos } from './pruebas.ts';
import init, { decompress } from 'brotli-dec-wasm/web';
import brotli from 'brotli-dec-wasm/web/bg.wasm?url';
import ficha from '../datos/motor.json';

const manda = (x: unknown) => (postMessage as (x: unknown) => void)(x);
async function arrancar(): Promise<Motor> {
  let llega = 0;
  const baja = async (i: number) => {
    const r = await fetch(`/motor/${ficha.version}/${i}.bin`);
    if (!r.ok || !r.body) throw new Error(`Trozo ${i}: ${r.status}`);
    const partes: Uint8Array<ArrayBuffer>[] = [], l = r.body.getReader();
    for (let p; !(p = await l.read()).done; ) { partes.push(p.value); llega += p.value.length; manda({ avance: Math.min(1, llega / ficha.bytes) }); }
    return new Uint8Array(await new Blob(partes).arrayBuffer());
  };
  const [, ...trozos] = await Promise.all([init({ module_or_path: brotli }), ...Array.from({ length: ficha.trozos }, (_, i) => baja(i))]);
  manda({ avance: 1 });
  return crear(await WebAssembly.compile(await new Blob(trozos.map((t) => decompress(t as Uint8Array) as Uint8Array<ArrayBuffer>)).arrayBuffer()));
}
const motor = arrancar();
motor.then(() => manda({ listo: true }), (e) => manda({ roto: String(e?.message ?? e) }));
onmessage = async ({ data: { id, que, codigo, mas } }) => {
  try {
    const m = await motor;
    const hace: Record<string, () => unknown> = { revisar: () => m.revisar(codigo, mas), pruebas: () => probarTipos(m, codigo, mas), guardas: () => m.conGuardas(codigo), arbol: () => m.arbol(codigo), dts: () => m.dts(codigo, mas), abiertos: () => m.abiertos(codigo, mas) };
    manda({ id, r: hace[que]() });
  } catch (e: any) { manda({ id, mal: String(e?.message ?? e) }); }
};
