// Una carpeta de usar y tirar, con los archivos que pida cada comprobación.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
export async function con(archivos, f) {
  const d = '.comprobar';
  try { for (const [n, t] of Object.entries(archivos)) { mkdirSync(dirname(`${d}/${n}`), { recursive: true }); writeFileSync(`${d}/${n}`, t); } return await f(d); }
  finally { rmSync(d, { recursive: true, force: true }); }
}
