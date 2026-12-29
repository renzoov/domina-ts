// Comprueba, al construir la web, que varios tipos escritos de distinta forma sean el mismo.
import { revisa } from './revisa.ts';
export const iguales = (define: string, tipos: string[], donde: string) => revisa(`${define}
type Aplana<T> = { [K in keyof T]: T[K] } & {};
type Igual<A, B> = (<X>() => X extends Aplana<A> ? 1 : 2) extends (<X>() => X extends Aplana<B> ? 1 : 2) ? true : false;
${tipos.slice(1).map((t, i) => `const paso${i + 1}: Igual<${tipos[0]}, ${t}> = true;`).join('\n')}`, { donde });
