const productos = [
  { id: 'taza', nombre: 'Taza', precio: 850, existencias: 12 },
  { id: 'libreta', nombre: 'Libreta', precio: 600, existencias: 40 },
  { id: 'cohete', nombre: 'Cohete de madera', precio: 2400, existencias: 0 },
];

export function buscar(id) {
  return productos.find((p) => p.id === id);
}

export function agotado(id) {
  return buscar(id).existensias === 0;
}
