import fs from 'node:fs';import z from 'node:zlib';import {promisify} from 'node:util';
const c=promisify(z.brotliCompress);fs.mkdirSync('pub',{recursive:true});
const b=fs.readFileSync('node_modules/@typescript/typescript-wasip1-wasm/lib/tsc.wasm');const n=Math.ceil(b.length/3);const K=z.constants;
await Promise.all([0,1,2].map(async i=>fs.writeFileSync(`pub/t${i}.br`,await c(b.subarray(i*n,(i+1)*n),{params:{[K.BROTLI_PARAM_QUALITY]:11,[K.BROTLI_PARAM_LGWIN]:24}}))));
const l={};const d='node_modules/ts6/lib/';for(const f of fs.readdirSync(d))if(/^lib\..*d\.ts$/.test(f))l[f]=fs.readFileSync(d+f,'utf8');
fs.writeFileSync('pub/libs6.json',JSON.stringify(l));
console.log('libs 6.0 br MB',(z.brotliCompressSync(fs.readFileSync('pub/libs6.json')).length/1e6).toFixed(2));
