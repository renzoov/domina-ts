export interface Linea {
  id: string;
  cantidad: number;
}

export interface Carrito {
  lineas: Linea[];
}

export function crearCarrito(): Carrito {
  return { lineas: [] };
}

export function anadir(carrito: Carrito, id: string, cantidad: number): void {
  const linea = carrito.lineas.find((l) => l.id === id);
  if (linea) linea.cantidad += cantidad;
  else carrito.lineas.push({ id, cantidad });
}
