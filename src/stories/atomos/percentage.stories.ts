import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaPercentage } from '../../lib/table/percentage.component';
import { figma, lower } from '../figma';

const meta: Meta = {
  title: 'Átomos/Porcentaje',
  component: RamaPercentage,
  decorators: [moduleMetadata({ imports: [RamaPercentage] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({ 'Type': ['Green', 'Yellow', 'Red', 'None'] }, p => ({
  props: { tone: lower(p['Type']), value: ({ Green: 91, Yellow: 44, Red: 16, None: 0 } as any)[p['Type']] },
  template: `<rama-percentage [value]="value" [tone]="tone" />`,
}));

export const Porcentaje: StoryObj = {
  name: 'Tonos',
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;gap:24px;align-items:center">
        <rama-percentage [value]="44" tone="yellow" />
        <rama-percentage [value]="91" tone="green" />
        <rama-percentage [value]="16" tone="red" />
        <rama-percentage [value]="0" tone="none" />
      </div>`,
  }),
};
