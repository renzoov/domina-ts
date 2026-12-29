// Resuelve cada ejercicio con el compilador antes de publicarlo. Si uno está mal planteado, la web no se construye.
import type { Ejercicio } from '../content.config';
import { enNodo } from '../motor/nodo.ts';
import { probarTipos, vetado } from '../motor/pruebas.ts';
import { enLinea } from './pinta.ts';
import { corre, revisa, tipoDe } from './revisa.ts';
const falla = (e: Ejercicio, t: string): never => { throw new Error(`Ejercicio «${e.id}»: ${t}`); };
/** Lo que el navegador necesita de cada ejercicio. */
export async function resolver(e: Ejercicio) {
  const donde = `Ejercicio «${e.id}»`;
  if (e.tipo === 'opciones') { if (e.codigo) await revisa(e.codigo, { espera: e.espera, opciones: e.opcionesTs, donde }); if (!e.opciones[e.correcta]) falla(e, 'no existe la opción correcta'); return { correcta: e.correcta }; }
  if (e.tipo === 'ordena') { if (new Set(e.pasos).size !== e.pasos.length) falla(e, 'hay dos pasos iguales'); return { pasos: e.pasos.map(enLinea) }; }
  if (e.tipo === 'compilador') {
    const r = await revisa(e.codigo, { donde });
    return { preguntas: e.preguntas.map((p) => {
      const t = tipoDe(r, p.nombre, p.vez), unida = (x: string) => x.replace(/"/g, "'").split(' | ').sort().join(' | '), k = p.opciones.findIndex((o) => unida(o) === unida(t.tipo));
      if (k < 0) falla(e, `el compilador dice «${t.tipo}» y no está entre las opciones de ${p.nombre}`);
      return { ini: t.ini, fin: t.fin, nombre: p.nombre, opciones: p.opciones, correcta: k };
    }) };
  }
  if (e.tipo === 'compila') {
    const prueba = async (c: string) => { const m = await enNodo(), r = m.revisar(`${c}\n${e.prueba}`, { js: true }), v = vetado(c, e.veto); return { v, errores: r.errores, sale: (await corre(r.correr!)).map((l) => l.t).join('\n') }; };
    const [a, b] = [await prueba(e.inicio), await prueba(e.solucion)];
    if (!a.errores.length && a.sale === e.salida && !a.v) falla(e, 'ya está resuelto de entrada');
    if (b.v || b.errores.length || b.sale !== e.salida) falla(e, `la solución no pasa: ${b.v ?? ''} ${b.errores.map((x) => x.texto)} sale «${b.sale}»`);
    return { inicio: e.inicio, solucion: e.solucion, prueba: e.prueba, salida: e.salida, veto: e.veto, pistas: e.pistas };
  }
  if (e.tipo === 'tipos') {
    const m = await enNodo(), a = probarTipos(m, e.inicio, e.pruebas), b = probarTipos(m, e.solucion, e.pruebas);
    if (a.notas.every((n) => n.bien) && !a.errores.length) falla(e, 'ya está resuelto de entrada');
    if (vetado(e.solucion, e.veto) || b.errores.length || b.notas.some((n) => !n.bien)) falla(e, `la solución no pasa: ${JSON.stringify(b)}`);
    return { inicio: e.inicio, solucion: e.solucion, pruebas: e.pruebas, veto: e.veto, pistas: e.pistas };
  }
  const r = await revisa(e.codigo, { donde, opciones: e.opcionesTs }), sale = (await corre(r.correr)).map((l) => l.t).join('\n');
  if (sale !== e.salida) falla(e, `al ejecutar sale «${sale}»`);
  return { linea: e.linea };
}
