const cupones = {
  DESPEGUE: { clase: 'porcentaje', valor: 10 },
  LUNA: { clase: 'fijo', valor: 500 },
};

export function descuento(codigo, total) {
  const cupon = cupones[codigo];
  if (!cupon) return 0;
  switch (cupon.clase) {
    case 'porcentage':
      return Math.round((total * cupon.valor) / 100);
    case 'fijo':
      return Math.min(cupon.valor, total);
  }
  return 0;
}
