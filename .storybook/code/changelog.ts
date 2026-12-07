// Inventario de la versión 1.0.0 (página «Changelog» de Figma).
import { createElement as h, Fragment, type ReactNode } from 'react';

// [componente, nivel, página en Figma, historia en Storybook]
const V1: [string, [string, string, string, string | null][]][] = [
  ['1. Fundamentos', [['Colores', 'Fundamento', '1.1 Colores', 'Fundamentos/Colores'], ['Tipografía', 'Fundamento', '1.2 Tipografías', 'Fundamentos/Tipografía'], ['Íconos', 'Fundamento', '1.3 Íconos', 'Fundamentos/Íconos'],
    ['Sombras / Elevaciones', 'Fundamento', '1.4 Sombras / Elevaciones', 'Fundamentos/Sombras y desenfoques'], ['Blurs / Desenfoques', 'Fundamento', '1.5 Blurs / Desenfoques', 'Fundamentos/Sombras y desenfoques'],
    ['Espacios / Distancias', 'Fundamento', '1.6 Espacios / Distancias', 'Fundamentos/Espacios, grillas y bordes'], ['Grid / Grillas', 'Fundamento', '1.7 Grid / Grillas', 'Fundamentos/Espacios, grillas y bordes'],
    ['Border Radius / Width', 'Fundamento', '1.8 Border Radius / Width', 'Fundamentos/Espacios, grillas y bordes']]],
  ['2. Navegación', [['Menú y Sidebar', 'Organismo', '2.1 Menú / Sidebar navigator', 'Organismos/Menú y Sidebar (Nuevo)'], ['Breadcrumb', 'Molécula', '2.2 Breadcrumbs', 'Moléculas/Breadcrumb'], ['Tabs', 'Molécula', '2.3 Tabs', 'Moléculas/Tabs'], ['Stepper', 'Molécula', '2.4 Stepper', 'Moléculas/Stepper']]],
  ['3. Acciones', [['Button', 'Átomo', '3.1 Buttons', 'Átomos/Button'], ['Button group', 'Molécula', '3.2 Button group', 'Moléculas/Button group']]],
  ['4. Formularios', [['Label', 'Átomo', '4.1 Inputs', 'Átomos/Label'], ['Input text', 'Molécula', '4.1 Inputs', 'Moléculas/Input text'], ['Text area', 'Molécula', '4.1 Inputs', 'Moléculas/Text area'], ['Inputs numéricos', 'Molécula', '4.2 Inputs numéricos', null], ['Autocomplete', 'Organismo', '4.3 Autocomplete', 'Organismos/Autocomplete'],
    ['Search input', 'Organismo', '4.4 Search input', 'Organismos/Search input'], ['Checkbox', 'Átomo', '4.5 Check / Radio button', 'Átomos/Checkbox'], ['Radio', 'Átomo', '4.5 Check / Radio button', 'Átomos/Radio'], ['Dropdown list / Search menu', 'Molécula', '4.6 Dropdown list / Search menu', 'Moléculas/Dropdown list'],
    ['Calendar', 'Molécula', '4.7 Calendar / Datepicker', 'Moléculas/Calendar'], ['Datepicker', 'Organismo', '4.7 Calendar / Datepicker', 'Organismos/Datepicker'], ['File state', 'Molécula', '4.8 Uploaders', 'Moléculas/File state'],
    ['Uploader button', 'Molécula', '4.8 Uploaders', 'Moléculas/Uploader button'], ['Uploader card', 'Organismo', '4.8 Uploaders', 'Organismos/Uploader masivo'], ['Uploader de documentos', 'Organismo', '4.8 Uploaders', 'Organismos/Uploader de documentos']]],
  ['5. Visualización de datos', [['Table', 'Organismo', '5.1 Tables v3', 'Organismos/Table'], ['Table button', 'Átomo', '5.1 Tables v3', 'Átomos/Table button'], ['Porcentaje', 'Átomo', '5.1 Tables v3', 'Átomos/Porcentaje'], ['Search table', 'Molécula', '5.2 Search table', 'Moléculas/Search table'],
    ['Card', 'Molécula', '5.3 Cards', 'Moléculas/Card'], ['Avatar', 'Átomo', '5.4 Avatars', 'Átomos/Avatar'], ['Badge', 'Átomo', '5.5 Badges', 'Átomos/Badge'], ['Tag', 'Átomo', '5.6 Tags', 'Átomos/Tag']]],
  ['6. Feedback', [['Alert', 'Molécula', '6.1 Alert', 'Moléculas/Alert'], ['Animaciones de carga', 'Átomo', '6.2 Animaciones de carga', null]]],
  ['7. Superposiciones', [['Modal y PopUp', 'Organismo', '7.1 Modals / PopUps', 'Organismos/Modal y PopUp'], ['Panel lateral', 'Organismo', '7.2 Panel lateral', 'Organismos/Panel lateral'], ['Tooltip', 'Átomo', '7.3 Tooltip', 'Átomos/Tooltip']]],
  ['8. Utilidades', [['Scroll bar', 'Átomo', '8.1 Scroll bar', 'Átomos/Scroll bar']]],
];

/** Enlace a un componente por su título («Moléculas/Alert»). */
const FIRST: Record<string, string> = { 'Fundamentos/Colores': 'guía-de-uso-del-color', 'Fundamentos/Tipografía': 'guía-de-tipografía', 'Fundamentos/Íconos': 'guía-de-íconos', 'Fundamentos/Sombras y desenfoques': 'guía-de-sombras-y-desenfoques', 'Fundamentos/Espacios, grillas y bordes': 'guía-de-espacios-grillas-y-bordes' };
const slug = (t: string) => t.toLowerCase().replace(/[ /,]+/g, '-');
export function To({ c, children }: { c: string; children?: ReactNode }): ReactNode {
  return h('a', { href: `./?path=/docs/${slug(c)}--${FIRST[c] ?? 'docs'}`, target: '_top' }, children ?? c.split('/')[1]);
}

export function Inventory(): ReactNode {
  return h('div', { className: 'sb-scroll', tabIndex: 0, role: 'region', 'aria-label': 'Componentes de la versión 1.0.0' }, h('table', { className: 'sb-table' },
    h('thead', null, h('tr', null, ['Componente', 'Nivel', 'Página en Figma', 'Storybook'].map(x => h('th', { key: x, scope: 'col' }, x)))),
    h('tbody', null, V1.map(([group, items]) => h(Fragment, { key: group },
      h('tr', { className: 'sb-group' }, h('th', { colSpan: 4, scope: 'colgroup' }, `${group} · ${items.length}`)),
      items.map(([name, level, page, story]) => h('tr', { key: name }, h('td', null, h('b', null, name)), h('td', null, level), h('td', null, page), h('td', null, story ? h(To, { c: story }, story) : 'Solo en Figma'))))))));
}

/** Etiqueta de tipo de cambio. */
export const Kind = ({ t }: { t: 'Nuevo' | 'Cambia' | 'Se elimina' }) => h('span', { className: 'sb-level', 'data-kind': { Nuevo: 'ok', Cambia: 'info', 'Se elimina': 'bad' }[t] }, t);
