// Dibujos del espacio: estrellas, planetas, cohetes y la luna del pie. Salen de docs/bocetos/comun.
import { quieto } from './comun';
import { fijo, FH, FM, TAU, type X } from './lienzo';
/** Un color por tipo: string, number, Date y null. */
export const C = ['#ff8440', '#6fc8ff', '#ffe066', '#c08bff'];
export const TIPOS = ['string', 'number', 'Date', 'null'];
const ORD = [3, 0, 2, 1], GRIS = '#55597a', FUEGO = ['#ff5a2e', '#ffb03b', '#fff3c4'];
type Par = [string, string];
export const P1: Par = ['#ff8440', '#ffab70'], P2: Par = ['#c08bff', '#dabaff'], P3: Par = ['#2f3f9e', '#4a5cc8'];

/** Resplandor barato: un degradado guardado por color. */
const HALOS: Record<string, HTMLCanvasElement> = {};
function halo(x: X, X: number, Y: number, r: number, color: string, a = 1) {
  let c = HALOS[color];
  if (!c) { c = HALOS[color] = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!, d = g.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, color); d.addColorStop(.25, color + '88'); d.addColorStop(.55, color + '22'); d.addColorStop(1, color + '00'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }
  const k = x.globalAlpha; x.globalAlpha = Math.max(0, Math.min(1, k * a)); x.drawImage(c, X - r, Y - r, r * 2, r * 2); x.globalAlpha = k;
}
export const estrellas = (x: X, w: number, h: number, t: number, n = 90, a = .7) => { for (let i = 0; i < n; i++) { x.globalAlpha = a * (.35 + .65 * Math.abs(Math.sin(t * (.3 + fijo(i, 3)) + i))); x.fillStyle = '#fff'; const r = .6 + fijo(i, 4) * 1.1; x.fillRect(fijo(i) * w, fijo(i, 2) * h, r, r); } x.globalAlpha = 1; };
/** Etiqueta legible de un tipo; se apaga y se tacha al descartarlo. */
export function rotulo(x: X, txt: string, X: number, Y: number, color: string, a: number, tam = 15) {
  x.save(); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.font = `700 ${tam}px ${FM}`; const m = x.measureText(txt).width, W = m + tam * 1.3, H = tam * 1.85;
  x.fillStyle = '#05060c'; x.strokeStyle = a > .5 ? color : '#777'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(X - W / 2, Y - H / 2, W, H, 6); x.fill(); x.stroke();
  x.fillStyle = a > .5 ? '#fff' : '#a5a5ad'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, X, Y + 1);
  if (a <= .5) { x.strokeStyle = '#a5a5ad'; x.beginPath(); x.moveTo(X - m / 2 - 2, Y); x.lineTo(X + m / 2 + 2, Y); x.stroke(); } x.restore();
}
/** Puntos repartidos dentro de un texto: sirven para escribir 2012 con la materia de cada mundo. */
const PUNTOS: Record<string, [number, number, number][]> = {};
export function puntos(w: number, h: number, paso: number, txt = '2012') {
  const k = [w | 0, h | 0, paso, txt].join(); if (PUNTOS[k]) return PUNTOS[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true })!; molde(x, w, h, txt, '#fff');
  const d = x.getImageData(0, 0, c.width, c.height).data, r: [number, number, number][] = [];
  for (let Y = paso / 2; Y < c.height; Y += paso) for (let X = paso / 2; X < c.width; X += paso) if (d[((Y | 0) * c.width + (X | 0)) * 4 + 3] > 120) r.push([X, Y, Math.random()]);
  return PUNTOS[k] = r;
}
/** Texto grande y centrado, para recortar un dibujo con su forma. */
function molde(x: X, w: number, h: number, txt: string, color: string) { const P = 900, fuente = FH; let s = h * .95; x.font = `${P} ${s}px ${fuente}`; s *= Math.min(1, w * .94 / x.measureText(txt).width); x.font = `${P} ${s}px ${fuente}`; x.textAlign = 'center'; const m = x.measureText(txt); x.fillStyle = color; x.fillText(txt, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); return s; }

export const veloz = (x: X, w: number, h: number, t: number, n: number, v: number, al: number) => { for (let i = 0; i < n; i++) { const z = .3 + fijo(i, 3), X = w - ((fijo(i) * w * 1.2 + t * v * z) % (w * 1.2)) + w * .1; x.globalAlpha = al * z; x.fillStyle = i % 7 ? '#fff' : C[1]; x.fillRect(X, fijo(i, 2) * h, 2 + v * z * .09, 1.6); } x.globalAlpha = 1; };
export const planeta = (x: X, X: number, Y: number, r: number, [c, c2]: Par, an?: string) => { x.save(); x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fillStyle = c; x.fill(); x.clip(); x.fillStyle = c2; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(X + r * (fijo(i, 6) - .5) * 1.4, Y - r + r * .42 * (i + .4), r * (.5 + fijo(i)), r * .09, -.12, 0, TAU); x.fill(); } x.fillStyle = '#0005'; x.beginPath(); x.arc(X + r * .45, Y + r * .3, r * 1.1, 0, TAU); x.rect(X + 3 * r, Y - 2 * r, -5 * r, 4 * r); x.fill('evenodd'); x.restore(); if (an) { x.strokeStyle = an; x.lineWidth = r * .13; x.beginPath(); x.ellipse(X, Y, r * 1.75, r * .4, -.25, -.45, Math.PI + .45); x.stroke(); } };
export const llama = (x: X, X: number, Y: number, s: number, t: number) => { halo(x, X - s * .5, Y, s * 1.7, FUEGO[0], .7); ([[FUEGO[0], 1.5, .42], [FUEGO[1], 1.05, .3], [FUEGO[2], .6, .17]] as [string, number, number][]).forEach(([c, l, g], k) => { const L = s * l * (.85 + .15 * Math.sin(t * 31 + k * 2) + .1 * Math.sin(t * 53)); x.fillStyle = c; x.beginPath(); x.moveTo(X, Y - s * g); x.quadraticCurveTo(X - L * .5, Y - s * g * 1.1, X - L, Y); x.quadraticCurveTo(X - L * .5, Y + s * g * 1.1, X, Y + s * g); x.fill(); }); };
/** Cohete en vertical con la base en (X, Y). `s` es su ancho. */
function nave(x: X, X: number, Y: number, s: number, t: number, fuego: number) {
  if (fuego) { x.save(); x.translate(X, Y); x.rotate(-Math.PI / 2); llama(x, 0, 0, s * .95 * fuego, t); x.restore(); }
  const H = s * .82; x.fillStyle = '#fff'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(X + d * s * .45, Y - H); x.lineTo(X + d * s * .95, Y + s * .1); x.lineTo(X + d * s * .45, Y); x.fill(); }
  [C[3], C[0], C[2]].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.roundRect(X - s / 2, Y - H * (i + 1), s, H - 2, 3); x.fill(); });
  const y = Y - H * 3; x.fillStyle = C[1]; x.beginPath(); x.moveTo(X - s / 2, y - 2); x.bezierCurveTo(X - s / 2, y - s * .7, X - s * .2, y - s * 1.15, X, y - s * 1.35); x.bezierCurveTo(X + s * .2, y - s * 1.15, X + s / 2, y - s * .7, X + s / 2, y - 2); x.fill();
  x.fillStyle = '#0003'; x.fillRect(X + s * .22, Y - H * 3, s * .28, H * 3 - 2); x.fillStyle = '#fff'; x.beginPath(); x.arc(X, y - s * .42, s * .17, 0, TAU); x.fill();
}
/** El mismo cohete, volando hacia la derecha con la cola en (X, Y). */
export const vuela = (x: X, X: number, Y: number, s: number, t: number, fuego = 1.1, giro = 0) => { x.save(); x.translate(X, Y); x.rotate(Math.PI / 2 + giro); nave(x, 0, 0, s, t, fuego); x.restore(); };
/** El paseo lunar del pie, con un cohete pequeño que cruza el cielo despacio. */
export function luna(x: X, w: number, h: number, t: number) {
      estrellas(x, w, h, t, Math.round(w / 9), .8); const m = w < 700, S = (X: number) => h - 24 + Math.sin(X / w * 6 + 1) * 5; planeta(x, w * (m ? .86 : .3), h * .34, h * .17, P1, C[2]); x.fillStyle = '#3c4db4'; x.beginPath(); x.moveTo(0, h); for (let X = 0; X <= w + 10; X += 10) x.lineTo(X, S(X)); x.lineTo(w, h); x.fill();
      for (let i = 0; i < w / 110; i++) { const X = 40 + i * 110 + fijo(i, 6) * 40, r = 7 + fijo(i, 7) * 13, Y = S(X) + 11; x.fillStyle = '#2a378c'; x.beginPath(); x.ellipse(X, Y, r, r * .28, 0, 0, TAU); x.fill(); x.strokeStyle = '#6476dd'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(X, Y + 1, r, r * .28, 0, .1, Math.PI - .1); x.stroke(); }
      { // cruza el cielo en un arco suave y deja una estela que se deshace
        const V = m ? 15 : 24, f = quieto ? (m ? .2 : .42) : (t % V) / V, X = (q: number) => -50 + (w + 130) * q, Y = (q: number) => h * (.4 - .2 * Math.sin(q * Math.PI)) + Math.sin(q * 16) * 2.5, s = h * .085;
        for (let i = 1; i < 26; i++) { const q = f - i * 5 / (w + 130); if (q < 0) break; x.globalAlpha = .55 * (1 - i / 26); x.fillStyle = i % 3 ? '#dfe4ff' : C[2]; x.beginPath(); x.arc(X(q) - s * 1.4, Y(q) + (fijo(i) - .5) * i * .25, 1.9 - i * .045, 0, TAU); x.fill(); } x.globalAlpha = 1;
        vuela(x, X(f), Y(f), s, t, 1.1, Math.atan2(Y(f + .01) - Y(f), X(f + .01) - X(f)));
      }
      const fx = w * (m ? .42 : .62), fw = 62, fh = 32, fy = S(fx) - 78; x.fillStyle = '#e8ecff'; x.fillRect(fx - 3, fy - 3, 3, S(fx) - fy + 5); for (let X = 0; X < fw; X += 2) { const f = X / fw, d = Math.sin(f * 6 - t * 3.4) * 4 * f; x.fillStyle = C[0]; x.fillRect(fx + X, fy + d, 2.5, fh); x.fillStyle = C[2]; x.fillRect(fx + X, fy + d + fh - 5, 2.5, 5); const z = Math.cos(f * 6 - t * 3.4) * f; x.fillStyle = z > 0 ? `rgba(0,0,0,${z * .22})` : `rgba(255,255,255,${-z * .22})`; x.fillRect(fx + X, fy + d, 2, fh); }
      const rx = (t * 34) % (w + 160) - 80, ry = S(rx) - 1, inc = Math.cos(rx / w * 6 + 1) * 30 / w; x.save(); x.translate(rx, ry); x.rotate(inc); x.fillStyle = '#dfe4ff'; x.beginPath(); x.roundRect(-26, -21, 50, 10, 3); x.fill(); x.fillStyle = C[2]; x.fillRect(-26, -14, 50, 3); x.strokeStyle = '#dfe4ff'; x.lineWidth = 2; x.beginPath(); x.moveTo(14, -21); x.lineTo(14, -36); x.moveTo(-14, -21); x.lineTo(-20, -34); x.stroke(); x.fillStyle = C[1]; x.beginPath(); x.roundRect(8, -42, 14, 8, 2); x.fill(); x.fillStyle = Math.sin(t * 5) > 0 ? C[0] : '#5a2a30'; x.beginPath(); x.arc(-20, -36, 3, 0, TAU); x.fill(); for (const q of [-18, 0, 17]) { x.fillStyle = '#080c26'; x.beginPath(); x.arc(q, -6, 7, 0, TAU); x.fill(); x.strokeStyle = '#aeb8ee'; x.lineWidth = 2; x.stroke(); x.beginPath(); x.moveTo(q + Math.cos(t * 5) * 5, -6 + Math.sin(t * 5) * 5); x.lineTo(q - Math.cos(t * 5) * 5, -6 - Math.sin(t * 5) * 5); x.stroke(); } x.restore();
      const e = .56, sal = Math.max(0, Math.sin(t * 1.5)), ax = fx - 42, br = Math.sin(t * 3) * .3; x.save(); x.translate(ax, S(ax) + 1 - sal * 24); x.scale(e, e); x.fillStyle = '#aeb8ee'; x.beginPath(); x.roundRect(-20, -54, 13, 30, 4); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-14, -52, 28, 32, 9); x.roundRect(-13, -24, 11, 24 - sal * 5, 4); x.roundRect(2, -24, 11, 24, 4); x.fill(); x.save(); x.translate(12, -46); x.rotate(-1.9 + br); x.beginPath(); x.roundRect(-4, 0, 9, 25, 4); x.fill(); x.restore(); x.beginPath(); x.arc(0, -66, 18, 0, TAU); x.fill(); x.fillStyle = '#101640'; x.beginPath(); x.roundRect(-9, -76, 24, 19, 9); x.fill(); x.fillStyle = C[1]; x.beginPath(); x.roundRect(5, -73, 6, 7, 3); x.fill(); x.fillStyle = C[0]; x.fillRect(-6, -42, 12, 8); x.restore();
}
/** El cohete de cuatro etapas. `a` es la intensidad de cada tipo: al llegar a 0, su etapa se suelta. */
export function etapas(x: X, w: number, h: number, t: number, a: number[]) { veloz(x, w, h, t, 46, 150, .75); planeta(x, w * .88, h * .95, h * .3, P3, C[1]); const L = Math.min(w * .19, 112), al = Math.min(h * .27, 74), x0 = w / 2 - L * 1.95 + Math.sin(t) * 4, y = h * .44 + Math.sin(t * 1.3) * 5; const pri = ORD.findIndex((k) => a[k] > .5);
ORD.forEach((k, p) => { const f = 1 - a[k], X = x0 + p * L - f * L * .55, Y = y + f * h * .36, punta = p === 3; x.save(); x.translate(X + L / 2, Y); x.rotate(-f * .2); if (p === pri) llama(x, -L / 2, 0, al * .95, t); x.globalAlpha = 1 - f * .55; x.fillStyle = f > .5 ? GRIS : C[k]; x.beginPath(); if (punta) { x.moveTo(-L / 2, -al / 2); x.bezierCurveTo(L * .3, -al / 2, L * .62, -al * .2, L * .72, 0); x.bezierCurveTo(L * .62, al * .2, L * .3, al / 2, -L / 2, al / 2); } else x.roundRect(-L / 2, -al / 2, L - 3, al, 5); x.fill(); x.fillStyle = '#ffffff55'; x.fillRect(-L / 2 + 4, -al * .4, L * (punta ? .75 : .9), al * .11); x.fillStyle = '#0003'; x.fillRect(-L / 2, al * .26, L * (punta ? .6 : .97), al * .24); if (p === 0) { x.fillStyle = '#fff'; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(-L * .5, s * al * .5); x.lineTo(-L * .62, s * al * .95); x.lineTo(L * .1, s * al * .5); x.fill(); } } x.globalAlpha = 1; rotulo(x, TIPOS[k], punta ? L * .03 : 0, 0, C[k], a[k], w < 420 ? 12.5 : 15); x.restore(); }); }
/** 2012 escrito con estelas. */
export function anio(x: X, w: number, h: number, t: number) { const P = puntos(w, h, 7); for (const [X, Y, r] of P) { const v = (t * (.25 + r * .3) + r * 9) % 1, k = Math.min(1, v * 3); x.globalAlpha = .35 + .65 * k; x.fillStyle = r < .55 ? '#fff' : r < .8 ? C[2] : C[0]; x.fillRect(X - (1 - k) * 12, Y, 4 + (1 - k) * 16, 4); } }
