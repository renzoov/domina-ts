import http from 'node:http';import fs from 'node:fs';import * as pw from 'playwright';import {execSync} from 'node:child_process';
const T={js:'text/javascript',json:'application/json',html:'text/html',br:'application/octet-stream',crudo:'application/octet-stream',wasm:'application/wasm'};
const srv=http.createServer((q,r)=>{const f=q.url==='/'?null:'pub'+q.url;if(!f){r.setHeader('content-type','text/html');return r.end('<!doctype html><title>x</title>')}
 if(!fs.existsSync(f)){r.statusCode=404;return r.end()}const e=f.split('.').pop();r.setHeader('content-type',T[e]);if(e==='br')r.setHeader('content-encoding','br');r.end(fs.readFileSync(f))}).listen(0,'127.0.0.1');
await new Promise(r=>srv.once('listening',r));const u=`http://127.0.0.1:${srv.address().port}/`;
const mem=()=>{try{return Number(execSync(`powershell -NoProfile -Command "(Get-Process | Where-Object {$_.Path -like '*ms-playwright*'} | Measure-Object PrivateMemorySize64 -Sum).Sum"`).toString().trim()||0)/1e6}catch{return NaN}};
const [,,...ns]=process.argv;
for(const n of ns)for(const w of ['w7b']){const b=await pw[n].launch();const p=await b.newPage({viewport:{width:390,height:844}});await p.goto(u);const m0=mem();
 const r=await Promise.race([p.evaluate(w=>new Promise(ok=>{const k=globalThis.k=new Worker('/'+w+'.js',{type:'module'});k.onmessage=e=>ok(e.data);k.onerror=e=>ok({fallo:e.message});k.postMessage(0)}),w),new Promise(ok=>setTimeout(()=>ok({fallo:'50 s sin respuesta'}),50000))]);
 console.log(n,b.version(),w,'memoria +MB',Math.round(mem()-m0),JSON.stringify(r,(k,v)=>typeof v==='number'?Math.round(v):v));await b.close()}
srv.close();process.exit();
