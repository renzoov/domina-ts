// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://domina-ts.pages.dev',
  integrations: [mdx()],
  devToolbar: { enabled: false },
  // El código lo colorea src/util/pinta.ts con los errores y tipos del compilador
  markdown: { syntaxHighlight: false, processor: satteri({ features: { smartPunctuation: false } }) },
  // Un archivo por página: Cloudflare Pages lo sirve sin redirigir antes a la versión con barra final
  build: { format: 'file' },
  trailingSlash: 'never',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    server: { watch: { ignored: ['**/docs/bocetos/**'] } },
    worker: { format: 'es' },
    // Sin esto, el servidor de desarrollo recarga la página al abrir el primer editor
    optimizeDeps: { include: ['ts7/sync', 'ts7/wasm', 'ts7/ast', 'brotli-dec-wasm/web', 'gsap', '@codemirror/commands', '@codemirror/lang-javascript', '@codemirror/language', '@codemirror/lint', '@codemirror/state', '@codemirror/view', '@lezer/highlight'] },
    ssr: { external: ['ts7'] },
  },
});
