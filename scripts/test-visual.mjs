// Comparación visual: una captura de cada historia contra la de referencia en tests/visual.
// Las referencias se generan en GitHub (Linux) para que la letra se dibuje igual en cada revisión:
// en Windows o macOS las capturas difieren unos píxeles y la prueba puede fallar sin que nada haya cambiado.
// Uso: npm run test:visual                 compara (después de npm run build-storybook)
//      npm run test:visual -- --actualizar  reescribe las referencias
// Las diferencias quedan en test-results/visual: <historia>.png (cómo se ve ahora) y <historia>-diff.png (en rojo lo que cambió).
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'storybook-static');
const refDir = join(root, 'tests/visual');
const outDir = join(root, 'test-results/visual');
const update = process.argv.includes('--actualizar');
// Se tolera hasta el 0,1 % de píxeles distintos (bordes suavizados de la letra).
const TOLERANCE = 0.001;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };

if (!existsSync(join(dir, 'index.json'))) { console.error('Falta storybook-static: corre antes npm run build-storybook.'); process.exit(2); }
const server = createServer((q, r) => {
  let f = join(dir, decodeURIComponent(q.url.split('?')[0]));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const stories = Object.values(JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8')).entries).filter(e => e.type === 'story');
const file = id => id.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9-]+/gi, '_') + '.png';

rmSync(outDir, { recursive: true, force: true });
mkdirSync(update ? refDir : outDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
const page = await context.newPage();
// Fecha fija: el calendario y los textos con fechas salen iguales cualquier día.
await page.clock.setFixedTime(new Date('2026-12-07T10:00:00'));

const changed = [], missing = [], seen = new Set();
for (const s of stories) {
  const name = file(s.id); seen.add(name);
  await page.goto(`${base}/iframe.html?viewMode=story&id=${encodeURIComponent(s.id)}`);
  await page.waitForSelector('#storybook-root > *', { timeout: 15000, state: 'attached' }).catch(() => {});
  await page.addStyleTag({ content: '*, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(200);
  const shot = await page.screenshot({ fullPage: true });
  if (update) { writeFileSync(join(refDir, name), shot); continue; }
  if (!existsSync(join(refDir, name))) { missing.push(s.id); writeFileSync(join(outDir, name), shot); continue; }
  const a = PNG.sync.read(readFileSync(join(refDir, name))), b = PNG.sync.read(shot);
  if (a.width !== b.width || a.height !== b.height) { changed.push(`${s.id} (cambió de tamaño: ${a.width}×${a.height} → ${b.width}×${b.height})`); writeFileSync(join(outDir, name), shot); continue; }
  const diff = new PNG({ width: a.width, height: a.height });
  const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
  if (n / (a.width * a.height) > TOLERANCE) {
    changed.push(`${s.id} (${n} píxeles)`);
    writeFileSync(join(outDir, name), shot);
    writeFileSync(join(outDir, name.replace(/\.png$/, '-diff.png')), PNG.sync.write(diff));
  }
}
await browser.close(); server.close();

if (update) {
  for (const f of readdirSync(refDir)) if (f.endsWith('.png') && !seen.has(f)) rmSync(join(refDir, f));
  console.log(`Referencias actualizadas: ${stories.length} historias en tests/visual.`);
  process.exit(0);
}
console.log(`Comparadas ${stories.length} historias.`);
if (missing.length) console.log(`Sin captura de referencia (historias nuevas):\n  ${missing.join('\n  ')}`);
if (changed.length) console.error(`\nSe ven distinto a la referencia:\n  ${changed.join('\n  ')}\nRevisa test-results/visual. Si el cambio es el esperado, actualiza las referencias (CONTRIBUTING.md).`);
process.exit(changed.length || missing.length ? 1 : 0);
