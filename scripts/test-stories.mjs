// Revisa el Storybook compilado (storybook-static):
//  - Cada historia y cada página Docs abre sin errores.
//  - Accesibilidad: axe-core sobre cada historia. Fallan las infracciones graves y críticas que no estén
//    en tests/a11y-pendientes.json (deuda conocida; se baja con el tiempo, no se agrega).
// Uso: npm run test:stories   (después de npm run build-storybook)
//      npm run test:stories -- --actualizar-pendientes   reescribe la lista con lo que falla hoy
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'storybook-static');
const pendFile = join(root, 'tests/a11y-pendientes.json');
const update = process.argv.includes('--actualizar-pendientes');
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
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
const entries = Object.values(JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8')).entries);
const pending = existsSync(pendFile) ? JSON.parse(readFileSync(pendFile, 'utf8')) : {};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [], found = {}, newIssues = [];
let current = '';
page.on('pageerror', e => errors.push(`${current}: ${e.message.split('\n')[0]}`));

for (const e of entries) {
  current = e.id;
  const docs = e.type === 'docs';
  await page.goto(`${base}/iframe.html?viewMode=${docs ? 'docs' : 'story'}&id=${encodeURIComponent(e.id)}`);
  const ok = await page.waitForSelector(docs ? '#storybook-docs .sbdocs-content' : '#storybook-root > *', { timeout: 15000, state: 'attached' }).then(() => true, () => false);
  if (!ok) { errors.push(`${e.id}: no se dibujó`); continue; }
  if (await page.locator('.sb-show-errordisplay').count()) errors.push(`${e.id}: Storybook mostró un error`);
  if (docs) continue;
  await page.waitForTimeout(150);
  await page.addScriptTag({ content: axeSource });
  // El complemento de accesibilidad de Storybook también usa axe: si está corriendo, se espera y se reintenta.
  let v = null;
  for (let i = 0; i < 20 && !v; i++) {
    v = await page.evaluate(async () => (await window.axe.run('#storybook-root', { resultTypes: ['violations'] })).violations
      .filter(x => x.impact === 'serious' || x.impact === 'critical').map(x => x.id)).catch(err => /already running/.test(err.message) ? null : Promise.reject(err));
    if (!v) await page.waitForTimeout(250);
  }
  v ??= [];
  if (v.length) found[e.id] = [...new Set(v)].sort();
  const known = new Set(pending[e.id] ?? []);
  for (const rule of found[e.id] ?? []) if (!known.has(rule)) newIssues.push(`${e.id}: ${rule}`);
}
await browser.close(); server.close();

const stories = entries.filter(e => e.type !== 'docs').length;
console.log(`Revisadas ${entries.length} páginas (${stories} historias).`);
if (update) {
  mkdirSync(dirname(pendFile), { recursive: true });
  writeFileSync(pendFile, JSON.stringify(found, null, 2) + '\n');
  console.log(`Lista de accesibilidad pendiente actualizada: ${Object.keys(found).length} historias.`);
}
const fixed = Object.entries(pending).flatMap(([id, rules]) => rules.filter(r => !(found[id] ?? []).includes(r)).map(r => `${id}: ${r}`));
if (fixed.length && !update) console.log(`Arreglado (quítalo de tests/a11y-pendientes.json):\n  ${fixed.join('\n  ')}`);
if (errors.length) console.error(`\nErrores al abrir:\n  ${errors.join('\n  ')}`);
if (newIssues.length && !update) console.error(`\nAccesibilidad (nuevo, grave o crítico):\n  ${newIssues.join('\n  ')}\nDetalle de cada regla: https://dequeuniversity.com/rules/axe/`);
process.exit(errors.length || (newIssues.length && !update) ? 1 : 0);
