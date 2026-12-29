import { cierto, compila, igual, lanza, trae } from './ayuda.mjs';
const UNO = 'Files:               71\nTypes:           318088\nInstantiations:  270700\nMemory used:    812345K\nParse time:       0.021s\nCheck time:       5.677s\nTotal time:       5.702s\n';
export default [
  ['Lee un informe de ejemplo', async () => igual(JSON.stringify((await trae('medidor/informe.ts')).leerInforme(UNO)), '{"tipos":318088,"instanciaciones":270700,"comprobar":5.677}')],
  ['Lo que no aparece se queda en 0', async () => igual(JSON.stringify((await trae('medidor/informe.ts')).leerInforme('Types: 12\n')), '{"tipos":12,"instanciaciones":0,"comprobar":0}')],
  ['`npm run medir` enseña los tipos del proyecto', () => { const { sale } = lanza('medidor/medir.ts'); cierto(Number(/^Tipos: (\d+)$/m.exec(sale)?.[1]) > 1000, `Esto es lo que dice:\n${sale}`); }],
  ['No queda ningún error', compila],
];
