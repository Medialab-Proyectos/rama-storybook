// Guías de espacios, grillas, bordes, sombras, desenfoques e íconos (contenido de Figma 1.3 a 1.8; medidas desde los tokens).
import { createElement as h, Fragment, type CSSProperties, type ReactNode } from 'react';
import { blur, borderWidth, radius, shadowBlur, shadows, shadowSpread, spacing } from '@medialab-proyectos/rama/tokens';
import { code, nowrap, rules, table } from './guide';

/* Espacios */
const COVER = 'Espacios de portada.';
const SPACE: Record<number, string> = {
  4: 'Separación mínima: ícono y texto en tags, título y descripción.', 8: 'Separación de íconos y texto en botones; gap de grupos pequeños.', 10: 'Gap de botones Medium; relleno vertical de tabs.', 12: 'Relleno de tarjetas, inputs Small, ítems de menú.',
  14: 'Relleno de opciones de dropdown.', 16: 'Relleno de botones, modales y paneles; margen móvil.', 20: 'Relleno horizontal de inputs Medium.', 24: 'Separación entre bloques y secciones de un formulario; relleno de modales.',
  32: 'Canal de la grilla de escritorio; separación entre tarjetas.', 40: 'Separación grande entre grupos.', 48: 'Avatares y botones grandes; separación entre secciones.', 64: 'Separación entre secciones de página.', 80: 'Separación entre secciones grandes.',
  96: 'Márgenes de documentación.', 128: COVER, 160: COVER, 192: COVER, 224: COVER, 256: COVER,
};
export const Spaces = () => table('Escala de espacios', ['Variable en Figma', 'Valor', 'Muestra', 'Código', 'Uso típico'], spacing.map(s => [
  nowrap(`Spacing/${s}-pts`), nowrap(`${s} px`), h('div', { style: { width: s, height: 16, borderRadius: 2, background: 'var(--rama-primary-300)' } }), code(`--rama-space-${s}`), SPACE[s]]));
export const SpaceRelations = () => table('Espacio según la relación', ['Relación', 'Espacio'], [['Elementos relacionados', '4–8 px'], ['Elementos de un mismo bloque', '12–16 px'], ['Bloques distintos', '24–32 px'], ['Secciones', '48–64 px']]);
export const SpaceRules = () => rules(
  ['Liga padding y gap a las variables Spacing/*.', 'Usa la misma separación para elementos del mismo nivel.', 'Aumenta la separación a medida que se separan los grupos (proximidad).'],
  ['No uses valores fuera de la escala (7, 15, 18…).', 'No resuelvas la alineación con espacios a mano: usa auto layout.', 'No uses márgenes de página distintos a los de la grilla.']);

/* Grillas */
const GRIDS = [
  { name: 'Desktop', range: '≥ 1281 px', frame: 1440, columns: 12, gutter: 32, margin: 112, content: '1216 máx.', style: 'Desktop 12 Columns + Padding' },
  { name: 'Tablet', range: '721 – 1280 px', frame: 1024, columns: 8, gutter: 24, margin: 32, content: '960', style: 'Tablet 8 columnas' },
  { name: 'Móvil', range: '≤ 720 px', frame: 390, columns: 4, gutter: 16, margin: 16, content: '358', style: 'Mobile' },
];
export const Grids = () => h(Fragment, null,
  table('Resoluciones', ['Resolución', 'Rango de pantalla', 'Marco', 'Columnas', 'Canal', 'Margen', 'Contenido', 'Estilo de grilla'], GRIDS.map(g => [h('b', null, g.name), nowrap(g.range), g.frame, g.columns, g.gutter, g.margin, nowrap(g.content), g.style])),
  GRIDS.map(g => h('figure', { key: g.name, style: { margin: '16px 0', maxWidth: g.frame * .5 } },
    h('figcaption', { style: { fontSize: 14, marginBottom: 8, whiteSpace: 'nowrap' } }, `${g.name} · ${g.columns} columnas · canal ${g.gutter} · margen ${g.margin}`),
    h('div', { style: { height: 72, display: 'grid', gridTemplateColumns: `repeat(${g.columns}, 1fr)`, columnGap: `${g.gutter / (g.frame - 2 * g.margin) * 100}%`, padding: `0 ${g.margin / g.frame * 100}%`, background: 'var(--rama-bg-subtle)', border: '1px solid var(--rama-border-inset)', borderRadius: 8 } },
      Array.from({ length: g.columns }, (_, i) => h('div', { key: i, style: { background: 'var(--rama-primary-100)' } }))))));
export const Reflow = () => table('Cómo se reacomoda el contenido', ['Elemento', 'Desktop', 'Tablet', 'Móvil', 'Corte (px)'], [
  ['Márgenes de la página', '112', '32', '16', '1280 · 720'], ['Tarjetas de KPI', '5 por fila, separación 32', '3 por fila, separación 16', '3 por fila, separación 16', '1100'], ['Formularios y filtros', '3 columnas', '2 columnas', '1 columna', '1100 · 560'],
  ['Contenido con columna lateral', 'Lateral de 440 + contenido', 'Una sola columna', 'Una sola columna', '1180'], ['Barra superior', 'Enlaces visibles', 'Enlaces ocultos', 'Enlaces ocultos', '1100'],
  ['Tablas', 'Todas las columnas visibles', 'Desplazamiento horizontal con la primera columna fija', 'Desplazamiento horizontal con la primera columna fija', '1000'], ['Panel lateral', 'Al lado del contenido (el tablero se angosta)', 'Encima del contenido', 'Hoja completa desde abajo', '1280 · 768'],
].map(([a, ...r]) => [h('b', null, a), ...r]));

/* Bordes */
const FIG: Record<string, string> = { none: 'None', '2xs': '2XS', xs: 'XS', small: 'Small', medium: 'Medium', large: 'Large', xl: 'XL', '2xl': '2XL', full: 'Full', subtle: 'Subtle', thin: 'Thin', thick: 'Thick', heavy: 'Heavy' };
const RADIUS: Record<string, string> = { none: 'Sin redondeo.', '2xs': 'Detalles mínimos.', xs: 'Inputs, tags, badges pequeños.', small: 'Botones, tarjetas pequeñas, menús.', medium: 'Tarjetas y alertas.', large: 'Contenedores grandes, submenús.', xl: 'Sidebar, paneles.', '2xl': 'Superficies muy grandes.', full: 'Avatares, píldoras y círculos.' };
export const Radii = () => table('Radio de bordes', ['Variable en Figma', 'Valor', 'Muestra', 'Código', 'Dónde se usa'], Object.entries(radius).map(([k, v]) => [
  nowrap(`Border Radius/${FIG[k]}`), nowrap(`${v} px`), h('div', { style: { width: 64, height: 48, boxSizing: 'border-box', background: 'var(--rama-primary-100)', border: '1px solid var(--rama-border-primary-2)', borderRadius: v } }), code(`--rama-radius-${k}`), RADIUS[k]]));
const WIDTH: Record<string, string> = { none: 'Sin borde.', subtle: 'Divisores muy suaves.', thin: 'Borde por defecto: inputs, tarjetas, tablas.', medium: 'Énfasis: pestaña activa, conector del stepper.', thick: 'Énfasis fuerte.', heavy: 'Máximo: indicadores.' };
export const Widths = () => table('Grosor de bordes', ['Variable en Figma', 'Valor', 'Muestra', 'Código', 'Dónde se usa'], Object.entries(borderWidth).map(([k, v]) => [
  nowrap(`Border Width/${FIG[k]}`), nowrap(`${String(v).replace('.', ',')} px`), h('div', { style: { width: 64, height: 0, margin: '10px 0', borderTop: `${v}px solid var(--rama-text-default-black)` } }), code(`--rama-border-width-${k}`), WIDTH[k]]));
export const BorderRules = () => rules(
  ['Liga radios y grosores a sus variables.', 'Usa el mismo radio en elementos del mismo tipo (todas las tarjetas, todos los botones).', 'Usa Thin (1 px) por defecto; Medium (2 px) solo para énfasis.'],
  ['No uses radios fuera de la escala en componentes nuevos.', 'No uses el grosor para comunicar estado sin cambiar también el color.', 'No pongas bordes de 0,5 px en elementos interactivos.']);

/* Sombras y desenfoques */
const SHADOW: Record<string, [string, string]> = { 'x-small': ['X-Small', 'Inputs, badges, componentes pequeños y panel lateral.'], small: ['Small', 'Botones, menús y barras laterales.'], medium: ['Medium', 'Tarjetas y PopUps.'], large: ['Large', 'Submenús, dropdowns, calendario y botones flotantes.'], 'x-large': ['X-Large', 'Tarjetas destacadas y dropdowns.'], '2x-large': ['2X-Large', 'Modales.'] };
const card = (extra: CSSProperties) => h('div', { style: { width: 96, height: 56, margin: 12, borderRadius: 12, background: 'var(--rama-bg-default-white)', ...extra } });
export const Shadows = () => table('Escala de elevación', ['Estilo en Figma', 'Muestra', 'Código', 'Dónde se usa'], Object.entries(shadows).map(([k, v]) => [nowrap(`Sombras/${SHADOW[k][0]}`), card({ boxShadow: v }), code(`--rama-shadow-${k}`), SHADOW[k][1]]));
export const FocusRing = () => h('div', { style: { padding: 8 } }, card({ boxShadow: 'var(--rama-focus-ring)', border: '1px solid var(--rama-border-default)' }));
export const ShadowPrimitives = () => table('Primitivos de sombra', ['Nombre', 'Blur', 'Código', 'Spread', 'Código'], Object.keys(shadowBlur).map(k => [k, nowrap(`${shadowBlur[k]} px`), code(`--rama-shadow-blur-${k}`), nowrap(`${String(shadowSpread[k]).replace('-', '−')} px`), code(`--rama-shadow-spread-${k}`)]));
export const ShadowRules = () => rules(
  ['Usa los estilos Sombras/* (o --rama-shadow-*) en vez de sombras a mano.', 'Sube la elevación solo cuando el elemento flota: menús, dropdowns, modales, paneles.', 'Combina la sombra con un borde Border/Default en superficies blancas.'],
  ['No inventes sombras de colores ni con opacidades propias.', 'No uses sombra en elementos que están en el flujo de la página (tablas, inputs).', 'No uses la sombra como foco: el foco es --rama-focus-ring.']);
export const Blurs = () => table('Desenfoques', ['Estilo en Figma', 'Radio en Figma', 'Valor en CSS', 'Muestra', 'Código'], Object.entries(blur).map(([k, v]) => [nowrap(`Blur/${FIG[k]}`), v, nowrap(`${String(v / 2).replace('.', ',')} px`),
  h('div', { style: { position: 'relative', width: 120, height: 64, overflow: 'hidden', borderRadius: 8, background: 'linear-gradient(90deg, var(--rama-primary-300) 50%, var(--rama-bg-inset) 50%)' } }, h('div', { style: { position: 'absolute', inset: 0, background: 'var(--rama-white-20)', backdropFilter: `blur(var(--rama-blur-${k}))` } })), code(`--rama-blur-${k}`)]));

/* Íconos */
export const IconSets = () => table('Juegos de íconos', ['Juego', 'Íconos', 'Estilo', 'Cuándo usarlo'], ([
  ['Essential Icons', '558', 'Trazo de 1,5 px en 24 × 24, esquinas redondeadas.', 'Por defecto en toda la interfaz.'], ['Icon type outline', '831', 'Contorno (familia Essentials, Arrows, Time…).', 'Cuando el ícono no existe en Essential.'],
  ['Icon type filled', '830', 'Relleno sólido de los mismos íconos.', 'Estados activos o seleccionados que piden relleno.'], ['Extra Icons · Suite Vision', '43', 'Íconos del producto Suite Vision.', 'Solo en pantallas de Suite Vision.'],
] as ReactNode[][]).map(([a, ...r]) => [h('b', null, a), ...r]));
export const IconSizes = () => table('Tamaños de ícono', ['Tamaño', 'Dónde se usa'], [['14 px', 'Ícono de información en labels.'], ['16 px', 'Checkbox y radio Small, íconos dentro de tags y badges.'], ['20 px', 'Por defecto: botones XS a Medium, inputs, dropdowns, alertas, breadcrumbs.'], ['24 px', 'Botones Large y XL, menú lateral, tablas, cabeceras de tabla.'], ['40 px', 'Botón de menú del sidebar.']].map(([a, b]) => [nowrap(a), b]));
export const IconColors = () => table('Color de los íconos', ['Token en Figma', 'Código', 'Cuándo'], [
  ['Text/Base/Default Black', 'default-black', 'Íconos de acciones y navegación sobre fondo claro.'], ['Text/Base/Muted', 'muted', 'Íconos secundarios y de inputs sin foco.'], ['Text/Base/Subtle', 'subtle', 'Íconos deshabilitados o decorativos.'],
  ['Text/Semantic/Primary', 'primary', 'Íconos de enlaces y elementos activos.'], ['Text/Base/Default White', 'default-white', 'Íconos sobre un Fill (botón relleno).'], ['Text/Semantic/Error', 'error', 'Íconos de error y acciones destructivas.'],
].map(([a, b, c]) => [a, code(`--rama-text-${b}`), c]));
export const IconRules = () => rules(
  ['Usa Essential Icons por defecto.', 'Respeta los tamaños de la tabla según el componente.', 'Colorea con tokens de texto.', 'Pon ariaLabel a los botones que solo tienen ícono.'],
  ['No mezcles juegos (outline y filled) en una misma vista sin motivo.', 'No escales íconos a tamaños intermedios (18, 22…).', 'No uses colores hexadecimales en los vectores.', 'No uses un ícono sin texto para acciones poco conocidas: acompáñalo de un tooltip.']);
