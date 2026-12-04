import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaAlert } from '../../lib/alert/alert.component';
import { RamaButton } from '../../lib/button/button.component';
import { RamaCheckbox } from '../../lib/checkbox/checkbox.component';
import { RamaInput } from '../../lib/input/input.component';
import { RamaTextarea } from '../../lib/input/textarea.component';
import { RamaPanelChip } from '../../lib/side-panel/panel-chip.component';
import { RamaPanelField } from '../../lib/side-panel/panel-field.component';
import { RamaPanelSection } from '../../lib/side-panel/panel-section.component';
import { RamaSidePanel } from '../../lib/side-panel/side-panel.component';
import { RamaTable } from '../../lib/table/table.component';
import { RamaUploaderButton } from '../../lib/uploader/uploader-button.component';
import { figma, lower } from '../figma';

const meta: Meta<RamaSidePanel> = {
  title: 'Organismos/Panel lateral',
  component: RamaSidePanel,
  decorators: [moduleMetadata({
    imports: [RamaSidePanel, RamaPanelSection, RamaPanelField, RamaPanelChip, RamaButton, RamaAlert, RamaCheckbox, RamaInput, RamaTextarea,
      RamaUploaderButton, RamaTable],
  })],
  parameters: { layout: 'padded' },
};
export default meta;

const TITLE = 'Revisar entrega de turno';
const DESC = 'Verifica la información del Operador Área 3.2 antes de aceptar o devolver la entrega.';

/** Campos de la entrega de turno (filas "Component 39/42/46" del Figma). */
const CAMPOS = [
  { label: '1. Puesto de trabajo', valor: 'Operador Área 3.2 · Estación Castilla 2', ok: false },
  { label: '2. Novedades operacionales', valor: 'Se ajustó la presión de descarga de la Bomba P-101 tras la alarma de VOI estándar en la ronda de las 10:00.', ok: false },
  { label: '3. Ronda asignada', valor: 'Ronda Sección Crudos EC2 – Turno A', ok: true },
  { label: '4. Tareas con desviación', valor: '2 de 18 tareas fuera de ventana operativa', ok: false, medium: false },
  { label: '5. Desviaciones corregidas', valor: '2', ok: false, medium: true },
  { label: '6. Estado de la entrega', valor: 'En revisión', ok: false, medium: true },
];

/** Contenido del cuerpo del panel (Big/Small × Scroll), reutilizado por varias historias. */
const BODY = (rows: string) => `
  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
    <span style="font:700 14px/20px var(--rama-font);color:var(--rama-text-subtle)">Revisan:</span>
    <rama-panel-chip tone="purple">Supervisor de turno</rama-panel-chip>
    <rama-panel-chip tone="yellow">Coordinación</rama-panel-chip>
  </div>
  <rama-panel-section title="Detalle de la entrega">
    @for (c of ${rows}; track c.label) {
      <rama-panel-field [label]="c.label" [size]="c.medium ? 'medium' : 'small'">
        <rama-checkbox field-check [(checked)]="c.ok">Validar {{ c.label }}</rama-checkbox>
        {{ c.valor }}
      </rama-panel-field>
    }
  </rama-panel-section>`;

const COMMENT = `<hr />
  <rama-textarea label="Comentario (Opcional)" placeholder="Ingresa un comentario..." [rows]="4" />`;

const FOOTER = `
  <rama-button panel-footer variant="outlined" (click)="open = false">Devolver</rama-button>
  <rama-button panel-footer (click)="open = false">Aceptar</rama-button>`;

export const Playground = figma({ 'Size': ['Small', 'Medium', 'Large'], 'With Footer': ['Yes', 'No'], 'Show Expand': false }, p => ({
  props: { open: true, campos: CAMPOS.slice(0, 4), w: lower(p['Size']), footer: p['With Footer'] === 'Yes', ampliar: p['Show Expand'] },
  template: `<rama-button (click)="open = true">Abrir panel</rama-button>
    <rama-side-panel [(open)]="open" size="full" [panelWidth]="w" [expandable]="ampliar" title="${TITLE}" description="${DESC}">
      ${BODY('campos')}
      @if (footer) { <ng-container ngProjectAs="[panel-footer]"><rama-button variant="outlined" (click)="open = false">Devolver</rama-button><rama-button (click)="open = false">Aceptar</rama-button></ng-container> }
    </rama-side-panel>`,
}));

export const Partes: StoryObj<RamaSidePanel> = {
  name: 'Partes',
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start">
        <div style="display:flex;gap:12px;min-width:0;max-width:100%">
          <div aria-hidden="true" style="height:469px;box-sizing:border-box;padding:24px 0;display:flex;flex-direction:column;justify-content:space-between;font:700 16px/32px var(--rama-font)"><span>1</span><span>2</span><span>3</span></div>
          <rama-side-panel mode="inline" size="small" panelWidth="small" [open]="true" [expandable]="true" title="${TITLE}" description="${DESC}">
            <rama-panel-field label="Entrega">Operador Área 3.2</rama-panel-field>
            <rama-panel-field label="Recibe">Supervisor de turno</rama-panel-field>
            <rama-panel-field label="Turno">Turno A · 06:00 – 18:00</rama-panel-field>
            <rama-button panel-footer variant="outlined">Devolver</rama-button>
            <rama-button panel-footer>Aceptar</rama-button>
          </rama-side-panel>
        </div>
        <div style="flex:1 1 320px;min-width:0">
          <h3 style="margin-top:0">1. Encabezado</h3>
          <p class="sb-lead">Título y botón de cerrar, siempre visibles. La descripción y el ícono de ampliar son opcionales. Si no lleva título, usa <code>ariaLabel</code> para nombrar el panel.</p>
          <h3>2. Contenido</h3>
          <p class="sb-lead">Es lo único que se desplaza cuando la información no cabe.</p>
          <h3>3. Pie</h3>
          <p class="sb-lead">Opcional y siempre visible. Uno o dos botones del mismo ancho, con el principal a la derecha (<code>panel-footer</code>). Si el panel es solo de lectura, no lo uses.</p>
        </div>
      </div>`,
  }),
};

export const Tamanos: StoryObj<RamaSidePanel> = {
  name: 'Tamaños',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: {
      columns: [{ key: 'tarea', header: 'Tarea', wrap: true, minWidth: 220 }, { key: 'valor', header: 'Valor', width: 120 }, { key: 'ventana', header: 'Ventana operativa', width: 180 }],
      rows: [
        { id: 1, tarea: 'Presión de descarga Bomba P-101', valor: '285 PSI', ventana: '220 – 280' },
        { id: 2, tarea: 'Nivel Tanque T-203', valor: '92 %', ventana: '30 – 90' },
      ],
    },
    template: `
      <div class="sb-doc">
        <div style="display:flex;flex-wrap:wrap;gap:32px">
          <div style="min-width:0;max-width:100%">
            <h3 style="margin-top:0">Small · 390 px</h3>
            <p class="sb-lead">Para celular.</p>
            <rama-side-panel mode="inline" size="small" panelWidth="small" [open]="true" title="Detalle de la ronda">
              <rama-panel-field label="Estación">Estación Castilla 2</rama-panel-field>
              <rama-panel-field label="Turno">Turno A · 06:00 – 18:00</rama-panel-field>
              <rama-panel-field label="Estado">En curso</rama-panel-field>
            </rama-side-panel>
          </div>
          <div style="min-width:0;max-width:100%">
            <h3 style="margin-top:0">Medium · 436 px</h3>
            <p class="sb-lead">Para el detalle de un registro.</p>
            <rama-side-panel mode="inline" size="small" panelWidth="medium" [open]="true" title="Detalle de la ronda">
              <rama-panel-field label="Estación">Estación Castilla 2</rama-panel-field>
              <rama-panel-field label="Turno">Turno A · 06:00 – 18:00</rama-panel-field>
              <rama-panel-field label="Estado">En curso</rama-panel-field>
            </rama-side-panel>
          </div>
        </div>
        <h3 style="margin-top:32px">Large · 900 px</h3>
        <p class="sb-lead">Para contenido ancho, como tablas o documentos. El ícono del encabezado amplía el panel a todo el ancho (<code>expandable</code>).</p>
        <rama-side-panel mode="inline" size="small" panelWidth="large" [open]="true" [expandable]="true" title="Tareas fuera de ventana operativa">
          <rama-table [columns]="columns" [rows]="rows" caption="Tareas fuera de ventana operativa" />
        </rama-side-panel>
      </div>`,
  }),
};

export const Pie: StoryObj<RamaSidePanel> = {
  name: 'Con pie y sin pie',
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;flex-wrap:wrap;gap:32px">
        <div style="min-width:0;max-width:100%">
          <h3 style="margin-top:0">Con pie</h3>
          <p class="sb-lead">Cuando hay algo que decidir o guardar.</p>
          <rama-side-panel mode="inline" size="small" panelWidth="medium" [open]="true" title="${TITLE}">
            <rama-panel-field label="Entrega">Operador Área 3.2</rama-panel-field>
            <rama-panel-field label="Turno">Turno A · 06:00 – 18:00</rama-panel-field>
            <rama-button panel-footer variant="outlined">Devolver</rama-button>
            <rama-button panel-footer>Aceptar</rama-button>
          </rama-side-panel>
        </div>
        <div style="min-width:0;max-width:100%">
          <h3 style="margin-top:0">Sin pie</h3>
          <p class="sb-lead">Cuando la información es solo de lectura.</p>
          <rama-side-panel mode="inline" size="small" panelWidth="medium" [open]="true" title="Entrega de turno">
            <rama-panel-field label="Entrega">Operador Área 3.2</rama-panel-field>
            <rama-panel-field label="Turno">Turno A · 06:00 – 18:00</rama-panel-field>
            <rama-panel-field label="Estado">Aceptada</rama-panel-field>
          </rama-side-panel>
        </div>
      </div>`,
  }),
};

export const TiposContenido: StoryObj<RamaPanelSection> = {
  name: 'Secciones del contenido',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { campos: CAMPOS.slice(0, 3).map(c => ({ ...c })), abierto: true },
    template: `
      <div class="sb-doc" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:32px;align-items:start">
        <div>
          <h3 style="margin-top:0">Con borde</h3>
          <p class="sb-lead">Agrupa campos de un mismo tema. El checkbox es opcional. <code>type="stroke"</code></p>
          <rama-panel-section type="stroke" title="Detalle de la entrega">
            @for (c of campos; track c.label) {
              <rama-panel-field [label]="c.label"><rama-checkbox field-check [(checked)]="c.ok">Validar {{ c.label }}</rama-checkbox>{{ c.valor }}</rama-panel-field>
            }
          </rama-panel-section>
        </div>
        <div>
          <h3 style="margin-top:0">Sin borde</h3>
          <p class="sb-lead">Muestra un estado y su comentario. <code>type="outline"</code></p>
          <rama-panel-section type="outline" title="Estado:" value="Devuelta por el Supervisor">
            <rama-panel-field label="Comentario de la devolución">Falta la lectura de presión de succión de la Bomba P-101 en la ronda de las 14:00.</rama-panel-field>
          </rama-panel-section>
        </div>
        <div>
          <h3 style="margin-top:0">Acordeón</h3>
          <p class="sb-lead">Para varios grupos, como documentos por categoría. <code>type="accordion"</code></p>
          <div style="display:flex;flex-direction:column;gap:16px">
            <rama-panel-section type="accordion" title="Evidencias" counter="(1/1 documentos cargados)" [(expanded)]="abierto">
              <rama-uploader-button label="Foto de la bomba" state="success" [showSuccessNotice]="false" fileName="Bomba_P-101.pdf" />
            </rama-panel-section>
            <rama-panel-section type="accordion" title="Planeación" counter="(0/3 documentos cargados)" [expanded]="false" />
            <rama-panel-section type="accordion" title="Anexos" counter="(deshabilitado)" [expanded]="false" [disabled]="true" />
          </div>
        </div>
      </div>`,
  }),
};

export const ContenidoPanel: StoryObj<RamaSidePanel> = {
  name: 'Ejemplo: revisar un registro',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { open: true, campos: CAMPOS.map(c => ({ ...c })) },
    template: `
      <rama-button (click)="open = true">Revisar entrega</rama-button>
      <rama-side-panel [(open)]="open" size="full" panelWidth="medium" [expandable]="true" title="${TITLE}" description="${DESC}">
        ${BODY('campos')}${COMMENT}${FOOTER}
      </rama-side-panel>`,
  }),
};

export const Adjuntar: StoryObj<RamaSidePanel> = {
  name: 'Ejemplo: adjuntar documentos',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { open: true },
    template: `
      <rama-button (click)="open = true">Adjuntar soportes</rama-button>
      <rama-side-panel [(open)]="open" size="full" panelWidth="medium" title="Adjuntar soportes de la ronda" description="Estación Castilla 2 · Turno A">
        <rama-alert variant="compact" state="information" [dismissible]="false">Ten a mano el número de la orden de trabajo.</rama-alert>
        <rama-input label="Orden de trabajo" placeholder="Número de la orden" size="small" />
        <rama-uploader-button label="Evidencia de la ronda (Obligatorio)" />
        <rama-uploader-button label="Acta de entrega" state="success" [showSuccessNotice]="false" fileName="Acta_entrega_turno_A.pdf" />
        <rama-textarea label="Comentario (Opcional)" placeholder="Ingresa un comentario..." [rows]="4" />
        <rama-button panel-footer variant="outlined" (click)="open = false">Cancelar</rama-button>
        <rama-button panel-footer (click)="open = false">Enviar</rama-button>
      </rama-side-panel>`,
  }),
};
