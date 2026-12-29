import ts from 'ts6';
onmessage=async()=>{try{const r={};let t=performance.now();const libs=await(await fetch('/libs6.json')).json();const {codigo}=await (await fetch('/codigo.json')).json();r.bajar=performance.now()-t;
 let txt='',v=0;const o={strict:true,target:99,module:99,moduleResolution:100,lib:['lib.esnext.d.ts','lib.dom.d.ts'],declaration:true,noUncheckedIndexedAccess:true};
 const g=f=>f==='/a.ts'?txt:libs[f.split('/').pop()];
 const h={getScriptFileNames:()=>['/a.ts'],getScriptVersion:f=>f==='/a.ts'?String(v):'1',getScriptSnapshot:f=>{const s=g(f);return s===undefined?undefined:ts.ScriptSnapshot.fromString(s)},getCurrentDirectory:()=>'/',getCompilationSettings:()=>o,getDefaultLibFileName:()=>'/lib.d.ts',fileExists:f=>g(f)!==undefined,readFile:g};
 const s=ts.createLanguageService(h);r.pasadas=[];
 for(let i=0;i<12;i++){t=performance.now();txt=codigo+`\nconst z${i}: number = "x";`;v++;const d=[...s.getSyntacticDiagnostics('/a.ts'),...s.getSemanticDiagnostics('/a.ts')];const p=s.getProgram(),c=p.getTypeChecker(),sf=p.getSourceFile('/a.ts');let n=0;(function w(x){if(ts.isIdentifier(x)){n++;c.typeToString(c.getTypeAtLocation(x),x)}ts.forEachChild(x,w)})(sf);const e=s.getEmitOutput('/a.ts');r.pasadas.push(Math.round(performance.now()-t));if(i==11){r.errores=d.map(x=>x.code);r.tipos=n;r.salidas=e.outputFiles.length}}
 postMessage(r)}catch(e){postMessage({fallo:String(e&&e.stack||e)})}};
