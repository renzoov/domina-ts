import { cierto, compila, igual, lanza, modulo, sonda } from './ayuda.mjs';
const usa = (t) => sonda(`import { anadir, crearCarrito } from '../${modulo('carrito')}';\nconst c = crearCarrito();\n${t}`);
export default [
  ['`anadir` no acepta una cantidad en texto', () => cierto(usa("anadir(c, 'taza', '2');").includes(2345), 'El compilador deja pasar anadir(carrito, \'taza\', \'2\')')],
  ['El carrito sabe qué tienen sus líneas', () => cierto(usa('c.lineas[0].cantidad.toFixed();\nc.lineas[0].cantidaz;').join() === '2551', 'c.lineas[0].cantidaz debería dar un error, y c.lineas[0].cantidad.toFixed(), no')],
  ['No queda ningún error', compila],
  ['Dos tazas y una taza son tres', () => igual(lanza(modulo('tienda'), 'taza:2,taza:1').sale, '3 x Taza: 25.50 €\nTotal: 25.50 €')],
];
