// Pie elegido (2026-12-28): franja del paseo lunar con un cohete que cruza despacio y, debajo, la firma pequeña con su cohete diminuto.
const AUTOR = '@renzoov', GH = 'https://github.com/renzoov';
const LEMA = 'TypeScript a fondo, en español y gratis. Tu progreso se guarda solo en este navegador.';
const gato = `<a class="gh" href="${GH}" target="_blank" rel="noopener noreferrer" aria-label="GitHub (se abre en otra pestaña)"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>`;
const firma = `<span class="fi" role="img" aria-label="${AUTOR}">${[...AUTOR].map((l, i) => `<i aria-hidden="true" style="--i:${i}">${l}</i>`).join('')}</span>`;
const suave = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
/** Cohete en vertical con la base en (X, Y). `s` es su ancho. */
function nave(x, X, Y, s, t, fuego) {
  if (fuego) { x.save(); x.translate(X, Y); x.rotate(-Math.PI / 2); llama(x, 0, 0, s * .95 * fuego, t); x.restore(); }
  const H = s * .82; x.fillStyle = '#fff'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(X + d * s * .45, Y - H); x.lineTo(X + d * s * .95, Y + s * .1); x.lineTo(X + d * s * .45, Y); x.fill(); }
  [C[3], C[0], C[2]].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.roundRect(X - s / 2, Y - H * (i + 1), s, H - 2, 3); x.fill(); });
  const y = Y - H * 3; x.fillStyle = C[1]; x.beginPath(); x.moveTo(X - s / 2, y - 2); x.bezierCurveTo(X - s / 2, y - s * .7, X - s * .2, y - s * 1.15, X, y - s * 1.35); x.bezierCurveTo(X + s * .2, y - s * 1.15, X + s / 2, y - s * .7, X + s / 2, y - 2); x.fill();
  x.fillStyle = '#0003'; x.fillRect(X + s * .22, Y - H * 3, s * .28, H * 3 - 2); x.fillStyle = '#fff'; x.beginPath(); x.arc(X, y - s * .42, s * .17, 0, TAU); x.fill();
}
/** El mismo cohete, volando hacia la derecha con la cola en (X, Y). */
const vuela = (x, X, Y, s, t, fuego = 1.1, giro = 0) => { x.save(); x.translate(X, Y); x.rotate(Math.PI / 2 + giro); nave(x, 0, 0, s, t, fuego); x.restore(); };
const cielo = (x, w, h, t) => estrellas(x, w, h, t, Math.round(w / 9), .8);
const suelo = (x, w, h, alto, base = '#1b2464', borde = C[1]) => { x.fillStyle = base; x.fillRect(0, h - alto, w, alto); x.fillStyle = borde; x.fillRect(0, h - alto, w, 2); };

/** La luna del paseo lunar; con `cohete`, uno pequeño cruza el cielo. */
function luna(x, w, h, t, cohete) {
      cielo(x, w, h, t); const m = w < 700, S = (X) => h - 24 + Math.sin(X / w * 6 + 1) * 5; planeta(x, w * (m ? .86 : .3), h * .34, h * .17, ...PAL.p1, C[2]); x.fillStyle = '#3c4db4'; x.beginPath(); x.moveTo(0, h); for (let X = 0; X <= w + 10; X += 10) x.lineTo(X, S(X)); x.lineTo(w, h); x.fill();
      for (let i = 0; i < w / 110; i++) { const X = 40 + i * 110 + fijo(i, 6) * 40, r = 7 + fijo(i, 7) * 13, Y = S(X) + 11; x.fillStyle = '#2a378c'; x.beginPath(); x.ellipse(X, Y, r, r * .28, 0, 0, TAU); x.fill(); x.strokeStyle = '#6476dd'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(X, Y + 1, r, r * .28, 0, .1, Math.PI - .1); x.stroke(); }
      if (cohete) { // cruza el cielo en un arco suave y deja una estela que se deshace
        const V = m ? 15 : 24, f = quieto ? (m ? .2 : .42) : (t % V) / V, X = (q) => -50 + (w + 130) * q, Y = (q) => h * (.4 - .2 * Math.sin(q * Math.PI)) + Math.sin(q * 16) * 2.5, s = h * .085;
        for (let i = 1; i < 26; i++) { const q = f - i * 5 / (w + 130); if (q < 0) break; x.globalAlpha = .55 * (1 - i / 26); x.fillStyle = i % 3 ? '#dfe4ff' : C[2]; x.beginPath(); x.arc(X(q) - s * 1.4, Y(q) + (fijo(i) - .5) * i * .25, 1.9 - i * .045, 0, TAU); x.fill(); } x.globalAlpha = 1;
        vuela(x, X(f), Y(f), s, t, 1.1, Math.atan2(Y(f + .01) - Y(f), X(f + .01) - X(f)));
      }
      const fx = w * (m ? .42 : .62), fw = 62, fh = 32, fy = S(fx) - 78; x.fillStyle = '#e8ecff'; x.fillRect(fx - 3, fy - 3, 3, S(fx) - fy + 5); for (let X = 0; X < fw; X += 2) { const f = X / fw, d = Math.sin(f * 6 - t * 3.4) * 4 * f; x.fillStyle = C[0]; x.fillRect(fx + X, fy + d, 2.5, fh); x.fillStyle = C[2]; x.fillRect(fx + X, fy + d + fh - 5, 2.5, 5); const z = Math.cos(f * 6 - t * 3.4) * f; x.fillStyle = z > 0 ? `rgba(0,0,0,${z * .22})` : `rgba(255,255,255,${-z * .22})`; x.fillRect(fx + X, fy + d, 2, fh); }
      const rx = (t * 34) % (w + 160) - 80, ry = S(rx) - 1, inc = Math.cos(rx / w * 6 + 1) * 30 / w; x.save(); x.translate(rx, ry); x.rotate(inc); x.fillStyle = '#dfe4ff'; x.beginPath(); x.roundRect(-26, -21, 50, 10, 3); x.fill(); x.fillStyle = C[2]; x.fillRect(-26, -14, 50, 3); x.strokeStyle = '#dfe4ff'; x.lineWidth = 2; x.beginPath(); x.moveTo(14, -21); x.lineTo(14, -36); x.moveTo(-14, -21); x.lineTo(-20, -34); x.stroke(); x.fillStyle = C[1]; x.beginPath(); x.roundRect(8, -42, 14, 8, 2); x.fill(); x.fillStyle = Math.sin(t * 5) > 0 ? C[0] : '#5a2a30'; x.beginPath(); x.arc(-20, -36, 3, 0, TAU); x.fill(); for (const q of [-18, 0, 17]) { x.fillStyle = '#080c26'; x.beginPath(); x.arc(q, -6, 7, 0, TAU); x.fill(); x.strokeStyle = '#aeb8ee'; x.lineWidth = 2; x.stroke(); x.beginPath(); x.moveTo(q + Math.cos(t * 5) * 5, -6 + Math.sin(t * 5) * 5); x.lineTo(q - Math.cos(t * 5) * 5, -6 - Math.sin(t * 5) * 5); x.stroke(); } x.restore();
      const e = .56, sal = Math.max(0, Math.sin(t * 1.5)), ax = fx - 42, br = Math.sin(t * 3) * .3; x.save(); x.translate(ax, S(ax) + 1 - sal * 24); x.scale(e, e); x.fillStyle = '#aeb8ee'; x.beginPath(); x.roundRect(-20, -54, 13, 30, 4); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-14, -52, 28, 32, 9); x.roundRect(-13, -24, 11, 24 - sal * 5, 4); x.roundRect(2, -24, 11, 24, 4); x.fill(); x.save(); x.translate(12, -46); x.rotate(-1.9 + br); x.beginPath(); x.roundRect(-4, 0, 9, 25, 4); x.fill(); x.restore(); x.beginPath(); x.arc(0, -66, 18, 0, TAU); x.fill(); x.fillStyle = '#101640'; x.beginPath(); x.roundRect(-9, -76, 24, 19, 9); x.fill(); x.fillStyle = C[1]; x.beginPath(); x.roundRect(5, -73, 6, 7, 3); x.fill(); x.fillStyle = C[0]; x.fillRect(-6, -42, 12, 8); x.restore();
}
const PIES = [
  { n: 'Paseo lunar', q: 1, k: 10,
    dibuja: (x, w, h, t) => luna(x, w, h, t, true) },
];
const pie = (i) => `<footer class="pf pf${PIES[i].k ?? i}"><canvas class="fr" aria-hidden="true"></canvas><div class="fila">${marca(0, { tam: 48 })}<div><strong>domina<b>.ts</b></strong><p>${LEMA}</p><p class="por"><span>Creado por</span>${firma}${gato}</p></div></div></footer>`;
/** Pone en marcha la franja de un pie ya colocado en la página. */
function animaPie(el, i) {
  const P = PIES[i]; Promise.all([document.fonts.load('900 40px Rubik', '<T>'), document.fonts.load("600 20px 'IBM Plex Mono'", 'const'), document.fonts.load("700 13px 'IBM Plex Mono'", 'Date')]).then(() => { let t0; lienzo(el.querySelector('.fr'), (x, w, h, t) => { t0 ??= t; x.lineJoin = 'round'; P.dibuja(x, w, h, quieto ? P.q : t - t0); }, 2); });
}
