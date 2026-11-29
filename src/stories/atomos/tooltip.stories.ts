import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaTooltip } from '../../lib/tooltip/tooltip.component';
import { RamaButton } from '../../lib/button/button.component';

type Args = RamaTooltip;

const meta: Meta<Args> = {
  title: 'Átomos/Tooltip',
  component: RamaTooltip,
  decorators: [moduleMetadata({ imports: [RamaTooltip, RamaButton] })],
  parameters: { layout: 'padded' },
  argTypes: { placement: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] } },
  args: { text: 'Consultar detalle', placement: 'top', forceOpen: false },
};
export default meta;

export const Playground: StoryObj<Args> = {
  render: (args) => ({
    props: args,
    template: `
      <div style="padding:64px 160px">
        <rama-tooltip [text]="text" [placement]="placement" [forceOpen]="forceOpen">
          <rama-button variant="ghost" leadIcon="eye" [iconOnly]="true" ariaLabel="Ver" />
        </rama-tooltip>
      </div>`,
  }),
};

export const Anatomia: StoryObj<Args> = {
  name: 'Anatomía y posiciones',
  render: () => ({
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Figma 7.3 Tooltip · <code>Tooltip plain</code>: fondo <code>--rama-neutral-50</code>, borde de 1px <code>--rama-text-complementary</code>, relleno 4/6 y texto Regular 12/16 en <code>--rama-text-muted</code>; sin radio ni sombra. Aparece con hover y con foco de teclado, se cierra con Escape y queda enlazado al disparador con <code>aria-describedby</code>. Úsalo para nombrar botones solo con ícono o dar una pista corta; no para contenido largo ni acciones.</p>
        <div style="display:flex;gap:120px;align-items:center;padding:56px 120px">
          <rama-tooltip text="Consultar detalle" placement="top" [forceOpen]="true"><rama-button variant="outlined" size="xs">Top</rama-button></rama-tooltip>
          <rama-tooltip text="Consultar detalle" placement="bottom" [forceOpen]="true"><rama-button variant="outlined" size="xs">Bottom</rama-button></rama-tooltip>
          <rama-tooltip text="Consultar detalle" placement="left" [forceOpen]="true"><rama-button variant="outlined" size="xs">Left</rama-button></rama-tooltip>
          <rama-tooltip text="Consultar detalle" placement="right" [forceOpen]="true"><rama-button variant="outlined" size="xs">Right</rama-button></rama-tooltip>
        </div>
      </div>`,
  }),
};
