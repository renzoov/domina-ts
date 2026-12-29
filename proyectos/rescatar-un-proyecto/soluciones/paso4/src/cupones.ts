export interface Cupon {
  clase: 'porcentaje' | 'fijo';
  valor: number;
}

const cupones: Record<string, Cupon | undefined> = {
  DESPEGUE: { clase: 'porcentaje', valor: 10 },
  LUNA: { clase: 'fijo', valor: 500 },
};

export function descuento(codigo: string, total: number): number {
  const cupon = cupones[codigo];
  if (!cupon) return 0;
  switch (cupon.clase) {
    case 'porcentaje':
      return Math.round((total * cupon.valor) / 100);
    case 'fijo':
      return Math.min(cupon.valor, total);
  }
}
