// Bloques de la guía de tipografía (contenido de Figma 1.2 Tipografías; medidas desde los tokens).
import { createElement as h, Fragment, type ReactNode } from 'react';
import { fontWeights, letterSpacings, responsiveText, responsiveTextTablet, textStyles } from '@medialab-proyectos/rama/tokens';
import { code, font, nowrap, rules, table } from './guide';

const WEIGHTS: [string, string, string][] = [
  ['bold', 'Bold', 'Títulos, botones, etiquetas y cifras.'],
  ['semibold', 'Semi Bold', 'Encabezados de tabla, opciones activas, labels Small.'],
  ['medium', 'Medium', 'Opciones de listas, texto de checkbox, metadatos.'],
  ['regular', 'Regular', 'Párrafos, valores, celdas y textos de ayuda.'],
  ['light', 'Light', 'Solo en tamaños grandes (≥ 24 px) y con poco texto.'],
];
export const Weights = () => h('div', { className: 'sb-grid-tiles', style: { margin: '16px 0', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' } }, WEIGHTS.map(([k, name, use]) =>
  h('div', { key: k, className: 'sb-tile', style: { ...font, alignItems: 'flex-start', textAlign: 'left' } },
    h('span', { style: { fontSize: 48, lineHeight: '52px', fontWeight: fontWeights[k] } }, 'Aa'),
    h('b', { style: { fontSize: 14 } }, `${name} · ${fontWeights[k]}`), code(`--rama-weight-${k}`), code(`.rama-w-${k}`), h('span', { style: { fontSize: 14, lineHeight: '20px' } }, use))));

const USE: Record<string, string> = {
  h1: 'Portadas y bienvenida.', h2: 'Portadas secundarias, cifras muy grandes.', h3: 'Cifra principal de un tablero.', h4: 'Secciones de documentación, cifras de KPI.',
  s1: 'Título de página en vistas amplias.', s2: 'Título de página (bold), modales grandes.', b1: 'Introducciones y textos grandes.', overline: 'Títulos de alertas y de bloques.',
  btn1: 'Botón XL, descripción de alertas grandes.', b2: 'Texto base 16: subtítulo de página, valor de inputs, botón Medium/Large.', btn2: 'Contenido de 14: tablas, menús, labels, botón Small.',
  c1: '12 px: captions, badges, ayudas, botón XS.', c2: '10 px: contadores y notas mínimas.',
};
type Size = { size: number; lineHeight: number };
// Los modos Tablet y Mobile listan los estilos en el mismo orden.
const tablet = (key: string) => responsiveTextTablet.find(x => x.key === key)!;
const mobile = (key: string) => responsiveText[responsiveTextTablet.findIndex(x => x.key === key)];
const desktop = (key: string) => textStyles.find(x => x.key === key)!;
const px = (s: Size) => nowrap(`${s.size} / ${s.lineHeight} px`);
export const Scale = () => table('Escala tipográfica', ['Estilo', 'Escritorio', 'Tablet', 'Móvil', 'Clase', 'Uso'], textStyles.map(s => [
  h('span', { style: { ...font, fontSize: Math.min(s.size, 36), lineHeight: 1.2, fontWeight: 700, whiteSpace: 'nowrap' } }, s.label), px(s), px(tablet(s.key)), px(mobile(s.key)), code(`.rama-${s.key}`), USE[s.key]]));

export const Responsive = () => h('div', { className: 'sb-grid-tiles', style: { margin: '16px 0', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' } },
  ([['Desktop', desktop], ['Tablet', tablet], ['Mobile', mobile]] as [string, (k: string) => Size][]).map(([name, get]) => {
    const t = (key: string, weight: number, color: string, text: string) => h('span', { style: { fontSize: get(key).size, lineHeight: `${get(key).lineHeight}px`, fontWeight: weight, color: `var(${color})` } }, text);
    return h('div', { key: name, className: 'sb-tile', style: { ...font, alignItems: 'flex-start', textAlign: 'left' } },
      h('b', null, name), t('h3', 700, '--rama-text-default-black', '92 %'), t('s2', 700, '--rama-text-default-black', 'Entrega de turno'),
      t('b2', 400, '--rama-text-muted', 'Documenta lo que pasó durante el turno.'), t('btn2', 400, '--rama-text-default-black', 'Operador-Seccion Crudos EC2 · Turno A8'));
  }));

const LS_USE: Record<string, string> = { '2%': 'Mayúsculas y overlines.', '1%': 'Textos pequeños en mayúsculas.', '0%': 'Por defecto.', '-1%': 'Títulos grandes compactos.', '-2%': 'Cifras y títulos muy grandes.' };
export const LetterSpacing = () => table('Letter-spacing', ['Variante', 'Muestra (Subtitle 2 · Bold)', 'Código', 'Cuándo'], Object.entries(letterSpacings).map(([k, em]) => [
  nowrap(`Spacing ${k}`), h('span', { style: { ...font, fontSize: 30, lineHeight: '32px', fontWeight: 700, letterSpacing: `${em}em`, whiteSpace: 'nowrap' } }, 'Entrega de turno por documentar'),
  code(`letter-spacing: ${em ? em + 'em' : 0}`), LS_USE[k]]));

const PARTS: [string, string, string, string, number, string?][] = [
  ['Título de página', 'Subtitle 2 / 0% / 700', 'Entrega de turno', 's2', 700],
  ['Subtítulo de página', 'Body 2 / 0% / 400 · Text/Muted', 'Documenta lo que pasó durante el turno.', 'b2', 400, '--rama-text-muted'],
  ['Título de modal, panel y alerta grande', 'Overline / 0% / 700 (20 px)', 'Registro de contención primaria', 'overline', 700],
  ['Label de campo', 'Buttons & Links 2 / 0% / 700 (Small: Captions 1 / 600)', 'Cargo del responsable', 'btn2', 700],
  ['Valor de input', 'Body 2 / 0% / 400', 'Supervisor de estación', 'b2', 400],
  ['Texto de tabla y menús', 'Buttons & Links 2 / 0% / 400', 'Operador-Seccion Crudos EC2', 'btn2', 400],
  ['Encabezado de tabla', 'Buttons & Links 2 / 0% / 600 · Text/Muted', 'Puesto de trabajo', 'btn2', 600, '--rama-text-muted'],
  ['Botón Medium / Large', 'Body 2 / 0% / 700', 'Guardar cambios', 'b2', 700],
  ['Botón Small y enlaces', 'Buttons & Links 2 / 0% / 700', 'Ver detalle', 'btn2', 700],
  ['Botón XS, badges, tooltip, ayudas', 'Captions 1 / 0% / 400–700', 'Consultar detalle', 'c1', 400],
  ['Contador de badge', 'Captions 2 / 0% / 700', '12', 'c2', 700],
];
export const Parts = () => table('Estilo de cada parte de la interfaz', ['Parte', 'Estilo', 'Ejemplo'], PARTS.map(([part, style, text, key, weight, color]) => [
  h('b', null, part), style, h('span', { style: { ...font, fontSize: desktop(key).size, lineHeight: `${desktop(key).lineHeight}px`, fontWeight: weight, ...(color ? { color: `var(${color})` } : {}) } }, text)]));

export const Rules = () => rules(
  ['Aplica siempre un estilo de texto de Rama; nunca tamaños sueltos.', 'Para contenido de 14 px usa Buttons & Links 2 (Body 2 es de 16 px).', 'Usa Spacing 0 % salvo que el diseño pida otro.',
    'Revisa el marco en los modos Tablet y Mobile de la colección Responsive.', h(Fragment, null, 'En código combina la clase de tamaño con la de peso: ', code('.rama-s2 .rama-w-bold'), '.')],
  ['No uses otras fuentes (Helvetica, SF Pro, Open Sans…): todo es Inter.', 'No uses Light por debajo de 24 px.', 'No uses texto de lectura por debajo de 12 px (Captions 2 solo para contadores).',
    'No cambies el interlineado a mano: viene de Responsive.', 'No uses mayúsculas sostenidas en párrafos.']);
