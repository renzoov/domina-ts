// Estructura y textos comunes de los bocetos. Cada boceto llama a boceto({...}) con su mundo.
// Los tipos y errores que se muestran salieron de TypeScript 7.1; aquí van ya calculados.
const TIPOS = ['string', 'number', 'Date', 'null'];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, TAU = Math.PI * 2;
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const az = (a = 1, b = 0) => b + Math.random() * (a - b), mez = (a, b, f) => a + (b - a) * f;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const union = (v) => TIPOS.filter((_, i) => v[i]).join(' | ') || 'never';

/** Colorea TypeScript. ‹texto¦tipo› muestra su tipo al tocarlo; ‹!texto¦mensaje› lo subraya como error. */
function pinta(c) {
  const re = /‹(!?)([^¦]+)¦([^›]+)›|(\/\/[^\n]*)|('[^'\n]*')|\b(function|const|let|return|if|else|interface|typeof|instanceof|in|new|switch|case)\b|\b(string|number|boolean|null|undefined|never|void|Date|Usuario|Pez|Ave)\b|\b(\d+(?:\.\d+)?)\b/g;
  let r = '', u = 0, m;
  while ((m = re.exec(c))) {
    r += esc(c.slice(u, m.index)); u = re.lastIndex;
    if (m[2]) r += m[1] ? `<span class="err" title="${esc(m[3])}">${pinta(m[2])}</span>` : `<button class="ver" data-tipo="${esc(m[2] + ': ' + m[3])}">${esc(m[2])}</button>`;
    else r += `<span class="${m[4] ? 'cm' : m[5] ? 'st' : m[6] ? 'kw' : m[7] ? 'ty' : 'nu'}">${esc(m[0])}</span>`;
  }
  return r + esc(c.slice(u));
}
const cod = (c, x = '') => `<pre class="cod ${x}" tabindex="0"><code>${pinta(c)}</code></pre>`;
const lineas = (c) => `<pre class="cod lineas" tabindex="0"><code>${c.split('\n').map((l) => `<span class="l">${pinta(l) || ' '}</span>`).join('')}</code></pre>`;

/** Dibuja en un canvas solo mientras se ve; con «reducir movimiento», un cuadro fijo. */
function lienzo(c, dibuja, nitidez = 1.5) {
  const x = c.getContext('2d'); let w = 0, h = 0, id = 0, ve = false, antes = 0;
  const cuadro = (t, dt) => { x.setTransform(c.width / w, 0, 0, c.height / h, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); dibuja(x, w, h, t, dt); };
  const bucle = (t) => { if (!ve || quieto) return; id = requestAnimationFrame(bucle); if (w) cuadro(t / 1000, Math.min(.05, (t - antes) / 1000)); antes = t; };
  new ResizeObserver(() => { w = c.clientWidth; h = c.clientHeight; if (!w || !h) return; const d = Math.min(Math.max(devicePixelRatio, 1), nitidez); c.width = w * d; c.height = h * d; if (quieto) cuadro(3, .03); }).observe(c);
  new IntersectionObserver(([e]) => { ve = e.isIntersecting; cancelAnimationFrame(id); if (ve) id = requestAnimationFrame(bucle); }).observe(c);
  return () => { if (quieto && w) cuadro(3, .03); };
}

/** Resplandor barato: un degradado guardado por color. */
const HALOS = {};
function halo(x, X, Y, r, color, a = 1) {
  let c = HALOS[color];
  if (!c) { c = HALOS[color] = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, color); d.addColorStop(.25, color + '88'); d.addColorStop(.55, color + '22'); d.addColorStop(1, color + '00'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }
  const k = x.globalAlpha; x.globalAlpha = Math.max(0, Math.min(1, k * a)); x.drawImage(c, X - r, Y - r, r * 2, r * 2); x.globalAlpha = k;
}
const VAR = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), FM = () => VAR('--fm'), FH = () => VAR('--fh');
const TIRAS = {};
/** Cortina de luz: intensa abajo y transparente arriba. */
function tira(color) { let c = TIRAS[color]; if (c) return c; c = TIRAS[color] = document.createElement('canvas'); c.width = 4; c.height = 128; const g = c.getContext('2d'), d = g.createLinearGradient(0, 0, 0, 128); d.addColorStop(0, color + '00'); d.addColorStop(.6, color + '66'); d.addColorStop(.93, color); d.addColorStop(1, color + '00'); g.fillStyle = d; g.fillRect(0, 0, 4, 128); return c; }
const estrellas = (x, w, h, t, n = 90, a = .7) => { for (let i = 0; i < n; i++) { x.globalAlpha = a * (.35 + .65 * Math.abs(Math.sin(t * (.3 + fijo(i, 3)) + i))); x.fillStyle = '#fff'; const r = .6 + fijo(i, 4) * 1.1; x.fillRect(fijo(i) * w, fijo(i, 2) * h, r, r); } x.globalAlpha = 1; };
/** Etiqueta legible de un tipo; se apaga y se tacha al descartarlo. */
function rotulo(x, txt, X, Y, color, a, tam = 15) {
  x.save(); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.font = `700 ${tam}px ${FM()}`; const m = x.measureText(txt).width, W = m + tam * 1.3, H = tam * 1.85;
  x.fillStyle = '#05060c'; x.strokeStyle = a > .5 ? color : '#777'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(X - W / 2, Y - H / 2, W, H, 6); x.fill(); x.stroke();
  x.fillStyle = a > .5 ? '#fff' : '#a5a5ad'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, X, Y + 1);
  if (a <= .5) { x.strokeStyle = '#a5a5ad'; x.beginPath(); x.moveTo(X - m / 2 - 2, Y); x.lineTo(X + m / 2 + 2, Y); x.stroke(); } x.restore();
}
/** Puntos repartidos dentro de un texto: sirven para escribir 2012 con la materia de cada mundo. */
const PUNTOS = {};
function puntos(w, h, paso, fuente, txt = '2012') {
  const k = [w | 0, h | 0, paso, txt].join(); if (PUNTOS[k]) return PUNTOS[k];
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); molde(x, w, h, txt, fuente, '#fff');
  const d = x.getImageData(0, 0, c.width, c.height).data, r = [];
  for (let Y = paso / 2; Y < c.height; Y += paso) for (let X = paso / 2; X < c.width; X += paso) if (d[((Y | 0) * c.width + (X | 0)) * 4 + 3] > 120) r.push([X, Y, Math.random()]);
  return PUNTOS[k] = r;
}
/** Azar fijo: la misma semilla da siempre el mismo valor. */
const fijo = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
/** Texto grande y centrado, para recortar un dibujo con su forma. */
function molde(x, w, h, txt, fuente, color) { const P = VAR('--fw') || 400; let s = h * .95; x.font = `${P} ${s}px ${fuente}`; s *= Math.min(1, w * .94 / x.measureText(txt).width); x.font = `${P} ${s}px ${fuente}`; x.textAlign = 'center'; const m = x.measureText(txt); x.fillStyle = color; x.fillText(txt, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); return s; }

const PASOS = [
  { v: [1, 1, 1, 1], l: 0, t: 'Al entrar, <code>dato</code> puede ser cualquiera de los cuatro.' },
  { v: [1, 1, 1, 0], l: 4, t: 'El <code>if</code> de <code>null</code> termina con <code>return</code>. Aquí abajo, <code>null</code> ya no puede llegar.' },
  { v: [0, 1, 1, 0], l: 8, t: '<code>typeof dato === \'string\'</code> se llevó los textos. Quedan dos.' },
  { v: [0, 1, 0, 0], l: 12, t: '<code>instanceof Date</code> se llevó las fechas. Solo queda <code>number</code>, y <code>toFixed</code> es seguro.' },
];
const CENTRAL = `function mostrar(dato: string | number | Date | null) {\n  if (dato === null) {\n    return 'Sin dato';\n  }\n  // aquí null ya no llega\n  if (typeof dato === 'string') {\n    return dato.toUpperCase();\n  }\n  // aquí string ya no llega\n  if (dato instanceof Date) {\n    return dato.getFullYear();\n  }\n  return dato.toFixed(2);\n}`;
const PRUEBAS = [
  ['Sin comprobar', null, [1, 1, 1, 1], null, 'Nada se ha comprobado: siguen los cuatro. Si llamas a <code>toFixed</code>, el compilador se queja.'],
  ['=== null', 'dato === null', [0, 0, 0, 1], [1, 1, 1, 0], 'La igualdad separa un valor exacto. Es la forma más clara de quitar <code>null</code>.'],
  ['typeof', "typeof dato === 'string'", [1, 0, 0, 0], [0, 1, 1, 1], '<code>typeof</code> sirve para los primitivos: textos, números, booleanos…'],
  ['instanceof', 'dato instanceof Date', [0, 0, 1, 0], [1, 1, 0, 1], '<code>instanceof</code> sirve para lo que se crea con una clase, como <code>Date</code>.'],
];
const HCOD = `function mostrar(dato: string | number | Date | null) {\n  if (dato === null) return 'Sin dato';\n  if (typeof dato === 'string') return dato.toUpperCase();\n  if (dato instanceof Date) return dato.getFullYear();\n  return dato.toFixed(2);\n}`;
const HERO = [
  [0, 'Entra un <b>dato</b>. Puede ser cuatro cosas distintas, y TypeScript las tiene todas en cuenta.'],
  [1, 'Si era <b>null</b>, la función ya terminó. Quedan tres.'],
  [2, 'Si era un <b>string</b>, también terminó. Quedan dos.'],
  [4, 'Se fue <b>Date</b>. Aquí solo puede ser <b>number</b>, y <code>toFixed</code> es seguro.'],
];

function boceto(d) {
  const yo = Math.max(0, Math.min(LOGOS.length, new URLSearchParams(location.search).get('logo') || 1) - 1), otro = (k) => `cohete.html?logo=${(yo + k + LOGOS.length) % LOGOS.length + 1}`;
  document.title = 'domina.ts';
  document.head.insertAdjacentHTML('beforeend', `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(marca(yo, { baldosa: true, tam: 32 }))}">`);
  const nom = (n) => { let i = 0; return `<span class="nom" aria-hidden="true">${n.split(' ').map((p) => `<span class="w">${[...p].map((c) => `<i style="--i:${i++}">${c}</i>`).join('')}</span>`).join(' ')}</span><span class="oculto">${n}</span>`; };
  const cuantas = (r) => r.s.reduce((a, s) => a + s.l.length, 0);
  const menu = (k, ab) => { const R = TEMARIO[k]; return `<p class="lt">${R.n}</p><p class="ln">${k ? 0 : 41} de ${cuantas(R)} lecciones leídas</p><div class="av"><i style="width:${k ? 0 : 37}%"></i></div><ol class="secs">${R.s.map((s) => { const h = k ? 0 : s.n < 5 ? s.l.length : s.n === 5 ? 2 : 0; return `<li><details${s.n === ab ? ' open' : ''} class="${h === s.l.length ? 'hecha' : ''}"><summary><i class="nodo" aria-hidden="true"></i><span class="nu">${s.n}</span><span>${esc(s.t)}</span><span class="co">${h}/${s.l.length}</span></summary><ol class="les">${s.l.map((l, i) => `<li><a href="#leccion"${s.n === 5 && i === 2 ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ol></details></li>`; }).join('')}</ol><div class="cam"><p>Para el camino</p>${['Rayos TS', '¿Cuál uso?', 'Errores del compilador', 'Glosario', 'Mi progreso'].map((x) => `<a href="#portada">${x}</a>`).join('')}</div>`; };
  const nar = (id) => `<div class="nar" id="${id}"><div class="dib"><canvas aria-hidden="true"></canvas></div><p class="queda" aria-live="polite"><span>dato:</span> <b></b></p></div>`;
  document.body.insertAdjacentHTML('afterbegin', `
<aside class="lat"><a class="marca" href="#portada">${marca(yo)}<span>domina<b>.ts</b><small>${d.lema}</small></span></a><button class="abrir" aria-expanded="false">Temario y buscador</button><div class="in"><div class="busca"><span>Buscar un tema</span><kbd>/</kbd></div><nav aria-label="Temario" id="menu"></nav></div></aside>
<canvas id="fondo" aria-hidden="true"></canvas><div class="todo"><header class="top"><a class="pro" href="#portada">Proyectos</a><div role="group" aria-label="Rutas del curso">${TEMARIO.map((l, i) => `<button data-k="${i}">${l.n}</button>`).join('')}</div></header>
<main id="portada">
<section class="hero">${d.escena ? '<canvas class="escena" aria-hidden="true"></canvas>' : ''}<div class="txt"><h1>${d.titulo}</h1><p class="ba">${d.bajada}</p><div class="bts"><a class="bt" href="#leccion">Empezar</a><a class="bt d" href="#camino">Ver el camino</a></div><p class="no">25 secciones y 188 lecciones. Gratis y sin cuentas.</p></div>
<div class="panel demoh"><div class="cab"><b>${d.panel}</b><span class="et"></span></div><div class="dib"><canvas aria-hidden="true"></canvas></div>${lineas(HCOD)}<p class="di" aria-live="polite"></p><div class="bts"><button class="bt d" data-ant>Anterior</button><button class="bt" data-sig>Siguiente</button><button class="bt d" data-auto>Pausar</button><span class="ptos" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div></div></section>
<section class="blo porq"><h2>¿Por qué TypeScript?</h2><ul class="tres"><li><h3>El <code>undefined</code> inesperado</h3>${cod("usuario.nombre\n// Cannot read properties\n// of undefined")}<p>Pides <code>usuario.nombre</code> y ese usuario no llegó. JavaScript falla con la página abierta.</p><p class="so">TypeScript te obliga a mirar antes de usarlo.</p></li><li><h3>El dato que no era</h3>${cod("const precio = '12 €';\nprecio * 3;\n// NaN")}<p>Esperabas un número y llegó <code>'12 €'</code>. La cuenta da <code>NaN</code> y nadie avisa.</p><p class="so">TypeScript lo subraya mientras escribes.</p></li><li><h3>El cambio que rompe lejos</h3>${cod("producto.precio\nproducto.importe\n// undefined")}<p>Renombras una propiedad y se rompen tres archivos que no recordabas.</p><p class="so">TypeScript te da la lista completa.</p></li></ul></section>
<section class="blo prue"><h2>Pruébalo aquí</h2><p>¿Qué le pasas a <code>total</code>? Elige un valor y mira qué dice el compilador.</p><div class="panel dosc"><div class="cu2"></div><div class="lado"><div class="seg" id="vals"><button>'12 €'</button><button>undefined</button><button>12</button></div><p class="dice" aria-live="polite"></p></div></div></section>
<section class="blo aub"><div class="au"><h2>Quién lo creó</h2><div class="an" role="img" aria-label="2012"><canvas></canvas></div><div class="aut"><div><p class="len">${nom('TypeScript')}</p><p class="pub">Microsoft lo presentó el 1 de octubre de 2012</p></div><div><h3>${nom('Anders Hejlsberg')}</h3><p>Dirigió su diseño. Antes creó Turbo Pascal, participó en Delphi y diseñó C#. Quería que el JavaScript de los proyectos grandes se pudiera cambiar sin miedo.</p><p class="enl"><a href="#portada">Lee la historia completa</a><a href="#portada">También creó C#: domina.csharp</a></p></div></div></div></section>
<section class="blo" id="camino"><h2>El camino</h2><div class="lin">${TEMARIO.map((l, i) => `<button data-k="${i}"><b>${l.n}</b><span>${['De tu primer tipo a programar con ellos.', 'Configurar, validar datos, probar, migrar y publicar.', 'Qué hace el compilador con tu código.'][i]}</span><em>${l.s.length} secciones, ${cuantas(l)} lecciones</em></button>`).join('')}</div></section>
<footer class="pie"><b>domina.ts</b><span>Un curso gratis y en español para aprender TypeScript a fondo.</span><span>Creado por Renzo Osorio</span></footer></main>

<article class="lec" id="leccion"><div class="cuerpo"><header><p class="mig"><b>5.3</b> Uniones y estrechamiento <span>12 minutos</span></p><h1>Estrechar: de muchos tipos a uno</h1><p class="pre">Una variable puede ser cuatro cosas distintas. Con cada pregunta que le haces, TypeScript descarta las que ya no pueden ser.</p></header>
<section><h2>Míralo</h2><p>Esta función funciona con <code>'hola'</code>. Con <code>null</code>, rompe la página. TypeScript lo ve antes de que pase.</p>${cod(`function gritar(texto: string | null) {\n  return ‹!texto¦'texto' is possibly 'null'.›.toUpperCase();\n}`)}<p class="msj"><b>'texto' is possibly 'null'.</b> El texto puede ser <code>null</code>, y <code>null</code> no tiene <code>toUpperCase</code>.</p></section>
<section><h2>Pruébalo</h2><p>Cambia solo la pregunta y mira qué queda dentro del <code>if</code>.</p><div class="panel pb"><div class="seg" id="preg">${PRUEBAS.map((p) => `<button>${p[0]}</button>`).join('')}</div>${nar('n1')}<div class="pcod"></div><p class="di" aria-live="polite"></p></div></section>
<section><h2>La idea</h2><p>El compilador lee tu código de arriba abajo y lleva una lista de lo que <code>dato</code> puede ser. Cada comprobación tacha algo de esa lista. A eso se le llama <strong>estrechar</strong>.</p><p>No cambia el valor: cambia lo que TypeScript <em>sabe</em> de él.</p><div class="panel idea">${nar('n2')}<div class="icod">${lineas(CENTRAL)}</div><p class="di" aria-live="polite"></p><div class="bts"><button class="bt d" data-a>Anterior</button><button class="bt" data-s>Siguiente</button><button class="bt d" data-r>Reproducir</button><span class="cual"></span></div></div>
<p>Hay cuatro preguntas que TypeScript entiende muy bien:</p><div class="tab"><table><thead><tr><th>Pregunta</th><th>Úsala con</th><th>Ejemplo</th></tr></thead><tbody><tr><td><code>typeof</code></td><td>Textos, números, booleanos</td><td><code>typeof dato === 'string'</code></td></tr><tr><td><code>instanceof</code></td><td>Lo creado con una clase</td><td><code>dato instanceof Date</code></td></tr><tr><td><code>in</code></td><td>Objetos con propiedades distintas</td><td><code>'nadar' in animal</code></td></tr><tr><td><code>===</code></td><td>Un valor exacto</td><td><code>dato === null</code></td></tr></tbody></table></div></section>
<section><h2>El código</h2><p>Toca <code>animal</code> en cada línea: su tipo cambia según dónde estés.</p><div class="panel edi"><div class="cab"><b>mover.ts</b><span>Sin errores</span></div>${cod(`function mover(‹animal¦Pez | Ave›: Pez | Ave) {\n  if ('nadar' in ‹animal¦Pez | Ave›) {\n    ‹animal¦Pez›.nadar();\n  } else {\n    ‹animal¦Ave›.volar();\n  }\n}`)}<p class="tip" aria-live="polite">Toca una variable para ver su tipo.</p><div class="bts"><a class="bt d" href="#leccion">Abrir en Rayos</a></div></div></section>
<section><h2>¿Por qué no compila?</h2><p>Quieres saber si <code>quien</code> es un <code>Usuario</code>, y parece lógico preguntarlo así:</p>${cod(`interface Usuario { nombre: string }\n\nfunction saludar(quien: Usuario | string) {\n  if (quien instanceof ‹!Usuario¦'Usuario' only refers to a type, but is being used as a value here.›) {\n    return quien.nombre;\n  }\n}`)}<p class="msj"><b>'Usuario' only refers to a type, but is being used as a value here.</b> Una <code>interface</code> se borra al compilar. Al ejecutar no queda ningún <code>Usuario</code> con quien comparar. Pregunta por lo que sí existe: <code>typeof quien === 'string'</code>.</p></section>
<section><h2>Ahora lo entiendes</h2><p>La función del principio, con una sola pregunta más:</p>${cod(`function gritar(texto: string | null) {\n  if (texto === null) return '';\n  return texto.toUpperCase(); // texto: string\n}`)}</section>
<section class="res"><h2>En resumen</h2><ul><li>Una unión es una lista de posibilidades.</li><li>Cada comprobación tacha las que ya no pueden ser.</li><li>Tras un <code>return</code>, lo que entró en ese <code>if</code> no sigue bajando.</li><li><code>instanceof</code> pide una clase; una <code>interface</code> no sirve.</li></ul><p class="sig"><a class="bt" href="#leccion">Siguiente: la trampa de la veracidad</a></p></section></div>
<aside class="prac panel" aria-label="Práctica"><div class="cab"><b>¡A practicar!</b><span class="lle">0 de 4</span></div><div class="fich"></div><div class="ej" aria-live="polite"></div></aside></article></div>
<nav class="nb" aria-label="Logos"><a href="${otro(-1)}" aria-label="Logo anterior">‹</a><a href="index.html">Logo${yo ? ` ${yo}` : ''}: ${LOGOS[yo].n}</a><a href="#portada">Portada</a><a href="#leccion">Lección</a><a href="${otro(1)}" aria-label="Logo siguiente">›</a></nav>`);

  // Rutas y menú
  const ruta = (k, ab) => { $('#menu').innerHTML = menu(k, ab); $$('.top button').forEach((b, i) => b.setAttribute('aria-pressed', i === k)); };
  $$('[data-k]').forEach((b) => b.onclick = () => ruta(+b.dataset.k)); ruta(0, 5);
  $('.abrir').onclick = (e) => { const a = $('.lat').classList.toggle('ab'); e.currentTarget.setAttribute('aria-expanded', a); };
  // Cada mundo se dibuja con cuatro intensidades, una por tipo, que se mueven con suavidad
  function vivo(c) { let v = [1, 1, 1, 1]; const a = [1, 1, 1, 1]; const re = lienzo(c, (x, w, h, t, dt) => { for (let i = 0; i < 4; i++) a[i] = quieto ? v[i] : a[i] + (v[i] - a[i]) * Math.min(1, dt * 4.5); d.mundo(x, w, h, t, a, dt); }, 2); return (n = v) => { v = n; re(); }; }
  // Portada
  let h = 0, gira = 0; const HL = $$('.demoh .l'), hpint = vivo($('.demoh .dib canvas'), 'h');
  const heroe = (n) => { h = (n + 4) % 4; const [l, t] = HERO[h]; $('.demoh .et').textContent = `Paso ${h + 1} de 4`; HL.forEach((e, i) => e.classList.toggle('on', i === l)); $('.demoh .di').innerHTML = t; $$('.ptos i').forEach((e, i) => e.classList.toggle('on', i <= h)); hpint(PASOS[h].v); };
  const auto = (si) => { clearInterval(gira); gira = si ? setInterval(() => heroe(h + 1), 3600) : 0; $('.demoh .di').setAttribute('aria-live', si ? 'off' : 'polite'); $('[data-auto]').textContent = si ? 'Pausar' : 'Reproducir'; };
  $('[data-sig]').onclick = () => { auto(0); heroe(h + 1); }; $('[data-ant]').onclick = () => { auto(0); heroe(h - 1); }; $('[data-auto]').onclick = () => auto(!gira); heroe(0); auto(!quieto);
  const VAL = [["‹!'12 €'¦Argument of type 'string' is not assignable to parameter of type 'number'.›", "<b class=\"mal\">Argument of type 'string' is not assignable to parameter of type 'number'.</b> Le das un texto y pide un número."], ["‹!undefined¦Argument of type 'undefined' is not assignable to parameter of type 'number'.›", "<b class=\"mal\">Argument of type 'undefined' is not assignable to parameter of type 'number'.</b> No le das nada y pide un número."], ['12', '<b class="bien">Sin errores.</b> Al ejecutar devuelve <b>36</b>.']];
  const val = (i) => { $$('#vals button').forEach((b, j) => b.setAttribute('aria-pressed', i === j)); $('.cu2').innerHTML = cod(`function total(precio: number, cantidad: number) {\n  return precio * cantidad;\n}\n\ntotal(${VAL[i][0]}, 3);`); $('.dice').innerHTML = VAL[i][1]; };
  $$('#vals button').forEach((b, i) => b.onclick = () => val(i)); val(0);
  // Estrechamiento: cada mundo lo dibuja a su manera
  const pint = { n1: vivo($('#n1 canvas')), n2: vivo($('#n2 canvas')) }; const poner = (id, v) => { const e = $('#' + id); $('.queda b', e).textContent = union(v); pint[id](v); };
  const preg = (i) => { const p = PRUEBAS[i]; $$('#preg button').forEach((b, j) => b.setAttribute('aria-pressed', i === j)); poner('n1', p[2]); $('.pcod').innerHTML = cod(p[1] ? `if (${p[1]}) {\n  // dato: ${union(p[2])}\n} else {\n  // dato: ${union(p[3])}\n}` : `// dato: ${union(p[2])}\ndato.‹!toFixed¦Property 'toFixed' does not exist on type 'string | number | Date'.›(2);`); $('.pb>.di').innerHTML = p[4]; };
  $$('#preg button').forEach((b, i) => b.onclick = () => preg(i)); preg(2);
  let s = 0, reloj; const L = $$('.idea .l'); const paso = (n) => { s = n; const p = PASOS[n]; poner('n2', p.v); L.forEach((l, i) => l.classList.toggle('on', i === p.l)); $('.idea>.di').innerHTML = p.t; $('.cual').textContent = `Paso ${n + 1} de 4`; $('[data-a]').disabled = !n; $('[data-s]').disabled = n === 3; };
  const para = () => { clearInterval(reloj); reloj = 0; $('[data-r]').textContent = 'Reproducir'; };
  $('[data-a]').onclick = () => { para(); paso(s - 1); }; $('[data-s]').onclick = () => { para(); paso(s + 1); };
  $('[data-r]').onclick = () => { if (reloj) return para(); paso(0); $('[data-r]').textContent = 'Pausar'; reloj = setInterval(() => { if (s < 3) paso(s + 1); if (s === 3) para(); }, 2200); }; paso(0);
  $$('.edi .ver').forEach((b) => b.onclick = () => { $$('.edi .ver').forEach((x) => x.classList.toggle('on', x === b)); $('.tip').textContent = b.dataset.tipo; });
  // Práctica
  const EJ = [
    { t: 'Elige la respuesta', p: 'Dentro de este <code>if</code>, ¿qué puede ser <code>dato</code>?', c: `function ver(dato: string | Date | null) {\n  if (typeof dato === 'object') {\n    // ¿dato?\n  }\n}`, o: ['Date', 'Date | null', 'null', 'string'], b: 1, r: 'En JavaScript, <code>typeof null</code> también da <code>\'object\'</code>. Por eso <code>null</code> se cuela.' },
    { t: 'Sé el compilador', p: 'Llegas a la última línea. ¿Qué tipo tiene <code>x</code>?', c: `function largo(x: string | string[] | undefined) {\n  if (x === undefined) return 0;\n  if (typeof x === 'string') return x.length;\n  return x.length; // ¿x?\n}`, o: ['string', 'string[]', 'undefined', 'never'], b: 1, r: 'Se fueron <code>undefined</code> y <code>string</code>. Solo queda la lista.' },
    { t: 'Haz que compile', p: '¿Qué pregunta falta para que <code>nadar</code> sea seguro?', c: `function mover(animal: Pez | Ave) {\n  if (/* ¿? */) {\n    animal.nadar();\n  }\n}`, o: ['animal instanceof Pez', "'nadar' in animal", "typeof animal === 'Pez'"], b: 1, r: '<code>Pez</code> es solo un tipo y no existe al ejecutar. La propiedad <code>nadar</code>, sí.' },
    { t: 'Detective', p: 'Con <code>0</code>, esta función responde «Sin precio». ¿Quién tiene la culpa?', c: `function precio(p: number | null) {\n  if (!p) return 'Sin precio';\n  return p.toFixed(2);\n}`, o: ['toFixed(2)', 'number | null', '!p'], b: 2, r: '<code>0</code> cuenta como falso, igual que <code>null</code>. Pregunta <code>p === null</code>.' },
  ]; let e = 0, hechos = 0;
  const ej = () => { const q = EJ[e]; $('.lle').textContent = `${hechos} de 4`; $('.fich').innerHTML = EJ.map((_, i) => `<button ${i > hechos ? 'disabled' : ''} aria-label="Ejercicio ${i + 1}${i < hechos ? ', resuelto' : ''}" aria-pressed="${i === e}" class="${i < hechos ? 'ok' : ''}">${i + 1}</button>`).join(''); $$('.fich button').forEach((b, i) => b.onclick = () => { e = i; ej(); });
    $('.ej').innerHTML = `<h3>${q.t}</h3><p>${q.p}</p>${cod(q.c)}<div class="ops">${q.o.map((o) => `<button><code>${esc(o)}</code></button>`).join('')}</div><p class="rr"></p>`;
    $$('.ops button').forEach((b, i) => b.onclick = () => { const ok = i === q.b; $$('.ops button').forEach((x) => x.classList.remove('mal')); b.classList.add(ok ? 'bien' : 'mal'); $('.rr').innerHTML = ok ? '<b>Correcto.</b> ' + q.r : '<b>Todavía no.</b> Repasa qué deja pasar esa pregunta.'; if (ok) { $$('.ops button').forEach((x) => x.disabled = true); hechos = Math.max(hechos, e + 1); $('.lle').textContent = `${hechos} de 4`; if (e < 3) { const n = document.createElement('button'); n.className = 'bt'; n.textContent = 'Siguiente ejercicio'; n.onclick = () => { e++; ej(); }; $('.ej').append(n); } } }); }; ej();
  // Portada o lección
  const cierra = () => { $('.lat').classList.remove('ab'); $('.abrir').setAttribute('aria-expanded', false); };
  $('.lat').addEventListener('click', (e) => { if (e.target.closest('a')) cierra(); });
  const vista = () => { const l = location.hash === '#leccion'; document.body.classList.toggle('enlec', l); if (location.hash === '#camino') $('#camino').scrollIntoView(); else scrollTo(0, 0); cierra(); }; addEventListener('hashchange', vista); addEventListener('load', vista); vista();
  Promise.all([document.fonts.ready, document.fonts.load(`700 15px ${FM()}`, 'string'), document.fonts.load(`${VAR('--fw')} 40px ${FH()}`, '2012')]).then(() => { if (d.escena) lienzo($('.escena'), d.escena); if (d.fondo) lienzo($('#fondo'), d.fondo, 1); lienzo($('.an canvas'), d.anio, 2); d.listo?.(); hpint(); pint.n1(); pint.n2(); });
}
