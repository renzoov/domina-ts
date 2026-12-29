import {crear} from './motor7.mjs';import init,{decompress} from 'brotli-dec-wasm/web';
onmessage=async()=>{try{const r={};let t=performance.now();
 await init({module_or_path:'/brotli.wasm'});const bs=await Promise.all([0,1,2].map(i=>fetch(`/t${i}.crudo`).then(x=>x.arrayBuffer())));r.bajar=performance.now()-t;
 t=performance.now();const ps=bs.map(b=>decompress(new Uint8Array(b)));r.descomprimir=performance.now()-t;
 t=performance.now();const mod=await WebAssembly.compile(await new Blob(ps).arrayBuffer());r.compilar=performance.now()-t;
 t=performance.now();const m=await crear(mod);r.instanciar=performance.now()-t;
 const {codigo}=await (await fetch('/codigo.json')).json();
 t=performance.now();m.analizar(codigo);r.primera=performance.now()-t;
 const v=[],sm=[m.memoria()/1e6];for(let i=0;i<120;i++){t=performance.now();m.analizar(codigo+`\nconst z${i}: number = "x";`,undefined,false);v.push(performance.now()-t);if(i%30==29)sm.push(m.memoria()/1e6)}
 v.sort((a,b)=>a-b);r.soloErrores={mediana:v[60],p95:v[114],peor:v[119]};r.memoriaWasm=sm;postMessage(r)}catch(e){postMessage({fallo:String(e&&e.stack||e)})}};
