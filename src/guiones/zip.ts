// Un .zip hecho en el navegador, sin comprimir: son cuatro archivos de texto. El de los descargables se hace al construir (util/zip.ts).
const crc = (d: Uint8Array) => { let c = ~0; for (const b of d) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0); } return ~c >>> 0; };
export function zip(archivos: [string, string][]): Blob {
  const a = new TextEncoder(), trozos: Uint8Array<ArrayBuffer>[] = [], indice: Uint8Array<ArrayBuffer>[] = []; let en = 0;
  const pon = (n: number, f: (v: DataView) => void) => { const u = new Uint8Array(n); f(new DataView(u.buffer)); return u; };
  for (const [nombre, texto] of archivos) {
    const n = a.encode(nombre), d = a.encode(texto), suma = crc(d);
    // Versión 2.0, nombres en UTF-8, sin comprimir y fecha fija: 1 de enero de 2026
    const comun = (v: DataView, i: number) => { v.setUint16(i, 20, true); v.setUint16(i + 2, 0x800, true); v.setUint16(i + 8, (46 << 9) | (1 << 5) | 1, true); v.setUint32(i + 10, suma, true); v.setUint32(i + 14, d.length, true); v.setUint32(i + 18, d.length, true); v.setUint16(i + 22, n.length, true); };
    trozos.push(pon(30, (v) => { v.setUint32(0, 0x04034b50, true); comun(v, 4); }), n, d);
    indice.push(pon(46, (v) => { v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); comun(v, 6); v.setUint32(42, en, true); }), n);
    en += 30 + n.length + d.length;
  }
  const largo = indice.reduce((s, x) => s + x.length, 0);
  return new Blob([...trozos, ...indice, pon(22, (v) => { v.setUint32(0, 0x06054b50, true); v.setUint16(8, archivos.length, true); v.setUint16(10, archivos.length, true); v.setUint32(12, largo, true); v.setUint32(16, en, true); })], { type: 'application/zip' });
}
