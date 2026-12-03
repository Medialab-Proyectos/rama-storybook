import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaCalendar } from '../../lib/calendar/calendar.component';
import { RamaDatepicker } from '../../lib/calendar/datepicker.component';
import { figma, lower, syncOpen } from '../figma';

// Fechas fijas del ejemplo de Figma: hoy 17 de mayo de 2025, días anteriores deshabilitados.
const today = new Date(2025, 4, 17);

const meta: Meta = {
  title: 'Organismos/Datepicker',
  component: RamaDatepicker,
  decorators: [moduleMetadata({ imports: [RamaCalendar, RamaDatepicker] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

const fecha = (t: string): Date | null => {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(t ?? '');
  return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
};

export const Playground = figma({
  'State': ['Enable', 'Full', 'Disabled', 'Focus', 'Error'], 'Size': ['Medium', 'Small'], 'Label Text': 'Choose a date', 'Obligatory': true, 'Tooltip': false, 'Show Text': true, 'Input Text': 'DD/MM/AAAA', 'Date': '15/10/2026', 'Show Trail Icon': true, 'Show Support Text': true, 'Support Text': 'DD/MM/AAAA',
}, p => ({
  props: {
    label: p['Label Text'], required: p['Obligatory'], tip: p['Tooltip'] ? 'Información adicional' : undefined, ph: p['Show Text'] ? p['Input Text'] : '', icon: p['Show Trail Icon'],
    help: p['Show Support Text'] ? p['Support Text'] : '', error: p['State'] === 'Error' ? (p['Support Text'] || 'Error') : undefined, disabled: p['State'] === 'Disabled', value: ['Full', 'Focus'].includes(p['State']) && p['Show Text'] ? fecha(p['Date']) : null, size: lower(p['Size']),
    foco: p['State'] === 'Focus', sync: syncOpen,
  },
  template: `<div style="min-height:520px"><rama-datepicker #d [size]="size" [label]="label" [required]="required" [labelTooltip]="tip" [placeholder]="ph" [showIcon]="icon" [helpText]="help" [error]="error" [disabled]="disabled" [value]="value" />{{ sync(d, foco) }}</div>`,
}));

export const Uso: StoryObj = {
  render: () => ({
    props: { today, d1: null, d2: today, r: { start: null, end: null } },
    template: `
      <div class="sb-doc" style="min-height:560px">
        <p class="sb-lead">Se abre con clic, Enter o flecha abajo; se cierra con Escape, «Cancelar» o clic afuera.</p>
        <div style="display:flex;gap:32px;align-items:flex-start;flex-wrap:wrap">
          <rama-datepicker label="Fecha de la ronda" [required]="true" [today]="today" [min]="today" [(value)]="d1" />
          <rama-datepicker label="Fecha del turno" [required]="true" [today]="today" [(value)]="d2" />
          <rama-datepicker mode="range" label="Periodo del reporte" [required]="true" [today]="today" [(range)]="r" />
        </div>
      </div>`,
  }),
};

export const Estados: StoryObj = {
  render: () => ({
    props: { today },
    template: `
      <div class="sb-doc" style="display:flex;gap:32px;flex-wrap:wrap">
        <div><code>Enable</code><br><br><rama-datepicker label="Fecha de la ronda" [required]="true" /></div>
        <div><code>Full</code><br><br><rama-datepicker label="Fecha de la ronda" [required]="true" [value]="today" /></div>
        <div><code>Disabled</code><br><br><rama-datepicker label="Fecha de la ronda" [required]="true" [disabled]="true" /></div>
        <div><code>Error</code><br><br><rama-datepicker label="Fecha de la ronda" [required]="true" error="Ingresa una fecha válida" /></div>
      </div>`,
  }),
};

export const Tamanos: StoryObj = {
  name: 'Tamaños',
  render: () => ({
    props: { today },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Medium por defecto; Small en formularios densos.</p>
        <div style="display:flex;gap:32px;flex-wrap:wrap;align-items:flex-start">
          <div><code>Medium</code><br><br><rama-datepicker label="Fecha de la ronda" [required]="true" [today]="today" /></div>
          <div><code>Small</code><br><br><rama-datepicker size="small" label="Fecha de la ronda" [required]="true" [today]="today" /></div>
          <div><code>Small · Full</code><br><br><rama-datepicker size="small" label="Fecha de la ronda" [required]="true" [today]="today" [value]="today" /></div>
          <div><code>Small · Disabled</code><br><br><rama-datepicker size="small" label="Fecha de la ronda" [required]="true" [disabled]="true" /></div>
          <div><code>Small · Error</code><br><br><rama-datepicker size="small" label="Fecha de la ronda" [required]="true" error="Ingresa una fecha válida" /></div>
        </div>
      </div>`,
  }),
};

export const Ejemplo: StoryObj = {
  name: 'Ejemplo',
  render: () => ({
    props: { today, d1: null, d2: today, r: { start: today, end: today } },
    template: `
      <div class="sb-doc" style="min-height:520px">
        <p class="sb-lead">Campos sin texto de apoyo, con fecha y con rango.</p>
        <div style="display:flex;gap:62px;align-items:flex-start;flex-wrap:wrap">
          <rama-datepicker label="Fecha de la ronda" [required]="true" helpText="" [today]="today" [min]="today" [(value)]="d1" />
          <rama-datepicker label="Fecha del turno" [required]="true" helpText="" [today]="today" [min]="today" [(value)]="d2" />
          <rama-datepicker mode="range" label="Periodo del reporte" [required]="true" helpText="" [today]="today" [min]="today" [(range)]="r" />
        </div>
      </div>`,
  }),
};
