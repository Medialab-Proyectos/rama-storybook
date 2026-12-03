import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { FormsModule } from '@angular/forms';
import { RamaAutocomplete } from '../../lib/autocomplete/autocomplete.component';
import { DropdownOption } from '../../lib/dropdown-list/dropdown-list.component';
import { figma, syncOpen } from '../figma';

const puestos: DropdownOption[] = [
  'Operador de campo', 'Supervisor de turno', 'Coordinador de producción', 'Ingeniero de soporte',
  'Técnico de mantenimiento', 'Jefe de departamento', 'Analista HSE',
].map(label => ({ value: label.toLowerCase().replace(/\s+/g, '-'), label }));

type Args = RamaAutocomplete & { valor: string | string[] | null };

const meta: Meta<Args> = {
  title: 'Organismos/Autocomplete',
  component: RamaAutocomplete,
  decorators: [moduleMetadata({ imports: [RamaAutocomplete, FormsModule] })],
  parameters: { layout: 'padded' },
  argTypes: { presentation: { control: 'inline-radio', options: ['auto', 'popover', 'sheet'] } },
  args: { presentation: 'auto', label: 'Puesto de trabajo', placeholder: 'Placeholder', required: true, helper: '', error: '', disabled: false, multiple: false, valor: null },
};
export default meta;

const AUTO_TEMPLATE = `
  <div [style.width.px]="movil ? 390 : 320" style="min-height:520px">
    <rama-autocomplete #a label="Puesto de trabajo" [required]="true" [multiple]="multiple" [presentation]="movil ? 'sheet' : 'popover'" [options]="puestos" [ngModel]="valor" />{{ sync(a, abierto) }}
  </div>`;
const autoProps = (p: any, multiple: boolean) => ({
  puestos, multiple, movil: p['Device'] === 'Mobile', abierto: p['Menu open'] === 'True', sync: syncOpen,
  valor: p['Select item'] === 'True' ? (multiple ? puestos.slice(0, 2).map(o => o.value) : puestos[0].value) : (multiple ? [] : null),
});

export const PlaygroundSimple = figma({ 'Menu open': ['False', 'True'], 'Select item': ['False', 'True'], 'Device': ['Desktop', 'Mobile'] }, p => ({ props: autoProps(p, false), template: AUTO_TEMPLATE }));

export const PlaygroundMultiselect = figma({ 'Menu open': ['False', 'True'], 'Select item': ['False', 'True'], 'Device': ['Desktop', 'Mobile'] }, p => ({ props: autoProps(p, true), template: AUTO_TEMPLATE }));

export const Estados: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { puestos },
    template: `
      <div class="sb-doc" style="display:grid;grid-template-columns:repeat(2,240px);gap:32px 64px">
        <rama-autocomplete label="Con placeholder" [required]="true" [options]="puestos" />
        <rama-autocomplete label="Ítem seleccionado" [required]="true" [options]="puestos" ngModel="operador-de-campo" />
        <rama-autocomplete label="Error" [required]="true" [options]="puestos" error="Selecciona un puesto" />
        <rama-autocomplete label="Deshabilitado" [required]="true" [options]="puestos" [disabled]="true" />
      </div>`,
  }),
};

export const Multiselect: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { puestos, valor: ['operador-de-campo', 'analista-hse'] },
    template: `
      <div style="width:360px;min-height:440px">
        <rama-autocomplete label="Destinatarios" [required]="true" [multiple]="true" [options]="puestos" [(ngModel)]="valor" helper="Puedes elegir varios" />
        <p class="sb-lead" style="margin-top:16px">Backspace con el campo vacío quita el último.</p>
      </div>`,
  }),
};

export const Movil: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Mobile · hoja inferior',
  render: () => ({
    props: { puestos, uno: 'supervisor-de-turno', varios: ['operador-de-campo', 'analista-hse', 'supervisor-de-turno'] },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">En móvil la lista se abre desde abajo, con buscador. En la app lo decide el ancho de pantalla; aquí se fuerza con <code>presentation="sheet"</code>.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:32px;max-width:640px">
          <rama-autocomplete label="Puesto de trabajo" [required]="true" presentation="sheet" [options]="puestos" placeholder="Selecciona un puesto" />
          <rama-autocomplete label="Puesto de trabajo" [required]="true" presentation="sheet" [options]="puestos" [(ngModel)]="uno" />
          <rama-autocomplete label="Destinatarios" [required]="true" presentation="sheet" [multiple]="true" [options]="puestos" placeholder="Selecciona puestos" />
          <rama-autocomplete label="Destinatarios" [required]="true" presentation="sheet" [multiple]="true" [options]="puestos" [(ngModel)]="varios" />
        </div>
      </div>`,
  }),
};
