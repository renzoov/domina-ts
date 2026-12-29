// Logo elegido (2026-12-28): los signos < > con el cohete en medio. Caja de 64 × 64; `mini` es la versión simple de 16 a 32.
const NA = '#ff8440', AZ = '#6fc8ff', AM = '#ffe066', VI = '#c08bff', NO = '#080c26', BL = '#fff';
const p = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`;
const angulos = (g) => `<path d="M12.500 15.500 4 31.500l8.500 16M51.500 15.500l8.500 16-8.500 16" fill="none" stroke="${AZ}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round"/>`;
const LOGOS = [
  { n: 'Cohete entre ángulos',
    s: angulos(6) + `<g transform="translate(7.360 6) scale(1.12)">${p('M22 1c9.500 7 10.500 19 6.500 29h-13C11.500 20 12.500 8 22 1z', BL)}<circle cx="22" cy="15" r="4.300" fill="${AZ}" data-h=""/>${p('M14.300 20.500 9 32l7.300-1.200zM29.700 20.500 35 32l-7.300-1.200z', NA)}${p('M16.500 32.500h11L22 44z', AM)}</g>`,
    mini: angulos(7) + p('M32 5c12 9 13 22 8 35H24C19 27 20 14 32 5z', BL) + `<circle cx="32" cy="23" r="5" fill="#2f7fc4"/>` + p('M23 43h18l-9 17z', NA) },
];
let serie = 0;
/** SVG de una marca. `baldosa` le pone fondo oscuro para que se vea en pestañas claras; `mono` la deja en un solo color. */
function marca(i, { baldosa = false, tam = 64, mono = '' } = {}) {
  const L = LOGOS[i], id = 'm' + serie++; let s = ((tam <= 32 && L.mini) || L.s).replaceAll('ID', id);
  // En un solo color, lo marcado con data-h queda como hueco; las máscaras no se tocan
  if (mono) s = s.replace(/<mask.*?<\/mask>|<[^>]+>/g, (e) => e.startsWith('<mask') ? e : e.replace(/(fill|stroke)="#[0-9a-f]+"/g, (_, k) => `${k}="${k === 'fill' && e.includes('data-h') ? '#fff' : mono}"`));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${tam}" height="${tam}" aria-hidden="true">${baldosa ? `<rect width="64" height="64" rx="14" fill="${NO}"/><g transform="translate(5.500 5.500) scale(.828)">${s}</g>` : s}</svg>`;
}
