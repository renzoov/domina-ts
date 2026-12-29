// El pie llega al final de la ventana en las páginas cortas, y al final de la página en las largas. Con el servidor de desarrollo encendido: node pruebas/pie.mjs
import { chromium } from 'playwright';
const b = await chromium.launch(), rutas = ['por-dentro', 'el-lenguaje', '', 'no-existe', 'typescript-en-el-dia-a-dia/migrar-y-publicar/plan-para-migrar-un-proyecto']; let fallos = 0;
await Promise.all([[1660, 927], [1440, 900], [2560, 1440], [390, 844], [820, 1180]].map(async ([width, height]) => {
  const p = await b.newPage({ viewport: { width, height } });
  for (const u of rutas) {
    await p.goto('http://localhost:4321/' + u); await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(() => { const f = document.querySelector('.pf'), y = () => Math.round(f.getBoundingClientRect().bottom + scrollY), alto = document.documentElement.scrollHeight, m = document.querySelector('main').getBoundingClientRect(); return { pie: y(), alto, hueco: Math.round(f.getBoundingClientRect().top - m.bottom), lado: document.documentElement.scrollWidth - innerWidth }; });
    const mal = Math.abs(r.pie - r.alto) > 1 || r.alto < height || r.hueco < 0 || r.lado > 0; if (mal) fallos++;
    console.log(mal ? 'MAL ' : 'bien', width, '/' + u.slice(-30), JSON.stringify(r));
  }
  if (process.env.FOTOS && [1660, 390].includes(width)) { await p.goto('http://localhost:4321/por-dentro'); await p.waitForTimeout(600); await p.screenshot({ path: `${process.env.FOTOS}/pie-${width}.png` }); }
}));
await b.close(); console.log(fallos, 'fallos'); process.exit(fallos ? 1 : 0);
