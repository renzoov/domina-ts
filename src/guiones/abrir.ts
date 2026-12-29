// Pasa de código que se lee a código que se escribe: baja el editor y, detrás, el compilador.
import { encender, PESO } from '../motor/cliente';
import ficha from '../datos/motor.json';
import { uno } from './comun';
const VISTO = 'domina-ts:motor';
export const bajado = () => { try { return localStorage.getItem(VISTO) === ficha.version; } catch { return false; } };
/** El botón avisa del peso la primera vez. */
export const rotula = (b: HTMLElement, texto: string) => { b.textContent = bajado() ? texto : `${texto} (descarga ${PESO}, una vez)`; };
/** Enseña el avance de la descarga y devuelve si el compilador quedó listo. */
export async function prepara(caja: HTMLElement): Promise<boolean> {
  const c = uno('[data-carga]', caja);
  let barra: HTMLProgressElement | undefined;
  try {
    await encender((p) => {
      if (!barra) { c.innerHTML = '<span></span><progress max="1"></progress>'; barra = c.querySelector('progress')!; }
      c.firstElementChild!.textContent = p < 1 ? 'Descargando el compilador de TypeScript. Ya puedes escribir.' : 'Encendiendo el compilador…';
      if (p < 1) barra.value = p; else barra.removeAttribute('value');
    });
    c.replaceChildren();
    try { localStorage.setItem(VISTO, ficha.version); } catch { /* navegación privada */ }
    return true;
  } catch {
    c.textContent = 'No se pudo cargar el compilador: puede ser la conexión o la memoria del aparato. Puedes seguir con lo demás, o recargar la página para probar otra vez.';
    return false;
  }
}
/** Fila de signos para el teclado del teléfono. */
export function signos(caja: HTMLElement, mete: (s: string) => void) {
  const f = uno('[data-signos]', caja);
  f.hidden = false;
  f.querySelectorAll('button').forEach((b) => { b.onpointerdown = (e) => e.preventDefault(); b.onclick = () => mete(b.textContent!); });
}
