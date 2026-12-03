import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaCard } from '../../lib/card/card.component';
import { RamaButton } from '../../lib/button/button.component';
import { figma } from '../figma';

const slot = `<div style="height:124px;border:var(--rama-border-width-thin) dashed var(--rama-border-info);background:var(--rama-information-surface);border-radius:var(--rama-radius-small)"></div>`;
const actions = (disabled = false) => `
  <rama-button card-actions variant="outlined" size="xs" trailIcon="add" [disabled]="${disabled}">Agregar</rama-button>
  <rama-button card-actions variant="ghost" size="xs" [iconOnly]="true" leadIcon="add" ariaLabel="Agregar elemento" [disabled]="${disabled}" />`;

const meta: Meta<RamaCard> = {
  title: 'Moléculas/Card',
  component: RamaCard,
  decorators: [moduleMetadata({ imports: [RamaCard, RamaButton] })],
  parameters: { layout: 'padded' },
  argTypes: { size: { control: 'inline-radio', options: ['small', 'large'] } },
  args: { cardTitle: 'Rondas por realizar', info: 'Turno A8 06-14', size: 'small', interactive: false, disabled: false },
};
export default meta;

export const Playground = figma({ 'Size': ['1', '2', '3', '4', '5'], 'Top': true, 'Show text': true, 'Button': true, 'Icon': true }, p => ({
  props: { w: [555, 848, 1141, 1435, 1728][Number(p['Size']) - 1], size: Number(p['Size']) > 2 ? 'large' : 'small', title: p['Top'] ? 'Rondas por realizar' : undefined, info: p['Top'] && p['Show text'] ? 'Text Info' : undefined, boton: p['Top'] && p['Button'], icono: p['Top'] && p['Icon'] },
  template: `<rama-card [style.max-width.px]="w" [size]="size" [cardTitle]="title" [info]="info">
    @if (boton) { <ng-container ngProjectAs="[card-actions]"><rama-button variant="outlined" size="xs" trailIcon="add">Add</rama-button></ng-container> }
    @if (icono) { <ng-container ngProjectAs="[card-actions]"><rama-button variant="ghost" size="xs" [iconOnly]="true" leadIcon="add" ariaLabel="Agregar elemento" /></ng-container> }
    ${slot}</rama-card>`,
}));

export const Anchos: StoryObj<RamaCard> = {
  parameters: { controls: { disable: true } },
  name: 'Anchos',
  render: () => ({
    props: {
      items: [
        { w: 555, size: 'small', title: 'Rondas por realizar' },
        { w: 848, size: 'small', title: 'Directrices por leer' },
        { w: 1141, size: 'large', title: 'Desviaciones corregidas' },
        { w: 1435, size: 'large', title: 'Cumplimiento de rondas por estación' },
        { w: 1728, size: 'large', title: 'Violaciones VOI estándar y críticas' },
      ],
    },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:24px">
        <p class="sb-lead">El ancho lo pone la grilla donde se usa; desde 1141 px usa <code>size="large"</code>.</p>
        @for (c of items; track c.w) {
          <rama-card [style.max-width.px]="c.w" [size]="c.size" [cardTitle]="c.title" info="Turno A8 06-14">${actions()}${slot}</rama-card>
        }
      </div>`,
  }),
};

export const Estados: StoryObj<RamaCard> = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Solo las tarjetas <code>interactive</code> tienen hover y foco.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:20px">
          <rama-card cardTitle="Default" info="Turno A8 06-14">${actions()}${slot}</rama-card>
          <rama-card class="is-hover" [interactive]="true" cardTitle="Hover" info="Turno A8 06-14">${actions()}${slot}</rama-card>
          <rama-card class="is-focus" [interactive]="true" cardTitle="Focus" info="Turno A8 06-14">${actions()}${slot}</rama-card>
          <rama-card [disabled]="true" cardTitle="Disabled" info="Turno A8 06-14">${actions(true)}${slot}</rama-card>
        </div>
      </div>`,
  }),
};
