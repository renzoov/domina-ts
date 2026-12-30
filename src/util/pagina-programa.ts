// Lo que se descarga de un proyecto del navegador: la misma pantalla que se ve en la web, en una página que se abre con doble clic.
/** Estilo común de los programas. Lo usan el marco de la web y la página descargada. */
export const CSS_PROGRAMA = ':root{color-scheme:dark}body{margin:0;padding:18px;background:#0b1030;color:#fff;font:17px/1.5 system-ui,sans-serif}button{min-height:44px;margin:0 8px 8px 0;padding:6px 16px;border:2px solid #ff8440;border-radius:12px;background:#ff8440;color:#180800;font:700 16px system-ui;cursor:pointer}button.d{background:none;color:#fff;border-color:#55609f}button:disabled{opacity:.4;cursor:default}:focus-visible{outline:3px solid #ffe066;outline-offset:2px}svg{display:block;width:100%;height:220px}p{margin:8px 0}#i{font-weight:700;font-size:19px;color:#ffe066}#a{color:#d3d8f3}';
const INI = '/* TU PROGRAMA: lo escribe actualizar.mjs a partir del .ts */', FIN = '/* FIN DE TU PROGRAMA */', USO = '// Un ejemplo de uso';
/** Dentro de <script>, estas dos secuencias cortarían la página. */
const segura = (js: string) => js.replace(/<\/(?=script)/gi, '<\\/').replaceAll('<!--', '<\\!--');

// Todo va dentro de la página: así también se ve si se abre desde el .zip, sin descomprimirlo
const pagina = (titulo: string, js: string, vista: string) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<style>
${CSS_PROGRAMA.replaceAll('}', '}\n')}/* En la web va en un marco; aquí, centrado y con un ancho parecido */
body{max-width:680px;margin:0 auto}
</style>
</head>
<body>
<script>
(async () => {
${INI}
${segura(js.trim())}
${FIN}

// La pantalla: dibuja la página y usa tu programa
${segura(vista.trim())}
})();
</script>
</body>
</html>
`;
const actualizar = (slug: string) => `// Pasa ${slug}.ts a JavaScript y lo pone en index.html. No hay que instalar nada: node actualizar.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
const de = (f) => new URL(f, import.meta.url), INI = ${JSON.stringify(INI)}, FIN = ${JSON.stringify(FIN)};
// El ejemplo de uso del final es para la terminal: no va en la página
const ts = readFileSync(de('${slug}.ts'), 'utf8').split(${JSON.stringify(USO)})[0];
const js = stripTypeScriptTypes(ts).replace(/^export (?=(?:async |abstract )?(?:function|class|const|let|var)\\b)/gm, '').replace(/[ \\t]+$/gm, '').replace(/\\n{3,}/g, '\\n\\n').trim()
  .replace(/<\\/(?=script)/gi, '<\\\\/').replaceAll('<!--', '<\\\\!--');
const html = readFileSync(de('index.html'), 'utf8'), a = html.indexOf(INI), b = html.indexOf(FIN);
if (a < 0 || b < a) throw new Error('En index.html faltan las dos líneas que marcan dónde va tu programa');
writeFileSync(de('index.html'), html.slice(0, a + INI.length) + '\\n' + js + '\\n' + html.slice(b));
console.log('Listo. Recarga index.html en el navegador.');
`;
const leeme = (slug: string, titulo: string, uso: boolean) => `# ${titulo}

- \`index.html\`: el programa con su pantalla. Ábrelo con doble clic.
- \`${slug}.ts\`: el código, en TypeScript.
- \`actualizar.mjs\`: lleva a la página lo que cambies en el \`.ts\`.

## Si cambias el código

El navegador no ejecuta TypeScript. Con Node 22.18 o uno más nuevo, en esta carpeta:

\`\`\`
node actualizar.mjs
\`\`\`

Quita los tipos, pero no los comprueba: los errores te los enseña tu editor.
${uso ? `
Al final del \`.ts\` hay un ejemplo de uso para la terminal: \`node ${slug}.ts\`.
` : ''}
La guía: https://domina-ts.pages.dev/proyectos/${slug}
`;
/** `uso`: el ejemplo del final, solo si el programa está entero. */
export const carpetaPrograma = (p: { slug: string; titulo: string; ts: string; js: string; vista: string; uso?: string }): [string, string][] => [
  ['index.html', pagina(p.titulo, p.js, p.vista)],
  [`${p.slug}.ts`, `${p.ts.trimEnd()}\n${p.uso ? `\n${USO}\n${p.uso.trimEnd()}\n` : ''}`],
  ['actualizar.mjs', actualizar(p.slug)],
  ['LEEME.md', leeme(p.slug, p.titulo, !!p.uso)],
].map(([f, t]) => [`${p.slug}/${f}`, t]);
