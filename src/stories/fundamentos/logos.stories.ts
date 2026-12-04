import type { Meta, StoryObj } from '@storybook/angular-vite';

const meta: Meta = { title: 'Fundamentos/Logos', tags: ['!autodocs'], parameters: { controls: { disable: true }, layout: 'padded' } };
export default meta;

const BRANDS = [
  { name: 'Pensemos', text: 'Empresa que diseña y desarrolla la plataforma.', logos: [
    { label: 'Para fondo claro', file: 'pensemos.png', w: 240, bg: 'var(--rama-bg-default-white)' },
    { label: 'Para fondo oscuro', file: 'pensemos-fondo-oscuro.png', w: 300, bg: 'rgb(13, 11, 46)' },
  ] },
  { name: 'Ecopetrol', text: 'Empresa cliente. Tiene su propio modo de color: Ecopetrol (verde).', logos: [
    { label: 'Para fondo claro', file: 'ecopetrol.png', w: 240, bg: 'var(--rama-bg-default-white)' },
    { label: 'Para fondo oscuro', file: 'ecopetrol-fondo-oscuro.png', w: 240, bg: '#004236' },
  ] },
];

export const Galeria: StoryObj = {
  name: 'Logos',
  render: () => ({
    props: { brands: BRANDS },
    template: `
      <div class="sb-doc">
        <h1 style="margin:0 0 8px">Logos</h1>
        <p class="sb-lead">Logos de las empresas del proyecto. Haz clic en «Descargar» para guardar el archivo.</p>
        @for (b of brands; track b.name) {
          <h2 style="margin-top:32px">{{ b.name }}</h2>
          <p class="sb-lead">{{ b.text }}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:24px">
            @for (l of b.logos; track l.file) {
              <figure style="margin:0;border:1px solid var(--rama-border-inset);border-radius:12px;overflow:hidden">
                <div style="height:200px;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box" [style.background]="l.bg">
                  <img [src]="'brand/' + l.file" [alt]="'Logo de ' + b.name + ', ' + l.label.toLowerCase()" [style.width.px]="l.w" style="max-width:100%;height:auto" />
                </div>
                <figcaption style="display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:16px;border-top:1px solid var(--rama-border-inset);font:400 14px/20px var(--rama-font)">
                  <span><b>{{ l.label }}</b><br><code>brand/{{ l.file }}</code></span>
                  <a [href]="'brand/' + l.file" [attr.download]="l.file" [attr.aria-label]="'Descargar ' + l.file" style="color:var(--rama-text-information);font-weight:600">Descargar</a>
                </figcaption>
              </figure>
            }
          </div>
        }
        <h2 style="margin-top:40px">Uso</h2>
        <div class="sb-rules">
          <div class="is-yes"><h3>Sí</h3><ul><li>Usa la versión que corresponde al fondo.</li><li>Mantén la proporción: cambia solo el ancho.</li><li>Deja espacio libre alrededor.</li><li>Escribe un texto alternativo: «Logo de Ecopetrol».</li></ul></div>
          <div class="is-no"><h3>No</h3><ul><li>No cambies los colores ni agregues sombras.</li><li>No lo estires, gires ni recortes.</li><li>No lo pongas sobre fotos o fondos con poco contraste.</li><li>No lo redibujes: descarga el archivo.</li></ul></div>
        </div>
      </div>`,
  }),
};
