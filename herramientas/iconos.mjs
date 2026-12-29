// Dibuja favicon.svg, favicon.ico y apple-touch-icon.png a partir de src/util/logo.ts. Solo hace falta si cambia el logo.
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { logo } from '../src/util/logo.ts';
await writeFile('public/favicon.svg', logo(32, { baldosa: true, mini: true }));
await sharp(Buffer.from(logo(180, { baldosa: true }).replace('rx="14"', 'rx="0"'))).png().toFile('public/apple-touch-icon.png');
const png = await sharp(Buffer.from(logo(32, { baldosa: true, mini: true }))).png().toBuffer(), c = Buffer.alloc(22);
c.writeUInt16LE(1, 2); c.writeUInt16LE(1, 4); c[6] = c[7] = 32; c.writeUInt16LE(1, 10); c.writeUInt16LE(32, 12); c.writeUInt32LE(png.length, 14); c.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([c, png]));
