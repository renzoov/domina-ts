// Ronda de pie. Cada uno: html(), dibuja(x, w, h, t) para su canvas, q (segundo que se ve con «reducir movimiento») y listo(el).
const AUTOR = '@renzoov', GH = 'https://github.com/renzoov';
const LEMA = 'TypeScript a fondo, en español y gratis. Tu progreso se guarda solo en este navegador.';
const gato = `<a class="gh" href="${GH}" target="_blank" rel="noopener noreferrer" aria-label="GitHub (se abre en otra pestaña)"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>`;
const nombre = () => `<p class="no-m">${marca(0, { tam: 48 })}<span>domina<b>.ts</b></span></p>`;
const texto = (por = `Creado por ${AUTOR}`) => `<div class="tx">${nombre()}<p>${LEMA}</p><p class="por"><span>${por}</span>${gato}</p></div>`;
const tela = `<canvas role="img" aria-label="${AUTOR}"></canvas>`;
const firma = `<span class="fi" role="img" aria-label="${AUTOR}">${[...AUTOR].map((l, i) => `<i aria-hidden="true" style="--i:${i}">${l}</i>`).join('')}</span>`;
const enlaces = (l) => l.map((t) => `<a href="#portada">${t}</a>`).join('');
const suave = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
/** Reparte la firma: tamaño y posición de cada letra para que ocupe como mucho `max` de ancho. */
function letras(x, max, alto) { let s = alto; x.font = `900 ${s}px Rubik`; s *= Math.min(1, max / x.measureText(AUTOR).width); x.font = `900 ${s}px Rubik`; let X = 0; const L = [...AUTOR].map((l) => { const a = x.measureText(l).width, r = { l, X: X + a / 2 }; X += a + s * .03; return r; }); return { s, L, W: X }; }
/** Cohete en vertical con la base en (X, Y). `s` es su ancho. */
function nave(x, X, Y, s, t, fuego) {
  if (fuego) { x.save(); x.translate(X, Y); x.rotate(-Math.PI / 2); llama(x, 0, 0, s * .95 * fuego, t); x.restore(); }
  const H = s * .82; x.fillStyle = '#fff'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(X + d * s * .45, Y - H); x.lineTo(X + d * s * .95, Y + s * .1); x.lineTo(X + d * s * .45, Y); x.fill(); }
  [C[3], C[0], C[2]].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.roundRect(X - s / 2, Y - H * (i + 1), s, H - 2, 3); x.fill(); });
  const y = Y - H * 3; x.fillStyle = C[1]; x.beginPath(); x.moveTo(X - s / 2, y - 2); x.bezierCurveTo(X - s / 2, y - s * .7, X - s * .2, y - s * 1.15, X, y - s * 1.35); x.bezierCurveTo(X + s * .2, y - s * 1.15, X + s / 2, y - s * .7, X + s / 2, y - 2); x.fill();
  x.fillStyle = '#0003'; x.fillRect(X + s * .22, Y - H * 3, s * .28, H * 3 - 2); x.fillStyle = '#fff'; x.beginPath(); x.arc(X, y - s * .42, s * .17, 0, TAU); x.fill();
}
const cielo = (x, w, h, t, n = 70) => estrellas(x, w, h, t, n, .8);
// Letras hechas de tramos rectos, para dibujarlas con estrellas
const TRAZOS = [
  [1.1, [[.7, .52], [.45, .42], [.28, .6], [.42, .8], [.66, .72], [.72, .42], [.78, .74], [1, .68], [1, .38], [.7, .12], [.3, .14], [0, .45], [.04, .85], [.36, 1.1], [.8, 1.04]]],
  [.6, [[0, 1], [0, .58], [0, .35]], [[0, .58], [.24, .37], [.58, .37]]],
  [.9, [[.05, .66], [.86, .63], [.76, .4], [.43, .32], [.08, .48], [.05, .8], [.4, 1], [.84, .9]]],
  [.82, [[0, 1], [0, .35]], [[0, .55], [.35, .33], [.72, .46], [.78, 1]]],
  [.84, [[0, .35], [.8, .35], [.02, 1], [.84, 1]]],
  [.88, [[.44, .32], [.84, .5], [.84, .82], [.44, 1], [.04, .82], [.04, .5], [.44, .32]]],
  [.88, [[.44, .32], [.84, .5], [.84, .82], [.44, 1], [.04, .82], [.04, .5], [.44, .32]]],
  [.86, [[0, .35], [.42, 1], [.84, .35]]],
];
const CODIGO = `const pie: Pie = {\n  curso: 'domina.ts',\n  idioma: 'español',\n  precio: 0,\n  autor: '${AUTOR}',\n};`;

const PIES = [
  { n: 'Plataforma de lanzamiento', t: 'Tu firma es el letrero de la base: se enciende letra por letra como cuenta atrás y el cohete despega.', q: 4.2,
    html: () => texto() + tela,
    dibuja(x, w, h, t) {
      const T = t % 12, S = h - 30, X = w * (w < 700 ? .79 : .8), s = Math.min(34, w * .075), sube = T > 5 ? (T - 5) ** 2.6 * 13 : 0, luz = T > 4.4 && T < 8.5 ? suave((T - 4.4) * 2) * (1 - suave((T - 7) / 1.5)) : 0;
      cielo(x, w, S, t); planeta(x, w * .56, h * .2, h * .08, ...PAL.p2, C[2]);
      x.fillStyle = '#0d1236'; x.beginPath(); x.moveTo(0, S); for (let i = 0; i <= 12; i++) x.lineTo(w * i / 12, S - 16 - fijo(i, 5) * 34); x.lineTo(w, S); x.fill();
      if (luz) { halo(x, X, S, h * 1.1, PAL.fuego[0], luz * .75); }
      x.fillStyle = '#1b2464'; x.fillRect(0, S, w, 30); x.fillStyle = '#2f3f9e'; x.fillRect(0, S, w, 3);
      // torre
      x.strokeStyle = '#7f8de0'; x.lineWidth = 2; const tx = X + s * 1.5, tw = s * .7, th = Math.min(h * .72, s * 5); x.strokeRect(tx, S - th, tw, th); x.beginPath(); for (let i = 0; i < 6; i++) { const y = S - th * i / 6; x.moveTo(tx, y); x.lineTo(tx + tw, y - th / 6); } x.stroke(); const br = suave((T - 3.6) * 1.6); x.beginPath(); x.moveTo(tx, S - th * .6); x.lineTo(tx - s * .95 * (1 - br), S - th * .6 - s * br); x.stroke(); x.fillStyle = Math.sin(t * 4) > 0 ? '#ff5a2e' : '#5a2a30'; x.beginPath(); x.arc(tx + tw / 2, S - th - 5, 4, 0, TAU); x.fill();
      // letrero
      const F = letras(x, w * (w < 700 ? .62 : .5), h * .34), fx = w < 700 ? 16 : Math.max(30, w * .04), by = S - 30; x.strokeStyle = '#4a5cc8'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i < 5; i++) { const px = fx + F.W * (i + .5) / 5; x.moveTo(px, by + F.s * .2); x.lineTo(px, S); } x.moveTo(fx - 8, by + F.s * .2); x.lineTo(fx + F.W + 8, by + F.s * .2); x.stroke();
      x.textAlign = 'center'; x.textBaseline = 'alphabetic'; F.L.forEach((l, i) => { const on = T > .5 + i * .45 && T < 11.2; if (on) halo(x, fx + l.X, by - F.s * .3, F.s * .75, C[0], .35); x.fillStyle = on ? (T > 4.4 && T < 8 ? C[2] : C[0]) : '#2a3472'; x.fillText(l.l, fx + l.X, by - 4); });
      if (T > 9.2) nave(x, X + (1 - suave((T - 9.2) / 2)) * w * .3, S, s, t, 0); else nave(x, X + (luz && !quieto ? Math.sin(t * 70) * 1.2 : 0), S - sube, s, t, T > 4.4 ? suave((T - 4.4) * 2) : 0);
      if (T > 4.5 && T < 9.5) for (let i = 0; i < 34; i++) { const k = (T - 4.5) * (.5 + fijo(i)), d = i % 2 ? 1 : -1; x.globalAlpha = Math.max(0, .8 - k * .24); x.fillStyle = i % 3 ? '#cfd6ff' : '#ffd9b8'; x.beginPath(); x.arc(X + d * k * 46 * (.3 + fijo(i, 2)), S - 4 - fijo(i, 3) * 22 * Math.min(1.6, k), 5 + k * 9 * fijo(i, 4), 0, TAU); x.fill(); } x.globalAlpha = 1;
    } },
  { n: 'Remolque en órbita', t: 'Un cohete da la vuelta al planeta y arrastra tu firma, letra por letra, sobre la curva.', q: 5.1,
    html: () => texto() + tela,
    dibuja(x, w, h, t) {
      cielo(x, w, h, t, 90); const R = Math.max(w * .75, 420), cy = h + R - h * .3, cx = w / 2, ro = R + h * .2, F = letras(x, w * .55, h * .3), v = 11, T = (t % v) / v;
      halo(x, cx, cy - R * .2, R * 1.25, C[1], .5); planeta(x, cx, cy, R, ...PAL.p3); x.strokeStyle = C[1]; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.stroke();
      x.setLineDash([3, 9]); x.strokeStyle = '#7f8de0'; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, ro + F.s * .3, 0, TAU); x.stroke(); x.setLineDash([]);
      const G = F.W + F.s * 2.4, ini = -w / 2 - F.s * 2, d = ini + (w + G + F.s * 4) * T; // recorrido sobre el arco
      const en = (s, f) => { const a = s / ro; x.save(); x.translate(cx + Math.sin(a) * ro, cy - Math.cos(a) * ro); x.rotate(a); f(); x.restore(); };
      x.textAlign = 'center'; x.textBaseline = 'alphabetic'; F.L.forEach((l, i) => en(d - F.s * 1.5 - F.W + l.X, () => { x.font = `900 ${F.s}px Rubik`; x.fillStyle = C[i % 4]; x.fillText(l.l, 0, Math.sin(t * 3 - i * .6) * 4); }));
      x.strokeStyle = '#fff'; x.lineWidth = 2; en(d - F.s * 1.1, () => { x.beginPath(); x.moveTo(-F.s * .35, -F.s * .3); x.lineTo(F.s * .5, -F.s * .3); x.stroke(); });
      en(d, () => { x.translate(-F.s * .5, -F.s * .3); x.rotate(Math.PI / 2); nave(x, 0, 0, F.s * .42, t, .9); });
    } },
  { n: 'Paracaídas', t: 'Cada letra de tu firma baja en su paracaídas, aterriza en su sitio y al rato vuelve a despegar.', q: 8,
    html: () => texto() + tela,
    dibuja(x, w, h, t) {
      cielo(x, w, h, t); const S = h - 24, F = letras(x, w * .86, h * .34), fx = (w - F.W) / 2, T = t % 13; x.fillStyle = '#1b2464'; x.fillRect(0, S, w, 24); x.fillStyle = C[1]; x.fillRect(0, S, w, 3);
      x.textAlign = 'center'; x.textBaseline = 'alphabetic'; F.L.forEach((l, i) => {
        const k = (T - .2 - fijo(i, 9) * 2.4) / 3.4, cae = Math.max(0, 1 - k), va = Math.max(0, T - 10.6 - i * .16), y = S - 3 - cae * (h + F.s * 1.5) - va * va * 230, vi = cae > 0 ? Math.sin(t * 1.8 + i * 2) : 0, X = fx + l.X + vi * 9 * Math.min(1, cae * 3), c = C[i % 4], abre = cae > 0 ? 1 : Math.max(0, 1 - (k - 1) * 4), r = F.s * .55;
        if (abre > 0) { const py = y - F.s * (.8 + .75 * abre); x.strokeStyle = '#dfe4ff'; x.lineWidth = 1.2; x.beginPath(); for (const q of [-1, -.35, .35, 1]) { x.moveTo(X, y - F.s * .7); x.lineTo(X + q * r + vi * 4, py); } x.stroke(); x.fillStyle = c; x.beginPath(); x.ellipse(X + vi * 4, py, r, r * .85 * abre, 0, Math.PI, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(X + vi * 4, py, r * .35, r * .85 * abre, 0, Math.PI, TAU); x.fill(); }
        if (va > 0) { x.save(); x.translate(X, y); x.rotate(-Math.PI / 2); llama(x, 0, 0, F.s * .45, t + i); x.restore(); }
        x.save(); x.translate(X, y); x.rotate(vi * .12); x.font = `900 ${F.s}px Rubik`; x.fillStyle = c; x.fillText(l.l, 0, i ? 0 : -F.s * .17); x.restore();
      });
    } },
  { n: 'Constelación', t: 'Las estrellas se unen una a una hasta escribir tu firma en el cielo.', q: 8,
    html: () => tela + texto(),
    dibuja(x, w, h, t) {
      cielo(x, w, h, t, 130); if (w > 700) planeta(x, w * .965, h * .14, h * .09, ...PAL.p1); const T = t % 13, tot = TRAZOS.reduce((a, l) => a + l[0] + .22, -.22), s = Math.min(h * .56, w * .88 / tot); let X = (w - tot * s) / 2, k = Math.min(1, T / 6.5) * 8; const al = 1 - suave((T - 11.6) / 1.2), Y = (h - s * 1.2) / 2;
      TRAZOS.forEach(([an, ...L], i) => { const pr = Math.max(0, Math.min(1, k - i)); L.forEach((P) => { const n = pr * (P.length - 1); x.globalAlpha = al * .9; x.strokeStyle = C[1]; x.lineWidth = 2; x.beginPath(); P.forEach(([a, b], j) => { if (j > Math.ceil(n)) return; let q = a, r = b; if (j > n) { const f = 1 - (j - n), [c, d] = P[j - 1]; q = c + (a - c) * f; r = d + (b - d) * f; } j ? x.lineTo(X + q * s, Y + r * s) : x.moveTo(X + q * s, Y + r * s); }); if (pr) x.stroke();
          P.forEach(([a, b], j) => { const on = pr > 0 && j <= n, br = .75 + .25 * Math.sin(t * 3 + j * 2 + i); x.globalAlpha = on ? al : .55 * al; if (on) halo(x, X + a * s, Y + b * s, 13 * br, C[2], .8 * al); x.fillStyle = on ? '#fff' : '#8f9ad8'; x.beginPath(); x.arc(X + a * s, Y + b * s, on ? 3.2 * br : 1.6, 0, TAU); x.fill(); }); }); X += (an + .22) * s; }); x.globalAlpha = 1;
    } },
  { n: 'Escrito con la estela', t: 'El cohete cruza la pantalla y sus chispas se quedan formando tu firma.', q: 7,
    html: () => texto() + tela,
    dibuja(x, w, h, t) {
      veloz(x, w, h, t, 40, 60, .5); const T = t % 11, v = (w * 1.35) / 4, rx = -w * .12 + v * T, y = h / 2 + Math.sin(T * 2.4) * h * .13, P = puntos(w, h * .86, w < 600 ? 4 : 6, 'Rubik', AUTOR), g = w < 600 ? 2.8 : 4.4, fin = Math.max(0, T - 9.3);
      for (const [X, Y, r] of P) { const e = (rx - X) / v; if (e < 0) continue; const k = suave(e / (.5 + r * .7)), fy = mez(y + (r - .5) * 26, Y + h * .07, k) + fin * fin * 60 * (r - .3), fx = X - (1 - k) * 34 * r + fin * fin * 90 * r; x.globalAlpha = Math.max(0, (.4 + .6 * k) * (1 - fin / 1.6)); x.fillStyle = k < .6 ? PAL.fuego[1] : r < .6 ? C[0] : r < .85 ? C[2] : '#fff'; x.fillRect(fx, fy, g, g); } x.globalAlpha = 1;
      if (rx < w * 1.2) { x.save(); x.translate(rx, y); x.rotate(Math.PI / 2 + Math.cos(T * 2.4) * .16); nave(x, 0, 0, Math.min(30, h * .13), t, 1.25); x.restore(); }
    } },
  { n: 'Tablero de la nave', t: 'Una cabina de mandos: tu progreso en un reloj, botones para moverte y la firma en luces.', q: 4,
    html: () => `<div class="reloj" role="img" aria-label="41 de 188 lecciones leídas"><b>41</b><span>de 188 lecciones</span></div><div class="cen">${nombre()}<p>${LEMA}</p><nav aria-label="Enlaces del pie">${enlaces(['Glosario', 'Novedades', 'Mi progreso', 'Reportar un problema'])}</nav></div><div class="led"><p class="por"><span>Creado por ${AUTOR}</span>${gato}</p>${tela}</div>`,
    dibuja(x, w, h, t) {
      const g = w < 420 ? 4 : 5, R = Math.floor(h / g), K = Math.floor(w / g), on = PIES.luces?.k === `${K},${R}` ? PIES.luces.s : (PIES.luces = { k: `${K},${R}`, s: new Set(puntos(K * g, R * g, g, 'Rubik', AUTOR).map(([X, Y]) => `${X / g | 0},${Y / g | 0}`)) }).s, bar = (t % 12) * K * .3;
      for (let j = 0; j < R; j++) for (let i = 0; i < K; i++) { const q = on.has(`${i},${j}`) && i < bar; x.fillStyle = q ? (Math.abs(i - (t * 40) % (K * 1.6)) < 4 ? '#fff' : C[2]) : '#1d2768'; x.fillRect(i * g + .8, j * g + .8, g - 1.4, g - 1.4); }
    } },
  { n: 'Escrito en TypeScript', t: 'El pie es un objeto con su tipo, que se escribe solo. Al terminar, el compilador da el visto bueno.', q: 0,
    html: () => `<div class="edt"><p class="pes"><b>pie.ts</b><span class="est">Revisando…</span></p><pre class="cod" role="img" aria-label="Curso domina.ts, en español, precio 0, autor ${AUTOR}"><code aria-hidden="true"></code></pre></div>${texto('Código en GitHub')}`,
    listo(el) {
      const c = el.querySelector('code'), e = el.querySelector('.est'), pon = (n) => { c.innerHTML = pinta(CODIGO.slice(0, n)) + '<i class="cur"></i>'; const ok = n >= CODIGO.length; e.textContent = ok ? 'Sin errores' : 'Revisando…'; e.classList.toggle('ok', ok); };
      if (quieto) return pon(CODIGO.length); let n = 0, id = 0; const sig = () => { pon(n); n = n > CODIGO.length + 90 ? 0 : n + 1; }; pon(0);
      new IntersectionObserver(([v]) => { clearInterval(id); if (v.isIntersecting) id = setInterval(sig, 55); }).observe(el);
    } },
  { n: 'El cohete es el pie', t: 'Cada etapa del cohete guarda una parte: enlaces, rutas, código y, en la punta, tu firma.', q: 3,
    html: () => `<div class="cab8">${nombre()}<p>${LEMA}</p></div><div class="nav8"><canvas aria-hidden="true"></canvas><nav class="e1" aria-label="Explora"><h3>Explora</h3>${enlaces(['Glosario', 'Novedades', 'Mi progreso'])}</nav><nav class="e2" aria-label="Rutas"><h3>Rutas</h3>${enlaces(['El lenguaje', 'TypeScript en el día a día', 'Por dentro'])}</nav><nav class="e3" aria-label="Código"><h3>Código</h3><a href="${GH}" target="_blank" rel="noopener noreferrer">GitHub</a><a href="#portada">Reportar un problema</a></nav><div class="e4"><h3>Creado por</h3>${firma}</div></div>`,
    dibuja(x, w, h, t) { if (w > h) { x.save(); x.translate(w / 2, 0); x.rotate(-Math.PI / 2); llama(x, 0, 0, h * .62, t); x.restore(); } else llama(x, w, h / 2, Math.min(w * .64, h * .8), t); } },
  { n: 'Bandera en la luna', t: 'Un astronauta salta con poca gravedad junto a una bandera con tu firma, que ondea.', q: 1,
    html: () => tela + texto(),
    dibuja(x, w, h, t) {
      cielo(x, w, h, t, 110); const m = w < 700, S = h - (m ? 46 : 64); planeta(x, m ? w * .14 : w * .56, h * .2, h * .1, ...PAL.p1, C[2]);
      const suelo = (X) => S + Math.sin(X / w * 5 + 1) * 12; x.fillStyle = '#3c4db4'; x.beginPath(); x.moveTo(0, h); for (let X = 0; X <= w + 10; X += 10) x.lineTo(X, suelo(X)); x.lineTo(w, h); x.fill();
      for (let i = 0; i < 9; i++) { const X = w * (.04 + i * .118), r = 10 + fijo(i, 7) * 22, Y = S + 24 + fijo(i, 8) * 24; x.fillStyle = '#2a378c'; x.beginPath(); x.ellipse(X, Y, r, r * .3, 0, 0, TAU); x.fill(); x.strokeStyle = '#6476dd'; x.lineWidth = 1.5; x.beginPath(); x.ellipse(X, Y + 1.5, r, r * .3, 0, .1, Math.PI - .1); x.stroke(); }
      const fw = Math.min(330, w * (m ? .62 : .3)), fh = fw * .32, fx = m ? w * .3 : w * .64, fy = Math.max(14, S - fh - (m ? 78 : 118)), F = letras(x, fw * .88, fh * .62), cw = 3; x.fillStyle = '#e8ecff'; x.fillRect(fx - 5, fy - 8, 5, suelo(fx) - fy + 12); x.beginPath(); x.arc(fx - 2.500, fy - 9, 5, 0, TAU); x.fill();
      const o = PIES.tela ??= document.createElement('canvas'); o.width = fw * 2; o.height = fh * 2; const q = o.getContext('2d'); q.scale(2, 2); q.fillStyle = C[0]; q.fillRect(0, 0, fw, fh); q.fillStyle = C[2]; q.fillRect(0, fh * .88, fw, fh * .12); q.font = x.font; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = '#180800'; q.fillText(AUTOR, fw / 2, fh * .47);
      for (let X = 0; X < fw; X += cw) { const f = X / fw, d = Math.sin(f * 7 - t * 3.4) * 9 * f; x.drawImage(o, X * 2, 0, cw * 2, fh * 2, fx + X, fy + d, cw + .6, fh); const s = Math.cos(f * 7 - t * 3.4) * f; x.fillStyle = s > 0 ? `rgba(0,0,0,${s * .2})` : `rgba(255,255,255,${-s * .2})`; x.fillRect(fx + X, fy + d, cw, fh); }
      const e = m ? .8 : 1.05, sal = Math.max(0, Math.sin(t * 1.5)), ax = fx - 74 * e, ay = suelo(ax) - sal * 46, br = Math.sin(t * 3) * .3; x.fillStyle = `rgba(8,12,38,${.5 - sal * .3})`; x.beginPath(); x.ellipse(ax, suelo(ax) + 4, 20 * e * (1 - sal * .3), 4, 0, 0, TAU); x.fill();
      x.save(); x.translate(ax, ay); x.scale(e, e); x.fillStyle = '#aeb8ee'; x.beginPath(); x.roundRect(-20, -54, 13, 30, 4); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-14, -52, 28, 32, 9); x.roundRect(-13, -24, 11, 24 - sal * 5, 4); x.roundRect(2, -24, 11, 24, 4); x.fill(); x.save(); x.translate(12, -46); x.rotate(-1.9 + br); x.beginPath(); x.roundRect(-4, 0, 9, 25, 4); x.fill(); x.restore(); x.beginPath(); x.arc(0, -66, 18, 0, TAU); x.fill(); x.fillStyle = '#101640'; x.beginPath(); x.roundRect(-9, -76, 24, 19, 9); x.fill(); x.fillStyle = C[1]; x.beginPath(); x.roundRect(5, -73, 6, 7, 3); x.fill(); x.fillStyle = C[0]; x.fillRect(-6, -42, 12, 8); x.restore();
    } },
  { n: 'Nombre gigante', t: 'El nombre de la web de lado a lado, como una ventana: dentro pasan estrellas, planetas y el cohete.', q: 4,
    html: () => `<canvas role="img" aria-label="domina.ts"></canvas><div class="baj"><p>${LEMA}</p><p class="por"><span>Creado por</span>${firma}${gato}</p></div>`,
    dibuja(x, w, h, t) {
      molde(x, w, h, 'domina.ts', 'Rubik', '#1a2470'); x.globalCompositeOperation = 'source-atop'; veloz(x, w, h, t, 120, 110, 1); const T = t % 14 / 14;
      [[.1, .75, .36, PAL.p1], [.5, .3, .26, PAL.p2, C[2]], [.86, .7, .42, PAL.p3, C[1]]].forEach(([a, b, r, p, an], i) => { const X = ((a * 1.5 - t * .018 * (1 + i * .3)) % 1.5 + 1.5) % 1.5 - .25; planeta(x, X * w, b * h, r * h, ...p, an); });
      x.save(); x.translate(w * (T * 1.5 - .15), h * (.55 + Math.sin(t) * .06)); x.rotate(Math.PI / 2); nave(x, 0, 0, h * .24, t, 1.2); x.restore();
      x.globalCompositeOperation = 'source-over'; x.strokeStyle = C[0]; x.lineWidth = Math.max(1.5, w / 600); const m = x.measureText('domina.ts'); x.textAlign = 'center'; x.strokeText('domina.ts', w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    } },
];
const pie = (i) => `<footer class="pf pf${i + 1}">${PIES[i].html()}</footer>`;
/** Pone en marcha un pie ya colocado en la página. */
function animaPie(el, i) {
  const P = PIES[i], c = el.querySelector('canvas'); P.listo?.(el);
  if (c && P.dibuja) document.fonts.load('900 40px Rubik', AUTOR).then(() => { let t0; lienzo(c, (x, w, h, t) => { t0 ??= t; x.lineJoin = 'round'; P.dibuja(x, w, h, quieto ? P.q : t - t0); }, 2); });
}
