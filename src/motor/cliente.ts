// Puerta de la página al compilador. Se descarga una vez, al tocar el primer editor.
import ficha from '../datos/motor.json';
import type { Abierto, Opciones, Pedido, Rama, Revision } from './nucleo';
import type { probarTipos, Prueba } from './pruebas';
export const PESO = `${Math.round(ficha.bytes / 1e6)} MB`;
let w: Worker | undefined, listo: Promise<void> | undefined, serie = 0;
const espera = new Map<number, { bien(x: any): void; mal(e: Error): void }>(), oyentes = new Set<(p: number) => void>();
export function encender(alAvanzar?: (p: number) => void): Promise<void> {
  if (alAvanzar) oyentes.add(alAvanzar);
  return (listo ??= new Promise<void>((bien, mal) => {
    const cae = (t: string) => { w?.terminate(); w = listo = undefined; const e = new Error(t); espera.forEach((p) => p.mal(e)); espera.clear(); mal(e); };
    w = new Worker(new URL('./trabajador.ts', import.meta.url), { type: 'module' });
    w.onerror = (e) => cae(e.message || 'El compilador se cerró');
    w.onmessage = ({ data: d }) => {
      if ('avance' in d) oyentes.forEach((f) => f(d.avance));
      else if (d.listo) { oyentes.clear(); bien(); }
      else if (d.roto) cae(d.roto);
      else { const p = espera.get(d.id); espera.delete(d.id); if (d.mal) p?.mal(new Error(d.mal)); else p?.bien(d.r); }
    };
  }));
}
const pide = <T>(que: string, codigo: string, mas?: unknown) => encender().then(() => new Promise<T>((bien, mal) => { const id = ++serie; espera.set(id, { bien, mal }); w!.postMessage({ id, que, codigo, mas }); }));
export const revisar = (codigo: string, mas: Pedido) => pide<Revision>('revisar', codigo, mas);
export const probar = (codigo: string, pruebas: Prueba[]) => pide<ReturnType<typeof probarTipos>>('pruebas', codigo, pruebas);
export const conGuardas = (js: string) => pide<string>('guardas', js);
export const arbol = (codigo: string) => pide<{ ramas: Rama[]; mas: boolean }>('arbol', codigo);
export const dts = (codigo: string, opciones: Opciones) => pide<string>('dts', codigo, opciones);
export const abiertos = (codigo: string, opciones: Opciones) => pide<Abierto[]>('abiertos', codigo, opciones);
