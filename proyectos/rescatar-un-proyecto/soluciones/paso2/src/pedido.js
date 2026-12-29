import { anadir, crearCarrito } from './carrito.js';
import { agotado, buscar } from './catalogo.js';
import { descuento } from './cupones.js';
import { euros } from './dinero.js';

// El pedido llega de un formulario, en un texto: «taza:2,libreta:1»
export function comprar(texto, codigo) {
  const carrito = crearCarrito();
  for (const trozo of texto.split(',')) {
    const [id, cantidad] = trozo.split(':');
    if (agotado(id)) return `Agotado: ${id}`;
    anadir(carrito, id, Number(cantidad));
  }

  let total = 0;
  const recibo = [];
  for (const { id, cantidad } of carrito.lineas) {
    const producto = buscar(id);
    total += producto.precio * cantidad;
    recibo.push(`${cantidad} x ${producto.nombre}: ${euros(producto.precio * cantidad)}`);
  }
  const rebaja = descuento(codigo, total);
  if (rebaja) recibo.push(`Descuento: -${euros(rebaja)}`);
  recibo.push(`Total: ${euros(total - rebaja)}`);
  return recibo.join('\n');
}
