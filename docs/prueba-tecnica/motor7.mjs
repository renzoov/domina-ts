import { API } from 'ts7/sync';
import { WasmTransport, instantiateWasm } from 'ts7/wasm';
import * as ast from 'ts7/ast';
export const OPC={strict:true,target:99,module:99,moduleResolution:100,lib:['lib.esnext.d.ts','lib.dom.d.ts'],noEmitOnError:false,declaration:true,noUncheckedIndexedAccess:true};
export async function crear(modulo){
  const inst=await instantiateWasm(modulo);
  const transport=new WasmTransport({instance:inst,cwd:'/'});
  const api=new API({transport});
  let ant;
  function analizar(codigo,opc=OPC,completo=true){
    const m={};let t=performance.now();const marca=n=>{const a=performance.now();m[n]=a-t;t=a};
    transport.setFile('/a.ts',codigo);
    const snap=api.createSnapshot({fileNotifications:{changed:['/a.ts']},createPrograms:[{rootFiles:['/a.ts'],compilerOptions:opc}]});
    const p=snap.operation.createdPrograms[0];marca('programa');
    const d=[...p.getSyntacticDiagnostics('/a.ts'),...p.getSemanticDiagnostics('/a.ts')];marca('errores');
    const r={errores:d.map(x=>[x.code,x.start??x.pos,x.text??x.messageText??x.message]),crudo:d[0],m};
    if(completo){
      const sf=p.getSourceFile('/a.ts');const ids=[];let n=0;
      (function v(x){n++;if(x.kind===ast.SyntaxKind.Identifier)ids.push(x);x.forEachChild(v)})(sf);marca('arbol');
      const ch=snap.getProjects()[0].checker;
      const ts=ch.getTypeAtLocation(ids);
      r.tipos=ids.map((x,i)=>[x.text,ts[i]?ch.typeToString(ts[i],x):null]);r.nodos=n;marca('tipos');
      r.js=p.getJavaScriptEmit(['/a.ts']);marca('js');r.dts=p.getDeclarationEmit(['/a.ts']);marca('dts');
    }
    ant?.dispose?.();ant=snap;
    return r;
  }
  return{analizar,memoria:()=>inst.exports.memory.buffer.byteLength};
}
