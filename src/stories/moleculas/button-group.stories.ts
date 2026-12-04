import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { ButtonGroupOption, RamaButtonGroup } from '../../lib/button-group/button-group.component';
import { figma, stateClass, lower } from '../figma';

const turnos: ButtonGroupOption[] = [
  { value: 'diurno', label: 'Turno diurno' },
  { value: 'nocturno', label: 'Turno nocturno' },
  { value: 'todos', label: 'Todos los turnos' },
];
const conIconos: ButtonGroupOption[] = Array.from({ length: 7 }, (_, i) => ({
  value: `op-${i + 1}`, label: 'Text button', leadIcon: 'info-circle', trailIcon: 'arrow-down',
}));
const soloIconos: ButtonGroupOption[] = [
  { value: 'lista', leadIcon: 'menu', ariaLabel: 'Vista de lista' },
  { value: 'tarjetas', leadIcon: 'layers-2', ariaLabel: 'Vista de tarjetas' },
  { value: 'calendario', leadIcon: 'calendar-1', ariaLabel: 'Vista de calendario' },
];

const meta: Meta<RamaButtonGroup> = {
  title: 'Moléculas/Button group',
  component: RamaButtonGroup,
  decorators: [moduleMetadata({ imports: [RamaButtonGroup] })],
  parameters: { layout: 'padded' },
  argTypes: {
    type: { control: 'inline-radio', options: ['grouped', 'ungrouped'] },
  },
  args: { type: 'grouped', multiple: false, options: turnos, value: 'diurno' },
};
export default meta;

export const Playground = figma({
  'Type': ['Grouped', 'Ungrouped'], 'State': ['Default', 'Hover', 'Selected'], 'Show Text': true, 'Text': 'Text button', 'Show Lead Icon': true, 'Show Trail Icon': true,
}, p => ({
  props: {
    type: lower(p['Type']), cls: stateClass(p['State']), value: p['State'] === 'Selected' ? 'b' : null,
    options: ['a', 'b', 'c'].map(value => ({ value, label: p['Show Text'] ? p['Text'] : undefined, ariaLabel: p['Text'], leadIcon: p['Show Lead Icon'] ? 'add' : undefined, trailIcon: p['Show Trail Icon'] ? 'add' : undefined })),
  },
  template: `<rama-button-group [class]="cls" [options]="options" [type]="type" [value]="value" ariaLabel="Ejemplo" />`,
}));

export const Tipos: StoryObj<RamaButtonGroup> = {
  parameters: { controls: { disable: true } },
  name: 'Grouped y Ungrouped',
  render: () => ({
    props: { conIconos: conIconos.slice(0, 4) },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:20px">
        <p class="sb-lead">Grouped une las opciones en una caja; Ungrouped las separa.</p>
        <div><h2 style="font-size:14px">Grouped</h2><rama-button-group [options]="conIconos" type="grouped" value="op-1" /></div>
        <div><h2 style="font-size:14px">Ungrouped</h2><rama-button-group [options]="conIconos" type="ungrouped" value="op-1" /></div>
      </div>`,
  }),
};

export const EstadosOpcion: StoryObj<RamaButtonGroup> = {
  parameters: { controls: { disable: true } },
  name: 'Estados de la opción',
  render: () => ({
    props: { one: [{ value: 'a', label: 'Text button', leadIcon: 'info-circle', trailIcon: 'arrow-down' }] },
    template: `
      <div class="sb-doc">
        <table class="sb-table" style="width:auto">
          <thead><tr><th></th><th>Default</th><th>Hover</th><th>Selected</th><th>Focus</th></tr></thead>
          <tbody>
            @for (t of ['grouped', 'ungrouped']; track t) {
              <tr><td><b>{{ t }}</b></td>
                <td><rama-button-group [options]="one" [type]="t" /></td>
                <td><rama-button-group class="is-hover" [options]="one" [type]="t" /></td>
                <td><rama-button-group [options]="one" [type]="t" value="a" /></td>
                <td><rama-button-group class="is-focus" [options]="one" [type]="t" /></td>
              </tr>
            }
          </tbody>
        </table>
      </div>`,
  }),
};

export const Variantes: StoryObj<RamaButtonGroup> = {
  parameters: { controls: { disable: true } },
  name: 'Solo texto, solo ícono y múltiple',
  render: () => ({
    props: { turnos, soloIconos, multi: ['diurno'] },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:20px">
        <div><h2 style="font-size:14px">Solo texto</h2><rama-button-group [options]="turnos" value="todos" /></div>
        <div><h2 style="font-size:14px">Solo ícono</h2><rama-button-group [options]="soloIconos" value="lista" ariaLabel="Cambiar vista" /></div>
        <div><h2 style="font-size:14px">Selección múltiple</h2>
          <rama-button-group [options]="turnos" [multiple]="true" [(value)]="multi" type="ungrouped" /></div>
      </div>`,
  }),
};
