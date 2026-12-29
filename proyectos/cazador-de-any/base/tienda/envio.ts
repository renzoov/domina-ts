// Un company cualquiera vale: aquí «any» solo está en un comentario.
export type Zona = 'ciudad' | 'provincia' | 'islas';
const precios: Record<Zona, number> = { ciudad: 300, provincia: 500, islas: 900 };
export const envio = (zona: Zona): number => precios[zona];
