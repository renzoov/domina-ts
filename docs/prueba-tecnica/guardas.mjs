// Mete una guarda en cada bucle usando el árbol del compilador
import fs from 'node:fs';import { API } from 'ts7/sync';import { WasmTransport, instantiateWasm } from 'ts7/wasm';import * as ast from 'ts7/ast';
const inst=await instantiateWasm(await WebAssembly.compile(fs.readFileSync('node_modules/@typescript/typescript-wasip1-wasm/lib/tsc.wasm')));
const api=new API({transport:new WasmTransport({instance:inst,cwd:'/'})});const K=ast.SyntaxKind;
const B=new Set([K.ForStatement,K.ForInStatement,K.ForOfStatement,K.WhileStatement,K.DoStatement]);
export function preparar(ts){const js=api.transpileModule(ts,{compilerOptions:{target:99,module:99}}).outputText;
 const sf=api.createSourceFile('/x.js',js);const raiz=sf.sourceFile??sf;const ins=[];
 (function v(n){if(B.has(n.kind)){const s=n.statement;ins.push([s.end,1,'}'],[s.getStart?s.getStart(raiz):s.pos,0,'{__g();'])}n.forEachChild(v)})(raiz);
 ins.sort((a,b)=>b[0]-a[0]||a[1]-b[1]);let o=js;for(const [p,,t] of ins)o=o.slice(0,p)+t+o.slice(p);return o}
const casos={
 normal:[`const s: number[] = [1,2,3]; for (const x of s) if (x > 1) console.log(x * 2);`,'worker'],
 bucleWorker:[`let n: number = 0; while (true) n++;`,'worker'],
 bucleSinTecho:[`do ; while (true)`,'dom'],
 bucleAnidado:[`fuera: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) if (j === 1) continue fuera; else console.log(i, j); }`,'dom'],
 dom:[`const b = document.createElement('button'); b.textContent = 'Hola'; b.onclick = () => console.log('clic'); document.body.append(b); b.click();`,'dom'],
 guardado:[`try { localStorage.getItem('x'); console.log('LEIDO') } catch (e) { console.log((e as Error).name) }`,'dom'],
 padre:[`try { console.log('LEIDO', parent.document.title) } catch (e) { console.log((e as Error).name) }`,'dom'],
 redDom:[`fetch(ORIGEN + 'secreto').then(() => console.log('SALIO'), () => console.log('bloqueado'));`,'dom'],
 redWorker:[`fetch(ORIGEN + 'secreto').then(() => console.log('SALIO'), () => console.log('bloqueado'));`,'worker'],
 arriba:[`try { top!.location.href = 'about:blank'; console.log('pedido') } catch (e) { console.log((e as Error).name) }`,'dom'],
 errorReal:[`const u = JSON.parse('{}') as { nombre: string }; u.nombre.length;`,'worker'],
};
const out={};for(const k in casos)out[k]=[preparar(casos[k][0]),casos[k][1]];fs.writeFileSync('casos.json',JSON.stringify(out,null,1));console.log(out.normal[0],out.bucleSinTecho[0],out.bucleAnidado[0]);process.exit();
