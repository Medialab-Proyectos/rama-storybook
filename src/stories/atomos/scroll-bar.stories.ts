import type { Meta, StoryObj } from '@storybook/angular-vite';

const meta: Meta = {
  title: 'Átomos/Scroll bar',
  parameters: { layout: 'padded' },
};
export default meta;

const filas = Array.from({ length: 30 }, (_, i) => `Registro ${i + 1} · Operador-Seccion Crudos EC2`);

export const ScrollBar: StoryObj = {
  name: 'Scroll bar',
  render: () => ({
    props: { filas },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Figma 8.1 Scroll bar · <code>Scroll bar (Light version)</code>: carril de 16px sin fondo y barra de 8px en <code>--rama-border-default</code> con radio 8. Se aplica con la clase global <code>.rama-scroll</code> (en <code>src/styles/utilities.css</code>) sobre cualquier contenedor con <code>overflow: auto</code>. El largo de la barra (25 %, 50 %, 75 % en Figma) lo da el navegador según el contenido.</p>
        <div style="display:flex;gap:32px;align-items:flex-start">
          <div class="rama-scroll" style="width:320px;height:240px;overflow-y:auto;border:1px solid var(--rama-border-default);border-radius:8px;padding:8px 0 8px 12px">
            @for (f of filas; track f) { <p style="margin:0;padding:8px 0;font:400 14px/16px var(--rama-font)">{{ f }}</p> }
          </div>
          <div class="rama-scroll" style="width:320px;height:240px;overflow-y:auto;border:1px solid var(--rama-border-default);border-radius:8px;padding:8px 0 8px 12px">
            @for (f of filas.slice(0, 12); track f) { <p style="margin:0;padding:8px 0;font:400 14px/16px var(--rama-font)">{{ f }}</p> }
          </div>
        </div>
      </div>`,
  }),
};
