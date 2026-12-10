// Bloques de las páginas «HTML, CSS y JavaScript» y «Librería JavaScript».
import { createElement as h, useEffect, useState, type ReactNode } from 'react';
import { manifest } from '../../src/elements/manifest.generated';

const kebab = (s: string) => s.replace(/[A-Z]/g, c => '-' + c.toLowerCase());
const n = (x: number, one: string, many: string) => `${x} ${x === 1 ? one : many}`;
const asset = (f: string) => new URL(`rama/${f}`, document.baseURI).href;
const FILES: [string, string, string][] = [
  ['rama-html.zip', 'Descargar todo (.zip)', 'Carpetas por componente (como en Angular), rama.css, rama.js y página de ejemplo.'],
  ['rama.js', 'rama.js', 'El núcleo: activa las etiquetas <rama-*> y carga solo los componentes que la página usa.'],
  ['rama.css', 'rama.css', 'Todo el CSS en un archivo: tokens, tipografía y clases de cada componente.'],
  ['ejemplo.html', 'Página de ejemplo', 'Un formulario completo en HTML.'],
];

export function Downloads(): ReactNode {
  return h('ul', { className: 'sb-files' }, FILES.map(([file, label, text]) => h('li', { key: file },
    h('a', { href: asset(file), target: '_blank', rel: 'noopener', ...(file.endsWith('.zip') ? { download: '' } : {}) }, label), h('span', null, text))));
}

export function UseIt(): ReactNode {
  const base = asset('');
  return h('pre', { className: 'sb-pre', tabIndex: 0 }, h('code', null, `<link rel="stylesheet" href="${base}rama.css">
<script type="module" src="${base}rama.js"></script>`));
}

export function LiveExample(): ReactNode {
  return h('iframe', { src: asset('ejemplo.html'), title: 'Página de ejemplo en HTML', className: 'sb-live' });
}

export function ApiReference(): ReactNode {
  const all = Object.entries(manifest).filter(([, c]) => c.api).sort(([a], [b]) => a.localeCompare(b));
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  useEffect(() => { setStatus(''); }, [q]);
  const shown = all.filter(([s, c]) => !q || `${s} ${c.api.inputs.map(i => i.name).join(' ')} ${c.api.outputs.map(o => o.name).join(' ')}`.toLowerCase().includes(q.toLowerCase()));
  const type = (t: string) => t ? h('code', null, t) : '—';
  return h('div', { className: 'sb-api' },
    h('label', { className: 'sb-api-search' }, h('span', null, 'Buscar etiqueta, propiedad o evento'),
      h('input', { type: 'search', value: q, placeholder: 'Por ejemplo: datepicker, disabled, closed', onChange: (e: any) => setQ(e.target.value) })),
    h('p', { className: 'sb-muted', 'aria-live': 'polite' }, `${shown.length} de ${all.length} etiquetas`, status),
    shown.map(([s, c]) => h('details', { key: s, open: !!q && shown.length < 4 },
      h('summary', null, h('code', null, `<${s}>`), h('span', null, `${n(c.api.inputs.length, 'propiedad', 'propiedades')} · ${n(c.api.outputs.length, 'evento', 'eventos')}`)),
      c.api.inputs.length ? h('div', { className: 'sb-scroll', tabIndex: 0, role: 'region', 'aria-label': `Propiedades de ${s}` }, h('table', { className: 'sb-table' },
        h('thead', null, h('tr', null, ['Propiedad', 'Atributo HTML', 'Valores', 'Por defecto'].map(x => h('th', { key: x }, x)))),
        h('tbody', null, c.api.inputs.map(i => {
          const complex = /\[\]|Record|\{|Date|unknown|HTMLElement|^[A-Z]\w+(\[\])?$/.test(i.type.replace(/'[^']*'/g, ''));
          return h('tr', { key: i.name }, h('td', null, h('b', null, i.name), i.required ? ' (obligatoria)' : '', i.doc ? h('div', { className: 'sb-muted' }, i.doc) : null),
            h('td', null, complex ? 'Solo por JavaScript' : h('code', null, kebab(i.name))), h('td', null, type(i.type)), h('td', null, i.def ? h('code', null, i.def) : '—'));
        })))) : null,
      c.api.outputs.length ? h('div', { className: 'sb-scroll', tabIndex: 0, role: 'region', 'aria-label': `Eventos de ${s}` }, h('table', { className: 'sb-table' },
        h('thead', null, h('tr', null, ['Evento', 'event.detail'].map(x => h('th', { key: x }, x)))),
        h('tbody', null, c.api.outputs.map(o => h('tr', { key: o.name }, h('td', null, h('b', null, o.name), o.doc ? h('div', { className: 'sb-muted' }, o.doc) : null), h('td', null, type(o.type))))))) : null,
      c.api.form ? h('p', { className: 'sb-muted' }, 'Campo de formulario: tiene value, evento change y se envía con el <form> si lleva name.') : null,
      c.api.slots.some(Boolean) ? h('p', { className: 'sb-muted' }, 'Zonas de contenido: ', c.api.slots.filter(Boolean).map(x => h('code', { key: x, style: { marginRight: 6 } }, x)), 'se ponen como atributo en el elemento hijo.') : null)));
}

/** Ejemplo de tokens: resultado y código. */
export function TokenExample({ title, css, html, children }: { title: string; css: string; html?: string; children?: ReactNode }): ReactNode {
  return h('div', { className: 'sb-token-ex' }, h('h3', null, title),
    h('div', { className: 'sb-token-view', dangerouslySetInnerHTML: { __html: `<style>${css}</style>${html ?? ''}` } }), children,
    h('pre', { className: 'sb-pre', tabIndex: 0, 'aria-label': `Código: ${title}` }, h('code', null, css.trim().split('\n').map(l => /[{}]\s*$/.test(l) ? l.trim() : '  ' + l.trim()).join('\n'))));
}
