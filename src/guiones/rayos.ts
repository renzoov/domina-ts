// Rayos TS: el editor libre. Solo se calcula la pestaña que está abierta.
import { abiertos, arbol, conGuardas, dts, revisar } from '../motor/cliente';
import { correr, usaDom } from '../motor/correr';
import type { Opciones, Tipo } from '../motor/nucleo';
import { desempaca, empaca } from '../util/enlace';
import { enLinea, pinta } from '../util/pinta';
import { cuentaErrores, type Rayos, vistas } from '../util/vistas';
import { bajado, prepara, rotula, signos } from './abrir';
import { marca, pasos, todos, uno } from './comun';
import type { Editor } from './editor';

type Vista = keyof typeof vistas;
interface Listo { t: string; dice: string; codigo: string; o: Opciones; ve: Vista; l: string; d: Rayos }
const listos: Listo[] = JSON.parse(uno('#listos').textContent!), caja = uno('[data-rayos]'), conocidos = caja.dataset.conocidos!.split(',').map(Number);
const zona = uno('[data-editor]', caja), tip = uno('[data-tip]', caja), estado = uno('[data-estado]', caja), abrir = uno<HTMLButtonElement>('[data-abrir]', caja), vacia = uno('[data-vacia]', caja), placa = uno('[data-placa]', caja), aviso = uno('[data-aviso]', caja), mira = uno('[data-mira]'), ejs = todos('[data-ej]'), pes = todos('[data-pe]', caja), ops = todos<HTMLInputElement>('[data-op]', caja), cuantas = uno('[data-cuantas]', caja);
const GUARDA = 'domina-ts:rayos';
/** Lo que se sabe del código de ahora. `null` si hace falta el compilador para saberlo. */
let codigo = listos[0].codigo, d: Rayos | null = listos[0].d, vista: Vista = listos[0].ve, ed: Editor | undefined, listo = false, turno = 0, reloj = 0;

const dice = (t?: string) => { tip.classList.toggle('vac', !t); tip.textContent = t ?? 'Toca una variable para ver su tipo.'; };
const lasOpciones = (): Opciones => Object.fromEntries(ops.filter((x) => x.checked !== !!x.dataset.de).map((x) => [x.dataset.op!, x.checked]));
const ponOpciones = (o: Opciones) => { ops.forEach((x) => { x.checked = o[x.dataset.op!] ?? !!x.dataset.de; }); cuentaOps(); };
const cuentaOps = () => { const n = Object.keys(lasOpciones()).length; cuantas.textContent = n ? `${n} ${n > 1 ? 'cambiadas' : 'cambiada'}` : ''; };
const guarda = () => { try { sessionStorage.setItem(GUARDA, JSON.stringify({ c: codigo, o: lasOpciones() })); } catch { /* navegación privada */ } };

/** Sin editor, el código se enseña con lo que ya se sabe. */
function quieto() {
  const vistos = new Set(['console', 'log']);
  zona.innerHTML = `<pre class="cod" tabindex="0"><code>${pinta(codigo, d ? { errores: d.errores, tipos: d.tipos!.filter((t) => !vistos.has(t.nombre) && t.nombre !== t.tipo && !new RegExp(`\\b(interface|type|class)\\s+${t.nombre}\\b`).test(codigo)) } : {})}</code></pre>`;
  toca();
}
function toca() { const bs = todos('.ver', zona); bs.forEach((b) => { b.onclick = () => { bs.forEach((x) => x.classList.toggle('on', x === b)); dice(b.dataset.tipo); }; }); }
function pintaEstado() { const n = d?.errores?.length; estado.textContent = n === undefined ? 'Sin revisar' : cuentaErrores(n); estado.className = n === undefined ? '' : n ? 'mal' : 'bien'; }
function pintaPlaca() {
  if (!d) { placa.innerHTML = abriendo ? '<p>El compilador se está encendiendo. En cuanto termine, verás aquí tu código por dentro.</p>' : '<p>Enciende el compilador con «Escribir mi código» para ver este código por dentro.</p>'; return; }
  const marco = vista === 'resultado' ? placa.querySelector('iframe') : null;
  placa.innerHTML = vistas[vista](d, conocidos);
  if (marco) placa.append(marco);
}
/** Pide al compilador lo que falte para la pestaña abierta. */
async function calcula(nuevo: boolean) {
  if (!listo) { if (nuevo) d = null; pintaEstado(); pintaPlaca(); return; }
  const mio = ++turno, vale = () => mio === turno, t = codigo, o = lasOpciones(), va: Rayos = nuevo || !d ? {} : d;
  try {
    if (!va.errores || ((vista === 'js' || vista === 'resultado') && va.js === undefined)) {
      const r = await revisar(t, { opciones: o, tipos: true, js: vista === 'js' || vista === 'resultado' });
      if (!vale()) return;
      Object.assign(va, r); ed!.marca(r.errores, r.tipos!);
    }
    if (vista === 'tipos' && !va.abiertos) va.abiertos = await abiertos(t, o);
    if (vista === 'arbol' && !va.arbol) va.arbol = await arbol(t);
    if (vista === 'dts' && va.dts === undefined) va.dts = await dts(t, o);
    if (!vale()) return;
    if (vista === 'resultado' && !va.sale) {
      const listoJs = (va as { correr?: string }).correr ?? va.js!;
      if (!placa.querySelector('pre')) placa.innerHTML = '<p>Ejecutando…</p>';
      va.sale = await correr(usaDom(va.js!) ? await conGuardas(listoJs) : listoJs, placa, 'Página de tu código');
      if (!vale()) return;
    }
    d = va; pintaEstado(); pintaPlaca();
  } catch { if (vale()) { placa.innerHTML = '<p>El compilador se detuvo con este código. Cámbialo o recarga la página para encenderlo otra vez.</p>'; } }
}
const alCambiar = () => { codigo = ed!.texto(); guarda(); clearTimeout(reloj); reloj = window.setTimeout(() => void calcula(true), 220); };

function ver(k: Vista, luz = true) {
  vista = k;
  pes.forEach((p) => { const si = p.dataset.pe === k; p.setAttribute('aria-selected', String(si)); p.tabIndex = si ? 0 : -1; if (si) placa.setAttribute('aria-labelledby', p.id); });
  if (luz) for (const x of [placa, placa.parentElement!]) { x.classList.remove('pasa'); void x.offsetWidth; x.classList.add('pasa'); }
  void calcula(false);
}
pes.forEach((p, i) => { p.onclick = () => ver(p.dataset.pe as Vista); p.onkeydown = (e) => { const x = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (x) { const q = pes[(i + x + pes.length) % pes.length]; ver(q.dataset.pe as Vista); q.focus(); } }; });

// Tocar un error o una rama señala su trozo en el código
placa.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-ini]'); if (!b) return;
  const ini = +b.dataset.ini!, fin = +b.dataset.fin!;
  todos('.on', placa).forEach((x) => x.classList.remove('on')); b.classList.add('on');
  if (ed) ed.senala(ini, fin);
  else { zona.innerHTML = `<pre class="cod" tabindex="0"><code>${pinta(codigo.slice(0, ini))}<mark>${pinta(codigo.slice(ini, fin))}</mark>${pinta(codigo.slice(fin))}</code></pre>`; zona.querySelector('mark')!.scrollIntoView({ block: 'nearest' }); }
});

/** Cambia todo el código: un ejemplo, un enlace o el tipo de abajo. */
function carga(c: string, o: Opciones, sabido: Rayos | null, k: Vista) {
  codigo = c; d = sabido; ponOpciones(o); dice(); aviso.textContent = '';
  if (ed) { ed.poner(c); clearTimeout(reloj); if (listo) { vista = k; ver(k); void calcula(true); return; } } else quieto();
  ver(k);
}
ejs.forEach((b, i) => { b.onclick = () => { const e = listos[i]; marca(ejs, i); mira.innerHTML = `${e.dice} <a href="${e.l}">Ver la lección</a>`; carga(e.codigo, e.o, e.d, e.ve); }; });
const suelto = (texto: string) => { marca(ejs, -1); mira.innerHTML = enLinea(texto); };

let abriendo: Promise<void> | undefined;
const activa = () => (abriendo ??= (async () => {
  abrir.disabled = true;
  try { const { crearEditor } = await import('./editor'); ed = crearEditor(zona, codigo, 'Editor de TypeScript', alCambiar, (t?: Tipo) => dice(t && `${t.nombre}: ${t.tipo}`)); }
  catch { uno('[data-carga]', caja).textContent = 'No se pudo abrir el editor. Revisa tu conexión y recarga la página.'; abrir.disabled = false; abriendo = undefined; return; }
  abrir.hidden = true; vacia.hidden = false; dice();
  signos(caja, (s) => ed!.mete(s));
  listo = await prepara(caja);
  if (listo) { caja.dataset.listo = ''; await calcula(true); }
})());
rotula(abrir, 'Escribir mi código');
abrir.onclick = () => { void activa().then(() => ed?.enfocar()); };
vacia.onclick = () => { suelto('Escribe o pega tu código.'); ed!.poner(''); ed!.enfocar(); };
ops.forEach((x) => { x.onchange = () => { cuentaOps(); guarda(); if (listo) void calcula(true); else void activa(); }; });
uno('[data-enlace]', caja).onclick = async () => {
  try {
    const h = await empaca({ c: codigo, o: lasOpciones() });
    if (h.length > 8000) { aviso.textContent = 'Es demasiado código para un enlace. Deja solo la parte que quieres enseñar.'; return; }
    history.replaceState(null, '', h);
    try { await navigator.clipboard.writeText(location.href); aviso.textContent = 'Enlace copiado. Lleva el código dentro: quien lo abra verá lo mismo.'; }
    catch { aviso.textContent = 'El enlace está en la barra de direcciones. Cópialo de ahí.'; }
  } catch { aviso.textContent = 'Tu navegador no puede crear el enlace. Actualízalo y vuelve a probar.'; }
};

// El tipo paso a paso
const res = uno('[data-resueltos]'), cus = todos('[data-cu]', res), cajas = todos('[data-resuelto]', res);
const idas = cajas.map((c) => { const lis = todos('li', c); return pasos(c, lis.length, (n) => lis.forEach((l, i) => { l.hidden = i > n; l.classList.toggle('va', i === n); }), { cada: 3500 }); });
cus.forEach((b, i) => { b.onclick = () => { marca(cus, i); cajas.forEach((c, k) => { c.hidden = k !== i; }); idas.forEach((p) => p.ir(0)); }; });
todos('[data-sube]', res).forEach((b) => { b.onclick = () => { suelto('En la pestaña **Tipos** verás en qué queda `Resultado`. Cambia lo que quieras.'); carga(b.dataset.sube!, {}, null, 'tipos'); caja.scrollIntoView({ block: 'start' }); void activa(); }; });

// Al llegar: un enlace, lo que dejaste escrito o el primer ejemplo
toca();
async function llega() {
  let e = location.hash.startsWith('#c=') ? await desempaca(location.hash, ops.map((x) => x.dataset.op!)) : undefined;
  if (e === null) { aviso.textContent = 'Ese enlace está incompleto. Pide que te lo copien otra vez.'; return; }
  if (e) suelto('Este código venía en el enlace. Puedes cambiarlo: el original no se toca.');
  else try { e = JSON.parse(sessionStorage.getItem(GUARDA) ?? 'null') ?? undefined; if (typeof e?.c !== 'string') return; suelto('Aquí está lo que dejaste escrito.'); } catch { return; }
  carga(e!.c, e!.o ?? {}, null, 'errores');
  if (bajado()) void activa();
}
void llega();
addEventListener('hashchange', () => { if (location.hash.startsWith('#c=')) void llega(); });
