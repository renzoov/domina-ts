import { total } from './carrito.ts';
import { productos } from './datos/productos.ts';
import { euros } from './dinero.ts';
import { recibo } from './vistas/recibo.ts';

const lineas = productos.map((producto) => ({ producto, cantidad: 1 }));
console.log(recibo(lineas), euros(total(lineas)));
