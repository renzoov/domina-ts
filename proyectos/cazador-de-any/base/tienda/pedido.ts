import { euros } from './dinero.ts';

export function leePedido(json: string): string {
  const total = JSON.parse(json).total;
  return euros(total);
}
