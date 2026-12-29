// Página de un proyecto de computadora: el alumno marca cada paso cuando su terminal dice que está superado.
import { todos, uno } from './comun';
import { datos, desmarcarEjercicio, marcarEjercicio } from './progreso';
const caja = uno('[data-descargable]'), paneles = todos('[data-paso]', caja), fichas = todos<HTMLButtonElement>('.fich button', caja), N = paneles.length;
const idDe = (i: number) => `proyecto/${caja.dataset.descargable}#${paneles[i].dataset.paso}`, hecho = paneles.map((_, i) => !!datos().ej[idDe(i)]);
const pinta = () => {
  uno('[data-cuenta]', caja).textContent = `${hecho.filter(Boolean).length} de ${N}`; uno('[data-fin]').hidden = !hecho.every(Boolean);
  paneles.forEach((p, i) => {
    fichas[i].classList.toggle('ok', hecho[i]); uno('[data-hecho]', p).setAttribute('aria-pressed', String(hecho[i])); uno('[data-bien]', p).hidden = !hecho[i];
    todos('.prs li', p).forEach((l) => { l.className = hecho[i] ? 'bien' : ''; });
    const b = uno<HTMLButtonElement>('[data-sigue]', p); b.disabled = !hecho[i]; b.textContent = !hecho[i] ? 'Marca el paso para continuar' : i < N - 1 ? 'Siguiente paso' : 'Ver el final';
  });
};
const ver = (n: number) => { paneles.forEach((p, i) => { p.hidden = i !== n; }); fichas.forEach((b, i) => { b.setAttribute('aria-selected', String(i === n)); b.tabIndex = i === n ? 0 : -1; }); };
paneles.forEach((p, i) => {
  uno('[data-hecho]', p).onclick = () => { hecho[i] = !hecho[i]; (hecho[i] ? marcarEjercicio : desmarcarEjercicio)(idDe(i)); pinta(); };
  const pistas = todos('[data-pistas] li', p), b = uno<HTMLButtonElement>('[data-pista]', p);
  b.onclick = () => { const l = pistas.find((x) => x.hidden); if (l) l.hidden = false; b.textContent = 'Otra pista'; b.disabled = pistas.every((x) => !x.hidden); };
  const s = uno('[data-solucion]', p), sol = uno('[data-sol]', p);
  s.onclick = () => { sol.hidden = !sol.hidden; s.setAttribute('aria-expanded', String(!sol.hidden)); s.textContent = sol.hidden ? 'Ver una solución' : 'Ocultar la solución'; };
  uno('[data-sigue]', p).onclick = () => { if (i < N - 1) { ver(i + 1); fichas[i + 1].focus({ preventScroll: true }); caja.scrollIntoView({ block: 'start' }); } else uno('[data-fin]').scrollIntoView({ block: 'center' }); };
  fichas[i].onclick = () => ver(i);
  fichas[i].onkeydown = (e) => { const k = i + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0); if (k !== i && fichas[k]) { ver(k); fichas[k].focus(); } };
});
todos('[data-copia]', caja).forEach((b) => { b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copia!); b.textContent = 'Copiado'; } catch { b.textContent = 'No se pudo'; } setTimeout(() => { b.textContent = 'Copiar'; }, 1600); }; });
const k = hecho.indexOf(false); pinta(); ver(k < 0 ? N - 1 : k);
