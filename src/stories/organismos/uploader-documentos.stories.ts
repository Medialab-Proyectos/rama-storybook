import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaUploader, UploadItem } from '../../lib/uploader/uploader.component';
import { RamaUploaderCard } from '../../lib/uploader/uploader-card.component';
import { RamaUploaderButton } from '../../lib/uploader/uploader-button.component';
import { RamaFileState } from '../../lib/uploader/file-state.component';
import { figma, pick } from '../figma';

const meta: Meta<RamaUploader> = {
  title: 'Organismos/Uploader de documentos',
  component: RamaUploader,
  decorators: [moduleMetadata({ imports: [RamaUploader, RamaUploaderCard, RamaUploaderButton, RamaFileState] })],
  parameters: { layout: 'padded' },
  args: { multiple: true, maxFiles: 10, maxSizeMb: 10, accept: '.pdf,.xls,.xlsx', disabled: false },
};
export default meta;

export const Playground = figma({ 'Type': pick('Error', 'Enable', 'Disabled', 'Loading', 'Error', 'Success', 'Complete disabled'), 'Success Notification': true, 'Error notification': true, 'Second button': true }, p => ({
  props: {
    disabled: p['Type'] === 'Disabled', ok: p['Success Notification'], err: p['Error notification'], segundo: p['Second button'] ? 'Descargar plantilla' : '', max: p['Type'] === 'Complete disabled' ? 2 : 10,
    items: ({ Enable: [], Disabled: [] } as any)[p['Type']] ?? [1, 2].map(id => ({ id, name: 'Acta de entrega ' + id + '.pdf', size: 1000, status: p['Type'] === 'Loading' ? 'loading' : p['Type'] === 'Error' && id === 2 ? 'error' : 'success', error: 'El documento debe ser tipo PDF o Excel y no superar los 10 MB.' })),
  },
  template: `<rama-uploader [items]="items" [disabled]="disabled" [showSuccess]="ok" [showErrorNotification]="err" [secondLabel]="segundo" [maxFiles]="max" />`,
}));

const sample: UploadItem[] = [
  { id: 901, name: 'Acta_entrega_turno_Area_3.2.pdf', size: 320_000, status: 'loading' },
  { id: 902, name: 'Registro_rondas_turno_A.xlsx', size: 512_000, status: 'success' },
  { id: 903, name: 'Evidencia_fuga_Bomba_P-101.png', size: 2_100_000, status: 'error', error: 'El documento debe ser tipo PDF o Excel y no superar los 10 MB.' },
];

export const EstadosDeArchivo: StoryObj<RamaUploader> = {
  parameters: { controls: { disable: true } },
  name: 'Estados de archivo',
  render: () => ({
    props: { items: sample },
    template: `<rama-uploader [(items)]="items" />`,
  }),
};

export const Deshabilitado: StoryObj<RamaUploader> = {
  parameters: { controls: { disable: true } },
  render: () => ({ template: `<rama-uploader [disabled]="true" />` }),
};

export const ConDescarga: StoryObj<RamaUploader> = {
  parameters: { controls: { disable: true } },
  name: 'Con descarga',
  render: () => ({
    props: { items: [
      { id: 911, name: 'Acta de entrega de turno.pdf', size: 320_000, status: 'success' },
      { id: 912, name: 'Registro de rondas turno A.xlsx', size: 512_000, status: 'success' },
    ] as UploadItem[] },
    template: `<rama-uploader [(items)]="items" fileAction="download" [showSuccess]="false" />`,
  }),
};

export const AnchoCompleto: StoryObj<RamaUploader> = {
  parameters: { controls: { disable: true } },
  name: 'Ancho completo',
  render: () => ({
    props: { items: [{ id: 921, name: 'Acta de entrega de turno.pdf', size: 320_000, status: 'success' }] as UploadItem[] },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Con <code>[fullWidth]="true"</code> ocupa todo el contenedor.</p>
        <div style="width:424px;outline:1px dashed var(--rama-border-default)"><rama-uploader [(items)]="items" [fullWidth]="true" /></div>
      </div>`,
  }),
};

