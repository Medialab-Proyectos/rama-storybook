import { create } from 'storybook/theming';
import { fontFamily, mapped, palettes, radius } from '../projects/rama/tokens/tokens' // el panel de Storybook no usa el alias;

const text = mapped.text, bg = mapped.background, border = mapped.border, primary = palettes['primary'];

/** Interfaz de Storybook con la marca Rama: colores y tipografía salen de tokens.ts. Solo hay versión clara. */
export const ramaTheme = create({
  base: 'light',
  brandTitle: 'Pensemos · Rama, sistema de diseño',
  brandImage: './brand/pensemos.png', // servido desde /public; ruta relativa: en GitHub Pages el sitio vive en una subcarpeta
  brandUrl: './',
  brandTarget: '_self',

  fontBase: `'${fontFamily}', system-ui, sans-serif`,
  fontCode: 'ui-monospace, Consolas, monospace',

  colorPrimary: primary['400'],
  // Selección y enlaces: Primary/800, porque Principal y Principal 2 no llegan a 4,5:1 con texto blanco.
  colorSecondary: primary['800'],
  appBg: bg.subtle,
  appContentBg: bg['default-white'],
  appPreviewBg: bg['default-white'],
  appHoverBg: mapped.semantic['primary']['selected'],
  appBorderColor: border.inset,
  appBorderRadius: radius['small'],

  textColor: text['default-black'],
  textMutedColor: text.muted,
  textInverseColor: text['default-white'],

  barBg: bg['default-white'],
  barTextColor: text.muted,
  barHoverColor: primary['800'],
  barSelectedColor: primary['800'],

  inputBg: bg['default-white'],
  inputBorder: border.inset,
  inputTextColor: text['default-black'],
  inputBorderRadius: radius['small'],
  buttonBg: bg['default-white'],
  buttonBorder: border.inset,
  booleanBg: bg.inset,
  booleanSelectedBg: bg['default-white'],
});
