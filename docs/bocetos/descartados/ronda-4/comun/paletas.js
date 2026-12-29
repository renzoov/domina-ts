// Ronda de color y letra sobre Cohete. Cada página usa su paleta; ?letra=N prueba la letra de otra.
// c: string, number, Date, null · p1, p2, p3: planetas [base, bandas] · fuego: llama de fuera adentro
const PALETAS = [
  { id: '01-original', n: 'Original', t: 'La que elegiste, sin cambios. Azul noche, naranja y amarillo.',
    f: ['#080c26', '#060920', '#101640', '#070a22'], c: ['#ff8440', '#6fc8ff', '#ffe066', '#c08bff'], a: ['#ff8440', '#ffe066', '#6fc8ff'], kw: '#ff9a63', nn: '#7df0c0', sobre: '#180800', t2: '#d3d8f3', gris: '#55597a',
    p1: ['#ff8440', '#ffab70'], p2: ['#c08bff', '#dabaff'], p3: ['#2f3f9e', '#4a5cc8'], fuego: ['#ff5a2e', '#ffb03b', '#fff3c4'] },
  { id: '02-marte', n: 'Marte', t: 'Rojo óxido, hielo y amarillo. El polvo de Marte con el azul de su atardecer.',
    f: ['#3a0d0b', '#2c0807', '#54160f', '#260706'], c: ['#ffd23f', '#6fe3ff', '#fff1dc', '#ff8a5c'], a: ['#ffd23f', '#6fe3ff', '#ffa06e'], kw: '#ffa06e', nn: '#fff1dc', no: '#ff9d92', sobre: '#2c0807', t2: '#f6d9cf', gris: '#7d5a53',
    p1: ['#d9482b', '#f0734a'], p2: ['#6fe3ff', '#b9f3ff'], p3: ['#8f2417', '#b53a24'], fuego: ['#2fb4ff', '#8feaff', '#ffffff'] },
  { id: '03-aurora', n: 'Aurora polar', t: 'Verde abismo, verde eléctrico y rosa. La Tierra vista desde la órbita.',
    f: ['#02211f', '#011918', '#073632', '#011615'], c: ['#35f2a0', '#ff70a8', '#f4ffd1', '#4fd2e8'], a: ['#35f2a0', '#ff86b5', '#4fdcf0'], kw: '#ff86b5', nn: '#f4ffd1', sobre: '#01201a', t2: '#cdeae2', gris: '#4b6b67',
    p1: ['#12a77a', '#35f2a0'], p2: ['#ff70a8', '#ffa3c7'], p3: ['#0b5a63', '#138391'], fuego: ['#ff3f8e', '#ff9cc4', '#ffffff'] },
  { id: '04-luna', n: 'Luna', t: 'Ceniza, hueso y rojo laca. Casi sin color: solo destaca lo importante.',
    f: ['#191817', '#121110', '#282624', '#0f0e0e'], c: ['#ff5a4a', '#f3ebdb', '#d2a44c', '#a39c90'], a: ['#ff6a5a', '#f3ebdb', '#deb05a'], kw: '#ff8376', nn: '#f3ebdb', no: '#ff8376', sobre: '#1a0604', t2: '#d9d4ca', gris: '#5a5753',
    p1: ['#cfc7b8', '#aaa294'], p2: ['#ff5a4a', '#ff8a7e'], p3: ['#6b665e', '#878177'], fuego: ['#ff3b28', '#ff9a6b', '#fff3e0'] },
  { id: '05-eclipse', n: 'Eclipse', t: 'Negro puro, oro y cobre. Un cohete que cruza la corona del Sol.',
    f: ['#050403', '#0b0805', '#17110a', '#000000'], c: ['#f6c343', '#dfe4ea', '#e0733a', '#a8804f'], a: ['#f6c343', '#ffe9b0', '#f08a50'], kw: '#f08a50', nn: '#dfe4ea', sobre: '#1c1200', t2: '#ddd3c3', gris: '#4d463d',
    p1: ['#f6c343', '#ffdf87'], p2: ['#e0733a', '#f39b69'], p3: ['#3a2a17', '#563e21'], fuego: ['#e0531f', '#f6c343', '#fffbe6'] },
  { id: '06-neptuno', n: 'Neptuno', t: 'Azul cobalto vivo, lima y blanco. El fondo ya es un color, no un casi negro.',
    f: ['#0a1c8c', '#07156e', '#1029ae', '#050f55'], c: ['#d4ff3f', '#ffffff', '#5ff0ff', '#ff9ad0'], a: ['#d4ff3f', '#ffffff', '#6cf0ff'], kw: '#d4ff3f', nn: '#ffb3dc', no: '#ffa8a0', sobre: '#0a1450', t2: '#dbe2ff', gris: '#5b6bb8',
    p1: ['#d4ff3f', '#eaff9c'], p2: ['#ff9ad0', '#ffc4e4'], p3: ['#2f57ff', '#5a7bff'], fuego: ['#ff6ab8', '#ffd0ea', '#ffffff'] },
  { id: '07-nebulosa', n: 'Nebulosa', t: 'Ciruela, naranja fuego y turquesa. La más cálida y llena de color.',
    f: ['#33062d', '#270422', '#4d0d44', '#20031c'], c: ['#ff9640', '#3fe6d0', '#ffe9b8', '#ff5f8f'], a: ['#ff9f50', '#3fe6d0', '#ffe9b8'], kw: '#ff8fb0', nn: '#ff9f50', no: '#ff9890', sobre: '#2a0612', t2: '#f0d3e9', gris: '#77496f',
    p1: ['#ff5f8f', '#ff92b3'], p2: ['#3fe6d0', '#93f5e8'], p3: ['#8a1f78', '#ad3799'], fuego: ['#ff5230', '#ffa040', '#fff0c0'] },
  { id: '08-plano', n: 'Plano de ingeniero', t: 'Azul de plano, papel blanco y bermellón. Parece sacado de la mesa de diseño.',
    f: ['#063a52', '#042c3f', '#0a4d6b', '#032433'], c: ['#ffffff', '#ff7d5c', '#8fe0f5', '#f5cf63'], a: ['#ffffff', '#8fe0f5', '#ffa58d'], em: '#ff8a69', kw: '#ff9478', nn: '#f5cf63', no: '#ffa294', sobre: '#042c3f', t2: '#d2e8f0', gris: '#4f7788',
    p1: ['#8fe0f5', '#c5f0fb'], p2: ['#ff7d5c', '#ffa68f'], p3: ['#13708f', '#2290b3'], fuego: ['#ff5630', '#ffab6b', '#ffffff'] },
  { id: '09-cabina', n: 'Cabina', t: 'Verde oliva, ámbar y fósforo. El tablero de mandos de una nave antigua.',
    f: ['#171c0b', '#111507', '#262d13', '#0c0f05'], c: ['#ffb31a', '#9dff6a', '#f0ecc8', '#ff6f4d'], a: ['#ffb31a', '#9dff6a', '#f0ecc8'], kw: '#ffb31a', nn: '#ff9478', no: '#ff8066', sobre: '#1a1200', t2: '#dcdfc4', gris: '#585d45',
    p1: ['#8a9a3a', '#b0c04f'], p2: ['#ff6f4d', '#ff9a80'], p3: ['#46521f', '#61702c'], fuego: ['#ff7a1a', '#ffc64a', '#fffbd8'] },
  { id: '10-sesenta', n: 'Años sesenta', t: 'Chocolate, tomate, mostaza y verde azulado. Un cartel de la carrera espacial.',
    f: ['#2b1711', '#21100b', '#40241a', '#1b0d09'], c: ['#ff6242', '#2ec9b5', '#f9bd34', '#f7e4c6'], a: ['#ff7a5c', '#f9bd34', '#38d6c1'], kw: '#ff8d73', nn: '#f7e4c6', no: '#ff9485', sobre: '#240d06', t2: '#ecd9cb', gris: '#6b5248',
    p1: ['#f9bd34', '#ffd673'], p2: ['#2ec9b5', '#7be4d6'], p3: ['#8c3a22', '#ae5033'], fuego: ['#ff4a26', '#f9bd34', '#fff4dc'] },
];
/** Letras: [títulos, grosor, texto, código, tamaño de los títulos, familias de Google Fonts] */
const LETRAS = [
  ['Rubik', 900, 'Rubik', 'IBM Plex Mono', 1, 'Rubik:wght@400;600;700;900&family=IBM+Plex+Mono:wght@400;600;700'],
  ['Saira Condensed', 800, 'Saira', 'Fira Code', 1.14, 'Saira+Condensed:wght@800&family=Saira:wght@400;600;700&family=Fira+Code:wght@400;600;700'],
  ['Unbounded', 700, 'Figtree', 'JetBrains Mono', .8, 'Unbounded:wght@700&family=Figtree:wght@400;600;700&family=JetBrains+Mono:wght@400;600;700'],
  ['Bricolage Grotesque', 800, 'Bricolage Grotesque', 'Red Hat Mono', 1.04, 'Bricolage+Grotesque:wght@400;600;700;800&family=Red+Hat+Mono:wght@400;600;700'],
  ['Syne', 800, 'Outfit', 'Source Code Pro', .92, 'Syne:wght@800&family=Outfit:wght@400;600;700&family=Source+Code+Pro:wght@400;600;700'],
  ['Lexend', 800, 'Lexend', 'Roboto Mono', .92, 'Lexend:wght@400;600;700;800&family=Roboto+Mono:wght@400;600;700'],
  ['Baloo 2', 800, 'Nunito', 'Ubuntu Mono', 1.1, 'Baloo+2:wght@800&family=Nunito:wght@400;600;700&family=Ubuntu+Mono:wght@400;700'],
  ['Barlow Condensed', 800, 'Barlow', 'Space Mono', 1.16, 'Barlow+Condensed:wght@800&family=Barlow:wght@400;600;700&family=Space+Mono:wght@400;700'],
  ['Chakra Petch', 700, 'Chakra Petch', 'Inconsolata', 1, 'Chakra+Petch:wght@400;600;700&family=Inconsolata:wght@400;600;700'],
  ['Righteous', 400, 'DM Sans', 'Overpass Mono', .98, 'Righteous&family=DM+Sans:wght@400;600;700&family=Overpass+Mono:wght@400;600;700'],
];
const NUM = Math.max(0, PALETAS.findIndex((p) => location.pathname.includes(p.id))), PAL = PALETAS[NUM];
const pide = Number(new URLSearchParams(location.search).get('letra')), LET = LETRAS[pide - 1] ? pide - 1 : NUM;
{
  const [fh, fw, ft, fm, tam, g] = LETRAS[LET], [fondo, lat, pan, codf] = PAL.f, [a1, a2, a3] = PAL.a;
  const v = { fondo, lat, pan, codf, a1, a2, a3, em: PAL.em ?? a1, sobre: PAL.sobre, sobre2: PAL.sobre, texto2: PAL.t2, st: a2, ty: a3, kw: PAL.kw, nn: PAL.nn, no: PAL.no ?? '#ff6b5e', r: '14px', fh: `'${fh}'`, fw, ft: `'${ft}'`, fm: `'${fm}'`, tam };
  for (const k in v) document.documentElement.style.setProperty('--' + k, v[k]);
  document.write(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${g}&display=swap">`);
}
/** Selector para probar la letra de otra propuesta sin cambiar los colores. */
function selectorLetra() {
  const s = document.createElement('select'); s.setAttribute('aria-label', 'Probar otra letra');
  s.innerHTML = LETRAS.map((l, i) => `<option value="${i + 1}"${i === LET ? ' selected' : ''}>Letra ${i + 1}: ${l[0]}</option>`).join('');
  s.onchange = () => { location.href = `${location.pathname}?letra=${s.value}${location.hash}`; };
  document.querySelector('.nb').append(s);
}
