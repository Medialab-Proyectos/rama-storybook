import type { Meta, StoryObj } from '@storybook/angular-vite';
import { fontWeights, letterSpacings, responsiveText, responsiveTextTablet, textStyles } from '@medialab-proyectos/rama/tokens';

const weights = Object.entries(fontWeights).filter(([k]) => k !== 'heavy').map(([name, value]) => ({ name, value }));

const meta: Meta = {
  title: 'Fundamentos/Tipografía',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    weight: { control: 'select', options: weights.map(w => w.name) },
    spacing: { control: 'select', options: Object.keys(letterSpacings) },
    sample: { control: 'text' },
  },
  args: { weight: 'regular', spacing: '0%', sample: 'Integridad operativa REVO' },
};
export default meta;

type Args = { weight: string; spacing: string; sample: string };

export const Escala: StoryObj<Args> = {
  parameters: { controls: { include: ['sample'] } },
  render: (args) => ({
    props: { ...args, styles: textStyles, weightValue: fontWeights[args.weight], ls: letterSpacings[args.spacing] },
    template: `
      <div class="sb-doc">
        <h2>Escala tipográfica · Inter</h2>
        <p class="sb-lead">Combina la clase de tamaño (<code>.rama-h1</code> … <code>.rama-c2</code>) con la de peso (<code>.rama-w-*</code>).</p>
        <table class="sb-table">
          <thead><tr><th style="width:200px">Estilo</th><th style="width:150px">Tamaño / interlineado</th><th>Muestra</th></tr></thead>
          <tbody>
            @for (s of styles; track s.key) {
              <tr>
                <td><b>{{ s.label }}</b><br><code>.rama-{{ s.key }}</code></td>
                <td>{{ s.size }}px / {{ s.lineHeight }}px</td>
                <td><div [class]="'rama-' + s.key" [style.font-weight]="weightValue" [style.letter-spacing.em]="ls"
                  style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:900px">{{ sample }}</div></td>
              </tr>
            }
          </tbody>
        </table>
      </div>`,
  }),
};

export const Pesos: StoryObj<Args> = {
  parameters: { controls: { include: ['sample'] } },
  render: (args) => ({
    props: { ...args, weights },
    template: `
      <div class="sb-doc">
        <h2>Pesos</h2>
        <p class="sb-lead">Variables <code>--rama-weight-*</code>.</p>
        @for (w of weights; track w.name) {
          <div style="display:flex;align-items:baseline;gap:24px;padding:12px 0;border-bottom:1px solid var(--rama-border-inset)">
            <code style="width:170px">--rama-weight-{{ w.name }}</code>
            <span style="width:40px;color:var(--rama-text-muted)">{{ w.value }}</span>
            <span class="rama-b1" [style.font-weight]="w.value">{{ sample }}</span>
          </div>
        }
      </div>`,
  }),
};

export const ResponsiveTablet: StoryObj<Args> = {
  parameters: { controls: { include: ['sample'] } },
  name: 'Responsive (tablet ≤ 1280px)',
  render: (args) => ({
    props: { ...args, rows: responsiveTextTablet },
    template: `
      <div class="sb-doc">
        <h2>Tamaños en tablet</h2>
        <p class="sb-lead">Las clases <code>.rama-*</code> cambian solas a estos tamaños en pantallas de 1280 px o menos.</p>
        <table class="sb-table">
          <thead><tr><th style="width:200px">Estilo</th><th style="width:150px">Tamaño / interlineado</th><th>Muestra</th></tr></thead>
          <tbody>
            @for (r of rows; track r.label) {
              <tr><td><b>{{ r.label }}</b></td><td>{{ r.size }}px / {{ r.lineHeight }}px</td>
                <td><span [style.font-size.px]="r.size" [style.line-height.px]="r.lineHeight">{{ sample }}</span></td></tr>
            }
          </tbody>
        </table>
      </div>`,
  }),
};

export const Responsive: StoryObj<Args> = {
  parameters: { controls: { include: ['sample'] } },
  name: 'Responsive (móvil ≤ 440px)',
  render: (args) => ({
    props: { ...args, rows: responsiveText },
    template: `
      <div class="sb-doc">
        <h2>Tamaños en móvil</h2>
        <p class="sb-lead">Las clases <code>.rama-*</code> cambian solas a estos tamaños en pantallas de 440 px o menos.</p>
        <table class="sb-table">
          <thead><tr><th style="width:200px">Estilo</th><th style="width:150px">Tamaño / interlineado</th><th>Muestra</th></tr></thead>
          <tbody>
            @for (r of rows; track r.label) {
              <tr><td><b>{{ r.label }}</b></td><td>{{ r.size }}px / {{ r.lineHeight }}px</td>
                <td><span [style.font-size.px]="r.size" [style.line-height.px]="r.lineHeight">{{ sample }}</span></td></tr>
            }
          </tbody>
        </table>
      </div>`,
  }),
};
