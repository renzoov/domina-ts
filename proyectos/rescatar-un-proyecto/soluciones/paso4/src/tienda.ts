import { comprar } from './pedido.ts';

// node src/tienda.ts taza:2,libreta:1 LUNA
const [texto = 'taza:2,libreta:1', codigo = ''] = process.argv.slice(2);
console.log(comprar(texto, codigo));
