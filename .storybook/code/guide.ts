// Piezas comunes de las guías de fundamentos.
import { createElement as h, type CSSProperties, type ReactNode } from 'react';

export const font: CSSProperties = { fontFamily: 'var(--rama-font)', color: 'var(--rama-text-default-black)' };
export const code = (x: string) => h('code', { style: { whiteSpace: 'nowrap' } }, x);
export const nowrap = (x: ReactNode) => h('span', { style: { whiteSpace: 'nowrap', fontSize: 14 } }, x);
export const table = (label: string, head: string[], rows: ReactNode[][]): ReactNode =>
  h('div', { className: 'sb-scroll', tabIndex: 0, role: 'region', 'aria-label': label, style: { margin: '16px 0' } }, h('table', { className: 'sb-table' },
    h('thead', null, h('tr', null, head.map((x, i) => h('th', { key: i, scope: 'col' }, x)))),
    h('tbody', null, rows.map((r, i) => h('tr', { key: i }, r.map((c, j) => h('td', { key: j }, c)))))));
export const rules = (yes: ReactNode[], no: ReactNode[]) => h('div', { className: 'sb-rules' }, ([['Sí', yes, 'is-yes'], ['No', no, 'is-no']] as [string, ReactNode[], string][]).map(([t, items, cls]) =>
  h('div', { key: t, className: cls }, h('h3', null, t), h('ul', null, items.map((x, i) => h('li', { key: i }, x))))));
