// Dibuja en un canvas solo mientras se ve. Con «reducir movimiento», un cuadro fijo.
import { quieto } from './comun';
export type X = CanvasRenderingContext2D;
export type Dibujo = (x: X, w: number, h: number, t: number, dt: number) => void;
export const TAU = Math.PI * 2, FM = "'IBM Plex Mono',monospace", FH = "'Rubik Variable',sans-serif";
/** Azar fijo: la misma semilla da siempre el mismo valor. */
export const fijo = (i: number, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const letras = Promise.all([`700 15px ${FM}`, `900 40px ${FH}`].map((f) => document.fonts.load(f, 'string 2012')));

/** Devuelve cómo volver a dibujar: solo hace falta cuando no hay movimiento. */
export function lienzo(c: HTMLCanvasElement, dibuja: Dibujo, nitidez = 1.5) {
  const x = c.getContext('2d')!;
  let w = 0, h = 0, id = 0, ve = false, antes = 0;
  const cuadro = (t: number, dt: number) => { x.setTransform(c.width / w, 0, 0, c.height / h, 0, 0); x.globalAlpha = 1; x.lineJoin = 'round'; x.clearRect(0, 0, w, h); dibuja(x, w, h, t, dt); };
  const fijalo = () => { if (quieto && w) cuadro(3, 0.03); };
  const bucle = (t: number) => { if (!ve || quieto) return; id = requestAnimationFrame(bucle); if (w) cuadro(t / 1000, Math.min(0.05, (t - antes) / 1000)); antes = t; };
  new ResizeObserver(() => { w = c.clientWidth; h = c.clientHeight; if (!w || !h) return; const d = Math.min(Math.max(devicePixelRatio, 1), nitidez); c.width = w * d; c.height = h * d; fijalo(); }).observe(c);
  new IntersectionObserver(([e]) => { ve = e.isIntersecting; cancelAnimationFrame(id); if (ve) id = requestAnimationFrame(bucle); }).observe(c);
  void letras.then(fijalo);
  return fijalo;
}
