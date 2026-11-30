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
  render: (args) => ({ props: args, template: `<div class="sb-doc"><rama-loading [label]="label" /></div>` }),
};

export const Variantes: StoryObj<RamaLoading> = {
  name: 'Variantes (Figma 6.2)',
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;align-items:flex-start;gap:24px">
        <p class="sb-lead">6 fotogramas de 200 ms en bucle (1,2 s). Si la persona pidió reducir el movimiento, queda fija.</p>
        <rama-loading label="Haciendo los cálculos anuales" />
        <rama-loading label="Subiendo tu documento" />
      </div>`,
  }),
};
