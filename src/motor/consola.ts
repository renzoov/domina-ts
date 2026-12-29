// Cómo se escribe cada valor en «Resultado». Es texto porque se usa dentro del marco aislado y también en Node.
export const CONSOLA = String.raw`
const S=[];
const V=(v,n=0,vistos=[])=>{
  if(typeof v==='string')return n?"'"+v+"'":v;
  if(typeof v==='bigint')return v+'n';
  if(typeof v==='function')return '[Function: '+(v.name||'(anonymous)')+']';
  if(v===null||typeof v!=='object')return Object.is(v,-0)?'-0':String(v);
  if(vistos.includes(v))return '[Circular]';
  const q=[...vistos,v];
  if(v instanceof Error)return v.name+': '+v.message;
  if(v instanceof Date)return isNaN(v)?'Invalid Date':v.toISOString();
  if(Array.isArray(v))return v.length?'[ '+v.map(x=>V(x,1,q)).join(', ')+' ]':'[]';
  if(v instanceof Map)return 'Map('+v.size+') { '+[...v].map(([a,b])=>V(a,1,q)+' => '+V(b,1,q)).join(', ')+' }';
  if(v instanceof Set)return 'Set('+v.size+') { '+[...v].map(x=>V(x,1,q)).join(', ')+' }';
  const c=v.constructor&&v.constructor!==Object?v.constructor.name+' ':'',k=Object.keys(v);
  return c+(k.length?'{ '+k.map(x=>(/^[\w$]+$/.test(x)?x:"'"+x+"'")+': '+V(v[x],1,q)).join(', ')+' }':'{}');
};
const escribe=(...a)=>{if(S.length<200)S.push({t:a.map(x=>V(x)).join(' ')})};
const falla=e=>S.push({t:e&&e.name?e.name+': '+e.message:V(e),mal:true});
`;
export interface Linea { t: string; /** Es un error que nadie atrapó */ mal?: boolean }
