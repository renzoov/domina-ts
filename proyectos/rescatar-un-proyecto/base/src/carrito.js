export function crearCarrito() {
  return { lineas: [] };
}

export function anadir(carrito, id, cantidad) {
  const linea = carrito.lineas.find((l) => l.id === id);
  if (linea) linea.cantidad += cantidad;
  else carrito.lineas.push({ id, cantidad });
}
