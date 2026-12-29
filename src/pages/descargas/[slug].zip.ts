// El .zip de un proyecto de computadora: lo que hay en proyectos/<slug>/base más un LEEME.md, dentro de una carpeta con su nombre.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PROYECTOS } from '../../datos/proyectos';
import { liso } from '../../datos/temario';
import { descargable } from '../../util/descargables';
import { zip } from '../../util/zip';
export const getStaticPaths = async () => (await getCollection('descargables')).map((guia) => ({ params: { slug: guia.id }, props: { guia } }));
export const GET: APIRoute = ({ params, props, site }) => {
  const slug = params.slug!, d = props.guia.data as { probar: string; pasos: { titulo: string; haz: string[] }[] }, p = PROYECTOS.find((x) => x.slug === slug)!;
  const leeme = `# ${p.titulo.replaceAll('`', '')}\n\n${liso(p.resumen)}\n\nLa guía, con pistas y soluciones: ${new URL(`/proyectos/${slug}`, site)}\n\n## Para empezar\n\nNecesitas Node 22.18 o uno más nuevo.\n\n\`\`\`\nnpm install\n${d.probar}\n\`\`\`\n\n## Los pasos\n\n${d.pasos.map((x, i) => `### ${i + 1}. ${x.titulo}\n\n${x.haz.map((h) => `- ${h}`).join('\n')}\n\nSe comprueba con \`npm run paso ${i + 1}\`.\n`).join('\n')}\nCon \`npm run paso\` se comprueban todos.\n`;
  const todo: [string, Buffer][] = Object.entries({ ...descargable(slug).base, 'LEEME.md': leeme }).map(([f, t]) => [`${slug}/${f}`, Buffer.from(t, 'utf8')]);
  return new Response(new Uint8Array(zip(todo)), { headers: { 'content-type': 'application/zip' } });
};
