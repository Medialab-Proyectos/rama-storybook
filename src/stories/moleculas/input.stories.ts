import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { FormsModule } from '@angular/forms';
import { RamaInput } from '../../lib/input/input.component';
import { figma, pick, stateClass, lower } from '../figma';

type Args = RamaInput & { valor: string };

const meta: Meta<Args> = {
  title: 'Moléculas/Input text',
  component: RamaInput,
  decorators: [moduleMetadata({ imports: [RamaInput, FormsModule] })],
  parameters: { layout: 'padded' },
  argTypes: {
    size: { control: 'inline-radio', options: ['medium', 'small', 'xsmall'] },
    labelColor: { control: 'inline-radio', options: [undefined, 'primary', 'secondary'] },
    leadAddonType: { control: 'inline-radio', options: ['unfold', 'link'] },
    trailAddonType: { control: 'inline-radio', options: ['unfold', 'currency'] },
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'tel', 'url'] },
    leadIcon: { control: 'select', options: [undefined, 'add', 'search', 'user'] },
    trailIcon: { control: 'select', options: [undefined, 'arrow-down', 'search'] },
  },
  args: {
    label: 'Correo',
    placeholder: 'example@gmail.com',
    helper: 'Texto de apoyo',
    required: true,
    error: '',
    disabled: false,
    maxLength: 50,
    type: 'email',
    valor: '',
    size: 'medium',
    leadAddonType: 'unfold',
    trailAddonType: 'unfold',
  },
};
export default meta;

export const Playground = figma({
  'State': ['Enable', 'Full', 'Disabled', 'Focus', 'Error'], 'Size': ['Medium', 'Small', 'XSmall'], 'Show label': true, 'Label Text': 'Label', 'Label color': ['Primary', 'Secondary'], 'Obligatory': true, 'Label tooltip': true,
  'Show Text': true, 'Input Text': 'example@gmail.com', 'Show Lead Icon': true, 'Lead Icon': pick('add', 'add', 'search', 'user'), 'Show Trail Icon': true, 'Trail icon': pick('arrow-down', 'arrow-down', 'search'),
  'Tags': false, 'Lead Add-on': true, 'Lead Add-on Type': ['Unfold', 'Link'], 'Trail Add-on': true, 'Trail Add-on Type': ['Unfold', 'Currency'], 'Pass Strength': false, 'Tooltip': true,
  'Show Support Text': true, 'Support Text': 'Support text', 'Show Limit Text': true, 'Limit Text': '50/50',
}, p => ({
  props: {
    size: lower(p['Size']), cls: stateClass(p['State']), disabled: p['State'] === 'Disabled', label: p['Show label'] ? p['Label Text'] : undefined, color: lower(p['Label color']), required: p['Obligatory'],
    labelTip: p['Label tooltip'] ? 'Información adicional' : undefined, ph: p['Show Text'] ? p['Input Text'] : '', valor: p['State'] === 'Full' && p['Show Text'] ? p['Input Text'] : '', lead: p['Show Lead Icon'] ? p['Lead Icon'] : undefined, trail: p['Show Trail Icon'] ? p['Trail icon'] : undefined,
    tags: p['Tags'] ? ['Tag Label', 'Tag Label 2', 'Tag Label 3'] : [], leadAddon: p['Lead Add-on'] ? (p['Lead Add-on Type'] === 'Link' ? 'https://' : 'Text') : undefined, leadType: lower(p['Lead Add-on Type']),
    trailAddon: p['Trail Add-on'] ? (p['Trail Add-on Type'] === 'Currency' ? 'USD' : 'Text') : undefined, trailType: lower(p['Trail Add-on Type']), fuerza: p['Pass Strength'], tip: p['Tooltip'] ? 'Información adicional' : undefined,
    helper: p['Show Support Text'] && p['State'] !== 'Error' ? p['Support Text'] : undefined, error: p['State'] === 'Error' ? p['Support Text'] : undefined, max: p['Show Limit Text'] ? parseInt(String(p['Limit Text']).split('/').pop()!, 10) || 50 : undefined,
  },
  template: `<div style="max-width:560px"><rama-input [class]="cls" [size]="size" [label]="label" [labelColor]="color" [required]="required" [labelTooltip]="labelTip" [placeholder]="ph" [leadIcon]="lead" [trailIcon]="trail"
    [tags]="tags" [leadAddon]="leadAddon" [leadAddonType]="leadType" [trailAddon]="trailAddon" [trailAddonType]="trailType" [passwordStrength]="fuerza" [tooltip]="tip" [helper]="helper" [error]="error"
    [maxLength]="max" [disabled]="disabled" [ngModel]="valor" /></div>`,
}));

export const Estados: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { full: 'example@gmail.com' },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:24px;max-width:800px">
        <p class="sb-lead">Focus sale solo al escribir; aquí se muestra fijo.</p>
        <rama-input label="Enable" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true" />
        <rama-input label="Full" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true" [ngModel]="full" />
        <rama-input class="is-focus" label="Focus" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true" [ngModel]="full" />
        <rama-input label="Error" placeholder="example@gmail.com" error="El correo no es válido" [maxLength]="50" [required]="true" />
        <rama-input label="Disabled" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true" [disabled]="true" />
        <p class="sb-lead">Los íconos y add-ons cambian con el estado del campo.</p>
        <rama-input class="is-focus" label="Focus" leadIcon="add" leadAddon="CO" tooltip="Información adicional" trailIcon="arrow-down" placeholder="example@gmail.com" [ngModel]="full" />
        <rama-input label="Error" leadIcon="add" leadAddon="CO" tooltip="Información adicional" trailIcon="arrow-down" placeholder="example@gmail.com" error="Support text" [maxLength]="50" [required]="true" />
        <rama-input label="Disabled" leadIcon="add" leadAddon="CO" tooltip="Información adicional" trailIcon="arrow-down" [passwordStrength]="true" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true" [disabled]="true" />
      </div>`,
  }),
};

export const Completo: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Todas las partes',
  render: () => ({
    props: { tags: ['Operaciones', 'Mantenimiento', 'HSE'] },
    template: `
      <div class="sb-doc" style="max-width:800px">
        <p class="sb-lead">Todas las partes son opcionales: se activan por separado.</p>
        <rama-input label="Label" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true"
          leadIcon="add" [tags]="tags" leadAddon="CO" trailAddon="CO" [passwordStrength]="true" tooltip="Información adicional" trailIcon="arrow-down" />
      </div>`,
  }),
};

export const Variantes: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Add-ons, tags y contraseña',
  render: () => ({
    props: {
      tags: ['Operaciones', 'Mantenimiento'],
      pass: '',
      removeTag(t: string) {
        this['tags'] = (this['tags'] as string[]).filter((x: string) => x !== t);
      },
    },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:24px;max-width:560px">
        <rama-input label="Sitio web" leadAddon="http://" leadAddonType="link" placeholder="www.ecopetrol.com.co" />
        <rama-input label="Teléfono" leadAddon="CO" placeholder="300 000 0000" type="tel" />
        <rama-input label="Monto" trailAddon="USD" trailAddonType="currency" placeholder="0" type="number" />
        <rama-input label="Áreas" [tags]="tags" placeholder="Agregar área" (tagRemove)="removeTag($event)" />
        <rama-input label="Contraseña" type="password" placeholder="Escribe una contraseña" [passwordStrength]="true" helper="Mínimo 10 caracteres, con mayúsculas, números y símbolos" [(ngModel)]="pass" />
        <rama-input label="Con tooltip" placeholder="Valor" tooltip="Este dato se usa para el reporte de turno" />
      </div>`,
  }),
};

export const Tamanos: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Tamaños',
  render: () => ({
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Medium por defecto; Small en formularios densos; XSmall en tablas y filtros.</p>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;max-width:960px">
          <div><code>Medium</code><br><br><rama-input label="Correo" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true" leadAddon="CO" trailIcon="arrow-down" /></div>
          <div><code>Small</code><br><br><rama-input size="small" label="Correo" placeholder="example@gmail.com" helper="Support text" [maxLength]="50" [required]="true" leadAddon="CO" trailIcon="arrow-down" /></div>
          <div><rama-input label="Error" placeholder="example@gmail.com" error="Campo obligatorio" [required]="true" /></div>
          <div><rama-input size="small" label="Error" placeholder="example@gmail.com" error="Campo obligatorio" [required]="true" /></div>
          <div><code>XSmall</code><br><br><rama-input size="xsmall" label="Correo" placeholder="example@gmail.com" helper="Support text" [required]="true" /></div>
        </div>
      </div>`,
  }),
};
