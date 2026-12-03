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
    icon: p['ICON'] ? undefined : null, boton: p['Header · Boton'] === 'Yes', opts: FORM_OPTIONS, title: p['Type'] === 'Popup' ? '¿Deseas salir sin guardar cambios realizados?' : 'Crear sentencia',
  },
  template: `<rama-button (click)="open = true">Abrir</rama-button>
    <rama-modal [(open)]="open" [variant]="variant" [size]="size" [closable]="cerrable" [icon]="icon" [tone]="tone" [title]="title" [requiredNote]="variant === 'form' ? 'Los campos señalados son obligatorios*.' : undefined">
      @if (boton && variant === 'form') { <ng-container ngProjectAs="[modal-header-action]"><rama-button variant="outlined" size="xs">Añadir</rama-button></ng-container> }
      @if (variant === 'form') { ${SENTENCIA_FORM} } @else { <p>Tienes cambios sin guardar. Si sales ahora, se perderán.</p> }
      <rama-button modal-footer variant="outlined" [size]="variant === 'form' ? 'xl' : 'xs'" (click)="open = false">Cancelar</rama-button>
      <rama-button modal-footer [size]="variant === 'form' ? 'xl' : 'xs'" (click)="open = false">{{ variant === 'form' ? 'Guardar' : 'Salir sin guardar' }}</rama-button>
    </rama-modal>`,
}));

const TONES = [
  { tone: 'caution', label: 'Warning', title: 'Ya existe una entrega de turno para este puesto', text: 'El puesto Operador Área 3.2 ya tiene una entrega de turno en documentación.', action: 'Abrir entrega de turno' },
  { tone: 'information', label: 'Info', title: 'La ronda se sincronizará al recuperar conexión', text: 'Los registros de la Estación Castilla 2 quedan guardados en el dispositivo hasta que vuelva la conexión.', action: 'Entendido' },
  { tone: 'error', label: 'Error', title: '¿Deseas eliminar la tarea de la ronda?', text: 'La tarea "Presión de descarga Bomba P-101" se eliminará de la plantilla. Esta acción no se puede deshacer.', action: 'Eliminar tarea' },
  { tone: 'success', label: 'Success', title: 'Entrega de turno enviada', text: 'El Supervisor Estación recibirá la entrega de turno para su revisión.', action: 'Ir al inicio' },
];

export const Popup: StoryObj<RamaModal> = {
  name: 'Pop up: avisar o confirmar',
  render: () => ({
    props: { tones: TONES, t: TONES[0], open: true },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">El ícono se elige solo según <code>tone</code>; cámbialo con <code>icon</code> u ocúltalo con <code>[icon]="null"</code>. Anchos: Small 358, Medium 400, Large 571 y xLarge 700 px; en Small los botones se apilan.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          @for (x of tones; track x.tone) {
            <rama-button variant="outlined" size="small" (click)="t = x; open = true">{{ x.label }}</rama-button>
          }
        </div>
      </div>
      <rama-modal [(open)]="open" variant="confirm" size="medium" [tone]="t.tone" [title]="t.title" [description]="t.text">
        <rama-button modal-footer variant="outlined" size="xs" (click)="open = false">Cancelar</rama-button>
        <rama-button modal-footer size="xs" (click)="open = false">{{ t.action }}</rama-button>
      </rama-modal>`,
  }),
};

export const Formulario: StoryObj<RamaModal> = {
  name: 'Modal: formulario',
  render: () => ({
    props: { open: true, opts: FORM_OPTIONS },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">El encabezado puede llevar un botón (<code>[modal-header-action]</code>). Anchos: Small 390, Medium 700, Large 1054 y xLarge 1233 px. En Small pasa a una columna; en celular se abre desde abajo.</p>
      </div>
      <rama-modal [(open)]="open" size="medium" title="Crear sentencia" requiredNote="Los campos señalados son obligatorios*.">
        <rama-button modal-header-action variant="outlined" size="xs" leadIcon="add">Añadir</rama-button>
        ${SENTENCIA_FORM}
        <div modal-footer style="display:flex;gap:16px">
          <rama-button variant="outlined" size="xl" (click)="open = false">Cancelar</rama-button>
          <rama-button size="xl" (click)="open = false">Guardar</rama-button>
        </div>
      </rama-modal>`,
  }),
};

export const ConTabla: StoryObj<RamaModal> = {
  name: 'Modal: tabla',
  render: () => ({
    props: {
      open: true,
      columns: [{ key: 'tarea', header: 'Tarea', wrap: true, minWidth: 200 }, { key: 'valor', header: 'Valor', width: 110 }, { key: 'ventana', header: 'Ventana operativa', width: 160 }],
      rows: [
        { id: 1, tarea: 'Presión de descarga Bomba P-101', valor: '285 PSI', ventana: '220 – 280' },
        { id: 2, tarea: 'Nivel Tanque T-203', valor: '92 %', ventana: '30 – 90' },
        { id: 3, tarea: 'Temperatura Compresor C-05', valor: '88 °C', ventana: '70 – 90' },
      ],
    },
    template: `
      <rama-button (click)="open = true">Abrir formulario</rama-button>
      <rama-modal [(open)]="open" title="Registrar novedad de la ronda" description="Registra la información de las tareas fuera de ventana operativa." size="large">
        <rama-button modal-header-action variant="outlined" size="xs" leadIcon="add">Agregar tarea</rama-button>
        <rama-table [columns]="columns" [rows]="rows" caption="Tareas fuera de ventana operativa" />
        <div modal-footer style="display:flex;gap:16px">
          <rama-button variant="outlined" size="large" (click)="open = false">Cancelar</rama-button>
          <rama-button size="large" (click)="open = false">Guardar</rama-button>
        </div>
      </rama-modal>`,
  }),
};
