// Direcciones del sitio y del repositorio, en un solo lugar.
export const SITIO = 'https://domina-ts.pages.dev';
export const REPO = 'https://github.com/renzoov/domina-ts';
/** Código de verificación de Google Search Console: lo que va en `content` de su etiqueta HTML. Vacío, no se publica la etiqueta. Pasos en docs/publicar.md */
export const GOOGLE = 'McwpwESwYo4q7OFdGEw4CE0jT2RRsDECF_Nkye1Trrs';
export const PERFIL = 'https://github.com/renzoov';

/** Abre el formulario «Error en una lección» con la página y el título ya puestos («pagina» es el id del campo). */
export function reportarLeccion(ruta: string, titulo: string): string {
  const q = new URLSearchParams({ template: '1-error-leccion.yml', title: `[Lección] ${titulo}: `, pagina: `${SITIO}${ruta}` });
  return `${REPO}/issues/new?${q}`;
}
