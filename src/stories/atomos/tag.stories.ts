import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaTag } from '../../lib/tag/tag.component';
import { avatarPlaceholder } from '../shared/avatar-placeholder';
import { figma, pick, lower } from '../figma';

const sizes = ['xs', 'small', 'medium', 'large'];

type Args = RamaTag & { label: string };

const meta: Meta<Args> = {
  title: 'Átomos/Tag',
  component: RamaTag,
  decorators: [moduleMetadata({ imports: [RamaTag] })],
  parameters: { layout: 'padded' },
  argTypes: {
    theme: { control: 'inline-radio', options: ['neutral', 'primary'] },
    line: { control: 'inline-radio', options: ['solid', 'dashed'] },
    size: { control: 'inline-radio', options: sizes },
  },
  args: { label: 'Tag Label', theme: 'neutral', line: 'solid', size: 'small', closable: true },
};
export default meta;

export const Playground = figma({
  'Theme': ['Neutral', 'Primary'], 'Line': ['Solid', 'Dashed'], 'Size': pick('Small', 'XS', 'Small', 'Medium', 'Large'), 'Show Text': true, 'Text': 'Tag Label',
  'Show Lead Icon': true, 'Lead Icon': ['add', 'info-circle'], 'Show Lead Number': true, 'Lead Number Text': '2', 'Lead Avatar': true, 'Lead Dot': true,
  'Trail Dot': true, 'Trail Avatar': true, 'Show Trail Number': true, 'Trail Number Text': '2', 'Show Close': true,
}, p => ({
  props: {
    theme: lower(p['Theme']), line: lower(p['Line']), size: lower(p['Size']), text: p['Show Text'] ? p['Text'] : '', lead: p['Show Lead Icon'] ? p['Lead Icon'] : undefined,
    count: p['Show Lead Number'] ? p['Lead Number Text'] : null, avatar: p['Lead Avatar'] ? avatarPlaceholder : undefined, dot: p['Lead Dot'],
    trailDot: p['Trail Dot'], trailAvatar: p['Trail Avatar'] ? avatarPlaceholder : undefined, trailCount: p['Show Trail Number'] ? p['Trail Number Text'] : null, cerrable: p['Show Close'],
  },
  template: `<rama-tag [theme]="theme" [line]="line" [size]="size" [leadIcon]="lead" [count]="count" [avatar]="avatar" [dot]="dot" [trailDot]="trailDot" [trailAvatar]="trailAvatar" [trailCount]="trailCount" [closable]="cerrable">{{ text }}</rama-tag>`,
}));

export const Variantes: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Tema × línea × tamaño',
  render: (args) => ({
    props: { ...args, sizes, avatarPlaceholder, combos: [
      { theme: 'neutral', line: 'solid' }, { theme: 'primary', line: 'solid' },
      { theme: 'neutral', line: 'dashed' }, { theme: 'primary', line: 'dashed' },
    ] },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Los tags solo llevan borde, sin fondo. La línea punteada indica un valor sugerido o pendiente de confirmar. Todos los elementos son opcionales.</p>
        <div style="overflow-x:auto"><table class="sb-table" style="width:auto">
          <thead><tr><th></th>@for (c of combos; track $index) { <th>{{ c.theme }} · {{ c.line }}</th> }</tr></thead>
          <tbody>
            @for (s of sizes; track s) {
              <tr><td><b>{{ s }}</b></td>
                @for (c of combos; track $index) {
                  <td><rama-tag [theme]="c.theme" [line]="c.line" [size]="s" leadIcon="add" [count]="2" [avatar]="avatarPlaceholder" [dot]="true"
                    [trailDot]="true" [trailAvatar]="avatarPlaceholder" [trailCount]="2" [closable]="true">{{ label }}</rama-tag></td>
                }
              </tr>
            }
          </tbody>
        </table></div>
      </div>`,
  }),
};

export const Filtros: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Uso como filtros',
  render: () => ({
    props: { filtros: ['Área Campo 3.2', 'Turno A', 'Operador de campo'], quitar(f: string[], x: string) { f.splice(f.indexOf(x), 1); } },
    template: `
      <div class="sb-doc" style="display:flex;gap:8px;flex-wrap:wrap">
        @for (f of filtros; track f) { <rama-tag theme="primary" size="small" [closable]="true" (closed)="quitar(filtros, f)">{{ f }}</rama-tag> }
        <rama-tag line="dashed" size="small" leadIcon="add">Agregar filtro</rama-tag>
      </div>`,
  }),
};
