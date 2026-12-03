import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaButton } from '../../lib/button/button.component';
import { figma, pick, stateClass, lower } from '../figma';

const variants = ['filled', 'outlined', 'ghost'];
const tones = ['primary', 'secondary'];
const sizes = ['xs', 'small', 'medium', 'large', 'xl'];
const states = [
  { label: 'Default', cls: '', disabled: false },
  { label: 'Hover', cls: 'is-hover', disabled: false },
  { label: 'Pressed', cls: 'is-pressed', disabled: false },
  { label: 'Focus', cls: 'is-focus', disabled: false },
  { label: 'Disabled', cls: '', disabled: true },
];

type Args = RamaButton & { label: string };

const meta: Meta<Args> = {
  title: 'Átomos/Button',
  component: RamaButton,
  decorators: [moduleMetadata({ imports: [RamaButton] })],
  parameters: { layout: 'padded' },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    tone: { control: 'inline-radio', options: tones, description: 'Figma «Focus»: primary = Principal 2 (550); secondary = relleno Primary/300.' },
    size: { control: 'inline-radio', options: sizes },
    leadIcon: { control: 'select', options: [undefined, 'info-circle', 'dot', 'plus', 'download', 'search'] },
    trailIcon: { control: 'select', options: [undefined, 'arrow-down', 'dot', 'chevron-right'] },
  },
  args: { label: 'Click to action', variant: 'filled', tone: 'primary', size: 'medium', disabled: false, leadIcon: 'info-circle', trailIcon: 'arrow-down' },
};
export default meta;

export const Playground = figma({
  'Type': ['Filled', 'Outlined', 'Ghost'], 'State': ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'], 'Size': pick('Medium', 'XS', 'Small', 'Medium', 'Large', 'XL'), 'Focus': ['Primary', 'Secondary'],
  'Show Text': true, 'Text': 'Click to action',
  'Show Lead Icon': true, 'Lead Type': ['Icon', 'Dot'], 'Lead Icon': pick('info-circle', 'info-circle', 'plus', 'download', 'search', 'eye', 'trash'),
  'Show Trail Icon': true, 'Trail Type': ['Icon', 'Dot'], 'Trail Icon': pick('arrow-down', 'arrow-down', 'chevron-right', 'plus', 'download', 'search', 'eye'),
}, p => ({
  props: {
    variant: lower(p['Type']), cls: stateClass(p['State']), disabled: p['State'] === 'Disabled', size: lower(p['Size']), tone: lower(p['Focus']), text: p['Text'], iconOnly: !p['Show Text'],
    lead: p['Show Lead Icon'] ? (p['Lead Type'] === 'Dot' ? 'dot' : p['Lead Icon']) : undefined, trail: p['Show Trail Icon'] ? (p['Trail Type'] === 'Dot' ? 'dot' : p['Trail Icon']) : undefined,
  },
  template: `<rama-button [class]="cls" [variant]="variant" [tone]="tone" [size]="size" [disabled]="disabled" [leadIcon]="lead" [trailIcon]="trail" [iconOnly]="iconOnly" [ariaLabel]="iconOnly ? text : undefined">@if (!iconOnly) { {{ text }} }</rama-button>`,
}));

export const Estados: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Tipos × estados',
  render: (args) => ({
    props: { ...args, variants, states, tones },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Hover, Pressed y Focus salen solos con el mouse y el teclado; aquí se muestran fijos.</p>
        @for (t of tones; track t) {
        <h3 style="margin:16px 0 8px">tone = {{ t }}</h3>
        <table class="sb-table" style="width:auto">
          <thead><tr><th></th>@for (s of states; track s.label) { <th>{{ s.label }}</th> }</tr></thead>
          <tbody>
            @for (v of variants; track v) {
              <tr><td><b>{{ v }}</b></td>
                @for (s of states; track s.label) {
                  <td><rama-button [class]="s.cls" [variant]="v" [tone]="t" [size]="size" [disabled]="s.disabled" leadIcon="info-circle" trailIcon="arrow-down">{{ label }}</rama-button></td>
                }
              </tr>
            }
          </tbody>
        </table>
        }
      </div>`,
  }),
};

export const Tamanos: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Tamaños',
  render: (args) => ({
    props: { ...args, sizes, heights: { xs: 36, small: 40, medium: 44, large: 48, xl: 56 } as Record<string, number> },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Medium es el tamaño por defecto; XS y Small van en tablas y filtros.</p>
        <div style="display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap">
          @for (s of sizes; track s) {
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
              <rama-button [variant]="variant" [size]="s" leadIcon="info-circle" trailIcon="arrow-down">{{ label }}</rama-button>
              <code>{{ s }} · {{ heights[s] }}px</code>
            </div>
          }
        </div>
      </div>`,
  }),
};

export const Iconos: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Ícono, punto e ícono solo',
  render: (args) => ({
    props: { ...args, variants },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:16px">
        @for (v of variants; track v) {
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
            <rama-button [variant]="v" leadIcon="info-circle">Lead icon</rama-button>
            <rama-button [variant]="v" trailIcon="arrow-down">Trail icon</rama-button>
            <rama-button [variant]="v" leadIcon="dot">Lead dot</rama-button>
            <rama-button [variant]="v" trailIcon="dot">Trail dot</rama-button>
            <rama-button [variant]="v">Solo texto</rama-button>
            <rama-button [variant]="v" leadIcon="info-circle" [iconOnly]="true" ariaLabel="Información" />
          </div>
        }
      </div>`,
  }),
};
