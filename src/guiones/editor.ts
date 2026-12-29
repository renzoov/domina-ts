// Editor de TypeScript (CodeMirror). Se descarga solo cuando el alumno quiere escribir.
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { javascript } from '@codemirror/lang-javascript';
import { bracketMatching, HighlightStyle, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { setDiagnostics } from '@codemirror/lint';
import { EditorState } from '@codemirror/state';
import { drawSelection, EditorView, highlightActiveLine, hoverTooltip, keymap, lineNumbers } from '@codemirror/view';
import { tags as t } from '@lezer/highlight';
import type { Falla, Tipo } from '../motor/nucleo';

const colores = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.definitionKeyword, t.operatorKeyword, t.moduleKeyword, t.modifier, t.self], color: '#ff9a63' },
  { tag: [t.typeName, t.standard(t.typeName), t.null, t.className], color: '#6fc8ff' },
  { tag: [t.string, t.special(t.string), t.regexp], color: '#ffe066' },
  { tag: [t.number, t.bool], color: '#7df0c0' },
  { tag: t.comment, color: '#a9a9b9' },
]);
export interface Editor { texto(): string; poner(s: string): void; mete(s: string): void; enfocar(): void; enfocado(): boolean; /** Señala un trozo y lo trae a la vista */ senala(ini: number, fin: number): void; marca(errores: Falla[], tipos: Tipo[]): void }

export function crearEditor(padre: Element, codigo: string, etiqueta: string, alCambiar: () => void, alTocar: (t?: Tipo) => void = () => {}): Editor {
  let tipos: Tipo[] = [];
  const en = (p: number) => tipos.find((x) => x.ini <= p && x.fin >= p);
  padre.replaceChildren();
  const v = new EditorView({ parent: padre, state: EditorState.create({ doc: codigo, extensions: [
    lineNumbers(), history(), drawSelection(), indentOnInput(), bracketMatching(), highlightActiveLine(), indentUnit.of('  '), EditorState.tabSize.of(2),
    javascript({ typescript: true }), syntaxHighlighting(colores), EditorView.theme({}, { dark: true }), keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
    hoverTooltip((_, p) => { const x = en(p); return x ? { pos: x.ini, end: x.fin, above: true, create: () => { const dom = document.createElement('div'); dom.textContent = `${x.nombre}: ${x.tipo}`; dom.style.cssText = "padding:6px 10px;font:14px/1.5 'IBM Plex Mono',monospace"; return { dom }; } } : null; }),
    EditorView.updateListener.of((u) => { if (u.docChanged) { tipos = []; alCambiar(); } if (u.selectionSet || u.docChanged) alTocar(en(u.state.selection.main.head)); }),
    EditorView.contentAttributes.of({ 'aria-label': `${etiqueta}. Pulsa Escape y luego Tab para salir.`, spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off' }),
  ] }) });
  return {
    texto: () => v.state.doc.toString(),
    poner: (s) => v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: s } }),
    mete: (s) => { v.dispatch(v.state.replaceSelection(s)); v.focus(); },
    enfocar: () => v.focus(),
    enfocado: () => v.hasFocus,
    senala: (ini, fin) => { const n = v.state.doc.length; v.dispatch({ selection: { anchor: Math.min(ini, n), head: Math.min(fin, n) }, scrollIntoView: true }); },
    marca(errores, ts) {
      const n = v.state.doc.length;
      tipos = ts;
      v.dispatch(setDiagnostics(v.state, errores.map((e) => ({ from: Math.min(e.ini, n), to: Math.min(e.fin, n), severity: 'error' as const, message: e.texto }))));
    },
  };
}
