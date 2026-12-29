// Colorea TypeScript y JSON. Sirve al compilar la web y también en el navegador.
import type { Falla, Tipo } from '../motor/nucleo';
export const escapar = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Texto corto con `código`, **negrita** y nada más. */
export const enLinea = (t: string) => escapar(t).replace(/`([^`]+)`|\*\*([^*]+)\*\*/g, (_, c?: string, f?: string) => (c ? `<code>${c}</code>` : `<strong>${f!.replace(/`([^`]+)`/g, '<code>$1</code>')}</strong>`));

const PALABRAS = 'function|const|let|var|return|if|else|for|of|in|while|do|switch|case|default|break|continue|interface|type|typeof|instanceof|keyof|extends|implements|infer|new|class|constructor|readonly|private|public|protected|static|abstract|override|as|satisfies|is|asserts|import|export|from|declare|namespace|enum|try|catch|finally|throw|async|await|this|super|true|false';
const TIPOS = 'string|number|boolean|bigint|symbol|null|undefined|never|void|unknown|any|object|Date|Array|Set|Map|Record|Partial|Promise|Error';
// Clases: cm comentario, st texto, kw palabra clave, ty tipo, nu número
const TROZO = new RegExp(String.raw`(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|\`(?:[^\`\\]|\\.)*\`)|(?<![.\w])(${PALABRAS})(?![\w:])|(?<![.\w])(${TIPOS})(?!\w)|(?<=\b(?:type|interface|class) )(\w+)|(?<![\w.])(\d[\d_.]*)`, 'g');

/** Extras: errores subrayados con su mensaje y variables que enseñan su tipo al tocarlas. */
export function pinta(codigo: string, { errores = [], tipos = [] }: { errores?: Falla[]; tipos?: Tipo[] } = {}): string {
  const clase: string[] = [], corte = new Set<number>([0]);
  for (const m of codigo.matchAll(TROZO)) {
    const c = m[1] ? 'cm' : m[2] ? 'st' : m[3] ? 'kw' : m[4] || m[5] ? 'ty' : 'nu';
    for (let i = m.index; i < m.index + m[0].length; i++) clase[i] = c;
    corte.add(m.index).add(m.index + m[0].length);
  }
  const abre: Record<number, string> = {}, cierra: Record<number, string> = {};
  for (const e of errores) { corte.add(e.ini).add(e.fin); }
  for (const t of tipos) { corte.add(t.ini).add(t.fin); abre[t.ini] = `<button type="button" class="ver" data-tipo="${escapar(`${t.nombre}: ${t.tipo}`)}">`; cierra[t.fin] = '</button>'; }
  const cs = [...corte].filter((c) => c < codigo.length).sort((a, b) => a - b);
  let html = '';
  cs.forEach((c, i) => {
    const f = cs[i + 1] ?? codigo.length, mal = errores.some((e) => e.ini <= c && e.fin >= f), k = [clase[c], mal && 'err'].filter(Boolean).join(' ');
    if (abre[c]) html += abre[c];
    html += k ? codigo.slice(c, f).split('\n').map((l) => (l ? `<span class="${k}">${escapar(l)}</span>` : '')).join('\n') : escapar(codigo.slice(c, f));
    if (cierra[f]) html += cierra[f];
  });
  return html;
}
export const pintaJson = (j: string) => escapar(j).replace(/(\/\/[^\n]*)|(&quot;[^&]*?&quot;)(\s*:)?|\b(true|false|null|\d+)\b/g, (_, c, t, dos, v) => (c ? `<span class="cm">${c}</span>` : t ? `<span class="${dos ? 'ty' : 'st'}">${t}</span>${dos ?? ''}` : `<span class="nu">${v}</span>`));
/** Cada línea en su propio bloque, para poder señalarlas. */
export const porLineas = (html: string) => html.split('\n').map((l) => `<span class="l">${l || ' '}</span>`).join('');
