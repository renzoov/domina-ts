import { cierto, compila, igual, sonda, trae } from './ayuda.mjs';
import { mide } from './mide.mjs';
const usa = (t) => sonda(`import type { Codigo } from '../src/codigos.ts';\n${t}`).length;
export default [
  ['`codigos.ts` crea menos de 3000 tipos', () => { const { tipos } = mide('src/codigos.ts'); cierto(tipos < 3000, `Crea ${tipos}`); }],
  ['El tipo sigue pidiendo `P-` o `T-` y un número', () => { igual(usa("const a: Codigo = 'P-0712';\nconst b: Codigo = 'T-3000';"), 0, 'Errores que deben dar dos códigos buenos'); igual(usa("const a: Codigo = 'X-0712';"), 1, 'Errores que debe dar X-0712'); igual(usa("const a: Codigo = 'P-hola';"), 1, 'Errores que debe dar P-hola'); }],
  ['`esCodigo` comprueba las cuatro cifras al ejecutar', async () => { const { esCodigo } = await trae('src/codigos.ts'); cierto(esCodigo, 'Falta exportar esCodigo'); igual(['P-0712', 'T-3000', 'P-12', 'P-07123', 'X-0712', 'xP-0712'].map(esCodigo).join(), 'true,true,false,false,false,false'); }],
  ['Después de `esCodigo`, un texto es un `Codigo`', () => igual(sonda("import { clase, esCodigo } from '../src/codigos.ts';\nconst t: string = String(1);\nif (esCodigo(t)) clase(t);").length, 0, 'Errores que debe dar')],
  ['No queda ningún error', compila],
];
