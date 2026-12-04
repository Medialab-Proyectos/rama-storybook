// Pestañas de código de cada ejemplo: Angular · HTML · CSS · JavaScript.
import { createElement as h, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ArgTypes, Canvas, Controls, Description, DocsContext, Source, Subtitle, Title, useOf } from '@storybook/addon-docs/blocks';
import { manifest } from '../../src/elements/manifest.generated';
import { DESCRIPTIONS, type Usage } from './descriptions';
import { code, table } from './guide';
import { storyToHtml, templateToJs } from './to-html';

type Tab = 'angular' | 'html' | 'css' | 'js';
const TABS: [Tab, string][] = [['angular', 'Angular'], ['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript']];
const asset = (f: string) => new URL(`rama/${f}`, document.baseURI).href;

function page(body: string, script: string, withJs: boolean): string {
  const theme = document.documentElement.getAttribute('data-theme');
  return `<!doctype html>
<html lang="es"${theme ? ` data-theme="${theme}"` : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rama · prueba</title>
  <link rel="stylesheet" href="${asset('rama.css')}">
${withJs ? `  <script type="module" src="${asset('rama.js')}"></script>\n` : ''}</head>
<body style="margin:24px;font-family:var(--rama-font)">
${body}
${script ? `<script>\n${script}\n</script>\n` : ''}</body>
</html>`;
}
function openPage(html: string) {
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  window.open(url, '_blank');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function jsFor(story: any): { html: string; js: string; trimmed: boolean } {
  const ctx = { args: story.initialArgs ?? {}, globals: {}, parameters: story.parameters ?? {}, id: story.id, name: story.name, title: story.title };
  const res = story.originalStoryFn?.(ctx.args, ctx) ?? {};
  const selector = story.component && Object.keys(manifest).find(s => story.component.ɵcmp?.selectors?.[0]?.[0] === s);
  const template = res.template ?? (selector ? `<${selector} ${Object.keys(ctx.args).filter(k => manifest[selector].api.inputs.some(i => i.name === k)).map(k => `[${k}]="${k}"`).join(' ')}></${selector}>` : '');
  return templateToJs(template, { ...ctx.args, ...(res.props ?? {}) });
}

export function CodeOptions({ of, host }: { of: any; host: () => Element | null }): ReactNode {
  const resolved = useOf(of ?? 'story', ['story']) as any;
  const story = resolved.story;
  const [tab, setTab] = useState<Tab | null>(null);
  const [data, setData] = useState<any>(null);
  const id = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const choose = (t: Tab) => {
    if (t === tab) { setTab(null); return; }
    setTab(t);
    const next: any = { theme: document.documentElement.getAttribute('data-theme') };
    const root = host()?.querySelector('[id^="story--"], .innerZoomElementWrapper, .sb-story');
    try { if (root) next.html = storyToHtml(root); } catch (e) { next.htmlError = String(e); }
    try { next.js = jsFor(story); } catch (e) { next.jsError = String(e); }
    setData(next);
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const t = TABS[(to + TABS.length) % TABS.length][0];
    refs.current[t]?.focus();
  };
  const note = (...c: ReactNode[]) => h('p', { className: 'sb-code-note' }, ...c);
  const trimmed = (x: any) => x?.trimmed ? note('Se muestran las primeras 8 variantes distintas de este ejemplo.') : null;
  const button = (label: string, run: () => void) => h('button', { type: 'button', className: 'sb-code-open', onClick: run }, label);

  let panel: ReactNode = null;
  if (tab === 'angular') panel = h(Source, { of });
  else if (tab === 'html' && data) {
    panel = data.html?.html ? [
      note('HTML con clases de ', h('code', { key: 'c' }, 'rama.css'), '. Es solo la parte visual: para que abra, cierre o valide, usa la pestaña JavaScript o programa el comportamiento.'),
      trimmed(data.html),
      h(Source, { key: 's', code: data.html.html, language: 'html' }),
      button('Abrir en una página aparte', () => openPage(page(data.html.html, '', false))),
    ] : note('Este ejemplo no tiene contenido visible para copiar.');
  } else if (tab === 'css' && data) {
    const used: string[] = data.html?.used ?? [];
    panel = [
      note('Ya viene en ', h('code', { key: 'c' }, 'rama.css'), ': no hace falta copiarlo. Sirve para revisar qué tokens usa cada parte.'),
      h(Source, { key: 's', code: used.map(s => `/* ${s} */\n${manifest[s].css}`).join('\n\n') || '/* Este ejemplo no usa estilos de componentes. */', language: 'css' }),
    ];
  } else if (tab === 'js' && data) {
    panel = data.js ? [
      note('Etiquetas de ', h('code', { key: 'c' }, 'rama.js'), ': funcionan en cualquier página, sin Angular y con todo su comportamiento.'),
      trimmed(data.js),
      h(Source, { key: 's', code: `${data.js.html}${data.js.js ? `\n\n<script>\n${data.js.js.replace(/^(?=.)/gm, '  ')}\n</script>` : ''}`, language: 'html' }),
      button('Probar en una página aparte', () => openPage(page(data.js.html, data.js.js, true))),
    ] : note('No se pudo generar el ejemplo. Revisa la página «Librería JavaScript».');
  }
  return h('div', { className: 'sb-code' },
    h('div', { role: 'tablist', 'aria-label': `Código de ${story.name}`, className: 'sb-code-tabs' },
      TABS.map(([t, label], i) => h('button', {
        key: t, type: 'button', role: 'tab', id: `${id}-${t}`, 'aria-selected': tab === t, 'aria-controls': tab === t ? `${id}-panel` : undefined,
        tabIndex: tab === t || (!tab && i === 0) ? 0 : -1, ref: (el: HTMLButtonElement | null) => { refs.current[t] = el; },
        onClick: () => choose(t), onKeyDown: (e: KeyboardEvent) => onKey(e, i),
      }, label))),
    tab ? h('div', { role: 'tabpanel', id: `${id}-panel`, 'aria-labelledby': `${id}-${tab}`, className: 'sb-code-panel' }, panel) : null);
}

function Example({ story, heading }: { story: any; heading: boolean }): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  // Desplazamiento horizontal solo si el ejemplo no cabe en su marco.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const s = el.querySelector('.sb-story');
      if (s) el.classList.toggle('is-wide', s.scrollWidth > s.clientWidth + 1);
    };
    const ro = new ResizeObserver(check);
    const watch = () => { const s = el.querySelector('.sb-story'); if (!s) return; ro.observe(s); Array.from(s.children).forEach(c => ro.observe(c)); check(); };
    const timers = [300, 1500, 4000].map(t => setTimeout(watch, t));
    ro.observe(el);
    return () => { ro.disconnect(); timers.forEach(clearTimeout); };
  }, []);
  return h('div', { ref, className: 'sb-example' },
    heading ? h('h3', { id: `ejemplo-${story.id}` }, story.name) : null,
    h(Canvas, { of: story.moduleExport, sourceState: 'none' }),
    h(CodeOptions, { of: story.moduleExport, host: () => ref.current }));
}

/** Propiedades y eventos públicos del componente, de solo lectura. */
function Api({ component, parts }: { component: any; parts: any[] }): ReactNode {
  const selectorOf = (c: any): string => c?.ɵcmp?.selectors?.[0]?.[0];
  const api = manifest[selectorOf(component)]?.api;
  const names = api ? [...api.inputs, ...api.outputs].map(x => x.name) : [];
  return names.length ? h('div', null, h('h2', null, 'Propiedades y eventos'), h('div', { className: 'sb-args' }, h(ArgTypes, { of: component, include: names })),
    parts.map(selectorOf).filter(s => manifest[s]).map(s => h('div', { key: s }, h('h3', null, code(s)),
      table(`Propiedades de ${s}`, ['Propiedad', 'Tipo', 'Valor inicial', 'Descripción'], [...manifest[s].api.inputs, ...manifest[s].api.outputs].map((x: any) => [h('b', null, x.name), code(x.type ?? ''), x.def ? code(x.def) : '—', x.doc ?? '']))))) : null;
}

/** Cuándo usarlo, cuándo no y accesibilidad. */
function UsageNotes({ use, avoid, a11y }: Usage): ReactNode {
  const list = (items: string[]) => h('ul', null, items.map(x => h('li', { key: x }, x)));
  const block = (title: string, cls: string, items?: string[]) => items?.length ? h('div', { key: title, className: cls }, h('h3', null, title), list(items)) : null;
  return h('div', null,
    use || avoid ? [h('h2', { key: 't' }, 'Uso'), h('div', { key: 'r', className: 'sb-rules' }, block('Cuándo usarlo', 'is-yes', use), block('Cuándo no', 'is-no', avoid))] : null,
    a11y?.length ? [h('h2', { key: 'at' }, 'Accesibilidad'), h('div', { key: 'a' }, list(a11y))] : null);
}

/** Los ejemplos que cargan abiertos no toman el foco ni desplazan la página hasta que la persona interactúa. */
function useQuietLoad() {
  useLayoutEffect(() => {
    const proto = HTMLElement.prototype;
    const native = proto.focus;
    proto.focus = function (options?: FocusOptions) { if (!this.closest('.sb-example')) native.call(this, options); };
    const events = ['pointerdown', 'keydown'];
    const restore = () => { proto.focus = native; events.forEach(e => window.removeEventListener(e, restore, true)); };
    events.forEach(e => window.addEventListener(e, restore, true));
    return restore;
  }, []);
}

/** Página Docs de cada componente. */
export function RamaDocsPage(): ReactNode {
  useQuietLoad();
  const { csfFile } = useOf('meta', ['meta']) as any;
  // En el orden de la barra lateral.
  const list = (useContext(DocsContext) as any).componentStories().filter((s: any) => csfFile.stories[s.id]) as any[];
  const [first, ...rest] = list;
  const controls = first?.parameters?.controls;
  const usage = DESCRIPTIONS[csfFile.meta.title];
  const include = controls?.disable ? null : controls?.include;
  return h('div', null,
    h(Title, null), usage ? h(Subtitle, null, usage.what) : h(Description, { of: 'meta' }),
    first ? h(Example, { story: first, heading: false }) : null,
    include?.length ? h('div', { className: 'sb-args' }, h(Controls, { of: first.moduleExport, include })) : null,
    usage ? h(UsageNotes, usage) : null,
    rest.length ? h('h2', null, 'Ejemplos') : null,
    rest.map(s => h(Example, { key: s.id, story: s, heading: true })),
    h(Api, { component: csfFile.meta.component, parts: Object.values(csfFile.meta.subcomponents ?? {}) }));
}
