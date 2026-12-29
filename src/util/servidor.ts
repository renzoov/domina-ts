// Una conversación de verdad con el servidor del lenguaje (`tsc --lsp --stdio`), guardada como los proyectos de ejemplo.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { ordenTsc } from './proyecto.ts';
export interface Turno { metodo: string; params?: Record<string, unknown>; /** No espera respuesta */ aviso?: boolean }
const CACHE = join(process.cwd(), 'node_modules/.cache/domina-ts'), URI = 'file:///proyecto/app.ts';
/** Devuelve la respuesta a cada turno; los avisos no tienen. */
export async function conversa(codigo: string, turnos: Turno[]): Promise<unknown[]> {
  const version = createRequire(join(process.cwd(), 'package.json'))('ts7/package.json').version, id = 'lsp-' + createHash('sha256').update(JSON.stringify([1, version, codigo, turnos])).digest('hex').slice(0, 24), guardado = join(CACHE, `${id}.json`);
  try { return JSON.parse(await readFile(guardado, 'utf8')); } catch { /* la primera vez */ }
  const [cmd, antes] = ordenTsc(), p = spawn(cmd, [...antes, '--lsp', '--stdio'], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }), espera = new Map<number, (m: any) => void>();
  const manda = (o: object) => { const s = JSON.stringify({ jsonrpc: '2.0', ...o }); p.stdin!.write(`Content-Length: ${Buffer.byteLength(s)}\r\n\r\n${s}`); };
  let b = Buffer.alloc(0), n = 0;
  p.stdout!.on('data', (d: Buffer) => {
    b = Buffer.concat([b, d]);
    for (let c; (c = b.indexOf('\r\n\r\n')) >= 0;) {
      const largo = +/Content-Length: (\d+)/i.exec(b.toString('utf8', 0, c))![1];
      if (b.length < c + 4 + largo) return;
      const m = JSON.parse(b.toString('utf8', c + 4, c + 4 + largo)); b = b.subarray(c + 4 + largo);
      if (m.method) { if (m.id !== undefined) manda({ id: m.id, result: m.method === 'workspace/configuration' ? m.params.items.map(() => null) : null }); } else espera.get(m.id)?.(m);
    }
  });
  const pide = (method: string, params: unknown) => new Promise<any>((si, no) => { const k = ++n, reloj = setTimeout(() => no(new Error(`El servidor no responde a ${method}`)), 20000); espera.set(k, (m) => { clearTimeout(reloj); if (m.error) no(new Error(`${method}: ${m.error.message}`)); else si(m.result); }); manda({ id: k, method, params }); });
  try {
    await pide('initialize', { processId: null, rootUri: null, capabilities: { textDocument: { hover: { contentFormat: ['markdown'] }, completion: {}, diagnostic: {} } } });
    manda({ method: 'initialized', params: {} });
    manda({ method: 'textDocument/didOpen', params: { textDocument: { uri: URI, languageId: 'typescript', version: 1, text: codigo } } });
    const r: unknown[] = [];
    for (const t of turnos) r.push(t.aviso ? null : await pide(t.metodo, { textDocument: { uri: URI }, ...t.params }));
    await mkdir(CACHE, { recursive: true }); await writeFile(guardado, JSON.stringify(r));
    return r;
  } finally { p.kill(); }
}
