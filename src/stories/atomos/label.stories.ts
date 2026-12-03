import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaLabel } from '../../lib/input/label.component';
import { RamaInput } from '../../lib/input/input.component';
import { figma, pick, lower } from '../figma';

const meta: Meta = {
  title: 'Átomos/Label',
  component: RamaLabel,
  decorators: [moduleMetadata({ imports: [RamaLabel, RamaInput] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({
  'Size': pick('Medium', 'Small', 'Medium'), 'Color': pick('Primary', 'Secondary', 'Primary', 'Disabled'), 'Label Text': 'Label', 'Obligatory': true, 'Tooltip': true,
}, p => ({
  props: { size: lower(p['Size']), color: lower(p['Color']), label: p['Label Text'], required: p['Obligatory'], tooltip: p['Tooltip'] ? 'Información adicional' : undefined },
  template: `<rama-label [size]="size" [color]="color" [required]="required" [tooltip]="tooltip">{{ label }}</rama-label>`,
}));

export const Etiqueta: StoryObj = {
  name: 'Label',
  render: () => ({
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Medium y Small, en color Primary, Secondary o Disabled.</p>
        <div style="display:grid;grid-template-columns:repeat(3,max-content);gap:16px 48px;align-items:center">
          <rama-label [required]="true" tooltip="Información adicional">Primary</rama-label>
          <rama-label color="secondary" [required]="true" tooltip="Información adicional">Secondary</rama-label>
          <rama-label color="disabled" [required]="true" tooltip="Información adicional">Disabled</rama-label>
          <rama-label size="small" [required]="true" tooltip="Información adicional">Primary</rama-label>
          <rama-label size="small" color="secondary" [required]="true" tooltip="Información adicional">Secondary</rama-label>
          <rama-label size="small" color="disabled" [required]="true" tooltip="Información adicional">Disabled</rama-label>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;max-width:800px;margin-top:32px">
          <rama-input size="small" label="Cargo del responsable" labelColor="primary" placeholder="Supervisor de estación" />
          <rama-input size="small" label="Cargo del responsable" labelColor="secondary" placeholder="Supervisor de estación" />
        </div>
      </div>`,
  }),
};
