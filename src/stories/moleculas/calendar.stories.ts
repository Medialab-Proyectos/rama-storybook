import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaCalendar } from '../../lib/calendar/calendar.component';
import { RamaDatepicker } from '../../lib/calendar/datepicker.component';
import { figma } from '../figma';

// Fechas fijas del ejemplo de Figma: hoy 17 de mayo de 2025, días anteriores deshabilitados.
const today = new Date(2025, 4, 17);

const meta: Meta = {
  title: 'Moléculas/Calendar',
  component: RamaCalendar,
  decorators: [moduleMetadata({ imports: [RamaCalendar, RamaDatepicker] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({ 'Calendar': ['Simple', 'Range'] }, p => ({
  props: { today, value: today, range: { start: new Date(2025, 4, 19), end: new Date(2025, 4, 23) }, mode: p['Calendar'] === 'Range' ? 'range' : 'single' },
  template: `<rama-calendar [mode]="mode" [today]="today" [(value)]="value" [(range)]="range" />`,
}));

export const Simple: StoryObj = {
  render: () => ({
    props: { today, value: today },
    template: `
      <div class="sb-doc">
        <rama-calendar [today]="today" [min]="today" [(value)]="value" />
      </div>`,
  }),
};

export const Rango: StoryObj = {
  render: () => ({
    props: { today, range: { start: today, end: new Date(2025, 4, 19) } },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">El primer clic marca el inicio y el segundo el fin.</p>
        <rama-calendar mode="range" [today]="today" [min]="today" [(range)]="range" />
      </div>`,
  }),
};

