import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaTooltip } from '../../lib/tooltip/tooltip.component';
import { RamaButton } from '../../lib/button/button.component';
import { figma } from '../figma';

type Args = RamaTooltip;

const meta: Meta<Args> = {
  title: 'Átomos/Tooltip',
  component: RamaTooltip,
  decorators: [moduleMetadata({ imports: [RamaTooltip, RamaButton] })],
  parameters: { layout: 'padded' },
  argTypes: { placement: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] } },
  args: { text: 'Consultar detalle', placement: 'top', forceOpen: true },
};
export default meta;

export const Playground: StoryObj<Args> = figma({ Texto: 'Ver detalle', 'Posición': ['top', 'bottom', 'left', 'right'] }, (p) => ({
    props: { text: p['Texto'], placement: p['Posición'] },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">El tooltip nombra un botón que solo tiene ícono. Pasa el cursor o llega con <b>Tab</b> a cada botón para verlo; se cierra con <b>Esc</b>. Cambia el texto del primero y la posición de todos en las propiedades de abajo.</p>
        <div style="display:inline-flex;align-items:center;gap:8px;padding:48px 96px;border:1px dashed var(--rama-border-inset);border-radius:8px">
          <span style="font:400 14px/16px var(--rama-font);color:var(--rama-text-muted);margin-right:8px">Acciones de la fila:</span>
          <rama-tooltip [text]="text" [placement]="placement">
            <rama-button variant="ghost" leadIcon="eye" [iconOnly]="true" [ariaLabel]="text" />
          </rama-tooltip>
          <rama-tooltip text="Editar" [placement]="placement">
            <rama-button variant="ghost" leadIcon="edit-2" [iconOnly]="true" ariaLabel="Editar" />
          </rama-tooltip>
          <rama-tooltip text="Eliminar" [placement]="placement">
            <rama-button variant="ghost" leadIcon="trash-2" [iconOnly]="true" ariaLabel="Eliminar" />
          </rama-tooltip>
        </div>
      </div>`,
}));

export const Anatomia: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Anatomía y posiciones',
  render: () => ({
    props: {
      partes: [
        { n: 1, parte: 'Caja', medida: 'Relleno de 4 px arriba y abajo y 6 px a los lados. Borde de 1 px. Sin radio ni sombra.', colores: ['Fondo: --rama-neutral-50', 'Borde: --rama-text-complementary'] },
        { n: 2, parte: 'Texto', medida: 'Inter Regular 12/16, en una sola línea.', colores: ['Texto: --rama-text-muted'] },
      ],
      posiciones: [['top', 'Arriba (por defecto)'], ['bottom', 'Abajo'], ['left', 'A la izquierda'], ['right', 'A la derecha']],
    },
    template: `
      <div class="sb-doc">
        <h2>Anatomía</h2>
        <p class="sb-lead">Un texto corto que nombra o aclara un elemento.</p>
        <div style="display:inline-flex;align-items:center;padding:16px 0;font-size:14px" role="img" aria-label="1: caja. 2: texto.">
          <b>1</b><span style="width:40px;margin-left:8px;border-top:1px dashed var(--rama-text-muted)"></span>
          <span style="padding:4px 6px;background:var(--rama-neutral-50);border:1px solid var(--rama-text-complementary);font:400 12px/16px var(--rama-font);color:var(--rama-text-muted)">Consultar detalle</span>
          <span style="width:47px;margin:0 8px 0 -7px;border-top:1px dashed var(--rama-text-muted)"></span><b>2</b>
        </div>
        <table class="sb-table" style="max-width:760px">
          <thead><tr><th scope="col">N.º</th><th scope="col">Parte</th><th scope="col">Medidas</th><th scope="col">Color</th></tr></thead>
          <tbody>@for (p of partes; track p.n) { <tr><td>{{ p.n }}</td><td><b>{{ p.parte }}</b></td><td>{{ p.medida }}</td><td>@for (c of p.colores; track c) { <div style="white-space:nowrap;margin:2px 0">{{ c.split(': ')[0] }}: <code>{{ c.split(': ')[1] }}</code></div> }</td></tr> }</tbody>
        </table>
        <h2>Posiciones</h2>
        <p class="sb-lead">Se ubica a 4 px del elemento. Por defecto va arriba; usa otra posición si ahí no cabe.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px;max-width:760px">
          @for (p of posiciones; track p[0]) {
            <div style="border:1px solid var(--rama-border-inset);border-radius:8px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:40px">
              <span style="align-self:flex-start;font-size:14px">{{ p[1] }} · <code>placement="{{ p[0] }}"</code></span>
              <rama-tooltip text="Consultar detalle" [placement]="$any(p[0])" [forceOpen]="true" style="margin-bottom:40px"><rama-button variant="outlined" size="xs">Ver</rama-button></rama-tooltip>
            </div>
          }
        </div>
      </div>`,
  }),
};
