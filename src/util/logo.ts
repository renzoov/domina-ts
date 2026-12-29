// Logo elegido (2026-12-28): los signos < > con el cohete en medio. Caja de 64 × 64.
const angulos = (g: number) => `<path d="M12.5 15.5 4 31.5l8.500 16M51.5 15.5l8.500 16-8.500 16" fill="none" stroke="#6fc8ff" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round"/>`;
const p = (d: string, c: string) => `<path d="${d}" fill="${c}"/>`;
const GRANDE = angulos(6) + `<g transform="translate(7.36 6) scale(1.12)">${p('M22 1c9.500 7 10.500 19 6.500 29h-13C11.500 20 12.500 8 22 1z', '#fff')}<circle cx="22" cy="15" r="4.300" fill="#6fc8ff"/>${p('M14.300 20.500 9 32l7.300-1.200zM29.700 20.500 35 32l-7.300-1.200z', '#ff8440')}${p('M16.500 32.500h11L22 44z', '#ffe066')}</g>`;
/** Versión simple, de 16 a 32 píxeles. */
const MINI = angulos(7) + p('M32 5c12 9 13 22 8 35H24C19 27 20 14 32 5z', '#fff') + '<circle cx="32" cy="23" r="5" fill="#2f7fc4"/>' + p('M23 43h18l-9 17z', '#ff8440');
/** `baldosa` le pone fondo oscuro, para que se vea en pestañas claras. */
export function logo(tam = 48, { baldosa = false, mini = false } = {}) {
  const s = mini ? MINI : GRANDE;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${tam}" height="${tam}" aria-hidden="true">${baldosa ? `<rect width="64" height="64" rx="14" fill="#080c26"/><g transform="translate(5.5 5.5) scale(.828)">${s}</g>` : s}</svg>`;
}
