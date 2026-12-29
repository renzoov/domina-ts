/**
 * @typedef {object} Linea
 * @property {string} id
 * @property {number} cantidad
 */

/** @typedef {{ lineas: Linea[] }} Carrito */

/** @returns {Carrito} */
export function crearCarrito() {
  return { lineas: [] };
}

/**
 * @param {Carrito} carrito
 * @param {string} id
 * @param {number} cantidad
 */
export function anadir(carrito, id, cantidad) {
  const linea = carrito.lineas.find((l) => l.id === id);
  if (linea) linea.cantidad += cantidad;
  else carrito.lineas.push({ id, cantidad });
}
