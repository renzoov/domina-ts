// Ronda de imagen para redes (1200 × 630). Cada una: dibujo en canvas y texto encima. Como en la familia: nombre grande, una frase y un solo dibujo.
const FR = 'TypeScript a fondo, en español y gratis', NOM = (t, x = '') => `<p class="nm" style="font-size:${t}px;${x}">domina<b>.ts</b></p>`, FRA = (x = '', f = FR) => `<p class="fr2" style="${x}">${f}</p>`;
const LOG = (t, x = '') => `<div class="lg" style="${x}">${marca(0, { tam: t })}</div>`;
// Signos de TypeScript hechos de tramos: [ancho, ...tramos], en una caja de alto 1
const SIGNOS = [
  [.5, [[.5, .1], [0, .5], [.5, .9]]], [.5, [[0, .1], [.5, .5], [0, .9]]],
  [.45, [[.45, 0], [.2, .1], [.22, .4], [0, .5], [.22, .6], [.2, .9], [.45, 1]]], [.45, [[0, 0], [.25, .1], [.23, .4], [.45, .5], [.23, .6], [.25, .9], [0, 1]]],
  [.8, [[.4, 0], [.62, .3], [.6, .7], [.2, .7], [.18, .3], [.4, 0]], [[.6, .5], [.8, .85], [.6, .7]], [[.2, .5], [0, .85], [.2, .7]], [[.3, .7], [.4, 1], [.5, .7]]],
  [.1, [[.05, 0], [.05, .5], [.05, 1]]], [.7, [[0, .3], [.45, .3]], [[0, .65], [.45, .65]], [[.35, .05], [.7, .48], [.35, .92]]],
  [.35, [[.35, 0], [0, 0], [0, 1], [.35, 1]]], [.35, [[0, 0], [.35, 0], [.35, 1], [0, 1]]], [.5, [[0, .2], [.22, 0], [.5, .2], [.25, .5], [.25, .68]], [[.25, .95], [.26, .96]]],
];
const fondoE = (x, n = 170) => { x.fillStyle = PAL.f[0]; x.fillRect(0, 0, 1200, 630); estrellas(x, 1200, 630, 2, n, .9); };
/** Cohete horizontal de cuatro etapas con sus tipos. `fuera`: cuántas ya se soltaron. */
function cuatro(x, X, Y, L, s, fuera, letra) {
  const O = [3, 0, 2, 1]; O.forEach((k, i) => {
    const f = i < fuera, n = fuera - i; x.save(); x.translate(X + i * L + L / 2 - (f ? L * (.25 + .5 * n) : 0), Y + (f ? s * (.62 + .4 * n) : 0)); x.rotate(f ? -.28 - .2 * n : 0);
    if (i === fuera) llama(x, -L / 2, 0, s * .98, 3.2); x.fillStyle = f ? '#55597a' : C[k]; x.beginPath();
    if (i === 3) { x.moveTo(-L / 2, -s / 2); x.bezierCurveTo(L * .3, -s / 2, L * .62, -s * .2, L * .72, 0); x.bezierCurveTo(L * .62, s * .2, L * .3, s / 2, -L / 2, s / 2); } else x.roundRect(-L / 2, -s / 2, L - 5, s, 9); x.fill();
    x.fillStyle = '#ffffff55'; x.fillRect(-L / 2 + 6, -s * .4, L * (i === 3 ? .72 : .9), s * .1); x.fillStyle = '#0003'; x.fillRect(-L / 2, s * .26, L * (i === 3 ? .55 : .96), s * .24);
    if (!i) { x.fillStyle = f ? '#8a8fae' : '#fff'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(-L / 2, d * s / 2); x.lineTo(-L * .64, d * s * .98); x.lineTo(L * .12, d * s / 2); x.fill(); } }
    rotulo(x, TIPOS[k], 0, 0, C[k], f ? 0 : 1, letra); x.restore(); });
}
function signo(x, i, X, Y, s, c = C[1], al = 1) { const [an, ...L] = SIGNOS[i]; for (const P of L) { x.globalAlpha = al; x.strokeStyle = c; x.lineWidth = Math.max(2, s * .028); x.lineJoin = 'round'; x.beginPath(); P.forEach(([a, b], j) => x[j ? 'lineTo' : 'moveTo'](X + (a - an / 2) * s, Y + (b - .5) * s)); x.stroke(); for (const [a, b] of P) { halo(x, X + (a - an / 2) * s, Y + (b - .5) * s, s * .15, C[2], .9 * al); x.fillStyle = '#fff'; x.beginPath(); x.arc(X + (a - an / 2) * s, Y + (b - .5) * s, s * .034, 0, TAU); x.fill(); } } x.globalAlpha = 1; }
const humo = (x, X, Y, n, an, al) => { for (let i = 0; i < n; i++) { const d = fijo(i) * 2 - 1; x.fillStyle = ['#cfd6ff', '#aeb8ee', '#ffd9b8', '#8f9ad8'][i % 4]; x.beginPath(); x.arc(X + d * an, Y + (1 - fijo(i, 2) * (1 - Math.abs(d) * .7)) * al, 26 + fijo(i, 3) * 44 * (1 - Math.abs(d) * .45), 0, TAU); x.fill(); } };

const REDES = [
  { n: 'Logo al centro', t: 'El logo grande, el nombre y la frase, con planetas alrededor. La más directa.',
    d(x) { fondoE(x); planeta(x, 95, 115, 62, ...PAL.p2, C[2]); planeta(x, 1165, 600, 125, ...PAL.p3); planeta(x, 45, 610, 95, ...PAL.p1); planeta(x, 1085, 130, 40, ...PAL.p1, C[2]); },
    h: LOG(250, 'left:475px;top:34px') + NOM(170, 'inset:292px 0 auto;text-align:center') + FRA('inset:496px 0 auto;text-align:center') },
  { n: 'Paseo lunar', t: 'La escena de tu pie de página debajo del nombre.',
    d(x) { fondoE(x); x.save(); x.translate(0, 300); x.scale(2.36, 2.36); x.beginPath(); x.rect(0, 0, 510, 140); x.clip(); luna(x, 509, 140, 4.6, true); x.restore(); },
    h: NOM(176, 'inset:34px 0 auto;text-align:center') + FRA('inset:240px 0 auto;text-align:center') },
  { n: 'Suelta las etapas', t: 'El cohete de la portada, enorme, soltando los tipos que ya no pueden ser.',
    d(x) { fondoE(x); veloz(x, 1200, 630, 3, 60, 200, .6); cuatro(x, 330, 372, 184, 122, 2, 28); },
    h: NOM(150, 'left:56px;top:22px') + FRA('left:62px;top:202px') },
  { n: 'La portada', t: 'El título de la web a la izquierda y el cohete con el código a la derecha.',
    d(x) { fondoE(x); x.fillStyle = PAL.f[2]; x.strokeStyle = C[0]; x.lineWidth = 3; x.beginPath(); x.roundRect(600, 60, 548, 510, 26); x.fill(); x.save(); x.clip(); x.fillStyle = PAL.f[3]; x.fillRect(600, 60, 548, 510); x.beginPath(); x.rect(600, 60, 548, 250); x.clip(); veloz(x, 1200, 630, 3, 60, 200, .7); planeta(x, 1090, 330, 90, ...PAL.p3, C[1]); cuatro(x, 728, 158, 90, 66, 2, 16); x.restore(); x.beginPath(); x.roundRect(600, 60, 548, 510, 26); x.stroke(); x.fillStyle = '#ffffff38'; x.fillRect(601, 310, 546, 2); },
    h: `<div class="lk" style="left:56px;top:50px">${marca(0, { tam: 76 })}<span>domina<b>.ts</b></span></div><p class="nm" style="left:56px;top:172px;font-size:77px;line-height:1.04">Despega<br>con <b>solo<br>lo necesario</b></p>` + FRA('left:58px;top:448px;width:470px;font-size:34px;line-height:1.3') + `<pre class="cd" style="left:630px;top:330px;font-size:23px">${pinta("if (dato === null) {\n  return 'Sin dato';\n}\nif (typeof dato === 'string') {\n  return dato.toUpperCase();\n}")}</pre>` },
  { n: 'Planeta gigante', t: 'Un planeta naranja enorme y el cohete rodeándolo. Mucho aire y un color que se ve de lejos.',
    d(x) { fondoE(x); halo(x, 1070, 330, 520, C[0], .45); planeta(x, 1070, 330, 290, ...PAL.p1); x.strokeStyle = C[2]; x.lineWidth = 5; x.setLineDash([4, 16]); x.lineCap = 'round'; x.beginPath(); x.arc(1070, 330, 345, Math.PI * .7, Math.PI * 1.13); x.stroke(); x.setLineDash([]); const a = Math.PI * 1.17; x.save(); x.translate(1070 + Math.cos(a) * 345, 330 + Math.sin(a) * 345); x.rotate(a + Math.PI + .16); nave(x, 0, 0, 38, 3.2, 1.2); x.restore(); },
    h: LOG(150, 'left:52px;top:72px') + NOM(114, 'left:56px;top:246px') + FRA('left:60px;top:398px;width:480px;line-height:1.3') },
  { n: 'Una línea de código', t: 'Una línea real de TypeScript como protagonista, con el visto bueno del compilador.',
    d(x) { fondoE(x); x.fillStyle = PAL.f[3]; x.strokeStyle = C[1]; x.lineWidth = 3; x.beginPath(); x.roundRect(56, 262, 1088, 150, 24); x.fill(); x.stroke(); planeta(x, 1086, 106, 50, ...PAL.p2, C[2]); vuela(x, 826, 160, 32, 3.2, 1.1, -.14); },
    h: NOM(136, 'left:56px;top:44px') + `<pre class="cd" style="left:0;right:0;text-align:center;top:300px;font-size:43px">${pinta('const destino')}: <span class="ty">Luna</span> = <span class="st">despegar</span>(cohete);</pre><p class="fr2" style="left:62px;top:438px;font-size:32px;color:#3ee07f">Sin errores</p>` + FRA('left:62px;top:524px') },
  { n: 'Despegue', t: 'El cohete despega entre humo, justo en medio de la imagen.',
    d(x) { fondoE(x); planeta(x, 1112, 96, 44, ...PAL.p2, C[2]); halo(x, 930, 470, 420, PAL.fuego[0], .85); nave(x, 930, 392, 92, 3.2, 1.75); humo(x, 930, 560, 46, 320, 60); },
    h: LOG(130, 'left:54px;top:70px') + NOM(128, 'left:56px;top:216px') + FRA('left:62px;top:384px;width:520px;line-height:1.3') },
  { n: 'Constelaciones', t: 'El nombre en el centro y los signos de TypeScript dibujados con estrellas.',
    d(x) { fondoE(x, 260); [[0, 120, 130, 150], [4, 600, 112, 160], [1, 1080, 130, 150], [2, 105, 500, 150], [6, 330, 530, 110], [5, 600, 545, 100], [9, 850, 530, 120], [3, 1095, 500, 150], [7, 350, 120, 100], [8, 850, 120, 100]].forEach(([i, X, Y, s]) => signo(x, i, X, Y, s)); },
    h: NOM(172, 'inset:196px 0 auto;text-align:center') + FRA('inset:398px 0 auto;text-align:center') },
  { n: 'Nombre gigante', t: 'El nombre ocupa todo el ancho y dentro se ve el espacio.',
    d(x) { fondoE(x); const c = document.createElement('canvas'), e = x.getTransform().a; c.width = 1200 * e; c.height = 400 * e; const q = c.getContext('2d'); q.scale(e, e); molde(q, 1200, 400, 'domina.ts', 'Rubik', '#24308a'); const f = q.font, m = q.measureText('domina.ts'), y = 200 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2; q.globalCompositeOperation = 'source-atop'; veloz(q, 1200, 400, 3, 120, 120, 1); planeta(q, 180, 235, 95, ...PAL.p1, C[2]); planeta(q, 1040, 190, 110, ...PAL.p2, C[2]); planeta(q, 800, 290, 70, '#2bb5a0', '#63d8c6'); vuela(q, 420, 212, 66, 3.2, 1.2); q.globalCompositeOperation = 'source-over'; q.font = f; q.textAlign = 'center'; q.strokeStyle = C[0]; q.lineWidth = 6; q.lineJoin = 'round'; q.strokeText('domina.ts', 600, y); x.drawImage(c, 0, 66, 1200, 400); },
    h: FRA('inset:476px 0 auto;text-align:center;font-size:46px') },
  { n: 'De muchos tipos a uno', t: 'La idea del curso: cuatro tipos entran y sale uno.',
    d(x) { fondoE(x); const Y = [330, 402, 474, 546], X = 300; [0, 1, 2, 3].forEach((k, i) => { x.strokeStyle = k === 1 ? C[1] : '#55597a'; x.lineWidth = k === 1 ? 8 : 4; if (k !== 1) x.setLineDash([3, 12]); x.lineCap = 'round'; x.beginPath(); x.moveTo(X, Y[i]); if (k === 1) x.bezierCurveTo(X + 150, Y[i], X + 170, 438, X + 330, 438); else x.lineTo(X + 130, Y[i]); x.stroke(); x.setLineDash([]); rotulo(x, TIPOS[k], 190, Y[i], C[k], k === 1 ? 1 : 0, 34); }); halo(x, 690, 438, 220, PAL.fuego[0], .5); vuela(x, 720, 438, 84, 3.2, 1.3); planeta(x, 1130, 150, 70, ...PAL.p1, C[2]); },
    h: NOM(150, 'left:56px;top:28px') + FRA('left:62px;top:214px') },
];
/** Monta una imagen a tamaño real dentro de `el`. */
function monta(el, i) { const P = REDES[i], e = 2; el.className = 'og'; el.innerHTML = `<canvas width="${1200 * e}" height="${630 * e}"></canvas>${P.h}`; const x = el.firstChild.getContext('2d'); x.setTransform(e, 0, 0, e, 0, 0); x.lineJoin = 'round'; P.d(x); }
