declare const marca: unique symbol;

/** Medios grados: de 0 a 719. Solo los da la función `medio` */
export type Medio = number & { [marca]: 'medio' };

const esMedio = (n: number): n is Medio => Number.isInteger(n) && n >= 0 && n < 720;

export function medio(n: number): Medio {
  if (!esMedio(n)) throw new RangeError(`No es un ángulo: ${n}`);
  return n;
}

/** Dónde mira la antena: «120:45» */
export type Punto = `${number}:${number}`;

export function gira(desde: Medio, cuanto: number): number {
  return (((desde + cuanto) % 720) + 720) % 720;
}
