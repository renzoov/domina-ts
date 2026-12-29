// Los editores de las lecciones: «El código» y, en configuración, los dos archivos con su terminal.
import { conGuardas, revisar } from '../motor/cliente';
import { leerConfig, salidaTsc } from '../motor/config';
import { correr, usaDom } from '../motor/correr';
import type { Tipo } from '../motor/nucleo';
import { empaca } from '../util/enlace';
import { escapar, pinta } from '../util/pinta';
import { prepara, rotula, signos } from './abrir';
import { todos, uno } from './comun';
import type { Editor } from './editor';

/** Repite una tarea cuando se deja de escribir. Si llega otra mientras tanto, la anterior ya no pinta nada. */
function alParar(f: (vale: () => boolean) => Promise<void>) {
  let reloj = 0, turno = 0;
  return (ya = false) => { clearTimeout(reloj); const mio = ++turno; reloj = window.setTimeout(() => void f(() => mio === turno), ya ? 0 : 220); };
}
const SIN_EDITOR = 'No se pudo abrir el editor. Revisa tu conexión y recarga la página.';

todos('[data-cuadro]').forEach((caja) => {
  const opciones = JSON.parse(caja.dataset.cuadro || '{}');
  const zona = uno('[data-editor]', caja), tip = uno('[data-tip]', caja), estado = uno('[data-estado]', caja), abrir = uno<HTMLButtonElement>('[data-abrir]', caja), volver = uno('[data-volver]', caja), original = zona.textContent!;
  const sal = (k: string) => uno(`[data-sal="${k}"]`, caja), pes = todos('.pes button', caja);
  const dice = (t?: string) => { tip.classList.toggle('vac', !t); tip.textContent = t ?? 'Toca una variable para ver su tipo.'; };
  const listaTipos = (ts: { nombre: string; tipo: string }[]) => { const vistos = new Set<string>(); sal('tipos').innerHTML = `<dl>${ts.filter((t) => t.nombre !== t.tipo && !vistos.has(t.nombre + t.tipo) && vistos.add(t.nombre + t.tipo)).map((t) => `<div><dt>${escapar(t.nombre)}</dt><dd>${escapar(t.tipo)}</dd></div>`).join('')}</dl>`; };
  const ver = (k: string) => { pes.forEach((p) => { const si = p.dataset.pe === k; p.setAttribute('aria-selected', String(si)); p.tabIndex = si ? 0 : -1; sal(p.dataset.pe!).hidden = !si; }); };
  pes.forEach((p, i) => { p.onclick = () => ver(p.dataset.pe!); p.onkeydown = (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const q = pes[(i + d + pes.length) % pes.length]; ver(q.dataset.pe!); q.focus(); } }; });
  ver(pes.find((p) => p.getAttribute('aria-selected') === 'true')!.dataset.pe!);
  const bs = todos('.ver', zona);
  bs.forEach((b) => { b.onclick = () => { bs.forEach((x) => x.classList.toggle('on', x === b)); dice(b.dataset.tipo); }; });
  listaTipos(bs.map((b) => { const [nombre, ...t] = b.dataset.tipo!.split(': '); return { nombre, tipo: t.join(': ') }; }));

  let ed: Editor;
  const alDia = alParar(async (vale) => {
    const codigo = ed.texto(), r = await revisar(codigo, { opciones, tipos: true, js: true });
    if (!vale()) return;
    const n = r.errores.length;
    ed.marca(r.errores, r.tipos!);
    estado.textContent = n ? `${n} ${n > 1 ? 'errores' : 'error'}` : 'Sin errores';
    estado.className = n ? 'mal' : 'bien';
    sal('errores').innerHTML = n ? `<ol>${r.errores.slice(0, 20).map((e) => `<li><b>Línea ${e.linea}</b><span class="fm" lang="en">${escapar(e.texto)}</span></li>`).join('')}</ol>` : '<p>Sin errores.</p>';
    listaTipos(r.tipos!);
    const js = r.js!.replace(/^"use strict";\n/, '').trimEnd();
    sal('js').innerHTML = `<pre class="cod"><code>${pinta(js)}</code></pre>`;
    const salida = await correr(usaDom(js) ? await conGuardas(r.correr!) : r.correr!, sal('resultado'));
    if (!vale()) return;
    let pre = sal('resultado').querySelector('pre');
    if (!pre) sal('resultado').prepend((pre = document.createElement('pre')));
    pre.innerHTML = salida.length ? salida.map((l) => `<span class="${l.mal ? 'mal' : ''}">${escapar(l.t)}</span>`).join('\n') : 'El programa no escribió nada.';
  });
  rotula(abrir, 'Editar');
  abrir.onclick = async () => {
    abrir.disabled = true;
    try {
      const { crearEditor } = await import('./editor');
      ed = crearEditor(zona, original, 'Editor de TypeScript', () => { if (listo) alDia(); }, (t?: Tipo) => dice(t && `${t.nombre}: ${t.tipo}`));
    } catch { uno('[data-carga]', caja).textContent = SIN_EDITOR; abrir.disabled = false; return; }
    abrir.hidden = true; volver.hidden = false; dice(); ed.enfocar();
    signos(caja, (s) => ed.mete(s));
    volver.onclick = () => { ed.poner(original); ed.enfocar(); };
    if ((listo = await prepara(caja))) { caja.dataset.listo = ''; alDia(true); }
  };
  let listo = false;
  // Se lleva lo que hay escrito ahora, no solo el ejemplo
  const rayos = uno<HTMLAnchorElement>('[data-rayos]', caja);
  rayos.addEventListener('pointerdown', lleva); rayos.addEventListener('focus', lleva);
  function lleva() { if (ed) void empaca({ c: ed.texto(), o: opciones }).then((h) => { rayos.href = `/rayos${h}`; }); }
});

todos('[data-archivos]').forEach((caja) => {
  const archivo = caja.dataset.archivos!, zc = uno('[data-config]', caja), zt = uno('[data-editor]', caja), salida = uno('[data-salida]', caja), abrir = uno<HTMLButtonElement>('[data-abrir]', caja), volver = uno('[data-volver]', caja), de = [zc.textContent!, zt.textContent!];
  let ec: Editor, et: Editor, listo = false;
  const alDia = alParar(async (vale) => {
    const { opciones, fallas } = leerConfig(ec.texto()), codigo = et.texto(), r = await revisar(codigo, { opciones, tipos: true });
    if (!vale()) return;
    et.marca(r.errores, r.tipos!);
    salida.textContent = [...fallas, ...salidaTsc(archivo, codigo, r.errores)].join('\n') || '(sin errores: tsc no escribe nada)';
  });
  rotula(abrir, 'Editar los archivos');
  abrir.onclick = async () => {
    abrir.disabled = true;
    try {
      const { crearEditor } = await import('./editor'), cambia = () => { if (listo) alDia(); };
      ec = crearEditor(zc, de[0], 'tsconfig.json', cambia); et = crearEditor(zt, de[1], archivo, cambia);
    } catch { uno('[data-carga]', caja).textContent = SIN_EDITOR; abrir.disabled = false; return; }
    abrir.hidden = true; volver.hidden = false; ec.enfocar();
    signos(caja, (s) => (et.enfocado() ? et : ec).mete(s));
    volver.onclick = () => { ec.poner(de[0]); et.poner(de[1]); };
    if ((listo = await prepara(caja))) { caja.dataset.listo = ''; alDia(true); }
  };
});
