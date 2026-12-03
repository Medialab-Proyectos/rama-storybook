// Contenido de la guía de color: Figma "Rama" 1.1 Colores › 1 · Guía de uso del color (59985:3304).
// Solo textos y rutas de token; los valores se calculan desde tokens.ts.

export const layers = [
  { title: '1 · Brand', subtitle: 'Los valores', main: false, text: 'Colores en hexadecimal con dos modos: Rama y Ecopetrol. Aquí vive la diferencia entre marcas.', rule: 'No se aplica directamente.', example: 'Colors/Primary/400 - Principal = #04B5EB (Rama) · #004236 (Ecopetrol)' },
  { title: '2 · Alias', subtitle: 'Las paletas', main: false, text: 'Escalas con nombre de 50 a 900: Primary, Neutral y las de apoyo (Information, Success, Caution, Warning, Error, Purple, Pink, Grey). Apuntan a Brand.', rule: 'No se aplica directamente.', example: 'Primary/400 - Principal → Brand · var(--rama-primary-400)' },
  { title: '3 · Mapped', subtitle: 'El uso', main: true, text: '73 tokens por función: Text, Background, Border, familias semánticas y OKRS. Cada uno tiene descripción y su nombre en código.', rule: 'Es lo único que se aplica en componentes y pantallas.', example: 'Text/Semantic/Primary → Primary/400 · var(--rama-text-primary)' },
];

export const brandTokens = [
  { path: 'semantic.primary.fill', figma: 'Background/Semantic/Primary/Fill', use: 'Relleno de marca Primary/300: azul claro en Rama, verde medio en Ecopetrol.' },
  { path: 'semantic.primary.fill-2', figma: 'Background/Semantic/Primary/Fill 2', use: 'Principal 2 (Primary/550): azul intenso en Rama, verde oscuro en Ecopetrol.' },
  { path: 'text.primary', figma: 'Text/Semantic/Primary', use: 'Principal (Primary/400): texto y borde de marca.' },
  { path: 'semantic.primary.surface', figma: 'Background/Semantic/Primary/Surface', use: 'Fondo suave de marca.' },
  { path: 'semantic.primary.on-fill', figma: 'Background/Semantic/Primary/On fill', use: 'Tono oscuro de marca (Pressed). En Ecopetrol es casi negro.' },
  { path: 'border.default', figma: 'Border/Base/Default', use: 'Gris frío en Rama, gris cálido en Ecopetrol.' },
  { path: 'background.disabled', figma: 'Background/Base/Disabled', use: 'Neutral/200: fondo deshabilitado, frío o cálido según la marca.' },
  { path: 'semantic.information.fill', figma: 'Background/Semantic/Information/Fill', use: 'Azul de apoyo propio de cada marca.' },
  { path: 'semantic.warning.fill', figma: 'Background/Semantic/Warning/Fill', use: 'Naranja de apoyo propio de cada marca.' },
  { path: 'semantic.caution.surface', figma: 'Background/Semantic/Caution/Surface', use: 'Amarillo de apoyo propio de cada marca.' },
];

export const primaryRoles = [
  { path: 'semantic.primary.selected', title: 'Selected', figma: 'Background/Semantic/Primary/Selected', use: 'Ítem activo, Ghost en hover, arrastre.' },
  { path: 'semantic.primary.surface', title: 'Surface', figma: 'Background/Semantic/Primary/Surface', use: 'Hover de check/radio, Entradas rápidas.' },
  { path: 'semantic.primary.fill', title: 'Fill', figma: 'Background/Semantic/Primary/Fill', use: 'Botón tono secondary, check/radio marcados.' },
  { path: 'semantic.primary.fill-2', title: 'Fill 2 · Principal 2', figma: 'Background/Semantic/Primary/Fill 2', use: 'Botón tono primary (por defecto).' },
  { path: 'semantic.primary.on-fill', title: 'On fill', figma: 'Background/Semantic/Primary/On fill', use: 'Pressed de los botones.' },
  { path: 'text.primary', title: 'Texto Principal', figma: 'Text/Semantic/Primary', use: 'Enlaces, tabs, botón secondary.' },
  { path: 'text.primary-2', title: 'Texto Principal 2', figma: 'Text/Semantic/Primary -2', use: 'Outlined y Ghost tono primary, carga.' },
  { path: 'border.primary-2', title: 'Borde Principal 2', figma: 'Border/Semantic/Primary 2', use: 'Botón tono primary, zona de carga.' },
];

const family = (key: string, name: string, use: string, border = key) => ({
  name, use,
  roles: [`semantic.${key}.surface`, `semantic.${key}.fill`, `semantic.${key}.on-fill`, `text.${key}`, `border.${border}`, `border.${border}-emphasis`] as (string | undefined)[],
});
export const families = [
  family('primary', 'Primary', 'Marca: acción principal, selección y foco.'),
  family('information', 'Information', 'Avisos informativos y ayudas.', 'info'),
  family('success', 'Success', 'Confirmaciones y estados completados.'),
  family('caution', 'Caution', 'Precaución: requiere atención sin ser un error.'),
  family('warning', 'Warning', 'Advertencia: estado en riesgo o vencido.'),
  family('error', 'Error', 'Errores, validación de campos y acciones destructivas.'),
  { name: 'Neutro', use: 'Elementos sin estado y deshabilitados.', roles: ['semantic.neutro.surface', 'semantic.neutro.fill', 'semantic.neutro.on-fill', undefined, undefined, undefined] },
];

export const baseTokens = [
  { title: 'Texto', items: [
    { path: 'text.default-black', figma: 'Text/Base/Default Black', use: 'Texto principal: títulos, contenido y valores sobre fondos claros.' },
    { path: 'text.default-white', figma: 'Text/Base/Default White', use: 'Texto e íconos sobre fondos oscuros o sobre un Fill (p. ej. botón primario).' },
    { path: 'text.complementary', figma: 'Text/Base/Complementary', use: 'Texto secundario que acompaña al principal: subtítulos y metadatos. También borde del Tooltip.' },
    { path: 'text.muted', figma: 'Text/Base/Muted', use: 'Etiquetas, textos de ayuda, encabezados de tabla, texto del Tooltip y elementos pendientes.' },
    { path: 'text.subtle', figma: 'Text/Base/Subtle', use: 'Placeholder, texto de menor jerarquía e íconos inactivos; texto de botones deshabilitados.' },
    { path: 'text.disabled', figma: 'Text/Base/Disabled', use: 'Texto de campos y controles deshabilitados.' },
    { path: 'text.contrast-black', figma: 'Text/Base/Contrast Black', use: 'Negro al 40 %: texto o íconos de bajo énfasis sobre fondos claros de color.' },
    { path: 'text.contrast-white', figma: 'Text/Base/Contrast White', use: 'Blanco al 40 %: texto o íconos de bajo énfasis sobre fondos oscuros.' },
    { path: 'text.support', figma: 'Text/Semantic/Support', use: 'Texto de apoyo en gris oscuro, un poco más suave que Default Black.' },
  ] },
  { title: 'Fondo', items: [
    { path: 'background.default-white', figma: 'Background/Base/Default White', use: 'Superficie principal: páginas, tarjetas, modales e inputs.' },
    { path: 'background.default-black', figma: 'Background/Base/Default Black', use: 'Fondo negro para superficies oscuras.' },
    { path: 'background.subtle', figma: 'Background/Base/Subtle', use: 'Fondo suave: secciones, cabeceras de tabla y checkbox deshabilitado.' },
    { path: 'background.inset', figma: 'Background/Base/Inset', use: 'Zona hundida o hover suave: hover de tabs, filas y opciones; áreas de solo lectura.' },
    { path: 'background.disabled', figma: 'Background/Base/Disabled', use: 'Fondo de campos, tarjetas y zonas de carga deshabilitadas.' },
    { path: 'background.inverse', figma: 'Background/Base/Inverse', use: 'Fondo oscuro invertido para barras o bloques oscuros.' },
    { path: 'background.muted', figma: 'Background/Base/Muted', use: 'Fondo casi negro para superficies oscuras.' },
  ] },
  { title: 'Borde', items: [
    { path: 'border.default', figma: 'Border/Base/Default', use: 'Borde por defecto: tarjetas, tablas, divisores y barra de desplazamiento.' },
    { path: 'border.inset', figma: 'Border/Base/Inset', use: 'Borde de inputs, button group y zonas hundidas.' },
    { path: 'border.disabled', figma: 'Border/Base/Disabled', use: 'Borde de controles deshabilitados.' },
    { path: 'border.muted', figma: 'Border/Base/Muted', use: 'Borde oscuro para superficies oscuras.' },
  ] },
];

const FILL2 = 'Background/Semantic/Primary/Fill 2', HOVER = FILL2 + ' + Colors/Transparencies/White/20', ONFILL = 'Background/Semantic/Primary/On fill';
const WHITE = 'Text/Base/Default White', TXT2 = 'Text/Semantic/Primary -2', SUBTLE = 'Text/Base/Subtle', BR2 = 'Border/Semantic/Primary 2', BGW = 'Background/Base/Default White';
const st = (variant: string, state: string, bg: string, border: string, text: string) => ({
  variant, state, bg, border, text, variantLabel: variant[0].toUpperCase() + variant.slice(1),
  host: ({ Hover: 'is-hover', Pressed: 'is-pressed', Focus: 'is-focus' } as Record<string, string>)[state] ?? '',
});
export const buttonStates = [
  st('filled', 'Default', FILL2, BR2, WHITE), st('filled', 'Hover', HOVER, '—', WHITE), st('filled', 'Pressed', ONFILL, '—', WHITE),
  st('filled', 'Focus', FILL2, '—', WHITE), st('filled', 'Disabled', 'Background/Semantic/Neutro/On fill', '—', SUBTLE),
  st('outlined', 'Default', '—', BR2, TXT2), st('outlined', 'Hover', HOVER, 'Border/Semantic/Primary', WHITE), st('outlined', 'Pressed', '—', 'Border/Semantic/Primary Emphasis', ONFILL),
  st('outlined', 'Focus', BGW, BR2, TXT2), st('outlined', 'Disabled', '—', SUBTLE, SUBTLE),
  st('ghost', 'Default', '—', '—', TXT2), st('ghost', 'Hover', 'Background/Semantic/Primary/Selected', '—', TXT2), st('ghost', 'Pressed', '—', '—', ONFILL),
  st('ghost', 'Focus', BGW, '—', TXT2), st('ghost', 'Disabled', '—', '—', SUBTLE),
];

const pair = (fg: string, fgName: string, bg: string, bgName: string, use: string) => ({ fg, fgName, bg, bgName, use });
const W = 'text.default-white', BW = 'background.default-white';
export const contrastPairs = [
  pair(W, WHITE, 'semantic.primary.fill-2', FILL2, 'Botón tono primary'),
  pair(W, WHITE, 'semantic.primary.fill', 'Background/Semantic/Primary/Fill', 'Botón tono secondary'),
  pair(W, WHITE, 'semantic.primary.on-fill', ONFILL, 'Botón en Pressed'),
  pair('text.primary-2', TXT2, BW, BGW, 'Outlined y Ghost tono primary'),
  pair('text.primary', 'Text/Semantic/Primary', BW, BGW, 'Enlaces, tabs, botón secondary'),
  pair('text.default-black', 'Text/Base/Default Black', BW, BGW, 'Texto principal'),
  pair('text.muted', 'Text/Base/Muted', BW, BGW, 'Etiquetas y textos de ayuda'),
  pair('text.subtle', SUBTLE, BW, BGW, 'Placeholder (no para texto esencial)'),
  pair('text.information', 'Text/Semantic/Information', 'semantic.information.surface', 'Background/Semantic/Information/Surface', 'Alertas informativas'),
  pair('text.success', 'Text/Semantic/Success', 'semantic.success.surface', 'Background/Semantic/Success/Surface', 'Alertas de éxito'),
  pair('text.error', 'Text/Semantic/Error', 'semantic.error.surface', 'Background/Semantic/Error/Surface', 'Alertas de error'),
  pair('text.caution', 'Text/Semantic/Caution', 'semantic.caution.surface', 'Background/Semantic/Caution/Surface', 'Badges de precaución'),
];

export const rulesYes = [
  'Usa solo tokens Mapped en componentes y pantallas.',
  'Sobre un Fill usa texto Default White; sobre un Surface, el Texto de su familia.',
  'Reserva Principal 2 (Fill 2) para la acción principal: una acción primaria por zona.',
  'Usa Disabled (fondo, texto y borde) para todo lo deshabilitado.',
  'Revisa el contraste en los dos modos, Rama y Ecopetrol.',
  'Busca en Dev Mode el nombre en código de cada variable (var(--rama-…)).',
];
export const rulesNo = [
  'No uses hexadecimales sueltos ni variables de otras librerías.',
  'No apliques las paletas Alias o Brand directamente.',
  'No uses colores semánticos (Error, Success…) como decoración.',
  'No uses la paleta OKRS fuera de los OKRS de la visión empresarial.',
  'No uses Subtle para texto que el usuario debe leer: no cumple contraste.',
  'No cambies de marca editando colores: cambia el modo Brand.',
];

/** Alcance de cada paleta según los modos de la colección Brand de Figma (Rama · Ecopetrol). */
export const paletteScope = [
  { name: 'Red', code: '--rama-red-*', common: true, rama: '', ecopetrol: '', use: 'Familia Error.' },
  { name: 'Green', code: '--rama-green-*', common: true, rama: '', ecopetrol: '', use: 'Familia Success.' },
  { name: 'Purple', code: '--rama-purple-*', common: true, rama: '', ecopetrol: '', use: 'Paleta de apoyo.' },
  { name: 'Pink', code: '--rama-pink-*', common: true, rama: '', ecopetrol: '', use: 'Paleta de apoyo.' },
  { name: 'Grey', code: '--rama-grey-*', common: true, rama: '', ecopetrol: '', use: 'Paleta de apoyo.' },
  { name: 'Blanco y negro', code: '--rama-neutral-white · --rama-neutral-black', common: true, rama: '', ecopetrol: '', use: 'Texto principal y superficies.' },
  { name: 'Grises base de texto, fondo y borde', code: '--rama-text-muted, --rama-bg-subtle, --rama-border-inset…', common: true, rama: '', ecopetrol: '', use: 'Estructura de pantalla. Excepción: border-default, border-disabled y bg-disabled salen de Neutral y sí cambian.' },
  { name: 'Transparencias', code: '--rama-black-* · --rama-white-*', common: true, rama: '', ecopetrol: '', use: 'Velos y capas.' },
  { name: 'OKRS', code: '--rama-okr-*', common: true, rama: '', ecopetrol: '', use: 'Paleta independiente: solo para los OKRS de la visión empresarial.' },
  { name: 'Primary', code: '--rama-primary-*', common: false, rama: 'Azul', ecopetrol: 'Verde', use: 'Marca: acción, selección y foco.' },
  { name: 'Neutral (50 a 900)', code: '--rama-neutral-50 … 900', common: false, rama: 'Gris frío', ecopetrol: 'Gris cálido', use: 'Bordes y fondos deshabilitados.' },
  { name: 'Blue', code: '--rama-blue-*', common: false, rama: 'Azul claro', ecopetrol: 'Azul marino', use: 'Familia Information y Primary/Selected.' },
  { name: 'Yellow', code: '--rama-yellow-*', common: false, rama: 'Amarillo Rama', ecopetrol: 'Amarillo Ecopetrol', use: 'Familia Caution.' },
  { name: 'Orange', code: '--rama-orange-*', common: false, rama: 'Ámbar', ecopetrol: 'Naranja', use: 'Familia Warning.' },
];
