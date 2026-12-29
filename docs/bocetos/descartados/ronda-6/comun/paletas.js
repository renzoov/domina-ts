// Paleta y letra elegidas para domina-ts (2026-12-28): la original de Cohete, con Rubik e IBM Plex Mono.
// f: fondo, menú, panel, código · c: string, number, Date, null · a: acentos · p1, p2, p3: planetas · fuego: llama de fuera adentro
const PAL = { f: ['#080c26', '#060920', '#101640', '#070a22'], c: ['#ff8440', '#6fc8ff', '#ffe066', '#c08bff'], a: ['#ff8440', '#ffe066', '#6fc8ff'], kw: '#ff9a63', nn: '#7df0c0', sobre: '#180800', t2: '#d3d8f3', gris: '#55597a',
    p1: ['#ff8440', '#ffab70'], p2: ['#c08bff', '#dabaff'], p3: ['#2f3f9e', '#4a5cc8'], fuego: ['#ff5a2e', '#ffb03b', '#fff3c4'] };
{
  const [fondo, lat, pan, codf] = PAL.f, [a1, a2, a3] = PAL.a;
  const v = { fondo, lat, pan, codf, a1, a2, a3, em: a1, sobre: PAL.sobre, sobre2: PAL.sobre, texto2: PAL.t2, st: a2, ty: a3, kw: PAL.kw, nn: PAL.nn, no: '#ff6b5e', r: '14px', fh: 'Rubik', fw: 900, ft: 'Rubik', fm: "'IBM Plex Mono'", tam: 1 };
  for (const k in v) document.documentElement.style.setProperty('--' + k, v[k]);
}
