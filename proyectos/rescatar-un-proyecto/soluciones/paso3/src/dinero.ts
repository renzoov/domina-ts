// El dinero va en céntimos, para no sumar decimales.
export function euros(centimos: number): string {
  return `${(centimos / 100).toFixed(2)} €`;
}
