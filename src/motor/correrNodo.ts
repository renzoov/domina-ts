// Lo mismo que correr.ts, al construir la web: así el resultado que se ve de entrada es el de verdad.
import vm from 'node:vm';
import { CONSOLA, type Linea } from './consola.ts';
export function correrNodo(js: string): Promise<Linea[]> {
  return vm.runInNewContext(`${CONSOLA};const console={log:escribe,info:escribe,warn:escribe,error:escribe};Function('console','return (async()=>{'+${JSON.stringify(js)}+'\\n})()')(console).catch(falla).then(()=>new Promise(r=>setTimeout(()=>r(JSON.stringify(S)),20)))`, { setTimeout, clearTimeout, setInterval, clearInterval, queueMicrotask, structuredClone, URL, URLSearchParams, FormData, Headers, Blob, AbortController, AbortSignal, TextEncoder, TextDecoder, atob, btoa }, { timeout: 2000 }).then(JSON.parse);
}
