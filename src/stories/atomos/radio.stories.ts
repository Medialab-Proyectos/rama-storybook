import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { FormsModule } from '@angular/forms';
import { RamaRadio, RamaRadioGroup } from '../../lib/radio/radio.component';
import { figma, stateClass, lower } from '../figma';

const states = [
  { label: 'Default', cls: '', disabled: false },
  { label: 'Hover', cls: 'is-hover', disabled: false },
  { label: 'Focus', cls: 'is-focus', disabled: false },
  { label: 'Disabled', cls: '', disabled: true },
];

const meta: Meta = {
  title: 'Átomos/Radio',
  component: RamaRadioGroup,
  subcomponents: { RamaRadio },
  decorators: [moduleMetadata({ imports: [RamaRadio, RamaRadioGroup, FormsModule] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({
  'Type': ['Enable', 'Checked', 'Dot'], 'State': ['Default', 'Hover', 'Focus', 'Disabled'], 'Size': ['Medium', 'Small'], 'Show Text': true, 'Text': 'Text',
}, p => ({
  props: { variant: p['Type'] === 'Dot' ? 'dot' : 'check', value: p['Type'] === 'Enable' ? null : 'a', cls: stateClass(p['State']), disabled: p['State'] === 'Disabled', size: lower(p['Size']), text: p['Show Text'] ? p['Text'] : '' },
  template: `<rama-radio-group ariaLabel="Ejemplo" [variant]="variant" [value]="value" [disabled]="disabled" [size]="size"><rama-radio [class]="cls" value="a">@if (text) { {{ text }} } @else { <span class="sr-only">Opción</span> }</rama-radio></rama-radio-group>`,
}));

export const Estados: StoryObj = {
  render: () => ({
    props: { states, sizes: ['medium', 'small'] },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">La opción elegida se marca con chulo (<code>variant="check"</code>) o con punto (<code>variant="dot"</code>).</p>
        @for (sz of sizes; track sz) {
          <h2>{{ sz === 'medium' ? 'Medium' : 'Small' }}</h2>
          <table class="sb-table" style="width:auto">
            <thead><tr><th></th><th>Sin seleccionar</th><th>Seleccionado · check</th><th>Seleccionado · dot</th></tr></thead>
            <tbody>
              @for (s of states; track s.label) {
                <tr><td><b>{{ s.label }}</b></td>
                  <td><rama-radio-group [size]="sz" [disabled]="s.disabled"><rama-radio [class]="s.cls" value="a">Texto</rama-radio></rama-radio-group></td>
                  <td><rama-radio-group [size]="sz" [disabled]="s.disabled" variant="check" value="a"><rama-radio [class]="s.cls" value="a">Texto</rama-radio></rama-radio-group></td>
                  <td><rama-radio-group [size]="sz" [disabled]="s.disabled" variant="dot" value="a"><rama-radio [class]="s.cls" value="a">Texto</rama-radio></rama-radio-group></td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>`,
  }),
};

export const ConFormulario: StoryObj = {
  name: 'Grupo con ngModel',
  render: () => ({
    props: { turno: 'nocturno' },
    template: `
      <div class="sb-doc">
        <rama-radio-group [(ngModel)]="turno" ariaLabel="Turno" orientation="horizontal">
          <rama-radio value="diurno">Turno diurno</rama-radio>
          <rama-radio value="nocturno">Turno nocturno</rama-radio>
          <rama-radio value="mixto" [disabled]="true">Turno mixto</rama-radio>
        </rama-radio-group>
      </div>`,
  }),
};
