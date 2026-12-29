// Ronda de pie, con el orden de la familia: primero la franja animada y debajo el pie, con la firma pequeña al final.
// dibuja(x, w, h, t) pinta la franja; q es el segundo que se ve con «reducir movimiento»; f describe la animación de la firma.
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
// Signos de TypeScript hechos de tramos: [ancho, ...tramos], en una caja de alto 1
const SIGNOS = [
  [.5, [[.5, .1], [0, .5], [.5, .9]]], [.5, [[0, .1], [.5, .5], [0, .9]]],
  [.45, [[.45, 0], [.2, .1], [.22, .4], [0, .5], [.22, .6], [.2, .9], [.45, 1]]], [.45, [[0, 0], [.25, .1], [.23, .4], [.45, .5], [.23, .6], [.25, .9], [0, 1]]],
  [.8, [[.4, 0], [.62, .3], [.6, .7], [.2, .7], [.18, .3], [.4, 0]], [[.6, .5], [.8, .85], [.6, .7]], [[.2, .5], [0, .85], [.2, .7]], [[.3, .7], [.4, 1], [.5, .7]]],
  [.1, [[.05, 0], [.05, .5], [.05, 1]]], [.7, [[0, .3], [.45, .3]], [[0, .65], [.45, .65]], [[.35, .05], [.7, .48], [.35, .92]]],
  [.35, [[.35, 0], [0, 0], [0, 1], [.35, 1]]], [.35, [[0, 0], [.35, 0], [.35, 1], [0, 1]]], [.5, [[0, .2], [.22, 0], [.5, .2], [.25, .5], [.25, .68]], [[.25, .95], [.26, .96]]],
];
const LINEA = [['const ', 'kw'], ['destino', ''], [': ', ''], ['Luna', 'ty'], [' = ', ''], ['despegar', 'st'], ['(cohete);', '']];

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
  { n: 'El tuyo', t: 'La franja 9 con un cohete pequeño volando y el pie 10.', f: 'tiene un cohete diminuto que la sobrevuela', q: 1, k: 10,
    dibuja: (x, w, h, t) => luna(x, w, h, t, true) },
  { n: 'Base de lanzamiento', t: 'Tres plataformas que se turnan para despegar.', f: 'se enciende letra por letra', q: 5.6,
    dibuja(x, w, h, t) {
      const S = h - 14, s = h * .125; cielo(x, w, S, t); planeta(x, w * .36, h * .27, h * .11, ...PAL.p2, C[2]);
      x.fillStyle = '#0f1540'; x.beginPath(); x.moveTo(0, S); for (let i = 0; i <= 16; i++) x.lineTo(w * i / 16, S - 8 - fijo(i, 5) * 22); x.lineTo(w, S); x.fill();
      const P = w < 700 ? [.24, .76] : [.16, .5, .84], V = 13; P.forEach((p, i) => {
        const T = (t + i * V / P.length) % V, X = w * p, k = Math.max(0, T - 5), sube = k ** 2.5 * 9, luz = suave((T - 4.4) * 2) * (1 - suave((T - 7.2) / 1.4));
        if (luz) halo(x, X, S, h * .95, PAL.fuego[0], luz * .7); x.strokeStyle = '#7f8de0'; x.lineWidth = 1.5; const tx = X + s * 1.6, th = s * 4.3; x.strokeRect(tx, S - th, s * .6, th); x.beginPath(); for (let j = 0; j < 5; j++) { const y = S - th * j / 5; x.moveTo(tx, y); x.lineTo(tx + s * .6, y - th / 5); } const br = suave((T - 3.4) * 1.6); x.moveTo(tx, S - th * .55); x.lineTo(tx - s * (1 - br), S - th * .55 - s * br); x.stroke();
        for (let j = 0; j < 2; j++) { x.fillStyle = j ? '#3c4db4' : '#2f3f9e'; x.beginPath(); x.arc(X - s * (4.2 + j * 2.6), S, s * (1.25 - j * .3), Math.PI, TAU); x.fill(); x.fillStyle = Math.sin(t * 2 + i + j) > -.4 ? C[2] : '#1b2464'; x.fillRect(X - s * (4.2 + j * 2.6) - 2, S - s * .6, 4, 5); }
        if (T > 10) nave(x, X, S + s * 4 * (1 - suave((T - 10) / 2)), s, t, 0); else nave(x, X + (luz && !quieto ? Math.sin(t * 70) * .8 : 0), S - sube, s, t, T > 4.4 ? suave((T - 4.4) * 2) : 0);
        if (T > 4.5 && T < 9) for (let j = 0; j < 18; j++) { const a = (T - 4.5) * (.5 + fijo(j)), d = j % 2 ? 1 : -1; x.globalAlpha = Math.max(0, .75 - a * .26); x.fillStyle = j % 3 ? '#cfd6ff' : '#ffd9b8'; x.beginPath(); x.arc(X + d * a * 26 * (.3 + fijo(j, 2)), S - 2 - fijo(j, 3) * 9 * Math.min(1.5, a), 3 + a * 4 * fijo(j, 4), 0, TAU); x.fill(); } x.globalAlpha = 1;
      }); suelo(x, w, h, 14);
    } },
  { n: 'Remolque en órbita', t: 'Un cohete da la vuelta al planeta y remolca los cuatro tipos de la portada.', f: 'pasa como una ola', q: 5.4,
    dibuja(x, w, h, t) {
      cielo(x, w, h, t); const R = Math.max(w * 1.05, 700), cx = w / 2, cy = h + R - h * .3, ro = R + h * .3; halo(x, cx, cy, R * 1.14, C[1], .5); planeta(x, cx, cy, R, ...PAL.p3); x.strokeStyle = C[1]; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.stroke();
      const en = (d, f) => { const a = d / ro; x.save(); x.translate(cx + Math.sin(a) * ro, cy - Math.cos(a) * ro); x.rotate(a); f(); x.restore(); }, G = 330, v = 12, d = -w / 2 - 70 + (w + G + 140) * ((t % v) / v);
      x.strokeStyle = '#dfe4ff'; x.lineWidth = 1.5; x.beginPath(); for (let k = 0; k <= 20; k++) { const a = (d - G * k / 20) / ro; x.lineTo(cx + Math.sin(a) * ro, cy - Math.cos(a) * ro); } x.stroke();
      [[52, 1], [128, 0], [201, 2], [264, 3]].forEach(([o, k], i) => en(d - o - 10, () => rotulo(x, TIPOS[k], 0, Math.sin(t * 3 - i) * 2, C[k], 1, 13))); en(d, () => vuela(x, 0, 0, h * .13, t));
    } },
  { n: 'Paracaídas', t: 'Cápsulas de colores que bajan una tras otra y aterrizan con calma.', f: 'cae letra por letra en su sitio', q: 3,
    dibuja(x, w, h, t) {
      cielo(x, w, h, t); const S = h - 14, n = Math.max(4, Math.round(w / 115)), r = h * .16; suelo(x, w, h, 14);
      for (let i = 0; i < n; i++) { const V = 9, T = (t + fijo(i, 9) * V) % V, k = T / 5.2, cae = Math.max(0, 1 - k), vi = Math.sin(t * 1.7 + i * 2) * Math.min(1, cae * 4), X = w * (i + .5) / n + (fijo(i, 4) - .5) * 30 + vi * 8, y = S - cae * (h * 1.35), abre = cae > 0 ? 1 : Math.max(0, 1 - (k - 1) * 3.5), c = C[i % 4], al = 1 - suave((T - 8) / .9), u = r * .5; x.globalAlpha = al;
        if (abre > 0) { const py = y - u * 1.9 - r * 1.15 * abre; x.strokeStyle = '#dfe4ff'; x.lineWidth = 1; x.beginPath(); for (const q of [-1, -.35, .35, 1]) { x.moveTo(X, y - u * 1.7); x.lineTo(X + q * r + vi * 3, py); } x.stroke(); x.fillStyle = c; x.beginPath(); x.ellipse(X + vi * 3, py, r, r * .85 * abre, 0, Math.PI, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(X + vi * 3, py, r * .36, r * .85 * abre, 0, Math.PI, TAU); x.fill(); }
        x.save(); x.translate(X, y); x.rotate(vi * .14); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-u, 0); x.lineTo(-u * .5, -u * 1.7); x.lineTo(u * .5, -u * 1.7); x.lineTo(u, 0); x.fill(); x.fillStyle = c; x.fillRect(-u, -u * .32, u * 2, u * .32); x.beginPath(); x.arc(0, -u * .95, u * .28, 0, TAU); x.fill(); x.restore(); } x.globalAlpha = 1;
    } },
  { n: 'Constelaciones', t: 'Las estrellas se unen y dibujan los signos de TypeScript y un cohete.', f: 'titila como una estrella', q: 11,
    dibuja(x, w, h, t) {
      cielo(x, w, h, t); const s = h * .56, n = Math.max(4, Math.min(SIGNOS.length, Math.floor(w / 105))), paso = w / n, V = n * .75 + 6, T = quieto ? V - 2 : t % V, al = 1 - suave((T - V + 1.2) / 1.1), Y = (h - s) / 2;
      SIGNOS.slice(0, n).forEach(([an, ...L], i) => { const X = paso * (i + .5) - an * s / 2, pr = Math.max(0, Math.min(1, (T - .3 - i * .75) / 1.3)), dy = (i % 2 ? 1 : -1) * h * .06; L.forEach((P) => { const m = pr * (P.length - 1); x.globalAlpha = al * .9; x.strokeStyle = C[1]; x.lineWidth = 1.8; x.beginPath(); P.forEach(([a, b], j) => { if (j > Math.ceil(m)) return; let q = a, r = b; if (j > m) { const f = 1 - (j - m), [c, d] = P[j - 1]; q = c + (a - c) * f; r = d + (b - d) * f; } j ? x.lineTo(X + q * s, Y + dy + r * s) : x.moveTo(X + q * s, Y + dy + r * s); }); if (pr) x.stroke();
          P.forEach(([a, b], j) => { const on = pr > 0 && j <= m, br = .75 + .25 * Math.sin(t * 3 + j * 2 + i); x.globalAlpha = on ? al : .5 * al; if (on) halo(x, X + a * s, Y + dy + b * s, 11 * br, C[2], .8 * al); x.fillStyle = on ? '#fff' : '#8f9ad8'; x.beginPath(); x.arc(X + a * s, Y + dy + b * s, on ? 2.6 * br : 1.4, 0, TAU); x.fill(); }); }); }); x.globalAlpha = 1;
    } },
  { n: 'Estela de chispas', t: 'El cohete cruza la franja y sus chispas dejan escritos los signos del lenguaje.', f: 'recibe un brillo que la recorre', q: 6.5,
    dibuja(x, w, h, t) {
      veloz(x, w, h, t, 40, 60, .5); const m = w < 700, V = 10, T = t % V, v = w * 1.3 / 4, rx = -w * .1 + v * T, y = h / 2 + Math.sin(T * 2.4) * h * .16, P = puntos(w, h * .84, m ? 3 : 4, 'Rubik', m ? '<T>  A | B' : '<T>   A | B   { }   T[]   =>'), g = m ? 2.2 : 3, fin = Math.max(0, T - 8.4);
      for (const [X, Y, r] of P) { const e = (rx - X) / v; if (e < 0) continue; const k = suave(e / (.4 + r * .6)); x.globalAlpha = Math.max(0, (.4 + .6 * k) * (1 - fin / 1.5)); x.fillStyle = k < .6 ? PAL.fuego[1] : r < .6 ? C[0] : r < .85 ? C[2] : '#fff'; x.fillRect(X - (1 - k) * 26 * r + fin * fin * 70 * r, mez(y + (r - .5) * 14, Y + h * .08, k) + fin * fin * 40 * (r - .3), g, g); } x.globalAlpha = 1; if (rx < w * 1.15) vuela(x, rx, y, h * .15, t, 1.2, Math.cos(T * 2.4) * .14);
    } },
  { n: 'Letrero de luces', t: 'Un panel de la nave donde pasan los tipos hasta que queda uno.', f: 'parpadea como una luz', q: 9,
    dibuja(x, w, h, t) {
      const g = 4, L = 1720, R = Math.floor(h / g), K = Math.ceil(w / g), f = PIES.luces ??= {}; if (f.k !== `${w},${h}`) { const a = document.createElement('canvas'), b = document.createElement('canvas'); a.width = w; b.width = L; a.height = b.height = h; const p = a.getContext('2d'), q = b.getContext('2d'); p.fillStyle = '#1a2360'; for (let j = 0; j < R; j++) for (let i = 0; i < K; i++) p.fillRect(i * g + .6, j * g + .6, 2.6, 2.6); const al = Math.floor(h * .78 / g) * g, dy = Math.floor((h - al) / 2 / g) * g; const TX = [['string', C[0]], [' | ', '#fff'], ['number', C[1]], [' | ', '#fff'], ['Date', C[2]], [' | ', '#fff'], ['null', C[3]], ['  =>  ', '#fff'], ['number', C[1]]], todo = TX.map((z) => z[0]).join(''); q.font = '900 80px Rubik'; const an = (z) => q.measureText(z).width, fin = TX.map((_, i) => L * (.03 + .94 * an(TX.slice(0, i + 1).map((z) => z[0]).join('')) / an(todo))); for (const [X, Y] of puntos(L, al, g, 'Rubik', todo)) { q.fillStyle = TX[Math.max(0, fin.findIndex((z) => X < z + 1))][1]; q.fillRect((X / g | 0) * g + .4, dy + (Y / g | 0) * g + .4, 3.1, 3.1); } Object.assign(f, { k: `${w},${h}`, a, b }); }
      x.drawImage(f.a, 0, 0); const d = Math.floor((t * 75 % (L + 160)) / g) * g; for (let X = w * .9 - d - (L + 160); X < w; X += L + 160) x.drawImage(f.b, Math.round(X / g) * g, 0);
    } },
  { n: 'Una línea de código', t: 'Se escribe una línea de TypeScript, el compilador la acepta y el cohete despega llevándosela.', f: 'se escribe con su cursor', q: 4.2,
    dibuja(x, w, h, t) {
      cielo(x, w, h, t); const N = LINEA.reduce((a, l) => a + l[0].length, 0), s = Math.min(26, w * .9 / N / .6), an = s * .6, V = 10.5, T = t % V, n = Math.min(N, Math.floor(T * 14)), X0 = (w - an * N) / 2, Y = h / 2, k = Math.max(0, T - 4.6), rx = -90 + k * k * w * .12 + k * w * .12, COL = { kw: PAL.kw, ty: C[1], st: C[2], '': '#fff' };
      x.font = `600 ${s}px 'IBM Plex Mono'`; x.textAlign = 'center'; x.textBaseline = 'middle'; let i = 0; for (const [txt, c] of LINEA) for (const l of txt) { if (i >= n) break; const X = X0 + an * (i + .5), e = Math.max(0, (rx + 34 - X) / w * 5); x.save(); x.globalAlpha = Math.max(0, 1 - e * 1.1); x.translate(X + e * 60, Y + e * e * 60 * (fijo(i) - .5)); x.rotate(e * (fijo(i, 2) - .5) * 5); x.fillStyle = COL[c]; x.fillText(l, 0, 0); x.restore(); i++; }
      if (T < 4.6 && (n < N || Math.sin(t * 7) > 0)) { x.fillStyle = C[0]; x.fillRect(X0 + an * n + 2, Y - s * .6, an * .8, s * 1.15); } if (T > 3 && k < .7) { x.globalAlpha = 1 - k / .7; x.font = '600 15px Rubik'; x.fillStyle = '#3ee07f'; x.fillText('Sin errores', w / 2, Y + s * 1.35); x.globalAlpha = 1; } if (k) vuela(x, rx, Y, h * .17, t, 1.3);
    } },
  { n: 'Suelta las etapas', t: 'El cohete de la portada cruza de lado a lado y va dejando atrás lo que sobra.', f: 'se separa y se vuelve a unir', q: 4.7,
    dibuja(x, w, h, t) {
      veloz(x, w, h, t, 60, 150, .75); planeta(x, w * .9, h * 1.05, h * .5, ...PAL.p3, C[1]); const s = h * .3, L = s * 1.55, V = 10, T = t % V, v = (w + L * 7) / 8.6, X = (q) => -L * 4 + v * q, y = h * .46 + Math.sin(t * 1.4) * 3, ORDEN = [C[3], C[0], C[2], C[1]], SU = [2.6, 4.2, 5.8];
      ORDEN.forEach((c, i) => { const f = i < 3 ? Math.max(0, T - SU[i]) : 0, px = X(T - f) + i * L + v * f * .45, py = y + f * f * 42; x.save(); x.translate(px + L / 2, py); x.rotate(-f * .9); x.globalAlpha = Math.max(0, 1 - f * .4); const vivo = f === 0 && (i === 0 || T > SU[i - 1]); if (vivo) llama(x, -L / 2, 0, s, t); x.fillStyle = f ? mezcla(c, Math.min(1, f * 1.5)) : c; x.beginPath(); if (i === 3) { x.moveTo(-L / 2, -s / 2); x.bezierCurveTo(L * .25, -s / 2, L * .55, -s * .2, L * .68, 0); x.bezierCurveTo(L * .55, s * .2, L * .25, s / 2, -L / 2, s / 2); } else x.roundRect(-L / 2, -s / 2, L - 2, s, 3); x.fill(); x.fillStyle = '#ffffff55'; x.fillRect(-L / 2 + 3, -s * .38, L * (i === 3 ? .6 : .88), s * .12); x.fillStyle = '#0003'; x.fillRect(-L / 2, s * .24, L * (i === 3 ? .5 : .97), s * .24);
        if (!i) { x.fillStyle = '#fff'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(-L / 2, d * s / 2); x.lineTo(-L * .62, d * s); x.lineTo(L * .15, d * s / 2); x.fill(); } } if (i === 3) { x.fillStyle = '#fff'; x.beginPath(); x.arc(L * .05, 0, s * .17, 0, TAU); x.fill(); } x.restore(); });
    } },
  { n: 'Paseo lunar', t: 'Un astronauta salta con poca gravedad, un vehículo pasa y la bandera ondea.', f: 'salta con poca gravedad', q: 1,
    dibuja: luna },
  { n: 'Viaje entre planetas', t: 'El cohete viaja en el centro mientras pasan planetas de todos los tamaños y algún cometa.', f: 'tiene un cohete diminuto que la sobrevuela', q: 3,
    dibuja(x, w, h, t) {
      veloz(x, w, h, t, 70, 70, .7); const A = w + 340, Q = [[0, .62, .3, PAL.p1, C[2]], [.17, .25, .12, PAL.p2], [.33, .98, .55, PAL.p3, C[1]], [.52, .3, .17, ['#2bb5a0', '#63d8c6']], [.66, .7, .22, PAL.p2, C[2]], [.84, .2, .3, PAL.p1]]; for (const [a, b, r, p, an] of Q) { const X = ((a * A - t * 95 * (.35 + r)) % A + A) % A - 170; planeta(x, X, b * h, r * h, ...p, an); }
      const c = (t % 7) / 1.6; if (c < 1) { const X = w * (1.05 - c * .8), Y = h * (.05 + c * .6); x.strokeStyle = '#fff'; x.lineCap = 'round'; for (let i = 0; i < 8; i++) { x.globalAlpha = 1 - i / 8; x.lineWidth = 3.2 - i * .35; x.beginPath(); x.moveTo(X + i * 11, Y - i * 5.5); x.lineTo(X + (i + 1) * 11, Y - (i + 1) * 5.5); x.stroke(); } x.globalAlpha = 1; } vuela(x, w * .5 - 30, h * .5 + Math.sin(t * 1.3) * 9, h * .17, t, 1.15, Math.cos(t * 1.3) * .08);
    } },
];
/** Apaga un color hacia el gris de los tipos descartados. */
function mezcla(c, k) { const n = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), a = n(c), b = n(PAL.gris); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`; }
const pie = (i) => `<footer class="pf pf${PIES[i].k ?? i}"><canvas class="fr" aria-hidden="true"></canvas><div class="fila">${marca(0, { tam: 48 })}<div><strong>domina<b>.ts</b></strong><p>${LEMA}</p><p class="por"><span>Creado por</span>${firma}${gato}</p></div></div></footer>`;
/** Pone en marcha la franja de un pie ya colocado en la página. */
function animaPie(el, i) {
  const P = PIES[i]; Promise.all([document.fonts.load('900 40px Rubik', '<T>'), document.fonts.load("600 20px 'IBM Plex Mono'", 'const'), document.fonts.load("700 13px 'IBM Plex Mono'", 'Date')]).then(() => { let t0; lienzo(el.querySelector('.fr'), (x, w, h, t) => { t0 ??= t; x.lineJoin = 'round'; P.dibuja(x, w, h, quieto ? P.q : t - t0); }, 2); });
}
