// Mesa de trabajo de un proyecto: cada paso añade un trozo al mismo programa, y el programa se ve funcionando al lado.
import type { Guia } from '../content.config';
import { conGuardas, revisar } from '../motor/cliente';
import { correr } from '../motor/correr';
import type { Falla } from '../motor/nucleo';
import { corregir, unir } from '../motor/pasos';
import { vetado } from '../motor/pruebas';
import { carpetaPrograma, CSS_PROGRAMA } from '../util/pagina-programa';
import { escapar, pinta } from '../util/pinta';
import { prepara, rotula, signos } from './abrir';
import { todos, uno } from './comun';
import type { Editor } from './editor';
import { codigoDe, datos, guardarCodigo, marcarEjercicio } from './progreso';
import { zip } from './zip';

const caja = uno('[data-proyecto]'), slug = caja.dataset.proyecto!, d = JSON.parse(uno('[data-datos]', caja).textContent!) as { titulo: string; vista: string; uso: string; modelo: string; programa: string; pasos: Guia['pasos'] };
const N = d.pasos.length, paneles = todos('[data-paso]', caja), fichas = todos<HTMLButtonElement>('.fich button', caja), idDe = (i: number) => `proyecto/${slug}#${d.pasos[i].id}`;
const hecho = d.pasos.map((_, i) => !!datos().ej[idDe(i)]), guardado = codigoDe(slug);
// Un paso superado sin su código (por ejemplo, tras traer una copia del avance) se rellena con la solución
const textos = d.pasos.map((p, i) => guardado[i] ?? (hecho[i] ? p.solucion : p.inicio));
const eds: (Editor | undefined)[] = [], fallos = d.pasos.map(() => 0);
let n = 0, listo = false, reloj = 0, turno = 0;
const tope = () => { const k = hecho.indexOf(false); return k < 0 ? N - 1 : k; }, hasta = (i: number) => unir(textos.slice(0, i)), entero = () => unir(textos.slice(0, Math.max(n, tope()) + 1));

// El programa, en un marco aislado. Lo pinta la vista de la guía con lo que haya escrito el alumno
const ESTILO = `document.head.append(Object.assign(document.createElement('style'),{textContent:${JSON.stringify(CSS_PROGRAMA)}}));`;
const marco = (k: string) => uno(`[data-marco="${k}"]`, caja), aviso = uno('[data-aviso]', caja), avisos: Record<string, string> = {};
let viendo = 'modelo';
const bajaMio = () => viendo === 'mio' || hecho.every(Boolean), rotulaBaja = () => { uno('[data-descarga=vista]', caja).textContent = bajaMio() ? 'Descargar mi programa' : 'Descargar el programa terminado'; };
const dice = (k: string, t: string) => { avisos[k] = t; aviso.textContent = avisos[viendo] ?? ''; aviso.hidden = !avisos[viendo]; };
const pon = async (k: string, js: string) => { const l = await correr(`${ESTILO}\n${js}`, marco(k), k === 'mio' ? 'Tu programa' : 'El programa terminado'); dice(k, l.length ? l.map((x) => x.t).join('\n') : ''); };
const mira = (k: string) => { viendo = k; todos('[data-ver]', caja).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === k))); for (const x of ['modelo', 'mio']) marco(x).hidden = x !== k; dice(k, avisos[k] ?? ''); rotulaBaja(); };
todos('[data-ver]', caja).forEach((b) => { b.onclick = () => mira(b.dataset.ver!); });
dice('mio', 'Pulsa «Escribir» y aquí verás lo que hace tu código.');
void pon('modelo', d.modelo);

const barra = () => {
  fichas.forEach((b, i) => { b.setAttribute('aria-selected', String(i === n)); b.tabIndex = i === n ? 0 : -1; b.classList.toggle('ok', hecho[i]); b.disabled = i > tope(); });
  uno('[data-cuenta]', caja).textContent = `${hecho.filter(Boolean).length} de ${N}`;
  uno('[data-fin]').hidden = !hecho.every(Boolean);
  todos<HTMLButtonElement>('[data-sigue]', caja).forEach((b, i) => { const t = !hecho[i] ? 'Acierta para continuar' : i < N - 1 ? 'Siguiente paso' : 'Ver mi proyecto terminado'; b.disabled = !hecho[i]; if (b.textContent !== t) b.textContent = t; });
  uno('[data-hoja]', caja).innerHTML = pinta(entero()); rotulaBaja();
};
/** Mientras se escribe: subraya los errores del trozo y, si todo compila, vuelve a poner el programa en marcha. */
const alDia = (ya = false) => {
  clearTimeout(reloj); const mio = ++turno, i = n;
  reloj = window.setTimeout(async () => {
    guardarCodigo(slug, textos.map((t, k) => (t === d.pasos[k].inicio ? null : t))); uno('[data-hoja]', caja).innerHTML = pinta(entero());
    if (!listo || !eds[i]) return;
    try {
      const antes = hasta(i), pre = antes ? antes.length + 2 : 0, r = await revisar((antes ? `${antes}\n\n` : '') + textos[i], { tipos: true }), todo = await revisar(entero(), { js: true });
      if (mio !== turno) return;
      const mueve = <T extends { ini: number; fin: number }>(l: T[]) => l.filter((x) => x.ini >= pre).map((x) => ({ ...x, ini: x.ini - pre, fin: x.fin - pre }));
      eds[i]!.marca(mueve(r.errores), mueve(r.tipos!));
      const corre = async (x: string) => { const js = await conGuardas(x); if (mio === turno) await pon('mio', `${js}\n;${d.vista}`); };
      if (!todo.errores.length) return void (await corre(todo.correr!));
      // Con errores se deja lo último que funcionó. Si aún no hay nada, lo de los pasos anteriores
      if (!marco('mio').childElementCount) { const previo = await revisar(antes, { js: true }); if (!previo.errores.length) await corre(previo.correr!); }
      if (mio === turno) dice('mio', 'Tu código todavía no compila. En cuanto compile, el programa se actualizará.');
    } catch { /* lo dirá «Comprobar» */ }
  }, ya ? 0 : 450);
};
const nota = (i: number, si: boolean, t: string) => { const e = uno('.nota', paneles[i]); e.className = si ? 'nota' : 'nota no'; e.innerHTML = `<b>${si ? 'Correcto.' : 'Todavía no.'}</b> ${t}`; };
const linea = (e: Falla) => `<span class="fm" lang="en">${e.linea > 0 ? `L${e.linea}: ` : ''}${escapar(e.texto.split('\n')[0])}</span>`;
const pinta1 = (i: number, k: number, bien?: boolean, detalle = '') => { const li = todos('.prs li', paneles[i])[k]; li.className = bien === undefined ? '' : bien ? 'bien' : 'mal'; li.querySelector('.det')?.remove(); if (detalle) li.insertAdjacentHTML('beforeend', `<span class="det">${detalle}</span>`); };

async function comprueba(i: number) {
  const p = d.pasos[i], codigo = textos[i], v = vetado(codigo, p.veto), b = uno<HTMLButtonElement>('[data-comprobar]', paneles[i]);
  p.pruebas.forEach((_, k) => pinta1(i, k));
  if (v) return nota(i, false, `Aquí no vale usar <code>${escapar(v.length > 1 && v.endsWith('!') ? '!' : v)}</code>: apaga la revisión en vez de arreglar el tipo.`);
  const no = (t: string) => { const pista = p.pistas[Math.min(fallos[i], p.pistas.length - 1)]; fallos[i]++; if (fallos[i] >= 2) uno('[data-solucion]', paneles[i]).hidden = false; nota(i, false, `${t}<br><strong>Pista:</strong> ${pista}`); };
  b.disabled = true;
  try {
    const r = await corregir({ revisar, correr: (js) => correr(js, uno('[data-pruebas]', caja)) }, hasta(i), codigo, p.pruebas);
    if (codigo !== textos[i]) return; // Se siguió escribiendo: este resultado ya no vale
    if (r.errores.length) {
      if (r.errores[0].linea < 1) nota(i, false, `El error está en un paso anterior: ${linea(r.errores[0])}`);
      else no(`No compila.${r.errores.slice(0, 2).map(linea).join('')}`);
      return;
    }
    r.notas.forEach((x, k) => { const q = p.pruebas[k]; pinta1(i, k, x.bien, x.bien ? '' : q.falla ? 'Tu código lo deja pasar.' : x.errores.length ? linea(x.errores[0]) : `Debe salir «${escapar(q.sale!)}» y sale «${escapar(x.sale || 'nada')}».`); });
    const mal = r.notas.filter((x) => !x.bien).length;
    if (mal) return no(`Compila, pero ${mal === 1 ? 'falla una comprobación' : `fallan ${mal} comprobaciones`}.`);
    hecho[i] = true; marcarEjercicio(idDe(i)); nota(i, true, p.bien); barra(); mira('mio');
  } catch { nota(i, false, 'El compilador no respondió. Prueba otra vez.'); } finally { b.disabled = false; }
}
async function abre(i: number, enfoca = true) {
  const r = paneles[i], abrir = uno<HTMLButtonElement>('[data-abrir]', r); abrir.disabled = true;
  try { const { crearEditor } = await import('./editor'); eds[i] ??= crearEditor(uno('[data-editor]', r), textos[i], `Paso ${i + 1}`, () => { textos[i] = eds[i]!.texto(); alDia(); }); }
  catch { uno('[data-carga]', r).textContent = 'No se pudo abrir el editor. Revisa tu conexión y recarga la página.'; abrir.disabled = false; return; }
  abrir.hidden = true; for (const s of ['[data-comprobar]', '[data-reinicia]']) uno(s, r).hidden = false;
  signos(r, (s) => eds[i]!.mete(s)); if (enfoca) eds[i]!.enfocar();
  const b = uno<HTMLButtonElement>('[data-comprobar]', r); b.disabled = !listo;
  if (listo || (listo = await prepara(r))) { b.disabled = false; r.dataset.listo = ''; alDia(true); }
}
const ver = (i: number) => { n = i; paneles.forEach((p, k) => { p.hidden = k !== i; }); barra(); if (listo) { if (eds[i]) alDia(true); else void abre(i, false); } };
paneles.forEach((r, i) => {
  rotula(uno<HTMLButtonElement>('[data-abrir]', r), 'Escribir');
  if (textos[i] !== d.pasos[i].inicio) uno('[data-editor] code', r).innerHTML = pinta(textos[i]);
  if (hecho[i]) { nota(i, true, d.pasos[i].bien); d.pasos[i].pruebas.forEach((_, k) => pinta1(i, k, true)); }
  uno('[data-abrir]', r).onclick = () => void abre(i);
  uno('[data-comprobar]', r).onclick = () => void comprueba(i);
  uno('[data-reinicia]', r).onclick = () => { eds[i]!.poner(d.pasos[i].inicio); eds[i]!.enfocar(); };
  uno('[data-solucion]', r).onclick = () => { eds[i]!.poner(d.pasos[i].solucion); };
  uno('[data-sigue]', r).onclick = () => { if (i < N - 1) { ver(i + 1); fichas[i + 1].focus({ preventScroll: true }); caja.scrollIntoView({ block: 'start' }); } else uno('[data-fin]').scrollIntoView({ block: 'center' }); };
});
fichas.forEach((b, i) => { b.onclick = () => ver(i); b.onkeydown = (e) => { const k = i + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0); if (k !== i && fichas[k] && !fichas[k].disabled) { ver(k); fichas[k].focus(); } }; });
// Se descarga lo que se está viendo: el programa terminado o, con «El tuyo» o todo superado, el del alumno
const notaBaja = uno('[data-baja-nota]', caja), NOTA = notaBaja.textContent!;
todos<HTMLButtonElement>('[data-descarga]').forEach((b) => { b.onclick = async () => {
  const mio = b.dataset.descarga === 'mio' || bajaMio(), terminado = unir(d.pasos.map((p) => p.solucion)), ts = mio ? entero() : terminado;
  const guarda = (que: Blob, como: string) => { const a = document.createElement('a'); a.href = URL.createObjectURL(que); a.download = como; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const solo = (t: string) => { guarda(new Blob([`${ts}\n`], { type: 'text/plain' }), `${slug}.ts`); notaBaja.textContent = t; notaBaja.scrollIntoView({ block: 'nearest' }); };
  b.disabled = true; notaBaja.textContent = 'Preparando la descarga…';
  try {
    let js = d.programa;
    if (ts !== terminado) { const r = await revisar(ts, { js: true }); if (r.errores.length) return solo('Tu código todavía no compila, así que va solo el .ts. En cuanto compile, podrás descargarlo con su pantalla.'); js = r.correr!; }
    guarda(zip(carpetaPrograma({ slug, titulo: d.titulo, ts, js, vista: d.vista, uso: !mio || hecho.every(Boolean) ? d.uso : undefined })), `${slug}.zip`); notaBaja.textContent = NOTA;
  } catch { solo('El compilador no respondió, así que va solo el .ts. Prueba otra vez para tenerlo con su pantalla.'); } finally { b.disabled = false; }
}; });
ver(tope());
