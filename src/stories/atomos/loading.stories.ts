import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaLoading } from '../../lib/loading/loading.component';

const meta: Meta<RamaLoading> = {
  title: 'Átomos/Animación de carga',
  component: RamaLoading,
  decorators: [moduleMetadata({ imports: [RamaLoading] })],
  parameters: { layout: 'padded' },
  args: { label: 'Subiendo tu documento' },
};
export default meta;

export const Playground: StoryObj<RamaLoading> = {
  parameters: { controls: { disable: true } },
  render: (args) => ({ props: args, template: `<div class="sb-doc"><rama-loading [label]="label" /></div>` }),
};

export const Variantes: StoryObj<RamaLoading> = {
  parameters: { controls: { disable: true } },
  name: 'Variantes',
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;align-items:flex-start;gap:24px">
        <p class="sb-lead">Si la persona pidió reducir el movimiento, queda fija.</p>
        <rama-loading label="Haciendo los cálculos anuales" />
        <rama-loading label="Subiendo tu documento" />
      </div>`,
  }),
};
