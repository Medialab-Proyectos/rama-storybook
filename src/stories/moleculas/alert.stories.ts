import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaAlert } from '../../lib/alert/alert.component';
import { figma, lower } from '../figma';

const states = ['success', 'information', 'error'];
type Args = RamaAlert & { description: string };

const meta: Meta<Args> = {
  title: 'Moléculas/Alert',
  component: RamaAlert,
  decorators: [moduleMetadata({ imports: [RamaAlert] })],
  parameters: { layout: 'padded' },
  argTypes: {
    state: { control: 'inline-radio', options: states },
    variant: { control: 'inline-radio', options: ['default', 'compact'] },
  },
  args: {
    state: 'success', variant: 'default', dismissible: true,
    title: '¡Entrega de turno guardada con éxito!',
    description: 'El reporte de la entrega de turno se ha creado y guardado correctamente.',
  },
};
export default meta;

export const Playground = figma({
  'State': ['Success', 'Information', 'Error'], 'Size': ['Large', 'Small'], 'Title2': true, 'Title': '¡La vigencia futura creada con éxito!', 'Description2': true, 'Description': 'La vigencia futura se ha creado y guardado correctamente', 'Show Close': true,
}, p => ({
  props: { state: lower(p['State']), variant: p['Size'] === 'Small' ? 'compact' : 'default', title: p['Title2'] ? p['Title'] : undefined, text: p['Description2'] ? p['Description'] : '', cerrable: p['Show Close'] },
  template: `<div style="max-width:816px"><rama-alert [state]="state" [variant]="variant" [title]="title" [dismissible]="cerrable">{{ text }}</rama-alert></div>`,
}));

export const Estados: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  render: () => ({
    props: {
      items: [
        { state: 'success', title: '¡Ronda guardada con éxito!', text: 'La ronda se ha registrado y guardado correctamente.' },
        { state: 'information', title: 'Entrega de turno pendiente', text: 'El Supervisor de Estación aún no ha aceptado el reporte del turno anterior.' },
        { state: 'error', title: 'No se pudo guardar la directriz', text: 'Ocurrió un error inesperado al guardar. Intenta de nuevo en unos minutos.' },
      ],
    },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:24px;max-width:816px">
        @for (a of items; track a.state) { <rama-alert [state]="a.state" [title]="a.title">{{ a.text }}</rama-alert> }
      </div>`,
  }),
};

export const Tamanos: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Tamaños: Large y Small',
  render: () => ({
    template: `
      <div class="sb-doc" style="max-width:816px">
        <h3>Large</h3>
        <p class="sb-lead">Cuando el mensaje es lo principal de la pantalla, como el resultado de una acción.</p>
        <rama-alert state="success" title="¡Ronda enviada con éxito!">La ronda se envió al Supervisor de Estación para su revisión.</rama-alert>
        <h3 style="margin-top:32px">Small</h3>
        <p class="sb-lead">Cuando acompaña otro contenido: una tabla, un formulario, una tarjeta o un panel. Se usa con <code>variant="compact"</code>.</p>
        <rama-alert state="success" variant="compact" title="¡Ronda enviada con éxito!">La ronda se envió al Supervisor de Estación para su revisión.</rama-alert>
      </div>`,
  }),
};

export const Partes: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Partes opcionales: título y cerrar',
  render: () => ({
    template: `
      <div class="sb-doc" style="max-width:816px">
        <h3>Completa</h3>
        <p class="sb-lead">La opción por defecto: título, descripción y botón de cerrar.</p>
        <rama-alert state="error" title="No se pudo guardar la ronda">Revisa tu conexión e intenta de nuevo.</rama-alert>
        <h3 style="margin-top:32px">Sin título</h3>
        <p class="sb-lead">Cuando el mensaje cabe en una sola frase. No envíes <code>title</code>.</p>
        <rama-alert state="information">Las rondas del turno A8 se habilitan a las 06:00.</rama-alert>
        <h3 style="margin-top:32px">Sin botón de cerrar</h3>
        <p class="sb-lead">Cuando el aviso debe verse hasta que la situación se resuelva. Usa <code>[dismissible]="false"</code>.</p>
        <rama-alert state="information" title="Entrega de turno pendiente" [dismissible]="false">El Supervisor de Estación aún no ha aceptado el reporte del turno anterior.</rama-alert>
      </div>`,
  }),
};

export const EnPagina: StoryObj<Args> = {
  name: 'Ejemplo en una página',
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => ({
    template: `
      <div style="background:var(--rama-bg-default-white);min-height:100vh;font-family:var(--rama-font)">
        <div style="height:80px;background:var(--rama-bg-subtle);border-bottom:var(--rama-border-width-thin) solid var(--rama-border-inset)"></div>
        <div style="max-width:1440px;margin:0 auto;padding:var(--rama-space-24) clamp(16px,5.5vw,80px);display:flex;flex-direction:column;gap:var(--rama-space-24)">
          <rama-alert state="success" variant="compact" title="¡Rondas por corregir enviadas con éxito!">Tu envío se procesó correctamente. Se envió a las áreas correspondientes para que continúen con la gestión.</rama-alert>
          <div>
            <p style="margin:0;font-size:20px;line-height:24px;font-weight:var(--rama-weight-bold);color:var(--rama-text-default-black)">Rondas por corregir</p>
            <p style="margin:4px 0 0;font-size:16px;line-height:24px;color:var(--rama-text-muted)">Contenido de la página (tabla, filtros…) debajo de la alerta.</p>
          </div>
        </div>
      </div>`,
  }),
};
