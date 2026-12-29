import { anadir, crearCarrito } from './carrito.ts';
import { agotado, buscar } from './catalogo.ts';
import { descuento } from './cupones.ts';
import { euros } from './dinero.ts';

// El pedido llega de un formulario, en un texto: «taza:2,libreta:1»
export function comprar(texto: string, codigo: string): string {
  const carrito = crearCarrito();
  for (const trozo of texto.split(',')) {
    const [id = '', cantidad] = trozo.split(':');
    if (agotado(id)) return `Agotado: ${id}`;
    anadir(carrito, id, Number(cantidad));
  }

  let total = 0;
  const recibo: string[] = [];
  for (const { id, cantidad } of carrito.lineas) {
    const producto = buscar(id);
    if (!producto) return `No existe: ${id}`;
    total += producto.precio * cantidad;
    recibo.push(`${cantidad} x ${producto.nombre}: ${euros(producto.precio * cantidad)}`);
  }
  const rebaja = descuento(codigo, total);
  if (rebaja) recibo.push(`Descuento: -${euros(rebaja)}`);
  recibo.push(`Total: ${euros(total - rebaja)}`);
  return recibo.join('\n');
}
