// Convierte lo que se ve en una historia en código HTML y JavaScript sin Angular.
import { parseTemplate } from '@angular/compiler';
import { manifest } from '../../src/elements/manifest.generated';

export interface Node { tag: string; attrs: [string, string | true][]; children: (Node | string)[]; }
const VOID = new Set(['input', 'br', 'img', 'hr', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'use']);
const BLOCK = /^(div|p|ul|ol|li|table|thead|tbody|tr|td|th|section|header|footer|nav|h[1-6]|form|fieldset|aside|main|hr|dl|pre)$/;
const SVG = /^(svg|path|circle|rect|line|polyline|polygon|ellipse|g|use|defs|clippath|mask)$/i;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const kebab = (s: string) => s.replace(/[A-Z]/g, c => '-' + c.toLowerCase());
const isRama = (tag: string) => tag in manifest;

// ---------- Texto ----------
function open(n: Node): string {
  return `<${n.tag}${n.attrs.map(([k, v]) => v === true || v === '' ? ` ${k}` : ` ${k}="${escAttr(v)}"`).join('')}>`;
}
function flat(n: Node | string): string {
  if (typeof n === 'string') return esc(n);
  return VOID.has(n.tag) && !n.children.length ? open(n) : open(n) + n.children.map(flat).join('') + `</${n.tag}>`;
}
export function print(n: Node | string, depth = 0): string {
  const pad = '  '.repeat(depth);
  const line = flat(n).replace(/\s+/g, ' ').trim();
  const inline = typeof n === 'string' || n.tag === 'svg' || n.tag === 'pre' || n.tag === 'textarea' || (line.length <= 100 && !n.children.some(c => typeof c !== 'string' && c.children.length && !SVG.test(c.tag)));
  if (inline) return pad + (typeof n !== 'string' && (n.tag === 'pre' || n.tag === 'textarea') ? flat(n) : line);
  if (VOID.has(n.tag)) return pad + open(n);
  const kids = n.children.filter(c => typeof c !== 'string' || c.trim());
  return [pad + open(n), ...kids.map(c => print(c, depth + 1)), `${pad}</${n.tag}>`].join('\n');
}

/** Las páginas de documentación traen títulos y tablas: de ellas solo interesan los componentes. */
function pickComponents(nodes: (Node | string)[], isComponent: (n: Node) => boolean): { nodes: (Node | string)[]; trimmed: boolean } {
  const isDoc = nodes.some(n => typeof n !== 'string' && n.attrs.some(([k, v]) => k === 'class' && /\bsb-doc\b/.test(String(v))));
  if (!isDoc) return { nodes, trimmed: false };
  const found: Node[] = [];
  const visit = (n: Node | string) => { if (typeof n === 'string') return; if (isComponent(n)) found.push(n); else n.children.forEach(visit); };
  nodes.forEach(visit);
  if (!found.length) return { nodes, trimmed: false };
  const seen = new Set<string>();
  // Cada parte generada lleva ids únicos: se ignoran al comparar.
  const unique = found.filter(n => { const k = flat(n).replace(/ (id|for|aria-\w+|name)="[^"]*"/g, ''); return !seen.has(k) && !!seen.add(k); });
  return { nodes: unique.slice(0, MAX), trimmed: unique.length > MAX };
}
const MAX = 8;

// ---------- HTML + CSS: se lee del componente ya dibujado ----------
export function storyToHtml(root: Element): { html: string; used: string[]; trimmed: boolean } {
  const owners = new Map<string, string>();
  const attrId = (a: Attr, kind: string) => a.name.startsWith(`_${kind}-`) ? a.name.slice(kind.length + 2) : null;
  for (const el of document.querySelectorAll('*')) for (const a of el.attributes) {
    const id = attrId(a, 'nghost');
    if (id && isRama(el.localName)) owners.set(id, el.localName);
  }
  const used = new Set<string>();
  const convert = (el: Element): Node => {
    const self = isRama(el.localName) ? el.localName : null;
    const owner = [...el.attributes].map(a => attrId(a, 'ngcontent')).map(id => id && owners.get(id)).find(Boolean) ?? null;
    if (self) used.add(self);
    const classes: string[] = self ? [self] : [];
    for (const c of el.classList) {
      if (c.startsWith('ng-')) continue;
      if (self && manifest[self].host.includes(c)) classes.push(`${self}__${c}`);
      if (owner && manifest[owner].classes.includes(c)) classes.push(`${owner}__${c}`);
      else if (!owner && !self) classes.push(c);
    }
    if (owner && manifest[owner].tags.includes(el.localName)) classes.push(`${owner}__${el.localName}`);
    const children = [...el.childNodes].flatMap((n): (Node | string)[] =>
      n instanceof Element ? [convert(n)] : n.nodeType === 3 && n.textContent!.trim() ? [n.textContent!.replace(/\s+/g, ' ')] : []);
    const hasBlock = (n: Node | string): boolean => typeof n !== 'string' && (BLOCK.test(n.tag) || n.children.some(hasBlock));
    const tag = self ? (children.some(hasBlock) ? 'div' : 'span') : el.localName;
    const attrs: Node['attrs'] = [];
    if (classes.length) attrs.push(['class', [...new Set(classes)].join(' ')]);
    const inputs = self ? new Set(manifest[self].api.inputs.map(i => kebab(i.name).toLowerCase())) : null;
    for (const a of el.attributes) {
      if (a.name === 'class' || /^(_ng|ng-|data-ng)/.test(a.name)) continue;
      // En el contenedor, los atributos que son propiedades de Angular no significan nada en HTML.
      if (self && (inputs!.has(a.name) || inputs!.has(kebab(a.name)) || [...inputs!].some(i => i.replace(/-/g, '') === a.name.toLowerCase()))) continue;
      if (a.name === 'style' && !a.value) continue;
      attrs.push([a.name === 'viewbox' ? 'viewBox' : a.name, a.value]);
    }
    if (el instanceof HTMLInputElement) {
      const set = (k: string, v: string | true) => { if (!attrs.some(a => a[0] === k)) attrs.push([k, v]); };
      if (/checkbox|radio/.test(el.type)) { if (el.checked) set('checked', true); } else if (el.type !== 'file' && el.value) set('value', el.value);
    }
    return { tag, attrs, children: el instanceof HTMLTextAreaElement ? [el.value] : children };
  };
  const top = [...root.children].filter(e => e.localName !== 'style' && e.localName !== 'script').map(convert);
  // Storybook dibuja cada historia dentro de un envoltorio propio.
  const unwrap = (n: Node): Node[] => /storybook|^ng-component$/.test(n.tag) || n.attrs.some(([k, v]) => k === 'id' && /^(storybook|story--)/.test(String(v))) ? n.children.filter((c): c is Node => typeof c !== 'string').flatMap(unwrap) : [n];
  const { nodes, trimmed } = pickComponents(top.flatMap(unwrap), n => n.attrs.some(([k, v]) => k === 'class' && isRama(String(v).split(' ')[0])));
  const html = nodes.map(n => print(n)).join('\n\n');
  return { html, trimmed, used: [...used].filter(s => new RegExp(`\\b${s}(?![\\w-])`).test(html)) };
}

// ---------- JavaScript: se lee de la plantilla de la historia ----------
function literal(v: unknown, depth = 0): string {
  if (v instanceof Date) return `new Date(${v.getFullYear()}, ${v.getMonth()}, ${v.getDate()})`;
  if (Array.isArray(v)) {
    const one = `[${v.map(x => literal(x)).join(', ')}]`;
    return one.length <= 80 ? one : `[\n${v.map(x => '  '.repeat(depth + 1) + literal(x, depth + 1)).join(',\n')},\n${'  '.repeat(depth)}]`;
  }
  if (v && typeof v === 'object') return `{ ${Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => `${/^[\w$]+$/.test(k) ? k : JSON.stringify(k)}: ${literal(x, depth)}`).join(', ')} }`;
  if (typeof v === 'function') return '() => {}';
  return typeof v === 'string' ? `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'` : String(v);
}
function evaluate(source: string | null | undefined, ctx: Record<string, unknown>): unknown {
  if (!source) return undefined;
  try { return new Function('ctx', `with (ctx) { return (${source}); }`)(ctx); } catch { return undefined; }
}
interface Extra { node: Node; props: [string, unknown][]; events: [string, string][]; twoWay: [string, string][]; }

export function templateToJs(template: string, props: Record<string, unknown>): { html: string; js: string; trimmed: boolean } {
  const parsed = parseTemplate(template, 'historia.html', { preserveWhitespaces: false });
  const extras = new Map<Node, Extra>();
  const text = (s: string, ctx: Record<string, unknown>) => s.replace(/\{\{([\s\S]*?)\}\}/g, (_, e) => String(evaluate(e.trim(), ctx) ?? ''));

  const walk = (list: any[], ctx: Record<string, unknown>): (Node | string)[] => list.flatMap((n: any): (Node | string)[] => {
    const kind = n.constructor?.name?.replace(/^_|\d+$/g, '') ?? '';
    if ('branches' in n) {
      for (const b of n.branches) if (!b.expression || evaluate(b.expression.source, ctx)) return walk(b.children, b.expressionAlias ? { ...ctx, [b.expressionAlias.name]: evaluate(b.expression.source, ctx) } : ctx);
      return [];
    }
    if ('trackBy' in n && 'item' in n) {
      const items = evaluate(n.expression.source, ctx);
      const arr = Array.isArray(items) ? items : items && typeof (items as any)[Symbol.iterator] === 'function' ? [...items as Iterable<unknown>] : [];
      return arr.flatMap((item, i) => {
        const c: Record<string, unknown> = { ...ctx, [n.item.name]: item };
        for (const v of n.contextVariables ?? []) c[v.name] = ({ $index: i, $count: arr.length, $first: i === 0, $last: i === arr.length - 1, $even: i % 2 === 0, $odd: i % 2 === 1 } as any)[v.value];
        return walk(n.children, c);
      });
    }
    // ng-container no existe en HTML: su zona de contenido pasa a los elementos de adentro.
    if (n.name === 'ng-container') {
      const zone = n.attributes?.find((x: any) => x.name === 'ngProjectAs')?.value.replace(/[[\]]/g, '');
      const kids = walk(n.children ?? [], ctx);
      if (zone) for (const k of kids) if (typeof k !== 'string') k.attrs.push([zone, true]);
      return kids;
    }
    if (typeof n.name === 'string' && Array.isArray(n.attributes) && Array.isArray(n.inputs)) {
      const node: Node = { tag: n.name, attrs: [], children: [] };
      const extra: Extra = { node, props: [], events: [], twoWay: [] };
      const rama = isRama(n.name);
      const own = rama ? new Set(manifest[n.name].api.inputs.map(i => i.name)) : new Set<string>();
      const add = (k: string, v: unknown) => {
        if (v === undefined || v === null) return;
        if (typeof v === 'object' || typeof v === 'function') { extra.props.push([k, v]); return; }
        const name = own.has(k) ? kebab(k) : k;
        const def = manifest[n.name]?.api.inputs.find(i => i.name === k)?.def;
        if (own.has(k) && (String(v) === def || `'${v}'` === def)) return;
        if (typeof v === 'boolean') { if (v) node.attrs.push([name, true]); else if (own.has(k) && def === 'true') node.attrs.push([name, 'false']); return; }
        node.attrs.push([name, String(v)]);
      };
      for (const a of n.attributes) add(a.name, a.value === '' && own.has(a.name) ? true : a.value);
      const styles: string[] = [], classes: string[] = [];
      for (const i of n.inputs) {
        const src = i.value?.source, v = evaluate(src, ctx);
        // type: 0 propiedad · 1 atributo · 2 clase · 3 estilo · 5 dos vías
        if (i.type === 2) { if (v) classes.push(i.name); }
        else if (i.type === 3) { if (v != null) styles.push(`${i.name}: ${v}${i.unit ?? ''}`); }
        else if (i.name === 'class' || i.name === 'className') { if (v) classes.push(String(v)); }
        else if (i.name === 'ngModel') { if (v !== undefined && v !== null) extra.props.push(['value', v]); if (src) extra.twoWay.push(['value', src]); }
        else if (i.name === 'innerHTML' || i.name === 'formControl') { /* no aplica */ }
        else { add(i.name, v); if (i.type === 5 && src) extra.twoWay.push([i.name, src]); }
      }
      const join = (k: string, list: string[], sep: string) => {
        if (!list.length) return;
        const cur = node.attrs.find(a => a[0] === k);
        if (cur) cur[1] = [cur[1], ...list].join(sep); else node.attrs.push([k, list.join(sep)]);
      };
      join('class', classes, ' '); join('style', styles, '; ');
      for (const o of n.outputs) {
        if (o.type === 2 || o.type === 4) continue;
        extra.events.push([o.name, o.handler?.source ?? '']);
      }
      node.children = walk(n.children ?? [], ctx);
      extras.set(node, extra);
      return [node];
    }
    if (kind === 'Text' || (typeof n.value === 'string' && !('name' in n))) return n.value?.trim() ? [n.value] : [];
    if (n.value?.source !== undefined && !('name' in n)) { const t = text(n.value.source, ctx); return t.trim() ? [t] : []; }
    if (n.name && n.value?.source !== undefined && kind.startsWith('LetDeclaration')) { ctx[n.name] = evaluate(n.value.source, ctx); return []; }
    if (Array.isArray(n.children) && !('templateAttrs' in n)) return walk(n.children, ctx);
    if ('templateAttrs' in n) {
      const loop = n.templateAttrs?.find((a: any) => a.name === 'ngForOf'), cond = n.templateAttrs?.find((a: any) => a.name === 'ngIf');
      if (cond && !evaluate(cond.value?.source, ctx)) return [];
      if (loop) { const v = n.variables?.[0]?.name; return ((evaluate(loop.value?.source, ctx) as unknown[]) ?? []).flatMap(item => walk(n.children, { ...ctx, [v]: item })); }
      return cond ? walk(n.children, ctx) : [];
    }
    return [];
  });

  const all = walk(parsed.nodes, Object.assign(Object.create(null), props));
  const { nodes, trimmed } = pickComponents(all, n => isRama(n.tag));

  // Ids y guion
  const count: Record<string, number> = {};
  const kept: Extra[] = [];
  const visit = (n: Node | string) => { if (typeof n === 'string') return; const e = extras.get(n); if (e && (e.props.length || e.events.length || e.twoWay.length)) kept.push(e); n.children.forEach(visit); };
  nodes.forEach(visit);
  const ident = new Map<Extra, string>();
  const bound = new Map<string, [string, string]>();
  const nameOf = (e: Extra) => {
    if (!ident.has(e)) {
      const base = e.node.tag.replace(/^rama-/, '').replace(/-(\w)/g, (_, c) => c.toUpperCase());
      const n = count[base] = (count[base] ?? 0) + 1;
      const v = n === 1 ? base : base + n;
      ident.set(e, v);
      const cur = e.node.attrs.find(a => a[0] === 'id');
      if (!cur) e.node.attrs.unshift(['id', v]);
    }
    return ident.get(e)!;
  };
  for (const e of kept) for (const [prop, src] of e.twoWay) if (!bound.has(src)) bound.set(src, [nameOf(e), prop]);
  const lines: string[] = [];
  const declared = new Set<string>();
  const declare = (e: Extra) => { const v = nameOf(e); if (!declared.has(v)) { declared.add(v); lines.push(`const ${v} = document.getElementById('${e.node.attrs.find(a => a[0] === 'id')![1]}');`); } return v; };
  const body: string[] = [];
  for (const e of kept) {
    const translated = e.events.map(([name, src]): string | null => {
      const m = /^\s*([\w.]+)\s*=\s*(.+?);?\s*$/.exec(src);
      const target = m && bound.get(m[1]);
      if (target && /^(true|false|null|-?\d+|'[^']*')$/.test(m![2])) return `${name}', () => { ${target[0]}.${target[1]} = ${m![2]}; }`;
      return `${name}', e => console.log('${name}', e.detail ?? e)`;
    });
    const v = declare(e);
    for (const [k, val] of e.props) body.push(`${v}.${k} = ${literal(val)};`);
    for (const t of translated) body.push(`${v}.addEventListener('${t});`);
    for (const [prop] of e.twoWay) { const ev = prop === 'value' && manifest[e.node.tag]?.api.form ? 'change' : prop + 'Change'; body.push(`${v}.addEventListener('${ev}', e => console.log('${prop}', e.detail));`); }
  }
  return { html: nodes.map(n => print(n)).join('\n'), js: [...lines, ...(lines.length && body.length ? [''] : []), ...body].join('\n'), trimmed };
}
