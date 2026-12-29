# Prueba técnica del motor (2026-12-28)

Prototipos, no código de la web. Usan los alias `ts7` (`npm:typescript@7.1.2`) y `ts6` (`npm:typescript@6.0.3`), más `@typescript/typescript-wasip1-wasm@7.1.2`, `brotli-dec-wasm`, `esbuild` y `playwright`.

- `motor7.mjs`: errores, tipos, árbol, JavaScript y `.d.ts` con la 7.1.
- `trozos.mjs`: parte y comprime el compilador. `w7b.mjs` y `w6.mjs`: Workers que se miden con `nav2.mjs`, sobre `codigo.ts`.
- `guardas.mjs`: guarda en cada bucle, con el árbol del compilador. `aislar.mjs`: marco aislado.
