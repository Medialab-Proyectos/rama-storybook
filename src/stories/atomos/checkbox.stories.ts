import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { FormsModule } from '@angular/forms';
import { RamaCheckbox } from '../../lib/checkbox/checkbox.component';
import { figma, stateClass, lower } from '../figma';

const states = [
  { label: 'Default', cls: '', disabled: false },
  { label: 'Hover', cls: 'is-hover', disabled: false },
  { label: 'Focus', cls: 'is-focus', disabled: false },
  { label: 'Disabled', cls: '', disabled: true },
];

const meta: Meta = {
  title: 'Átomos/Checkbox',
  component: RamaCheckbox,
  decorators: [moduleMetadata({ imports: [RamaCheckbox, FormsModule] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({
  'Type': ['Enable', 'Checked', 'Indeterminate'], 'State': ['Default', 'Hover', 'Focus', 'Disabled'], 'Size': ['Medium', 'Small'], 'Show Text': true, 'Text': 'Text',
}, p => ({
  props: { checked: p['Type'] === 'Checked', ind: p['Type'] === 'Indeterminate', cls: stateClass(p['State']), disabled: p['State'] === 'Disabled', size: lower(p['Size']), text: p['Show Text'] ? p['Text'] : '' },
  template: `<rama-checkbox [class]="cls" [checked]="checked" [indeterminate]="ind" [disabled]="disabled" [size]="size">@if (text) { {{ text }} } @else { <span class="sr-only">Opción</span> }</rama-checkbox>`,
}));

export const Estados: StoryObj = {
  render: () => ({
    props: { states, sizes: ['medium', 'small'] },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Hover y Focus salen solos con el mouse y el teclado; aquí se muestran fijos.</p>
        @for (sz of sizes; track sz) {
          <h2>{{ sz === 'medium' ? 'Medium' : 'Small' }}</h2>
          <table class="sb-table" style="width:auto">
            <thead><tr><th></th><th>Sin marcar</th><th>Marcado</th><th>Indeterminado</th></tr></thead>
            <tbody>
              @for (s of states; track s.label) {
                <tr><td><b>{{ s.label }}</b></td>
                  <td><rama-checkbox [class]="s.cls" [size]="sz" [disabled]="s.disabled">Texto</rama-checkbox></td>
                  <td><rama-checkbox [class]="s.cls" [size]="sz" [disabled]="s.disabled" [checked]="true">Texto</rama-checkbox></td>
                  <td><rama-checkbox [class]="s.cls" [size]="sz" [disabled]="s.disabled" [indeterminate]="true">Texto</rama-checkbox></td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>`,
  }),
};

export const ConFormulario: StoryObj = {
  name: 'Seleccionar todo, con ngModel',
  render: () => ({
    props: {
      items: [
        { label: 'Ronda de equipos rotativos', ok: true },
        { label: 'Ronda de tanques', ok: false },
        { label: 'Ronda de pozos', ok: false },
      ],
      all(items: { ok: boolean }[]) { return items.every(i => i.ok); },
      some(items: { ok: boolean }[]) { return items.some(i => i.ok) && !items.every(i => i.ok); },
      setAll(items: { ok: boolean }[], v: boolean) { items.forEach(i => (i.ok = v)); },
    },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:12px">
        <rama-checkbox [checked]="all(items)" [indeterminate]="some(items)" (checkedChange)="setAll(items, $event)">Seleccionar todas las rondas</rama-checkbox>
        <div style="display:flex;flex-direction:column;gap:12px;padding-left:32px">
          @for (it of items; track it.label) { <rama-checkbox [(ngModel)]="it.ok">{{ it.label }}</rama-checkbox> }
        </div>
      </div>`,
  }),
};
