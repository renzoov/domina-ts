// Ejecuta código del alumno en un marco aislado: no ve la página, ni el progreso guardado, ni la red.
// Sin DOM corre en un Worker, y un bucle infinito se corta con el reloj. Con DOM, cada bucle lleva su guarda.
import { CONSOLA, type Linea } from './consola';
/** Cuenta desde que el hilo arranca: en un teléfono lento, encenderlo ya tarda. */
const TOPE = 1500;
export const usaDom = (js: string) => /\b(document|window|HTMLElement|addEventListener)\b/.test(js);
const dentro = (js: string, avisa: string) => `${CONSOLA}
let t0=0;const __g=()=>{const a=performance.now();if(!t0){t0=a;setTimeout(()=>t0=0,0)}if(a-t0>1000)throw new RangeError('El bucle no terminaba y se detuvo')};
for(const m of ['log','info','warn','error','debug'])console[m]=escribe;
addEventListener('error',e=>{e.preventDefault();falla(e.error??e.message)});addEventListener('unhandledrejection',e=>{e.preventDefault();falla(e.reason)});
Function('__g','return (async()=>{'+${JSON.stringify(js)}+'\\n})()')(__g).catch(falla).finally(()=>setTimeout(()=>${avisa}(S),60));`;

export function correr(js: string, caja: HTMLElement, titulo = 'Página del ejemplo'): Promise<Linea[]> {
  const dom = usaDom(js), f = document.createElement('iframe');
  f.setAttribute('sandbox', 'allow-scripts');
  f.title = titulo;
  f.hidden = !dom;
  const guion = dom
    ? dentro(js, "(x=>parent.postMessage(x,'*'))")
    : `const w=new Worker(URL.createObjectURL(new Blob([${JSON.stringify(`postMessage('va');${dentro(js, 'postMessage')}`)}])));let q;w.onmessage=e=>{if(e.data==='va'){q=setTimeout(()=>{w.terminate();parent.postMessage([{t:'Tardó más de ${TOPE / 1000} segundos y se detuvo. ¿Hay un bucle que no termina?',mal:true}],'*')},${TOPE});return}clearTimeout(q);w.terminate();parent.postMessage(e.data,'*')};w.onerror=e=>{clearTimeout(q);parent.postMessage([{t:e.message,mal:true}],'*')}`;
  f.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; style-src 'unsafe-inline'; img-src data:"><style>body{margin:14px;font:16px/1.5 system-ui;background:#fff;color:#111}</style><body><script>${guion.replaceAll('</', '<\\/')}</script>`;
  return new Promise((bien) => {
    const fin = (l: Linea[]) => { removeEventListener('message', oye); clearTimeout(reloj); if (!dom) f.remove(); bien(l); };
    const oye = (e: MessageEvent) => { if (e.source === f.contentWindow && Array.isArray(e.data)) fin(e.data.map((x: any) => ({ t: String(x?.t), mal: !!x?.mal }))); };
    const reloj = setTimeout(() => fin([{ t: 'El ejemplo no respondió.', mal: true }]), TOPE + 8500);
    addEventListener('message', oye);
    caja.querySelectorAll('iframe').forEach((x) => x.remove());
    caja.append(f);
  });
}
