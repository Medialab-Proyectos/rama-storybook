// Genera la versión HTML/CSS/JS de la librería a partir de los componentes Angular (única fuente):
//  - public/rama/rama.css  tokens, tipografía y estilos de cada componente con clases .rama-<componente>__<parte>
//  - public/rama/rama.js   etiquetas <rama-*> listas para cualquier página (compila src/elements con Angular)
//  - public/rama/rama-html.zip  todo lo anterior y una página de ejemplo
//  - src/elements/*.generated.*  registro de componentes y manifiesto que usa Storybook (pestañas HTML y CSS)
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, deflateRawSync } from 'node:zlib';
import * as esbuild from 'esbuild';
import postcss from 'postcss';
import selectorParser from 'postcss-selector-parser';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'public/rama');
const gen = resolve(root, 'src/elements');
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(resolve(dir, e.name)) : [resolve(dir, e.name)]);

// 1. Lee el decorador @Component de cada archivo, con Angular sustituido por un doble que solo guarda los metadatos.
const files = walk(resolve(root, 'projects/rama')).filter(f => f.endsWith('.component.ts')).sort();
const names = new Set(walk(resolve(root, 'projects/rama')).filter(f => f.endsWith('.ts') && !f.includes('.generated')).flatMap(f =>
  [...readFileSync(f, 'utf8').matchAll(/import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*'(?:@angular|rxjs)[^']*'/g)]
    .flatMap(m => m[1].split(',').map(x => x.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0]).filter(Boolean))));
names.delete('Component');
const stub = `
const any = () => new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => '' : any(), apply: () => any(), construct: () => ({}) });
export const Component = meta => cls => { globalThis.__rama.push({ meta, name: cls.name }); return cls; };
${[...names].map(n => `export const ${n} = any();`).join(String.fromCharCode(10))}`;
const entry = files.map(f => `import ${JSON.stringify(f.replace(/\\/g, '/'))};`).join('\n');
const bundle = await esbuild.build({
  stdin: { contents: entry, resolveDir: root, loader: 'ts' }, bundle: true, write: false, format: 'cjs', platform: 'node', keepNames: true, logLevel: 'error',
  // El paquete declara sideEffects: false; aquí sí se necesita ejecutar cada decorador.
  ignoreAnnotations: true,
  tsconfigRaw: { compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false } },
  plugins: [{ name: 'angular-stub', setup(b) {
    b.onResolve({ filter: /^(@angular|rxjs|tslib)/ }, () => ({ path: 'stub', namespace: 'stub' }));
    b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: stub, loader: 'js' }));
    b.onResolve({ filter: /rama\/.*\.generated$/ }, a => ({ path: a.path, external: true }));
    // Imports entre componentes por su nombre público.
    b.onResolve({ filter: /^@medialab-proyectos\/rama\// }, a => ({ path: resolve(root, 'projects/rama', a.path.slice('@medialab-proyectos/rama/'.length), 'index.ts') }));
  } }],
});
globalThis.__rama = [];
new Function('require', 'module', 'exports', bundle.outputFiles[0].text)(createRequire(import.meta.url), { exports: {} }, {});
const comps = globalThis.__rama.map(({ meta, name }) => ({ name, selector: meta.selector, css: [].concat(meta.styles ?? []).join('\n') }));

// 2. Convierte los estilos encapsulados en clases con nombre propio.
const selectors = new Set(comps.map(c => c.selector));
const inNth = n => n.parent?.parent?.type === 'pseudo' && /^:nth/.test(n.parent.parent.value);
const collect = css => {
  const r = { classes: new Set(), host: new Set(), tags: new Set() };
  postcss.parse(css).walkRules(rule => {
    if (rule.parent?.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
    selectorParser(sel => sel.each(one => {
      let deep = false;
      one.walk(n => {
        if (n.type === 'pseudo' && n.value === '::ng-deep') deep = true;
        if (deep) return;
        const inHost = (() => { for (let p = n.parent; p; p = p.parent) if (p.type === 'pseudo' && p.value === ':host') return true; return false; })();
        if (n.type === 'class' && !n.value.startsWith('rama-')) {
          const afterHost = n.parent.nodes.slice(0, n.parent.nodes.indexOf(n)).reverse();
          let sameAsHost = false;
          for (const p of afterHost) { if (p.type === 'combinator') break; if (p.type === 'pseudo' && p.value === ':host') sameAsHost = true; }
          (inHost || sameAsHost ? r.host : r.classes).add(n.value);
        }
        if (n.type === 'tag' && !selectors.has(n.value) && !inNth(n)) r.tags.add(n.value);
      });
    })).processSync(rule.selector);
  });
  return r;
};
for (const c of comps) Object.assign(c, collect(c.css));
const ownerOf = (cls, self) => self.classes.has(cls) ? self : comps.find(c => c !== self && c.classes.has(cls)
  && ['rama-button', 'rama-badge', 'rama-checkbox', 'rama-percentage'].includes(c.selector)) ?? self;

function transform(c) {
  const ast = postcss.parse(c.css);
  const frames = new Set();
  ast.walkAtRules(/keyframes$/, r => { frames.add(r.params); r.params = `${c.selector}-${r.params}`; });
  if (frames.size) ast.walkDecls(/^animation(-name)?$/, d => {
    d.value = d.value.replace(/[A-Za-z_][\w-]*/g, w => frames.has(w) ? `${c.selector}-${w}` : w);
  });
  ast.walkRules(rule => {
    if (rule.parent?.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
    rule.selector = selectorParser(sel => sel.each(one => {
      let deep = false;
      const deepClasses = new Set();
      one.walk(n => {
        if (n.type === 'pseudo' && n.value === '::ng-deep') deep = true;
        else if (deep) deepClasses.add(n);
      });
      one.walk(n => {
        if (n.type === 'class' && !n.value.startsWith('rama-')) {
          const o = deepClasses.has(n) ? ownerOf(n.value, c) : c;
          n.value = `${o.selector}__${n.value}`;
        } else if (n.type === 'tag' && selectors.has(n.value)) {
          n.replaceWith(selectorParser.className({ value: n.value, spaces: n.spaces }));
        } else if (n.type === 'tag' && !deepClasses.has(n) && !inNth(n)) {
          // Etiqueta sin clase (td, svg…): solo las del componente. :where no suma especificidad.
          const compound = []; const list = n.parent.nodes;
          for (let i = list.indexOf(n) + 1; i < list.length && list[i].type !== 'combinator'; i++) compound.push(list[i]);
          if (!compound.some(x => x.type === 'class')) n.parent.insertAfter(n, selectorParser.pseudo({ value: `:where(.${c.selector}__${n.value})` }));
        } else if (n.type === 'universal') {
          // `*` dentro del componente: se limita al bloque.
          if (!n.prev() && !deepClasses.has(n)) { n.parent.insertBefore(n, selectorParser.pseudo({ value: `:where(.${c.selector}) ` })); }
        }
      });
      one.walkPseudos(p => {
        if (p.value === '::ng-deep') {
          const prev = p.prev();
          p.remove();
          if (prev?.type === 'combinator' && one.last === prev) prev.remove();
          return;
        }
        if (p.value !== ':host') return;
        const extra = p.nodes?.length ? p.nodes[0].toString().trim() : '';
        p.replaceWith(selectorParser.className({ value: c.selector }), ...(extra ? [selectorParser.string({ value: extra })] : []));
      });
    })).processSync(rule.selector).replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
  });
  return ast.toString().replace(/^ {4}/gm, '').trim();
}
for (const c of comps) c.out = c.css.trim() ? transform(c) : '';

// API pública de cada componente (para la página «Librería JavaScript»).
const aliases = {};
for (const f of walk(resolve(root, 'projects/rama')).filter(f => f.endsWith('.ts') && !f.includes('.generated')))
  for (const m of readFileSync(f, 'utf8').matchAll(/export type (\w+) =\s*([^;]+);/g)) aliases[m[1]] = m[2].replace(/\s+/g, ' ').trim();
const apiOf = {};
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  for (const block of src.split(/(?=@Component\()/).slice(1)) {
    const selector = block.match(/selector:\s*'([^']+)'/)?.[1];
    const api = apiOf[selector] = { inputs: [], outputs: [], slots: [...new Set([...block.matchAll(/<ng-content(?:\s+select="\[([^\]]+)\]")?[^>]*>/g)].map(m => m[1] ?? ''))], form: /NG_VALUE_ACCESSOR/.test(block) };
    for (const m of block.matchAll(/(?:\/\*\*\s*((?:(?!\*\/)[\s\S])*?)\s*\*\/\s*)?readonly (\w+) = (input|model|output)(\.required)?(?:<(.+?)>)?\((.*?)(?:\);|\[$|\{$|$)/gm)) {
      const [, doc, name, kind, req, type = '', def = ''] = m;
      const clean = (doc ?? '').replace(/\s*\n\s*\*\s?/g, ' ').trim();
      const guess = type || (/^(true|false)$/.test(def) ? 'boolean' : /^-?[\d.]+$/.test(def) ? 'number' : /^['"`]/.test(def) ? 'string' : '');
      const t = aliases[guess] ?? guess;
      if (kind === 'output') api.outputs.push({ name, type: t, doc: clean });
      else {
        api.inputs.push({ name, type: t, def: /[\[{(]$/.test(def) ? '' : def, required: !!req, doc: clean });
        if (kind === 'model') api.outputs.push({ name: name + 'Change', type: t, doc: 'Cambia `' + name + '`.' });
      }
    }
  }
}

// 3. Escribe el registro y el manifiesto.
mkdirSync(gen, { recursive: true });
const note = '// Generado por scripts/build-html.mjs — no editar a mano.\n';
const imports = files.map(f => {
  const src = readFileSync(f, 'utf8');
  const names = [...src.matchAll(/export class (Rama\w+)/g)].map(m => m[1]).filter(n => comps.some(c => c.name === n));
  return names.length ? { names, path: '@medialab-proyectos/rama/' + relative(resolve(root, 'projects/rama'), f).replace(/\\/g, '/').split('/')[0] } : null;
}).filter(Boolean);
// rama-radio va después de su grupo: lo necesita para crearse.
const order = imports.flatMap(i => i.names).sort((a, b) => Number(a === 'RamaRadio') - Number(b === 'RamaRadio'));
writeFileSync(resolve(gen, 'components.generated.ts'), note + imports.map(i => `import { ${i.names.join(', ')} } from '${i.path}';`).join('\n') + `\n\nexport const components = [\n  ${order.join(',\n  ')},\n];\n`);
writeFileSync(resolve(gen, 'manifest.generated.ts'), note + `export interface HtmlComponent { classes: string[]; host: string[]; tags: string[]; css: string; api: { inputs: { name: string; type: string; def: string; required: boolean; doc: string }[]; outputs: { name: string; type: string; doc: string }[]; slots: string[]; form: boolean }; }\nexport const manifest: Record<string, HtmlComponent> = ${JSON.stringify(
  Object.fromEntries(comps.map(c => [c.selector, { classes: [...c.classes], host: [...c.host], tags: [...c.tags], css: c.out, api: apiOf[c.selector] }])), null, 1)};\n`);

// 4. rama.css
const read = f => readFileSync(resolve(root, 'projects/rama/styles', f), 'utf8').trim();
const font = readFileSync(resolve(root, 'src/styles.scss'), 'utf8').match(/@import url\([^)]*googleapis[^)]*\);/)?.[0] ?? '';
const scope = `[class^="rama-"], [class*=" rama-"], ${[...selectors].join(', ')}`;
const base = `:where(${scope}), :where(${scope}) :where(*, *::before, *::after) { box-sizing: border-box; }
:where(${scope})::before, :where(${scope})::after { box-sizing: border-box; }
:where(${[...selectors].flatMap(s => [s, '.' + s]).join(', ')}) { font-family: var(--rama-font); }
:where(${scope}) :where(button, input, select, textarea) { font-family: inherit; }
:where(${scope}):focus-visible { outline: 2px solid var(--rama-primary-400); outline-offset: 2px; }`;
// El contenedor puede ser <div> o <span>: sin display propio se comporta como la etiqueta de Angular (inline).
const css = [font, '/* Rama · Sistema de diseño. Generado desde los componentes: no editar a mano. */', read('tokens.css').replace(/^\/\*.*?\*\/\s*/, ''), read('typography.css'), read('utilities.css'), '/* Base (solo dentro de Rama: no afecta el resto de la página) */', base,
  ...comps.filter(c => c.out || true).map(c => `/* ---------- ${c.selector} ---------- */\n:where(.${c.selector}) { display: inline; }\n${c.out}`)].join('\n\n') + '\n';
postcss.parse(css);
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, 'rama.css'), css);

// 5. rama.js
if (!process.argv.includes('--css-only')) {
  execSync('npx ng build rama-storybook --configuration elements', { cwd: root, stdio: 'inherit', shell: true });
  const built = resolve(root, 'dist/elements');
  for (const f of readdirSync(out)) if (f.endsWith('.js')) rmSync(resolve(out, f));
  for (const f of readdirSync(built)) if (f.endsWith('.js')) writeFileSync(resolve(out, f === 'main.js' ? 'rama.js' : f), readFileSync(resolve(built, f)));
  for (const f of readdirSync(out)) if (f.endsWith('.js')) {
    const p = resolve(out, f); writeFileSync(p, readFileSync(p, 'utf8').replaceAll('"./main.js"', '"./rama.js"'));
  }
}
writeFileSync(resolve(out, 'ejemplo.html'), readFileSync(resolve(root, 'src/elements/ejemplo.html')));

// 6. ZIP
const entries = walk(out).filter(f => !f.endsWith('.zip'));
const parts = [], central = []; let offset = 0;
for (const f of entries) {
  const name = Buffer.from('rama/' + relative(out, f).replace(/\\/g, '/')), data = readFileSync(f), z = deflateRawSync(data, { level: 9 });
  const head = Buffer.alloc(26); head.writeUInt16LE(20, 0); head.writeUInt16LE(0x800, 2); head.writeUInt16LE(8, 4); head.writeUInt16LE(0x21, 8);
  head.writeUInt32LE(crc32(data), 10); head.writeUInt32LE(z.length, 14); head.writeUInt32LE(data.length, 18); head.writeUInt16LE(name.length, 22);
  const local = Buffer.concat([Buffer.from('504b0304', 'hex'), head, name, z]);
  const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10);
  central.push(Buffer.concat([Buffer.from('504b01021400', 'hex'), head, tail, name]));
  parts.push(local); offset += local.length;
}
const cd = Buffer.concat(central), end = Buffer.alloc(18);
end.writeUInt16LE(entries.length, 4); end.writeUInt16LE(entries.length, 6); end.writeUInt32LE(cd.length, 8); end.writeUInt32LE(offset, 12);
writeFileSync(resolve(out, 'rama-html.zip'), Buffer.concat([...parts, cd, Buffer.from('504b0506', 'hex'), end]));
const size = f => existsSync(resolve(out, f)) ? Math.round(statSync(resolve(out, f)).size / 1024) + ' kB' : '—';
console.log(`${comps.length} componentes · rama.css ${size('rama.css')} · rama.js ${size('rama.js')} · zip ${size('rama-html.zip')}`);
