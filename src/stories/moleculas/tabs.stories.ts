import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaTabs, TabItem } from '../../lib/tabs/tabs.component';
import { figma, pick, stateClass } from '../figma';

const principal: TabItem[] = [
  { label: 'Por realizar', icon: 'add', count: 4, dot: true },
  { label: 'Por finalizar', icon: 'add', count: 2, dot: true },
  { label: 'Finalizadas', icon: 'add', count: 9 },
  { label: 'Archivadas', icon: 'add', count: 0, disabled: true },
];
const soloTexto: TabItem[] = [{ label: 'Por realizar' }, { label: 'Por finalizar' }, { label: 'Finalizadas' }];
const secundaria: TabItem[] = [
  { label: 'Seguridad de procesos' }, { label: 'Integridad' }, { label: 'Disponibilidad' },
];

const meta: Meta<RamaTabs> = {
  title: 'Moléculas/Tabs',
  component: RamaTabs,
  decorators: [moduleMetadata({ imports: [RamaTabs] })],
  parameters: { layout: 'padded' },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary'] } },
  args: { variant: 'primary', tabs: principal, selected: 0, ariaLabel: 'Estados de ronda' },
};
export default meta;

export const PlaygroundPrincipal = figma({ 'State': ['Enable', 'Hover', 'Pressed', 'Disabled'], 'Show Text': true, 'Text': 'Tab Label', 'Show Lead Icon': true, 'Lead Icon': ['add', 'info-circle'], 'Dot': true, 'Show Number': true, 'Number Text': '2' }, p => ({
  props: {
    cls: stateClass(p['State']) === 'is-hover' ? 'is-hover' : '', selected: p['State'] === 'Pressed' ? 1 : 0,
    tabs: [0, 1].map(i => ({ label: p['Show Text'] ? p['Text'] : '', icon: p['Show Lead Icon'] ? p['Lead Icon'] : undefined, dot: p['Dot'], count: p['Show Number'] ? Number(p['Number Text']) || 0 : undefined, disabled: i === 1 && p['State'] === 'Disabled' })),
  },
  template: `<rama-tabs [class]="cls" [tabs]="tabs" [selected]="selected" ariaLabel="Ejemplo" />`,
}));

export const PlaygroundSecundaria = figma({ 'Tabs': pick('3', '1', '2', '3', '4', '5'), 'State': ['Enable', 'Hover', 'Pressed'], 'Show Text': true, 'Text': 'Tab Label', 'Show Lead Icon': true, 'Lead Icon': ['add', 'info-circle'], 'Dot': true, 'Show Number': true, 'Number Text': '2' }, p => ({
  props: {
    cls: p['State'] === 'Hover' ? 'is-hover' : '', selected: p['State'] === 'Pressed' ? 1 : 0,
    tabs: Array.from({ length: Number(p['Tabs']) }, () => ({ label: p['Show Text'] ? p['Text'] : '', icon: p['Show Lead Icon'] ? p['Lead Icon'] : undefined, dot: p['Dot'], count: p['Show Number'] ? Number(p['Number Text']) || 0 : undefined })),
  },
  template: `<rama-tabs variant="secondary" [class]="cls" [tabs]="tabs" [selected]="selected" ariaLabel="Ejemplo" />`,
}));

export const Principal: StoryObj<RamaTabs> = {
  parameters: { controls: { disable: true } },
  name: 'Principal · estados',
  render: () => ({
    props: {
      principal, soloTexto,
      estados: ['Enable', 'Hover', 'Pressed', 'Disabled'].map(s => ({ label: s, icon: 'add', count: 2, dot: true, disabled: s === 'Disabled' })),
    },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Ícono, contador y punto son opcionales.</p>
        <h2>Estados (Enable · Hover · Pressed · Disabled)</h2>
        <rama-tabs class="is-hover" [tabs]="estados" [selected]="2" ariaLabel="Estados" />
        <h2>En grupo</h2>
        <p class="sb-lead">Hover y foco se muestran fijos en la segunda pestaña; la cuarta está deshabilitada.</p>
        <div style="display:flex;flex-direction:column;gap:16px">
          <rama-tabs [tabs]="principal" ariaLabel="Default" />
          <rama-tabs class="is-hover" [tabs]="principal" ariaLabel="Hover" />
          <rama-tabs class="is-focus" [tabs]="principal" ariaLabel="Focus" />
        </div>
        <h2>Solo texto</h2>
        <rama-tabs [tabs]="soloTexto" ariaLabel="Solo texto" />
      </div>`,
  }),
};

export const Secundaria: StoryObj<RamaTabs> = {
  parameters: { controls: { disable: true } },
  name: 'Secundaria (subrayado)',
  render: () => ({
    props: {
      sets: [1, 2, 3, 4, 5].map(n => [...secundaria, { label: 'Reportes' }, { label: 'Ajustes' }].slice(0, n)),
      completa: [
        { label: 'Seguridad', icon: 'add', dot: true, count: 2 },
        { label: 'Integridad', icon: 'add', dot: true, count: 2 },
        { label: 'Disponibilidad', icon: 'add', dot: true, count: 2 },
      ] as TabItem[],
      conDeshabilitada: [
        { label: 'Seguridad', icon: 'add', dot: true, count: 2 },
        { label: 'Integridad', icon: 'add', dot: true, count: 2 },
        { label: 'Disponibilidad', icon: 'add', dot: true, count: 2, disabled: true },
      ] as TabItem[],
    },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:16px">
        <p class="sb-lead" style="margin:0">De 1 a 5 pestañas. Hover, Pressed y Focus se muestran fijos.</p>
        @for (s of sets; track $index) { <rama-tabs variant="secondary" [tabs]="s" ariaLabel="Secciones" /> }
        <p class="sb-lead" style="margin:16px 0 0">Con ícono, punto y contador opcionales</p>
        <rama-tabs variant="secondary" [tabs]="completa" ariaLabel="Secciones con contador" />
        <rama-tabs class="is-hover" variant="secondary" [tabs]="completa" ariaLabel="Secciones con contador, hover" />
        <p class="sb-lead" style="margin:16px 0 0">Deshabilitada</p>
        <rama-tabs variant="secondary" [tabs]="conDeshabilitada" ariaLabel="Secciones con una deshabilitada" />
      </div>`,
  }),
};
