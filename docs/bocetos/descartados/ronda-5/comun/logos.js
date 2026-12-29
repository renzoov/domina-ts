// Ronda de logo. Cada marca se dibuja en una caja de 64 × 64; `mini` es la versión simple para tamaños de 16 a 32.
const NA = '#ff8440', AZ = '#6fc8ff', AM = '#ffe066', VI = '#c08bff', NO = '#080c26', BL = '#fff';
const p = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`;
const angulos = (g) => `<path d="M12.500 15.500 4 31.500l8.500 16M51.500 15.500l8.500 16-8.500 16" fill="none" stroke="${AZ}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round"/>`;
const LOGOS = [
  { n: 'El tuyo', t: 'Los signos < > del 5 con el cohete completo del 1 en el medio.',
    s: angulos(6) + `<g transform="translate(7.360 6) scale(1.12)">${p('M22 1c9.500 7 10.500 19 6.500 29h-13C11.500 20 12.500 8 22 1z', BL)}<circle cx="22" cy="15" r="4.300" fill="${AZ}" data-h=""/>${p('M14.300 20.500 9 32l7.300-1.200zM29.700 20.500 35 32l-7.300-1.200z', NA)}${p('M16.500 32.500h11L22 44z', AM)}</g>`,
    mini: angulos(7) + p('M32 5c12 9 13 22 8 35H24C19 27 20 14 32 5z', BL) + `<circle cx="32" cy="23" r="5" fill="#2f7fc4"/>` + p('M23 43h18l-9 17z', NA) },
  { n: 'El del boceto', t: 'El cohete que ya viste, sin cambios.',
    s: `<g transform="scale(1.4545)">${p('M22 2c10 7 11 19 7 29H15C11 21 12 9 22 2z', BL)}<circle cx="22" cy="16" r="4.5" fill="${AZ}" data-h=""/>${p('M14 22 7 32l8-1zM30 22l7 10-8-1z', NA)}${p('M17 33h10l-5 10z', AM)}</g>` },
  { n: 'Etapas', t: 'La idea del curso en un dibujo: cuatro etapas de colores y la última que se suelta.',
    s: `<g transform="rotate(45 32 32)">${p('M32-1c8 5 11 12 11 19H21c0-7 3-14 11-19z', AZ)}<rect x="21" y="20" width="22" height="11" fill="${AM}"/><rect x="21" y="33" width="22" height="11" fill="${NA}"/><rect x="17" y="50" width="22" height="11" fill="${VI}" transform="rotate(20 28 55)"/></g>` },
  { n: 'Galones', t: 'Cuatro flechas que suben y se van estrechando: de muchos tipos a uno.',
    s: p('M32 2 60 25v12L32 14 4 37V25z', AZ) + p('M32 19l20 16.500v10.500L32 29.500 12 46V35.500z', AM) + p('M32 34l13 11v9.500L32 43.500 19 54.500V45z', NA) + p('M32 48l7 6v0L32 62l-7-8v0z', VI) },
  { n: 'T que despega', t: 'La T de TypeScript convertida en nave: el travesaño son las alas.',
    s: p('M24 17C24 10 27 5 32 1c5 4 8 9 8 16z', AZ) + p('M4 17h56l-7 13H11z', NA) + p('M24 30h16v16H24z', BL) + p('M24 48h16l-8 15z', AM) },
  { n: 'Entre ángulos', t: 'Los signos < > de los tipos genéricos, con el cohete saliendo del medio.',
    s: `<path d="M17 15 5 32l12 17M47 15l12 17-12 17" fill="none" stroke="${AZ}" stroke-width="7.500" stroke-linecap="round" stroke-linejoin="round"/>` + p('M32 5c8 8 10 19 8 34H24c-2-15 0-26 8-34z', BL) + p('M24 42h16l-8 18z', NA) },
  { n: 'Planeta', t: 'Un planeta naranja con el cohete recortado. Es el más sencillo y se reconoce muy pequeño.',
    s: `<mask id="ID"><rect width="64" height="64" fill="#fff"/><g transform="rotate(45 32 32)"><path d="M32 9c9 8 11 18 9 30l6 9H17l6-9C21 27 23 17 32 9z" fill="#000"/><rect x="28" y="51" width="8" height="20" fill="#000"/></g></mask><circle cx="32" cy="32" r="30" fill="${NA}" mask="url(#ID)"/><circle cx="35.500" cy="28.500" r="4.500" fill="${AM}"/>` },
  { n: 'Dos puntos', t: 'Los dos puntos con los que se escribe un tipo («edad: number»). Juntos forman la nave y su llama.',
    s: p('M32 0c9 7 13 13 13 19a13 12 0 0 1-26 0C19 13 23 7 32 0z', AZ) + `<circle cx="32" cy="18" r="4.500" fill="${NO}" data-h=""/>` + p('M32 64c9-7 13-13 13-18a13 11 0 0 0-26 0c0 5 4 11 13 18z', NA) + p('M32 57c4-4 6-7 6-10a6 5 0 0 0-12 0c0 3 2 6 6 10z', AM, 'data-h=""') },
  { n: 'Insignia de misión', t: 'Un parche redondo, como los que llevan los astronautas en el traje.',
    s: `<circle cx="32" cy="32" r="29" fill="#1c2670" stroke="${NA}" stroke-width="5" data-h=""/>` + p('M8.500 43a26 26 0 0 0 47 0C42 34 22 34 8.500 43z', AZ) + `<g transform="rotate(28 32 30)">${p('M32 8c7 6 8 15 6 25H26c-2-10-1-19 6-25z', BL)}${p('M26 24l-6 11 7-1zM38 24l6 11-7-1z', NA)}${p('M27 35h10l-5 12z', AM)}</g><circle cx="17" cy="21" r="2" fill="${AM}"/><circle cx="49" cy="32" r="1.600" fill="${BL}"/>`,
    mini: `<circle cx="32" cy="32" r="29" fill="#1c2670" stroke="${NA}" stroke-width="6"/><g transform="rotate(28 32 32)">${p('M32 8c10 9 11 19 9 30H23c-2-11-1-21 9-30z', BL)}${p('M24 40h16l-8 15z', AM)}</g>` },
  { n: 'La d de domina', t: 'Una «d» minúscula: el palo es el cohete y la curva, la órbita.',
    s: `<circle cx="23" cy="37" r="15" fill="none" stroke="${AZ}" stroke-width="9"/>` + p('M46 1c6 6 9 12 9 19v30H37V20c0-7 3-13 9-19z', NA) + p('M38 52h16l-8 12z', AM) },
  { n: 'La unión', t: 'Las barras | de una unión de tipos: la del medio despega y las otras se quedan atrás.',
    s: `<rect x="5" y="25" width="12" height="35" rx="2" fill="${VI}" transform="rotate(-10 11 42)"/><rect x="47" y="25" width="12" height="35" rx="2" fill="${AZ}" transform="rotate(10 53 42)"/>` + p('M32 1c6 6 9 12 9 19v26H23V20c0-7 3-13 9-19z', NA) + p('M24 48h16l-8 15z', AM) },
];
let serie = 0;
/** SVG de una marca. `baldosa` le pone fondo oscuro para que se vea en pestañas claras; `mono` la deja en un solo color. */
function marca(i, { baldosa = false, tam = 64, mono = '' } = {}) {
  const L = LOGOS[i], id = 'm' + serie++; let s = ((tam <= 32 && L.mini) || L.s).replaceAll('ID', id);
  // En un solo color, lo marcado con data-h queda como hueco; las máscaras no se tocan
  if (mono) s = s.replace(/<mask.*?<\/mask>|<[^>]+>/g, (e) => e.startsWith('<mask') ? e : e.replace(/(fill|stroke)="#[0-9a-f]+"/g, (_, k) => `${k}="${k === 'fill' && e.includes('data-h') ? '#fff' : mono}"`));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${tam}" height="${tam}" aria-hidden="true">${baldosa ? `<rect width="64" height="64" rx="14" fill="${NO}"/><g transform="translate(5.500 5.500) scale(.828)">${s}</g>` : s}</svg>`;
}
