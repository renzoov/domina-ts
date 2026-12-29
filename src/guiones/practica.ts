// Cuadro «¡A practicar!»: un ejercicio a la vez. Al acertar se abre el siguiente.
import { probar, revisar } from '../motor/cliente';
import { correr } from '../motor/correr';
import { vetado } from '../motor/pruebas';
import { enLinea, escapar, pinta } from '../util/pinta';
import { prepara, rotula, signos } from './abrir';
import { todos, uno } from './comun';
import type { Editor } from './editor';
import { datos, marcarEjercicio, marcarLeida } from './progreso';

/** Lo que un tipo de ejercicio recibe para avisar de su resultado. */
interface Mesa { r: HTMLElement; d: any; bien(): void; mal(html?: string): void; hecho(): boolean }
/** Cada tipo devuelve qué hacer al resolverse y al practicar otra vez. */
type Tipo = (m: Mesa) => { cierra(): void; reinicia(): void };

/** Varios botones y uno correcto. Sirve para opciones y para señalar una línea. */
const eleccion = (sel: string, buena: (d: any) => number): Tipo => ({ r, d, bien, mal }) => {
  const bs = todos<HTMLButtonElement>(sel, r), ok = bs[buena(d)], limpia = (b: HTMLElement) => b.classList.remove('si', 'mal');
  bs.forEach((b) => { b.onclick = () => { if (b === ok) return bien(); b.classList.add('mal'); b.disabled = true; mal(); }; });
  return { cierra() { bs.forEach((b) => { b.disabled = true; }); limpia(ok); ok.classList.add('si'); }, reinicia() { bs.forEach((b) => { b.disabled = false; limpia(b); }); } };
};

/** Una pregunta tras otra, marcadas en el código. */
const compilador: Tipo = ({ r, d, bien, mal }) => {
  const ps = d.preguntas as { nombre: string; opciones: string[]; correcta: number }[], caja = uno('.ops', r), rotulo = uno('legend', r), ya = uno('.ya', r), nota = uno('.nota', r), marcas = todos('.pq', r).sort((a, b) => +a.dataset.n! - +b.dataset.n!);
  let n = 0;
  const anota = (i: number) => { const li = document.createElement('li'); li.innerHTML = `<b>✓</b> ${i + 1}. ${escapar(ps[i].nombre)}: ${escapar(ps[i].opciones[ps[i].correcta])}`; ya.append(li); };
  const pon = () => {
    const p = ps[n];
    marcas.forEach((m, i) => m.classList.toggle('on', i === n));
    caja.replaceChildren(rotulo);
    rotulo.innerHTML = `${n + 1}. ¿Qué tipo tiene aquí <code>${escapar(p.nombre)}</code>?`;
    p.opciones.forEach((o, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<code>${escapar(o)}</code>`;
      b.onclick = () => { if (i !== p.correcta) { b.classList.add('mal'); b.disabled = true; return mal(); } anota(n); if (++n === ps.length) return bien(); nota.className = 'nota'; nota.innerHTML = '<b>Bien.</b> Sigue con la próxima.'; pon(); (caja.querySelector('button') as HTMLElement).focus({ preventScroll: true }); };
      caja.append(b);
    });
  };
  pon();
  return { cierra() { ya.replaceChildren(); ps.forEach((_, i) => anota(i)); caja.replaceChildren(rotulo); rotulo.textContent = ''; marcas.forEach((m) => m.classList.remove('on')); }, reinicia() { n = 0; ya.replaceChildren(); pon(); } };
};

/** Se tocan de uno en uno, en su orden. */
const ordena: Tipo = ({ r, d, bien, mal }) => {
  const pasos = d.pasos as string[], caja = uno('.ops', r), ya = uno('.ya', r), nota = uno('.nota', r);
  // Siempre el mismo desorden, y nunca el orden correcto
  const turno = pasos.map((_, i) => i), mezcla = [...turno.filter((i) => i % 2 === 0).reverse(), ...turno.filter((i) => i % 2).reverse()];
  let n = 0;
  const anota = (i: number) => { const li = document.createElement('li'); li.innerHTML = `<b>${i + 1}.</b> ${pasos[i]}`; ya.append(li); };
  const pon = () => caja.replaceChildren(...mezcla.filter((i) => i >= n).map((i) => {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = pasos[i];
    b.onclick = () => { if (i !== n) { b.classList.add('mal'); return mal(); } anota(n); if (++n === pasos.length) { caja.replaceChildren(); return bien(); } nota.className = 'nota'; nota.innerHTML = '<b>Bien.</b> ¿Cuál sigue?'; pon(); caja.querySelector('button')!.focus({ preventScroll: true }); };
    return b;
  }));
  pon();
  return { cierra() { ya.replaceChildren(); turno.forEach(anota); caja.replaceChildren(); }, reinicia() { n = 0; ya.replaceChildren(); pon(); } };
};

const escribir = (esTipos: boolean): Tipo => ({ r, d, bien, mal, hecho }) => {
  const zona = uno('[data-editor]', r), abrir = uno<HTMLButtonElement>('[data-abrir]', r), comprobar = uno<HTMLButtonElement>('[data-comprobar]', r), ver = uno('[data-solucion]', r), pruebas = todos('.prs li', r), carga = uno('[data-carga]', r);
  let ed: Editor | undefined, listo = false, fallos = 0, reloj = 0, turno = 0;
  const errores = (l: { linea: number; texto: string }[]) => l.slice(0, 2).map((e) => `<span class="fm" lang="en">${e.linea ? `L${e.linea}: ` : ''}${escapar(e.texto.split('\n')[0])}</span>`).join('');
  const vivo = () => { if (!listo) return; clearTimeout(reloj); const mio = ++turno; reloj = window.setTimeout(async () => { try { const x = await revisar(ed!.texto(), { tipos: true }); if (mio === turno) ed!.marca(x.errores, x.tipos!); } catch { /* lo dirá «Comprobar» */ } }, 250); };
  const no = (t: string) => { const p = d.pistas[Math.min(fallos, d.pistas.length - 1)]; fallos++; if (fallos >= 2) ver.hidden = false; mal(`${t}<br><strong>Pista:</strong> ${enLinea(p)}`); };
  rotula(abrir, 'Escribir');
  abrir.onclick = async () => {
    abrir.disabled = true;
    try { const { crearEditor } = await import('./editor'); ed = crearEditor(zona, zona.textContent!, 'Tu código', vivo); }
    catch { carga.textContent = 'No se pudo abrir el editor. Revisa tu conexión y recarga la página.'; abrir.disabled = false; return; }
    abrir.hidden = true; comprobar.hidden = false; comprobar.disabled = true; ed.enfocar(); signos(r, (s) => ed!.mete(s));
    if ((listo = await prepara(r))) { comprobar.disabled = hecho(); r.dataset.listo = ''; vivo(); }
  };
  comprobar.onclick = async () => {
    const codigo = ed!.texto(), v = vetado(codigo, d.veto);
    if (v) return mal(`Aquí no vale usar <code>${escapar(v.length > 1 && v.endsWith('!') ? '!' : v)}</code>: apaga la revisión en vez de arreglar el tipo.`);
    comprobar.disabled = true;
    try {
      if (esTipos) {
        const x = await probar(codigo, d.pruebas), mala = x.notas.find((n) => !n.bien);
        pruebas.forEach((li, i) => { const n = x.notas[i]; li.className = n.bien ? 'bien' : 'mal'; li.innerHTML = `${escapar(n.si)} → ${escapar(n.da)}${n.bien ? '' : `<small>Ahora da ${escapar(n.sale)}</small>`}`; });
        if (x.errores.length) no(errores(x.errores)); else if (mala) no(`Falla <code>${escapar(mala.si)}</code>.`); else bien();
      } else {
        const x = await revisar(`${codigo}\n${d.prueba}`, { js: true });
        if (x.errores.length) no(errores(x.errores.map((e) => ({ ...e, linea: e.ini <= codigo.length ? e.linea : 0 }))));
        else { const sale = (await correr(x.correr!, carga)).map((l) => l.t).join('\n'); if (sale === d.salida) bien(); else no(`Compila, pero al ejecutar sale <code>${escapar(sale || 'nada')}</code>.`); }
      }
    } catch { mal('El compilador no respondió. Prueba otra vez.'); }
    if (!hecho()) comprobar.disabled = false;
  };
  ver.onclick = () => { ed?.poner(d.solucion); };
  const pon = (c: string) => { if (ed) ed.poner(c); else zona.innerHTML = `<pre class="cod" tabindex="0"><code>${pinta(c)}</code></pre>`; };
  return {
    cierra() { comprobar.disabled = true; abrir.hidden = true; ver.hidden = true; pruebas.forEach((li) => { li.className = 'bien'; }); if (!ed) pon(d.solucion); },
    reinicia() { fallos = 0; pon(d.inicio); if (ed) comprobar.disabled = !listo; else { abrir.hidden = false; abrir.disabled = false; } pruebas.forEach((li, i) => { li.className = ''; li.textContent = `${d.pruebas[i].si} → ${d.pruebas[i].da}`; }); },
  };
};
const TIPOS: Record<string, Tipo> = { opciones: eleccion('.ops button', (d) => d.correcta), detective: eleccion('.li-b', (d) => d.linea - 1), compilador, ordena, compila: escribir(false), tipos: escribir(true) };

function practica(caja: HTMLElement) {
  const leccion = caja.dataset.practica!, retos = todos('[data-ej]', caja), fichas = todos<HTMLButtonElement>('.fich button', caja), cuenta = uno('[data-cuenta]', caja);
  const idDe = (i: number) => `${leccion}#${retos[i].dataset.ej}`, hecho = retos.map((_, i) => !!datos().ej[idDe(i)]), abiertos = new Set<number>(), reinicios: (() => void)[] = [];
  let n = 0;
  const tope = () => { const k = hecho.indexOf(false); return k < 0 ? retos.length - 1 : k; };
  const barra = () => {
    fichas.forEach((b, i) => { b.setAttribute('aria-selected', String(i === n)); b.setAttribute('aria-label', `Ejercicio ${i + 1}${hecho[i] ? ', resuelto' : ''}`); b.tabIndex = i === n ? 0 : -1; b.classList.toggle('ok', hecho[i]); b.disabled = i > tope(); });
    cuenta.textContent = `${hecho.filter(Boolean).length} de ${retos.length}`;
  };
  const prepararUno = (i: number) => {
    if (abiertos.has(i)) return;
    abiertos.add(i);
    const r = retos[i], nota = uno('.nota', r), sig = uno<HTMLButtonElement>('[data-sig]', r), ultimo = i === retos.length - 1;
    const boton = () => { sig.disabled = !hecho[i]; sig.textContent = !hecho[i] ? 'Acierta para continuar' : ultimo ? 'Practicar otra vez' : 'Siguiente ejercicio'; };
    const dice = (si: boolean, t: string) => { nota.className = si ? 'nota' : 'nota no'; nota.innerHTML = `<b>${si ? 'Correcto.' : 'Todavía no.'}</b> ${t}`; };
    const tipo = TIPOS[r.dataset.tipo!]({
      r, d: JSON.parse(r.dataset.datos!), hecho: () => hecho[i],
      bien() { hecho[i] = true; dice(true, r.dataset.bien!); tipo.cierra(); marcarEjercicio(idDe(i)); if (hecho.every(Boolean)) marcarLeida(leccion, true); barra(); boton(); },
      mal: (t = r.dataset.mal!) => dice(false, t),
    });
    sig.onclick = () => {
      if (!ultimo) { ver(i + 1); fichas[i + 1].focus({ preventScroll: true }); return; }
      hecho.fill(false); reinicios.forEach((f) => f()); ver(0);
    };
    reinicios.push(() => { nota.replaceChildren(); tipo.reinicia(); boton(); });
    if (hecho[i]) { dice(true, r.dataset.bien!); tipo.cierra(); }
    boton();
  };
  const ver = (i: number) => { n = i; retos.forEach((r, k) => { r.hidden = k !== i; }); prepararUno(i); barra(); };
  fichas.forEach((b, i) => { b.onclick = () => ver(i); b.onkeydown = (e) => { const k = i + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0); if (k !== i && fichas[k] && !fichas[k].disabled) { ver(k); fichas[k].focus(); } }; });
  ver(tope());
}
todos('[data-practica]').forEach(practica);
