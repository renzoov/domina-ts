// Ayudas que comparten las piezas de la web.
export const todos = <T extends HTMLElement>(s: string, d: ParentNode = document) => [...d.querySelectorAll<T>(s)];
export const uno = <T extends HTMLElement>(s: string, d: ParentNode = document) => d.querySelector<T>(s)!;
export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Avisa una sola vez, cuando el elemento está a punto de verse. */
export function alAcercarse(el: Element, f: () => void, margen = '400px') {
  const o = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); f(); } }, { rootMargin: margen });
  o.observe(el);
}
/** Marca un botón de un grupo y desmarca los demás. */
export const marca = (bs: HTMLElement[], n: number) => bs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));

/** Pasos con Anterior, Siguiente y Reproducir. Nada arranca solo, salvo que se pida. */
export function pasos(caja: HTMLElement, total: number, pinta: (n: number) => void, { vuelta = false, solo = false, cada = 3000 } = {}) {
  const [antes, sigue, juega] = todos<HTMLButtonElement>('[data-m]', caja), cual = caja.querySelector('[data-cual]'), puntos = todos('.ptos i', caja), voz = caja.querySelector('[aria-live]');
  let n = 0, reloj = 0;
  const ir = (i: number) => { n = (i + total) % total; pinta(n); if (cual) cual.textContent = `Paso ${n + 1} de ${total}`; puntos.forEach((p, k) => p.classList.toggle('on', k <= n)); if (!vuelta) { antes.disabled = !n; sigue.disabled = n === total - 1; } };
  const para = () => { clearInterval(reloj); reloj = 0; juega.textContent = 'Reproducir'; voz?.setAttribute('aria-live', 'polite'); };
  const anda = () => { juega.textContent = 'Pausar'; voz?.setAttribute('aria-live', 'off'); reloj = window.setInterval(() => { ir(n + 1); if (!vuelta && n === total - 1) para(); }, cada); };
  antes.onclick = () => { para(); ir(n - 1); };
  sigue.onclick = () => { para(); ir(n + 1); };
  juega.onclick = () => { if (reloj) return para(); if (!vuelta && n === total - 1) ir(0); anda(); };
  ir(0);
  if (solo && !quieto) alAcercarse(caja, anda, '0px');
  return { ir: (i: number) => { para(); ir(i); } };
}
