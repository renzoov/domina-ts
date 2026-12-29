import type { Cliente } from './datos/cliente.ts';

/** Pide un cliente al servidor. */
export async function pideCliente(id: number): Promise<Cliente> {
  const r = await fetch(`https://tienda.example/clientes/${id}`);
  if (!r.ok) throw new Error(`El servidor contestó ${r.status}`);

  // ¿Seguro que es un cliente?
  const cliente = await r.json();
  return cliente;
}
