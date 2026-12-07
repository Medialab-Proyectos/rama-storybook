import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaButton } from '@medialab-proyectos/rama/button';
import { aliasPalettes, buildThemeMapped, mapped, okrs, palettes, themePalettes, themes, transparencyLevels, type ThemeName } from '@medialab-proyectos/rama/tokens';
import { baseTokens, brandTokens, buttonStates, contrastPairs, families, layers, paletteScope, primaryRoles, rulesNo, rulesYes } from './colores.guia';

function onColor(hex: string): string {
  const h = hex.replace('#', '').slice(0, 6);
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.197 ? '#161619' : '#ffffff';
}

const toSteps = (name: string, scale: Record<string, string>) =>
  Object.entries(scale).map(([step, hex]) => ({ step, hex, on: onColor(hex), variable: `--rama-${name}-${step}` }));

/** Escalas que redefine al menos una empresa. Las demás son comunes a todas. */
const isOwnScale = (name: string) =>
  name === 'primary' || Object.values(themes).some(t => t.overrides?.palettes?.[name]);

const aliasOf = (name: string) => Object.entries(aliasPalettes).find(([, p]) => p === name)?.[0];

const brandRamps = Object.keys(palettes).filter(isOwnScale).map(name => ({
  name, alias: aliasOf(name),
  brands: (Object.keys(themes) as ThemeName[]).map(t => ({
    label: themes[t].label,
    // Blanco y negro son comunes a todas las empresas: se muestran en su propia sección.
    steps: toSteps(name, name === 'primary' ? themes[t].primary : themePalettes(t)[name]).filter(s => /^\d+$/.test(s.step)),
  })),
}));

const commonRamps = [
  ...Object.entries(palettes).filter(([name]) => !isOwnScale(name)).map(([name, scale]) => ({ name, alias: aliasOf(name), steps: toSteps(name, scale) })),
  { name: 'neutral · blanco y negro', alias: undefined, steps: toSteps('neutral', { white: palettes['neutral']['white'], black: palettes['neutral']['black'] }) },
];

const swatches = (group: Record<string, string>, prefix: string) =>
  Object.entries(group).map(([k, hex]) => ({ name: k, hex, variable: `--rama-${prefix}-${k}` }));

const semantic = Object.entries(mapped.semantic).map(([group, roles]) => ({
  group, roles: Object.entries(roles).map(([role, hex]) => ({ role, hex, variable: `--rama-${group}-${role}` })),
}));

const meta: Meta = {
  title: 'Fundamentos/Colores',
  tags: ['!autodocs'],
  decorators: [moduleMetadata({ imports: [RamaButton] })],
  parameters: { controls: { disable: true }, layout: 'padded', docs: { toc: { title: 'En esta página', headingSelector: 'h2' } } },
};
export default meta;

/** Valor de un token de la guía ("text.primary", "semantic.primary.fill"…) en una empresa. */
function tokenHex(path: string, theme: ThemeName): string {
  return path.split('.').reduce<any>((o, k) => o[k], buildThemeMapped(theme));
}
const cssVar = (path: string) => {
  const [group, ...rest] = path.split('.');
  return `--rama-${group === 'semantic' ? '' : (group === 'background' ? 'bg' : group) + '-'}${rest.join('-')}`;
};
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(fg: string, bg: string) {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  const ratio = (hi + 0.05) / (lo + 0.05);
  const label = ratio.toFixed(1).replace('.', ',') + ':1';
  return { label, level: ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA grande' : 'No cumple', kind: ratio >= 4.5 ? 'ok' : ratio >= 3 ? 'mid' : 'bad' };
}
const pretty = (hex: string) => hex.length === 9 ? `${hex.slice(0, 7).toUpperCase()} ${Math.round(parseInt(hex.slice(7), 16) / 2.55)} %` : hex.toUpperCase();
const bothBrands = (path: string) => ({ variable: cssVar(path), rama: pretty(tokenHex(path, 'rama')), ecopetrol: pretty(tokenHex(path, 'ecopetrol')) });
const brandName = (theme: ThemeName) => (theme === 'ecopetrol' ? 'Ecopetrol' : 'Rama');

/** Datos de la guía de uso del color (Colores.mdx). */
function guideProps(theme: ThemeName) {
  const cell = (path?: string) => path ? { variable: cssVar(path), hex: pretty(tokenHex(path, theme)) } : null;
  return {
      layers, rulesYes, rulesNo, buttonStates, brand: brandName(theme),
      brandTokens: brandTokens.map(t => ({ ...t, ...bothBrands(t.path) })),
      primaryRoles: primaryRoles.map(t => ({ ...t, ...bothBrands(t.path) })),
      families: families.map(f => ({ ...f, cells: f.roles.map(cell) })),
      baseTokens: baseTokens.map(g => ({ ...g, items: g.items.map(t => ({ ...t, ...cell(t.path)! })) })),
      okr: swatches(okrs, 'okr').filter(o => !o.name.startsWith('alert-')),
      pairs: contrastPairs.map(p => ({
        ...p, fgVar: cssVar(p.fg), bgVar: cssVar(p.bg),
        rama: contrast(tokenHex(p.fg, 'rama'), tokenHex(p.bg, 'rama')),
        ecopetrol: contrast(tokenHex(p.fg, 'ecopetrol'), tokenHex(p.bg, 'ecopetrol')),
      })),
  };
}
const guide = (template: string): StoryObj['render'] => (_args, { globals }) => ({
  props: guideProps((globals['theme'] ?? 'rama') as ThemeName),
  template: `<div class="sb-guide">${template}</div>`,
});

/** Cómo está organizado */
export const GuiaCapas: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-layers">
          @for (l of layers; track l.title) {
            <div class="sb-layer" [class.is-main]="l.main"><h3>{{ l.title }}</h3><div class="sb-layer-sub">{{ l.subtitle }}</div>
              <p>{{ l.text }}</p><p><b>{{ l.rule }}</b></p><small>{{ l.example }}</small></div>
          }
        </div>`),
};

/** Dos marcas, un mismo sistema */
export const GuiaMarcas: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-scroll" tabindex="0" role="region" aria-label="Tokens que cambian por marca"><table class="sb-table">
          <thead><tr><th>Token (Figma)</th><th>Código</th><th>Rama</th><th>Ecopetrol</th><th>Qué cambia</th></tr></thead>
          <tbody>@for (t of brandTokens; track t.path) {
            <tr><td><b>{{ t.figma }}</b></td><td><code>{{ t.variable }}</code></td>
              <td><span class="sb-chip"><i [style.background]="t.rama"></i>{{ t.rama }}</span></td>
              <td><span class="sb-chip"><i [style.background]="t.ecopetrol"></i>{{ t.ecopetrol }}</span></td><td>{{ t.use }}</td></tr>
          }</tbody></table></div>`),
};

/** Primary: Principal y Principal 2 */
export const GuiaPrimary: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-swatches">
          @for (t of primaryRoles; track t.path) {
            <div class="sb-role"><div class="sb-role-pair"><i [style.background]="t.rama"></i><i [style.background]="t.ecopetrol"></i></div>
              <b>{{ t.title }}</b><span class="sb-muted">{{ t.figma }}</span><code>var({{ t.variable }})</code>
              <span>Rama {{ t.rama }} · Ecopetrol {{ t.ecopetrol }}</span><span class="sb-muted">{{ t.use }}</span></div>
          }
        </div>`),
};

/** Familias semánticas */
export const GuiaFamilias: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-scroll" tabindex="0" role="region" aria-label="Familias semánticas"><table class="sb-table">
          <thead><tr><th>Familia y uso</th><th>Surface</th><th>Fill</th><th>On fill</th><th>Texto</th><th>Borde</th><th>Borde énfasis</th></tr></thead>
          <tbody>@for (f of families; track f.name) {
            <tr><td><b>{{ f.name }}</b><br><span class="sb-muted">{{ f.use }}</span></td>
              @for (c of f.cells; track $index) { <td>@if (c) { <span class="sb-stack"><i [style.background]="'var(' + c.variable + ')'"></i><span>{{ c.hex }}</span><code>{{ c.variable }}</code></span> } @else { — }</td> }</tr>
          }</tbody></table></div>
        <p class="sb-muted">Error usa Border/Semantic/Error Emphasis como borde de énfasis (en código: --rama-border-error-emphasis).</p>`),
};

/** Texto, fondo y borde base */
export const GuiaBase: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-scroll" tabindex="0" role="region" aria-label="Tokens base"><table class="sb-table">
          <thead><tr><th>Token (Figma)</th><th>Código</th><th>Valor</th><th>Cuándo usarlo</th></tr></thead>
          @for (g of baseTokens; track g.title) {
            <tbody><tr class="sb-group"><th colspan="4" scope="rowgroup">{{ g.title }}</th></tr>
              @for (t of g.items; track t.path) {
                <tr><td><b>{{ t.figma }}</b></td><td><code>{{ t.variable }}</code></td>
                  <td><span class="sb-chip"><i [style.background]="'var(' + t.variable + ')'"></i>{{ t.hex }}</span></td><td>{{ t.use }}</td></tr>
              }</tbody>
          }</table></div>`),
};

/** OKRS y transparencias */
export const GuiaOkrs: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-swatches sb-swatches-sm">
          @for (o of okr; track o.name) {
            <div class="sb-swatch"><div class="sb-swatch-color" [style.background]="o.hex"></div>
              <div class="sb-swatch-meta"><div><b>{{ o.name }}</b></div><div><code>{{ o.variable }}</code></div><div>{{ o.hex }}</div></div></div>
          }
        </div>`),
};

/** Color por estado: el botón */
export const GuiaBoton: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-scroll" tabindex="0" role="region" aria-label="Color del botón por estado"><table class="sb-table">
          <thead><tr><th>Tipo y estado</th><th>Ejemplo</th><th>Fondo</th><th>Borde</th><th>Texto</th></tr></thead>
          <tbody>@for (b of buttonStates; track b.variant + b.state) {
            <tr><td><b>{{ b.variantLabel }}</b><br><span class="sb-muted">{{ b.state }}</span></td>
              <td><rama-button [variant]="b.variant" [class]="b.host" [disabled]="b.state === 'Disabled'" leadIcon="info-circle" trailIcon="chevron-down">Click to action</rama-button></td>
              <td>{{ b.bg }}</td><td>{{ b.border }}</td><td>{{ b.text }}</td></tr>
          }</tbody></table></div>`),
};

/** Contraste (WCAG) */
export const GuiaContraste: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-scroll" tabindex="0" role="region" aria-label="Contraste por marca"><table class="sb-table">
          <thead><tr><th>Texto sobre fondo</th><th>Rama</th><th>Ecopetrol</th><th>Uso</th></tr></thead>
          <tbody>@for (p of pairs; track p.fg + p.bg) {
            <tr><td><span class="sb-aa" aria-hidden="true" [style.color]="'var(' + p.fgVar + ')'" [style.background]="'var(' + p.bgVar + ')'">Aa</span>
                <span class="sb-pair"><b>{{ p.fgName }}</b><span class="sb-muted">sobre {{ p.bgName }}</span></span></td>
              <td>{{ p.rama.label }} <span class="sb-level" [attr.data-kind]="p.rama.kind">{{ p.rama.level }}</span></td>
              <td>{{ p.ecopetrol.label }} <span class="sb-level" [attr.data-kind]="p.ecopetrol.kind">{{ p.ecopetrol.level }}</span></td><td>{{ p.use }}</td></tr>
          }</tbody></table></div>`),
};

/** Reglas de uso */
export const GuiaReglas: StoryObj = {
  tags: ['!dev'],
  render: guide(`
        <div class="sb-rules">
          <div class="is-yes"><h3>Sí</h3><ul>@for (r of rulesYes; track r) { <li>{{ r }}</li> }</ul></div>
          <div class="is-no"><h3>No</h3><ul>@for (r of rulesNo; track r) { <li>{{ r }}</li> }</ul></div>
        </div>`),
};

export const Paletas: StoryObj = {
  name: 'Paletas por empresa',
  render: () => ({
    props: { brandRamps, commonRamps, paletteScope },
    template: `
      <div class="sb-doc sb-guide">
        <h2>Qué paletas aplican a cada empresa</h2>
        <p class="sb-lead">Hay paletas <b>comunes</b>, con el mismo valor en todas las empresas, y paletas <b>propias</b>, que cada empresa define en su modo de la colección Brand. El nombre del token es siempre el mismo; lo que cambia es el valor. Hoy hay dos empresas: <b>Rama (Pensemos)</b>, que es la base, y <b>Ecopetrol</b>.</p>
        <div class="sb-scroll" tabindex="0" role="region" aria-label="Alcance de cada paleta"><table class="sb-table">
          <thead><tr><th>Paleta</th><th>Código</th><th>Rama (Pensemos)</th><th>Ecopetrol</th><th>Alcance</th><th>Para qué</th></tr></thead>
          <tbody>@for (p of paletteScope; track p.name) {
            <tr><td><b>{{ p.name }}</b></td><td><code>{{ p.code }}</code></td><td>{{ p.common ? 'Mismo valor' : p.rama }}</td><td>{{ p.common ? 'Mismo valor' : p.ecopetrol }}</td>
              <td><span class="sb-level" [attr.data-kind]="p.common ? 'ok' : 'info'">{{ p.common ? 'Todas las empresas' : 'Propia de cada empresa' }}</span></td><td>{{ p.use }}</td></tr>
          }</tbody></table></div>
        <p class="sb-lead">Una empresa nueva hereda las comunes sin hacer nada y define solo las propias. En código, la escala que no defina toma el valor de Rama.</p>

        <h2>Comunes a todas las empresas</h2>
        <p class="sb-lead">No cambian con el tema. Las transparencias y la paleta OKRS también son comunes; están en sus propias historias.</p>
        @for (r of commonRamps; track r.name) {
          <h3>{{ r.name }} @if (r.alias) { <code>alias: {{ r.alias }}</code> }</h3>
          <div class="sb-ramp">@for (s of r.steps; track s.step) {
            <div class="sb-ramp-step" [style.background]="s.hex" [style.color]="s.on" [title]="s.variable"><b>{{ s.step }}</b><span>{{ s.hex }}</span></div> }</div>
        }

        <h2>Propias de cada empresa</h2>
        <p class="sb-lead">Mismo token, valor distinto por empresa.</p>
        @for (r of brandRamps; track r.name) {
          <h3>{{ r.name }} @if (r.alias) { <code>alias: {{ r.alias }}</code> }</h3>
          @for (b of r.brands; track b.label) {
            <div class="sb-muted">{{ b.label }}</div>
            <div class="sb-ramp">@for (s of b.steps; track s.step) {
              <div class="sb-ramp-step" [style.background]="s.hex" [style.color]="s.on" [title]="s.variable"><b>{{ s.step }}</b><span>{{ s.hex }}</span></div> }</div>
          }
        }
      </div>`,
  }),
};

export const Semanticos: StoryObj = {
  name: 'Semánticos (Mapped)',
  render: () => ({
    props: { text: swatches(mapped.text, 'text'), bg: swatches(mapped.background, 'bg'), border: swatches(mapped.border, 'border'), semantic },
    template: `
      <div class="sb-doc">
        <h2>Texto</h2>
        <p class="sb-lead">Colección <b>Mapped</b>: los componentes usan estos tokens, nunca los hex directos.</p>
        <div class="sb-swatches">
          @for (s of text; track s.name) {
            <div class="sb-swatch"><div class="sb-swatch-color sb-checker"><div style="height:100%" [style.background]="s.hex"></div></div>
              <div class="sb-swatch-meta"><div><b>{{ s.name }}</b></div><div><code>{{ s.variable }}</code></div><div>{{ s.hex }}</div></div></div>
          }
        </div>
        <h2>Fondos</h2>
        <div class="sb-swatches">
          @for (s of bg; track s.name) {
            <div class="sb-swatch"><div class="sb-swatch-color" [style.background]="s.hex"></div>
              <div class="sb-swatch-meta"><div><b>{{ s.name }}</b></div><div><code>{{ s.variable }}</code></div><div>{{ s.hex }}</div></div></div>
          }
        </div>
        <h2>Estados (surface · fill · on fill)</h2>
        <p class="sb-lead">Surface es el fondo suave de alertas y badges; fill es el color de relleno o acento; on fill es el texto sobre surface.</p>
        @for (g of semantic; track g.group) {
          <h2 style="font-size:15px;margin-top:16px">{{ g.group }}</h2>
          <div class="sb-swatches">
            @for (r of g.roles; track r.role) {
              <div class="sb-swatch"><div class="sb-swatch-color" [style.background]="r.hex"></div>
                <div class="sb-swatch-meta"><div><b>{{ r.role }}</b></div><div><code>{{ r.variable }}</code></div><div>{{ r.hex }}</div></div></div>
            }
          </div>
        }
        <h2>Bordes</h2>
        <div class="sb-swatches">
          @for (s of border; track s.name) {
            <div class="sb-swatch"><div class="sb-swatch-color" style="background:#fff" [style.box-shadow]="'inset 0 0 0 3px ' + s.hex"></div>
              <div class="sb-swatch-meta"><div><b>{{ s.name }}</b></div><div><code>{{ s.variable }}</code></div><div>{{ s.hex }}</div></div></div>
          }
        </div>
      </div>`,
  }),
};

export const Transparencias: StoryObj = {
  render: () => ({
    props: { levels: transparencyLevels },
    template: `
      <div class="sb-doc">
        <h2>Transparencias</h2>
        <p class="sb-lead">Negro base (#161619) y blanco en opacidades de 5 a 90 %. Se usan en overlays (scrim de modales) y textos de contraste.</p>
        <div class="sb-ramp sb-checker">
          @for (l of levels; track l) {
            <div class="sb-ramp-step" [style.background]="'var(--rama-black-' + l + ')'" [style.color]="l >= 50 ? '#fff' : '#161619'"><b>{{ l }}%</b><span>--rama-black-{{ l }}</span></div>
          }
        </div>
        <div class="sb-ramp" style="background:#161619">
          @for (l of levels; track l) {
            <div class="sb-ramp-step" [style.background]="'var(--rama-white-' + l + ')'" [style.color]="l >= 50 ? '#161619' : '#fff'"><b>{{ l }}%</b><span>--rama-white-{{ l }}</span></div>
          }
        </div>
      </div>`,
  }),
};

export const Okrs: StoryObj = {
  name: 'OKRS',
  render: () => ({
    props: { okr: swatches(okrs, 'okr') },
    template: `
      <div class="sb-doc">
        <h2>Paleta OKRS</h2>
        <p class="sb-lead">Es una paleta independiente: se usa en los <b>OKRS de la visión empresarial</b>, para identificar sus categorías. No hace parte de las paletas de marca, de apoyo ni de las familias semánticas, y no comunica estados. Es común a todas las empresas.</p>
        <div class="sb-swatches">
          @for (s of okr; track s.name) {
            <div class="sb-swatch"><div class="sb-swatch-color" [style.background]="s.hex"></div>
              <div class="sb-swatch-meta"><div><b>{{ s.name }}</b></div><div><code>{{ s.variable }}</code></div><div>{{ s.hex }}</div></div></div>
          }
        </div>
      </div>`,
  }),
};
