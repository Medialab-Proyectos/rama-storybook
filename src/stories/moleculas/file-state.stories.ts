import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaFileState } from '../../lib/uploader/file-state.component';
import { figma, lower } from '../figma';

const meta: Meta = {
  title: 'Moléculas/File state',
  component: RamaFileState,
  decorators: [moduleMetadata({ imports: [RamaFileState] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({ 'Status': ['Default', 'Loading', 'Success', 'Error'], 'Icon': ['None', 'Download', 'Trash'] }, p => ({
  props: { status: lower(p['Status']), action: ({ None: 'none', Download: 'download', Trash: 'remove' } as any)[p['Icon']] },
  template: `<rama-file-state name="Acta de entrega de turno.pdf" [status]="status" [action]="action" errorMessage="El documento debe ser tipo PDF y no superar los 10 MB." />`,
}));

export const FileState: StoryObj = {
  name: 'Estados',
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:32px">
        <div><code>Default</code><br><br><rama-file-state name="Acta de entrega de turno.pdf" /></div>
        <div><code>Loading</code><br><br><rama-file-state name="Acta de entrega de turno.pdf" status="loading" /></div>
        <div><code>File loaded success</code><br><br><rama-file-state name="Acta de entrega de turno.pdf" status="success" /></div>
        <div><code>File error</code><br><br><rama-file-state name="Registro de rondas Area 3.2.docx" status="error" errorMessage="El documento debe ser tipo PDF o Excel y no superar los 10 MB." /></div>
        <div><code>File loaded + icon trash</code><br><br><rama-file-state name="Acta de entrega de turno.pdf" action="remove" /></div>
        <div><code>File loaded + Download icon</code><br><br><rama-file-state name="Acta de entrega de turno.pdf" action="download" /></div>
      </div>`,
  }),
};
