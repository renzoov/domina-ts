// El código viaja en la propia dirección, comprimido. No se guarda en ningún servidor.
import type { Opciones } from '../motor/nucleo';
export interface Envio { c: string; o?: Opciones }
/** Lo más largo que se abre desde un enlace */
const TOPE = 30000;
const pasa = async (b: Uint8Array<ArrayBuffer>, por: ReadableWritablePair<Uint8Array<ArrayBuffer>, BufferSource>) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(por)).arrayBuffer());
const aTexto = (b: Uint8Array) => btoa([...b].map((x) => String.fromCharCode(x)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deTexto = (t: string) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (x) => x.charCodeAt(0));
export async function empaca({ c, o }: Envio): Promise<string> {
  const vale = o && Object.keys(o).length ? { c, o } : { c };
  return `#c=${aTexto(await pasa(new TextEncoder().encode(JSON.stringify(vale)), new CompressionStream('deflate-raw')))}`;
}
/** Lee un enlace. Si está roto o no es de aquí, devuelve null. `valen` son las opciones que se admiten. */
export async function desempaca(hash: string, valen: string[]): Promise<Envio | null> {
  const m = /^#c=([\w-]+)$/.exec(hash);
  if (!m || m[1].length > TOPE) return null;
  try {
    const d = JSON.parse(new TextDecoder().decode(await pasa(deTexto(m[1]), new DecompressionStream('deflate-raw'))));
    if (typeof d?.c !== 'string' || d.c.length > TOPE) return null;
    return { c: d.c, o: Object.fromEntries(Object.entries(d.o ?? {}).filter(([k, v]) => valen.includes(k) && typeof v === 'boolean')) as Opciones };
  } catch { return null; }
}
