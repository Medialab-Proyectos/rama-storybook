import type { Meta, StoryObj } from '@storybook/angular-vite';
import { figma } from '../figma';

const meta: Meta = {
  title: 'Átomos/Scroll bar',
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

const filas = Array.from({ length: 30 }, (_, i) => `Registro ${i + 1} · Operador-Seccion Crudos EC2`);

export const Playground = figma({ 'Length': ['25%', '50%', '75%'] }, p => ({
  props: { filas, total: 240 / (parseInt(p['Length'], 10) / 100) },
  template: `<div class="rama-scroll" tabindex="0" role="region" aria-label="Contenido con desplazamiento" style="width:320px;height:240px;overflow-y:auto;border:1px solid var(--rama-border-default);border-radius:8px">
    <div [style.height.px]="total" style="overflow:hidden;padding:0 0 0 12px;box-sizing:border-box">@for (f of filas; track f) { <p style="margin:0;padding:8px 0;font:400 14px/16px var(--rama-font)">{{ f }}</p> }</div></div>`,
}));

export const ScrollBar: StoryObj = {
  name: 'Scroll bar',
  render: () => ({
    props: { filas },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Agrega la clase <code>.rama-scroll</code> a un contenedor con <code>overflow: auto</code>.</p>
        <div style="display:flex;gap:32px;align-items:flex-start">
          <div class="rama-scroll" tabindex="0" role="region" aria-label="Contenido con desplazamiento" style="width:320px;height:240px;overflow-y:auto;border:1px solid var(--rama-border-default);border-radius:8px;padding:8px 0 8px 12px">
            @for (f of filas; track f) { <p style="margin:0;padding:8px 0;font:400 14px/16px var(--rama-font)">{{ f }}</p> }
          </div>
          <div class="rama-scroll" tabindex="0" role="region" aria-label="Contenido con desplazamiento" style="width:320px;height:240px;overflow-y:auto;border:1px solid var(--rama-border-default);border-radius:8px;padding:8px 0 8px 12px">
            @for (f of filas.slice(0, 12); track f) { <p style="margin:0;padding:8px 0;font:400 14px/16px var(--rama-font)">{{ f }}</p> }
          </div>
        </div>
      </div>`,
  }),
};
