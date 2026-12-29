import { gira, medio, type Punto } from './angulos.ts';
import { clase, type Codigo } from './codigos.ts';
import { prioridad, type Evento } from './eventos.ts';

const evento: Evento = { tipo: 'radio-00', valor: 7 };
const repuesto: Codigo = 'P-0712';
const antena: Punto = '120:45';

console.log(`${evento.tipo}: prioridad ${prioridad(evento)}`);
console.log(`Repuesto ${repuesto}: ${clase(repuesto)}`);
console.log(`Antena en ${antena}. El panel gira hasta ${gira(medio(700), 40)}`);
