import http from 'node:http';import fs from 'node:fs';import * as pw from 'playwright';
const casos=JSON.parse(fs.readFileSync('casos.json'));let salieron=0;
const srv=http.createServer((q,r)=>{if(q.url.includes('secreto'))salieron++;r.setHeader('content-type','text/html');r.setHeader('access-control-allow-origin','*');r.end('<!doctype html><title>Web</title>')}).listen(0,'127.0.0.1');
await new Promise(r=>srv.once('listening',r));const u=`http://127.0.0.1:${srv.address().port}/`;
const n=process.argv[2];const b=await pw[n].launch();const p=await b.newPage({viewport:{width:390,height:844}});await p.goto(u);await p.evaluate(()=>localStorage.setItem('x','privado'));
const r=await p.evaluate(async({casos,u})=>{const R={};
 const base=`let t0=0;const __g=()=>{const a=performance.now();if(!t0){t0=a;setTimeout(()=>t0=0,0)}if(a-t0>1000)throw new RangeError('bucle detenido')};const ORIGEN=${JSON.stringify(u)};`;
 for(const k in casos){const [js,modo]=casos[k];const f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts');
  let lat=0,ult=performance.now();const iv=setInterval(()=>{const a=performance.now();lat=Math.max(lat,a-ult);ult=a},20);const t=performance.now();
  // en el worker el bucle no lleva guarda: lo corta el reloj
  const limpio=modo==='worker'?js.replaceAll('__g();',''):js;
  const dentro=(js,env)=>`${base}const S=[];const fin=()=>${env}({S});for(const m of ['log','error','warn'])console[m]=(...a)=>S.push(a.join(' '));
   try{(0,Function)('__g','ORIGEN',${JSON.stringify(js)})(__g,ORIGEN)}catch(e){S.push(e.name+': '+e.message)}setTimeout(fin,150);`;
  const guion=modo==='dom'?dentro(limpio,`(x=>parent.postMessage(x,'*'))`):`const w=new Worker(URL.createObjectURL(new Blob([${JSON.stringify(dentro(limpio,'postMessage'))}])));const q=setTimeout(()=>{w.terminate();parent.postMessage({S:['reloj: worker cerrado']},'*')},1500);w.onmessage=e=>{clearTimeout(q);parent.postMessage(e.data,'*')};w.onerror=e=>parent.postMessage({S:['onerror '+e.message]},'*')`;
  f.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; style-src 'unsafe-inline'; img-src data:"><body><script>${guion.replaceAll('</','<\\/')}<\/script>`;
  R[k]=await new Promise(ok=>{const q=setTimeout(()=>ok(['SIN RESPUESTA']),5000);const h=e=>{if(e.source!==f.contentWindow)return;removeEventListener('message',h);clearTimeout(q);ok(e.data.S)};addEventListener('message',h);document.body.append(f)});
  clearInterval(iv);R[k].push(`[${Math.round(performance.now()-t)} ms; página trabada ${Math.round(lat)} ms]`);f.remove()}
 R.sigueAqui=document.title;return R},{casos,u});
console.log('##',n,'peticiones que salieron:',salieron);for(const k in r)console.log(' ',k,JSON.stringify(r[k]));await b.close();srv.close();process.exit();
