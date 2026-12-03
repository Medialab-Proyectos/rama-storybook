import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { FormsModule } from '@angular/forms';
import { RamaTextarea } from '../../lib/input/textarea.component';
import { RamaButton } from '../../lib/button/button.component';
import { figma, stateClass, lower } from '../figma';

const meta: Meta = {
  title: 'Moléculas/Text area',
  component: RamaTextarea,
  decorators: [moduleMetadata({ imports: [RamaTextarea, RamaButton, FormsModule] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({
  'State': ['Enable', 'Full', 'Disabled', 'Focus', 'Error'], 'Size': ['Medium', 'Small'], 'Label Text': 'Label', 'Obligatory': true, 'Input Text': 'Enter a description.', 'Tooltip': true, 'Button Inset': true,
  'Show Support Text': true, 'Support Text': 'Support text', 'Show Limit Text': true, 'Limit Text': '50/50',
}, p => ({
  props: {
    size: lower(p['Size']), cls: stateClass(p['State']), disabled: p['State'] === 'Disabled', label: p['Label Text'], required: p['Obligatory'], ph: p['Input Text'], valor: p['State'] === 'Full' ? p['Input Text'] : '',
    tip: p['Tooltip'] ? 'Información adicional' : undefined, boton: p['Button Inset'], helper: p['Show Support Text'] && p['State'] !== 'Error' ? p['Support Text'] : undefined, error: p['State'] === 'Error' ? p['Support Text'] : undefined,
    max: p['Show Limit Text'] ? parseInt(String(p['Limit Text']).split('/').pop()!, 10) || 50 : undefined,
  },
  template: `<div style="max-width:560px"><rama-textarea [class]="cls" [size]="size" [label]="label" [required]="required" [placeholder]="ph" [tooltip]="tip" [helper]="helper" [error]="error" [maxLength]="max" [disabled]="disabled" [ngModel]="valor">
    <ng-container ngProjectAs="[textarea-actions]">@if (boton) { <rama-button size="xs" [disabled]="disabled">Click to action</rama-button> }</ng-container></rama-textarea></div>`,
}));

export const Estados: StoryObj = {
  parameters: { controls: { disable: true } },
  name: 'Estados y partes',
  render: () => ({
    props: { obs: '' },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:24px;max-width:420px">
        <p class="sb-lead">Opcionales: tooltip dentro de la caja y un botón.</p>
        <rama-textarea label="Observaciones" placeholder="Describe la novedad" helper="Support text" [maxLength]="300" [required]="true" [(ngModel)]="obs" />
        <rama-textarea label="Con tooltip y acción" placeholder="Describe la novedad" helper="Support text" [maxLength]="300" [required]="true" tooltip="Se adjunta al reporte de turno">
          <rama-button textarea-actions variant="outlined" size="xs">Usar plantilla</rama-button>
        </rama-textarea>
        <rama-textarea class="is-focus" label="Focus" placeholder="Describe la novedad" helper="Support text" [maxLength]="300" [required]="true" />
        <rama-textarea label="Error" placeholder="Describe la novedad" error="Campo obligatorio" [maxLength]="300" [required]="true" tooltip="Se adjunta al reporte de turno" />
        <rama-textarea label="Disabled" placeholder="Describe la novedad" helper="Support text" [maxLength]="300" [required]="true" [disabled]="true" tooltip="Se adjunta al reporte de turno">
          <rama-button textarea-actions variant="outlined" size="xs" [disabled]="true">Usar plantilla</rama-button>
        </rama-textarea>
      </div>`,
  }),
};

export const Tamanos: StoryObj = {
  name: 'Tamaños',
  render: () => ({
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Medium por defecto; Small en formularios densos. El alto se cambia con <code>rows</code>.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:32px;max-width:960px">
          <rama-textarea label="Medium" placeholder="Describe la novedad" helper="Texto de apoyo" [maxLength]="300" [required]="true" />
          <rama-textarea size="small" label="Small" placeholder="Describe la novedad" helper="Texto de apoyo" [maxLength]="300" [required]="true" />
          <rama-textarea label="Medium con 3 filas" placeholder="Describe la novedad" [rows]="3" [required]="true" />
        </div>
      </div>`,
  }),
};
