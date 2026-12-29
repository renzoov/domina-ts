type Estado = { tipo: 'cargando' } | { tipo: 'listo'; datos: string[] } | { tipo: 'error'; motivo: Error };
interface Producto { readonly id: number; nombre: string; precio: number; etiquetas?: string[] }
type Claves<T> = { [K in keyof T as `cambiar${Capitalize<string & K>}`]: (valor: T[K]) => void };
type Hondo<T> = T extends (infer U)[] ? Hondo<U> : T extends object ? { readonly [K in keyof T]: Hondo<T[K]> } : T;
function describir(estado: Estado): string {
  switch (estado.tipo) {
    case 'cargando': return 'Espera';
    case 'listo': return estado.datos.map(d => d.toUpperCase()).join(', ');
    case 'error': return estado.motivo.message;
    default: { const nunca: never = estado; return nunca; }
  }
}
function agrupar<T, K extends PropertyKey>(lista: readonly T[], clave: (x: T) => K): Map<K, T[]> {
  const mapa = new Map<K, T[]>();
  for (const x of lista) { const k = clave(x); const g = mapa.get(k) ?? []; g.push(x); mapa.set(k, g); }
  return mapa;
}
const productos: Producto[] = [{ id: 1, nombre: 'Pan', precio: 2 }, { id: 2, nombre: 'Leche', precio: 1.5, etiquetas: ['frio'] }];
const grupos = agrupar(productos, p => (p.precio > 1.8 ? 'caro' : 'barato'));
const cambios: Partial<Claves<Producto>> = { cambiarNombre: v => console.log(v.length) };
const fijo = { a: [{ b: 1 }] } as const satisfies Hondo<{ a: { b: number }[] }>;
async function cargar(url: string): Promise<Estado> {
  try { const r = await fetch(url); return { tipo: 'listo', datos: await r.json() }; }
  catch (e) { return { tipo: 'error', motivo: e instanceof Error ? e : new Error(String(e)) }; }
}
document.querySelector('button')?.addEventListener('click', ev => console.log(ev.clientX, grupos.get('caro')?.[0]?.nombre, cambios, fijo.a[0].b));
cargar('/x').then(describir);
