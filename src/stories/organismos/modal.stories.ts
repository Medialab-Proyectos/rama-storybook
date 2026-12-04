import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaButton } from '../../lib/button/button.component';
import { RamaModal } from '../../lib/modal/modal.component';
import { RamaTable } from '../../lib/table/table.component';
import { FORM_IMPORTS, FORM_OPTIONS, SENTENCIA_FORM } from '../shared/sentencia-form';
import { figma, pick, lower } from '../figma';

const meta: Meta<RamaModal> = {
  title: 'Organismos/Modal y Pop up',
  component: RamaModal,
  decorators: [moduleMetadata({ imports: [RamaModal, RamaButton, RamaTable, ...FORM_IMPORTS] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({ 'Type': ['Modal', 'Popup'], 'Size': pick('Medium', 'Small', 'Medium', 'Large', 'xLarge'), 'Close': true, 'ICON': true, 'Featured icon': ['Warning', 'Info', 'Error', 'Success'], 'Header · Boton': ['No', 'Yes'] }, p => ({
  props: {
    open: true, variant: p['Type'] === 'Popup' ? 'confirm' : 'form', size: lower(p['Size']), cerrable: p['Close'], tone: ({ Warning: 'caution', Info: 'information', Error: 'error', Success: 'success' } as any)[p['Featured icon']],
    icon: p['ICON'] ? undefined : null, boton: p['Header · Boton'] === 'Yes', opts: FORM_OPTIONS, title: p['Type'] === 'Popup' ? '¿Salir sin guardar?' : 'Crear sentencia',
  },
  template: `<rama-button (click)="open = true">{{ variant === 'form' ? 'Abrir modal' : 'Abrir pop up' }}</rama-button>
    <rama-modal [(open)]="open" [variant]="variant" [size]="size" [closable]="cerrable" [icon]="icon" [tone]="tone" [title]="title" [requiredNote]="variant === 'form' ? 'Los campos señalados son obligatorios*.' : undefined">
      @if (boton && variant === 'form') { <ng-container ngProjectAs="[modal-header-action]"><rama-button variant="outlined" size="xs">Añadir</rama-button></ng-container> }
      @if (variant === 'form') { ${SENTENCIA_FORM} } @else { <p>Tienes cambios sin guardar. Si sales ahora, se perderán.</p> }
      <rama-button modal-footer variant="outlined" [size]="variant === 'form' ? 'xl' : 'xs'" (click)="open = false">Cancelar</rama-button>
      <rama-button modal-footer [size]="variant === 'form' ? 'xl' : 'xs'" (click)="open = false">{{ variant === 'form' ? 'Guardar' : 'Salir sin guardar' }}</rama-button>
    </rama-modal>`,
}));

const TONES = [
  { tone: 'caution', label: 'Warning', when: 'Algo puede perderse o cambiar si la persona continúa.', title: '¿Salir sin guardar?', text: 'Tienes cambios en la entrega de turno. Si sales ahora, se perderán.', cancel: 'Seguir editando', action: 'Salir sin guardar' },
  { tone: 'error', label: 'Error', when: 'La acción elimina algo o no se puede deshacer.', title: '¿Eliminar la tarea de la ronda?', text: 'La tarea «Presión de descarga Bomba P-101» se eliminará de la plantilla. Esta acción no se puede deshacer.', cancel: 'Cancelar', action: 'Eliminar tarea' },
  { tone: 'information', label: 'Info', when: 'Hay un dato que se debe leer antes de seguir. Lleva un solo botón.', title: 'Estás trabajando sin conexión', text: 'Los registros de la Estación Castilla 2 quedan en este dispositivo y se envían al recuperar la conexión.', cancel: '', action: 'Entendido' },
  { tone: 'success', label: 'Success', when: 'Terminó un proceso y hay que elegir qué hacer después.', title: 'Entrega de turno enviada', text: 'El Supervisor de Estación ya puede revisarla.', cancel: 'Ver entrega', action: 'Ir al inicio' },
];

export const Elegir: StoryObj<RamaModal> = {
  name: '¿Pop up o Modal?',
  render: () => ({
    template: `
      <div class="sb-doc" style="overflow-x:auto">
        <table class="sb-table" style="margin:0;min-width:560px">
          <thead><tr><th scope="col"></th><th scope="col">Pop up</th><th scope="col">Modal</th></tr></thead>
          <tbody>
            <tr><th scope="row">Sirve para</th><td>Decidir o leer un aviso</td><td>Completar una tarea corta</td></tr>
            <tr><th scope="row">Contenido</th><td>Ícono, título y una o dos frases</td><td>Formulario o tabla</td></tr>
            <tr><th scope="row">Botones</th><td>Uno o dos, centrados</td><td>Uno o dos, a la derecha del pie</td></tr>
            <tr><th scope="row">En celular</th><td>Ventana centrada, con los botones apilados</td><td>Se abre desde abajo, a todo el ancho</td></tr>
            <tr><th scope="row">Small</th><td>358 px</td><td>390 px</td></tr>
            <tr><th scope="row">Medium</th><td>400 px</td><td>700 px</td></tr>
            <tr><th scope="row">Large</th><td>571 px</td><td>1054 px</td></tr>
            <tr><th scope="row">xLarge</th><td>700 px</td><td>1233 px</td></tr>
            <tr><th scope="row">En código</th><td><code>variant="confirm"</code></td><td><code>variant="form"</code></td></tr>
          </tbody>
        </table>
      </div>`,
  }),
};

export const Popup: StoryObj<RamaModal> = {
  name: 'Pop up: tipos',
  render: () => ({
    props: { tones: TONES, t: TONES[0], open: true },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Elige un tipo para ver cuándo se usa. El color y el ícono salen de <code>tone</code>.</p>
        <div role="group" aria-label="Tipo de pop up" style="display:flex;gap:12px;flex-wrap:wrap">
          @for (x of tones; track x.tone) {
            <rama-button [variant]="t === x ? 'filled' : 'outlined'" size="small" (click)="t = x; open = true">{{ x.label }}</rama-button>
          }
        </div>
        <p style="margin:16px 0 0;font-size:14px;line-height:20px"><b>{{ t.label }}:</b> {{ t.when }}</p>
      </div>
      <rama-modal [(open)]="open" variant="confirm" size="medium" [tone]="t.tone" [title]="t.title" [description]="t.text">
        @if (t.cancel) { <ng-container ngProjectAs="[modal-footer]"><rama-button variant="outlined" size="xs" (click)="open = false">{{ t.cancel }}</rama-button></ng-container> }
        <rama-button modal-footer size="xs" (click)="open = false">{{ t.action }}</rama-button>
      </rama-modal>`,
  }),
};

export const Formulario: StoryObj<RamaModal> = {
  name: 'Modal: completar un formulario',
  render: () => ({
    props: { open: true, opts: FORM_OPTIONS },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">La nota de obligatorios va en el pie, junto a los botones. El clic fuera no cierra, para no perder lo escrito (<code>[closeOnBackdrop]="false"</code>).</p>
        <rama-button size="small" variant="outlined" (click)="open = true">Crear sentencia</rama-button>
      </div>
      <rama-modal [(open)]="open" size="medium" title="Crear sentencia" requiredNote="Los campos señalados son obligatorios*." [closeOnBackdrop]="false">
        ${SENTENCIA_FORM}
        <div modal-footer style="display:flex;gap:16px">
          <rama-button variant="outlined" size="xl" (click)="open = false">Cancelar</rama-button>
          <rama-button size="xl" (click)="open = false">Guardar</rama-button>
        </div>
      </rama-modal>`,
  }),
};

export const ConTabla: StoryObj<RamaModal> = {
  name: 'Modal: consultar una tabla',
  render: () => ({
    props: {
      open: true,
      columns: [{ key: 'tarea', header: 'Tarea', wrap: true, minWidth: 200 }, { key: 'valor', header: 'Valor', width: 110 }, { key: 'ventana', header: 'Ventana operativa', width: 160 }],
      rows: [
        { id: 1, tarea: 'Presión de descarga Bomba P-101', valor: '285 PSI', ventana: '220 – 280' },
        { id: 2, tarea: 'Nivel Tanque T-203', valor: '92 %', ventana: '30 – 90' },
        { id: 3, tarea: 'Temperatura Compresor C-05', valor: '95 °C', ventana: '70 – 90' },
      ],
    },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">El encabezado puede llevar un botón sobre todo el contenido (<code>modal-header-action</code>). Como aquí no se edita nada, el pie solo lleva «Cerrar».</p>
        <rama-button size="small" variant="outlined" (click)="open = true">Ver tareas</rama-button>
      </div>
      <rama-modal [(open)]="open" title="Tareas fuera de ventana operativa" description="Ronda Pozos Zona 1 · Turno A8" size="large">
        <rama-button modal-header-action variant="outlined" size="xs">Exportar</rama-button>
        <rama-table [columns]="columns" [rows]="rows" caption="Tareas fuera de ventana operativa" />
        <rama-button modal-footer size="large" (click)="open = false">Cerrar</rama-button>
      </rama-modal>`,
  }),
};
