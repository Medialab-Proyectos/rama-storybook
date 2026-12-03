import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaBadge } from '../../lib/badge/badge.component';
import { avatarPlaceholder } from '../shared/avatar-placeholder';
import { figma, pick, lower } from '../figma';

const types = ['primary', 'info', 'success', 'caution', 'warning', 'error', 'error-okr', 'neutral'];
const nombres: Record<string, string> = { primary: 'Primary', info: 'Info', success: 'Success', caution: 'Caution', warning: 'Warning', error: 'Error normal', 'error-okr': 'Error OKR', neutral: 'Neutral' };
const sizes = ['small', 'medium', 'large'];

type Args = RamaBadge & { label: string };

const meta: Meta<Args> = {
  title: 'Átomos/Badge',
  component: RamaBadge,
  decorators: [moduleMetadata({ imports: [RamaBadge] })],
  parameters: { layout: 'padded' },
  argTypes: {
    type: { control: 'select', options: types },
    size: { control: 'inline-radio', options: sizes },
    leadIcon: { control: 'select', options: [undefined, 'add', 'info-circle'] },
  },
  args: { label: 'Tag Label', type: 'primary', size: 'medium', leadIcon: 'add', count: 2, dot: true, closable: true },
};
export default meta;

export const Playground = figma({
  'Type': pick('Primary', 'Primary', 'Info', 'Success', 'Caution', 'Warning', 'Error normal', 'Error OKR', 'Neutral'), 'Size': pick('Medium', 'Small', 'Medium', 'Large'),
  'Show Text': true, 'Text': 'Tag Label', 'Show Lead Icon': true, 'Lead Icon': ['add', 'info-circle'], 'Show Number': true, 'Number Text': '2', 'Avatar': true, 'Dot': true, 'Show Close': true,
}, p => ({
  props: {
    type: p['Type'] === 'Error normal' ? 'error' : lower(p['Type']).replace(' ', '-'), size: lower(p['Size']), text: p['Show Text'] ? p['Text'] : '', lead: p['Show Lead Icon'] ? p['Lead Icon'] : undefined, count: p['Show Number'] ? p['Number Text'] : null,
    avatar: p['Avatar'] ? avatarPlaceholder : undefined, dot: p['Dot'], cerrable: p['Show Close'],
  },
  template: `<rama-badge [type]="type" [size]="size" [leadIcon]="lead" [count]="count" [avatar]="avatar" [dot]="dot" [closable]="cerrable">{{ text }}</rama-badge>`,
}));

export const TiposYTamanos: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Tipos × tamaños',
  render: (args) => ({
    props: { ...args, types, sizes, avatarPlaceholder, nombres },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Todos los elementos son opcionales.</p>
        <div style="overflow-x:auto"><table class="sb-table" style="width:auto">
          <thead><tr><th></th>@for (s of sizes; track s) { <th>{{ s }}</th> }</tr></thead>
          <tbody>
            @for (t of types; track t) {
              <tr><td><b>{{ nombres[t] }}</b><br><code>{{ t }}</code></td>
                @for (s of sizes; track s) {
                  <td><rama-badge [type]="t" [size]="s" leadIcon="add" [count]="2" [avatar]="avatarPlaceholder" [dot]="true" [closable]="true">{{ label }}</rama-badge></td>
                }
              </tr>
            }
          </tbody>
        </table></div>
      </div>`,
  }),
};

export const UsoComun: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Uso común',
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <rama-badge type="success" [dot]="true">Cerrada</rama-badge>
        <rama-badge type="info" [dot]="true">En ejecución</rama-badge>
        <rama-badge type="warning" [dot]="true">Abierta</rama-badge>
        <rama-badge type="error" [count]="3">Incidentes</rama-badge>
        <rama-badge type="caution">Por revisar</rama-badge>
        <rama-badge type="neutral" [closable]="true">Turno A</rama-badge>
      </div>`,
  }),
};
