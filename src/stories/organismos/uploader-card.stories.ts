import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaUploader, UploadItem } from '../../lib/uploader/uploader.component';
import { signal } from '@angular/core';
import { useArgs } from 'storybook/preview-api';
import { RamaUploaderCard, UploaderCardState } from '../../lib/uploader/uploader-card.component';
import { RamaUploaderButton } from '../../lib/uploader/uploader-button.component';
import { figma } from '../figma';

const meta: Meta<RamaUploaderCard> = {
  title: 'Organismos/Uploader masivo',
  component: RamaUploaderCard,
  decorators: [moduleMetadata({ imports: [RamaUploader, RamaUploaderCard, RamaUploaderButton] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

const TYPES: Record<string, string[]> = { Interaction: ['Enable', 'Disabled', 'Uploading'], Success: ['Success', 'Success-2actions'], Error: ['Invalid', 'Error', 'Partial'] };
const typeOf = (status: string) => Object.keys(TYPES).find(t => TYPES[t].includes(status))!;
const STATE: Record<string, UploaderCardState> = { Enable: 'default', Disabled: 'disabled', Uploading: 'loading', Success: 'success', 'Success-2actions': 'success', Invalid: 'error-message', Error: 'error', Partial: 'error' };
let last = 'Interaction';

/** Como en Figma, Status y Type van de la mano: al cambiar uno, el otro se ajusta a una variante que existe. */
export const Playground: StoryObj<any> = {
  ...figma({ 'Status': Object.values(TYPES).flat(), 'Type': Object.keys(TYPES) }, p => ({
    props: {
      state: STATE[p['Status']], tercero: p['Status'] === 'Success-2actions' ? 'Consultar documento' : '', parcial: p['Status'] === 'Partial',
    },
    template: `<rama-uploader-card [state]="state" [thirdLabel]="tercero" successMessage="¡La vigencia futura creada con éxito!"
      [errorTitle]="parcial ? 'No pudimos completar todos los cálculos anuales' : 'No pudimos subir tu documento. Verifica tu conexión e intenta nuevamente.'"
      [errorText]="parcial ? 'Se procesaron 100 de 120 registros. Las observaciones fueron resaltadas en el documento para que las revises y ajustes. Una vez corregido, podrás volver a cargarlo.' : ''"
      [errorActionLabel]="parcial ? 'Consultar documento' : ''" />`,
  })),
  decorators: [(story, context) => {
    const [args, updateArgs] = useArgs();
    const p = { ...context.args, ...args } as Record<string, string>;
    const owner = typeOf(p['Status']);
    if (p['Type'] !== owner) {
      const next = p['Type'] !== last ? { Status: TYPES[p['Type']][0] } : { Type: owner };
      last = next.Type ?? p['Type'];
      setTimeout(() => updateArgs(next));
    } else last = owner;
    return story();
  }],
};

export const Estados: StoryObj<RamaUploaderCard> = {
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:40px">
        <div><code>Enable</code><br><br><rama-uploader-card  /></div>
        <div><code>Disabled</code><br><br><rama-uploader-card state="disabled" /></div>
        <div><code>Uploading</code><br><br><rama-uploader-card state="loading" /></div>
        <div><code>Cálculos</code><br><br><rama-uploader-card state="analysis" progress="100 de 120" /></div>
        <div><code>Success</code><br><br><rama-uploader-card state="success" thirdLabel="" successMessage="¡La vigencia futura creada con éxito!" /></div>
        <div><code>Success-2actions</code><br><br><rama-uploader-card state="success" thirdLabel="Consultar documento" successMessage="¡La vigencia futura creada con éxito!" /></div>
        <div><code>Invalid</code><br><br><rama-uploader-card state="error-message" /></div>
        <div><code>Error</code><br><br><rama-uploader-card state="error" errorTitle="No pudimos subir tu documento. Verifica tu conexión e intenta nuevamente." errorText="" errorActionLabel="" /></div>
        <div><code>Partial</code><br><br><rama-uploader-card state="error" errorTitle="No pudimos completar todos los cálculos anuales" errorText="Se procesaron 100 de 120 registros. Las observaciones fueron resaltadas en el documento para que las revises y ajustes. Una vez corregido, podrás volver a cargarlo." /></div>
      </div>`,
  }),
};

export const Flujo: StoryObj<RamaUploaderCard> = {
  render: () => {
    // Storybook corre sin zone.js: el estado va en signals para que los setTimeout repinten la tarjeta.
    const state = signal<UploaderCardState>('default');
    const avance = signal('');
    return {
      props: {
        state, avance,
        subir() {
          state.set('loading');
          setTimeout(() => { state.set('analysis'); avance.set('60 de 120'); }, 1200);
          setTimeout(() => avance.set('120 de 120'), 2200);
          setTimeout(() => state.set('success'), 3000);
        },
        reiniciar() { state.set('default'); avance.set(''); },
      },
      template: `
        <div class="sb-doc">
          <p class="sb-lead">Elige un archivo: se sube, se procesa y termina en Success.</p>
          <rama-uploader-card [state]="state()" [progress]="avance()" (fileSelected)="subir()" (replace)="reiniciar()" />
        </div>`,
    };
  },
};
