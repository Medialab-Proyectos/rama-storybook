import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaTable, TableColumn, TableLayout, TableRow } from '../../lib/table/table.component';
import { RamaTableButton } from '../../lib/table/table-button.component';
import { RamaTableMobileCard } from '../../lib/table/table-mobile-card.component';
import { RamaTableMobilePagination } from '../../lib/table/table-mobile-pagination.component';
import { RamaButton } from '../../lib/button/button.component';
import { RamaPercentage } from '../../lib/table/percentage.component';
import type { BadgeType } from '../../lib/badge/badge.component';
import { figma, pick } from '../figma';

const estadoTypes: Record<string, BadgeType> = {
  'Por realizar': 'neutral', 'En curso': 'primary', 'Cortada': 'warning', 'Finalizada': 'success', 'Permitido': 'success', 'Incidente': 'error',
};

const columns: TableColumn[] = [
  { key: 'ronda', header: 'Ronda', width: 196, sortable: true },
  { key: 'puesto', header: 'Puesto de trabajo', sortable: true },
  { key: 'equipo', header: 'Equipo', width: 180 },
  { key: 'estado', header: 'Estado', width: 120, type: 'tag', tagTypes: estadoTypes },
  { key: 'avance', header: 'Avance', width: 110, type: 'percentage', sortable: true, align: 'center' },
];

const rows: TableRow[] = [
  { id: 1, ronda: 'Ronda Pozos Zona 1', puesto: 'Operador de campo · Zona 1', equipo: 'Celda de flotación S-6621', estado: 'Por realizar', avance: 0 },
  { id: 2, ronda: 'Ronda Planta Deshidratación', puesto: 'Operador · VTI U8700', equipo: 'Tanque TANQ-74-011', estado: 'En curso', avance: 45 },
  { id: 3, ronda: 'Ronda Compresores Norte', puesto: 'Supervisor de recorredores', equipo: 'Compresor C-05', estado: 'En curso', avance: 68 },
  { id: 4, ronda: 'Ronda Área 3.2', puesto: 'Supervisor · Área Campo 3.2', equipo: 'TANQ_CONT_RESD', estado: 'Cortada', avance: 30 },
  { id: 5, ronda: 'Ronda Batería Abanico', puesto: 'Operador · Batería Abanico', equipo: 'Separador trifásico 1', estado: 'Finalizada', avance: 100 },
  { id: 6, ronda: 'Ronda Estación Castilla 2', puesto: 'Operador · Estación Castilla 2', equipo: 'Bomba BOM-TRANS-04', estado: 'En curso', avance: 82 },
  { id: 7, ronda: 'Ronda Tanques Zona 1', puesto: 'Operador de campo · Zona 1', equipo: 'Tanque TANQ-203', estado: 'Por realizar', avance: 12 },
];

const equipos: TableRow[] = [
  { id: 'a', equipo: 'Celda de flotación S-6621', tarea: 'Nivel celda de flotación', valor: '4.10 ft', estado: 'Permitido' },
  { id: 'b', equipo: 'Celda de flotación S-6621', tarea: 'Caudal de entrada', valor: '88 BPD', estado: 'Permitido' },
  { id: 'c', equipo: 'Bomba BOM-ART1', tarea: 'Vibración rodamiento', valor: '7.8 mm/s', estado: 'Incidente' },
];
const nestedColumns: TableColumn[] = [
  { key: 'equipo', header: 'Equipo' },
  { key: 'tarea', header: 'Tarea' },
  { key: 'valor', header: 'Valor', width: 120 },
  { key: 'estado', header: 'Estado', width: 140, type: 'tag', tagTypes: estadoTypes },
];

/** Todos los tipos de encabezado y de celda de Figma en una sola tabla. */
const typeColumns: TableColumn[] = [
  { key: 'responsable', header: 'Responsable', type: 'avatar' },
  { key: 'ronda', header: 'Ronda (Title sort)', width: 200, sortable: true },
  { key: 'fecha', header: 'Programada (Icon text)', width: 200, type: 'icon-text' },
  { key: 'observacion', header: 'Observación (Input)', width: 220, type: 'input', placeholder: 'Escribir' },
  { key: 'estado', header: 'Estado (Filter)', width: 160, type: 'tag', tagTypes: estadoTypes, filterable: true },
  { key: 'avance', header: 'Avance', width: 110, type: 'percentage', align: 'center' },
  { key: 'alerta', header: 'Información (Icon)', headerIcon: 'info-circle-24', type: 'icon', icon: 'edit-2' },
  { key: 'vacia', header: 'Columna vacía', width: 52, type: 'empty' },
];
const typeRows: TableRow[] = [
  { id: 1, responsable: { initials: 'OC', label: 'Operador de campo · Zona 1' }, ronda: 'Ronda Pozos Zona 1', fecha: '13/11/2026 · 06:00', observacion: '', estado: 'Por realizar', avance: 0, alerta: 'Editar ronda' },
  { id: 2, responsable: { initials: 'ST', label: 'Supervisor de turno' }, ronda: 'Ronda Estación Castilla 2', fecha: '13/11/2026 · 14:00', observacion: 'Fuga menor en válvula', estado: 'En curso', avance: 44, alerta: 'Editar ronda' },
  { id: 3, responsable: { initials: 'SR', label: 'Supervisor de recorredores' }, ronda: 'Ronda Compresores Norte', fecha: '12/11/2026 · 22:00', observacion: '', estado: 'Finalizada', avance: 91, alerta: 'Editar ronda' },
  { id: 4, responsable: { initials: 'OV', label: 'Operador · VTI U8700' }, ronda: 'Ronda Área 3.2', fecha: '12/11/2026 · 06:00', observacion: '', estado: 'Cortada', avance: 16, alerta: 'Editar ronda' },
];

/** Columnas de los ejemplos responsive de Figma (52 + 200 + 232×4 + 152×2 + acciones 98 = 1582 px). */
const wideColumns: TableColumn[] = [
  { key: 'ronda', header: 'Ronda', width: 200 },
  { key: 'puesto', header: 'Puesto de trabajo', width: 232 },
  { key: 'equipo', header: 'Equipo', width: 232 },
  { key: 'estacion', header: 'Estación', width: 232 },
  { key: 'area', header: 'Área organizativa', width: 232 },
  { key: 'estado', header: 'Estado', width: 152, type: 'tag', tagTypes: estadoTypes },
  { key: 'avance', header: 'Avance', width: 152, type: 'percentage' },
];
const wideRows: TableRow[] = rows.slice(0, 4).map((r, i) => ({
  ...r, estacion: ['Estación Castilla 2', 'VTI - U8700', 'Batería Abanico', 'Área Campo 3.2'][i], area: ['Castilla-Apiay', 'Dpto Castilla', 'Campo Moriche-Abarco', 'Ruitoque'][i],
}));

// Para consultar información: Mis responsabilidades y reportes
const entregaColumns: TableColumn[] = [
  { key: 'area', header: 'Área organizativa', wrap: true, sortable: true, minWidth: 180 },
  { key: 'puesto', header: 'Puesto de trabajo', wrap: true, sortable: true, minWidth: 180 },
  { key: 'turno', header: 'Turno', width: 110 },
  { key: 'dia', header: 'Día', width: 120 },
  { key: 'estado', header: 'Estado', width: 180, type: 'tag', align: 'left', tagTypes: { 'Por documentar': 'warning', 'En documentación': 'primary', 'Cerrada': 'success' } },
];
const entregaRows: TableRow[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1, area: ['Estación Castilla 2', 'Sección Crudos EC2', 'Sección Aguas EC2', 'Estación Castilla 3'][i % 4],
  puesto: ['Operador · Estación Castilla 2', 'Operador · Sección Crudos EC2', 'Operador · Sección Aguas EC2', 'Operador · Estación Castilla 3'][i % 4],
  turno: i % 2 ? 'Noche' : 'Día', dia: `${String(16 - Math.floor(i / 2)).padStart(2, '0')}/06/2026`, estado: ['Por documentar', 'En documentación', 'Cerrada'][i % 3],
}));
const reporteColumns: TableColumn[] = [
  { key: 'area', subKey: 'ruta', header: 'Área organizativa', width: 190, wrap: true, sticky: true, sortable: true },
  { key: 'tipoEquipo', header: 'Tipo de equipo', width: 130, wrap: true },
  { key: 'equipo', header: 'Equipo', width: 150, wrap: true, sortable: true },
  { key: 'nombre', header: 'Nombre', width: 170, wrap: true },
  { key: 'clase', header: 'Clase de tarea', width: 120, wrap: true },
  { key: 'criterio', header: 'Criterio', width: 100 },
  { key: 'tipo', header: 'Tipo', width: 160, type: 'tag', align: 'left', tagTypes: { 'No conformidad': 'warning', 'Incidente': 'error' } },
  { key: 'fecha', subKey: 'hora', header: 'Fecha', width: 130, sortable: true },
  { key: 'valor', header: 'Valor', width: 100, align: 'right' },
  { key: 'estado', header: 'Estado', width: 130, type: 'tag', align: 'left', tagTypes: { 'Abierto': 'warning', 'En proceso': 'primary', 'Cerrado': 'success' } },
];
const reporteRows: TableRow[] = Array.from({ length: 28 }, (_, i) => ({
  id: i + 1, area: ['Estación Castilla 3', 'Estación Castilla 2', 'Sección Crudos EC2'][i % 3], ruta: 'Estaciones Prod. Zona Sur Castilla',
  tipoEquipo: ['Tanque', 'Bomba centrífuga', 'Compresor'][i % 3], equipo: ['Tanque T-203', 'Bomba P-101', 'Compresor C-05'][i % 3],
  nombre: ['Nivel tanque almacenamiento', 'Presión descarga', 'Temperatura de descarga'][i % 3], clase: 'Operación', criterio: ['GCA', 'VOIEA', 'VOICA'][i % 3],
  tipo: i % 3 === 2 ? 'Incidente' : 'No conformidad', fecha: `${String(16 - (i % 14)).padStart(2, '0')}/06/2026`, hora: `${String(6 + (i % 12)).padStart(2, '0')}:45`,
  valor: ['92 %', '285 PSI', '88 °C'][i % 3], estado: ['Abierto', 'En proceso', 'Cerrado'][i % 3],
}));

type Args = { selectable: boolean; expandable: boolean; pageSize: number; layout?: TableLayout };

const meta: Meta<Args> = {
  title: 'Organismos/Table',
  component: RamaTable,
  decorators: [moduleMetadata({ imports: [RamaButton, RamaTable, RamaTableButton, RamaPercentage, RamaTableMobileCard, RamaTableMobilePagination] })],
  parameters: { layout: 'padded' },
  argTypes: { layout: { control: 'inline-radio', options: ['auto', 'table', 'cards'] }, pageSize: { control: { type: 'number', min: 0, max: 10 } } },
  args: { selectable: true, expandable: false, pageSize: 5, layout: 'auto' },
};
export default meta;

export const Playground = figma({ 'Property 1': ['Simple', 'Nested'] }, p => ({
  props: { columns, rows, nestedColumns, equipos, nested: p['Property 1'] === 'Nested' },
  template: `<rama-table [columns]="columns" [rows]="rows" [selectable]="true" [expandable]="nested" [actions]="['primary', 'search']" [pageSize]="5" caption="Rondas programadas">
    <ng-template #detail let-row><rama-table [columns]="nestedColumns" [rows]="equipos" [selectable]="true" [caption]="'Tareas de ' + row.ronda" /></ng-template></rama-table>`,
}));

export const Consulta: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Consultar información',
  render: () => ({
    props: { columns: entregaColumns, rows: entregaRows, labels: { primary: 'Ver reporte' }, columnsR: reporteColumns, rowsR: reporteRows },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Con <code>toolbar</code>, las filas por tabla, las páginas, el orden y las acciones van encima de la tabla.</p>
        <h3>Mis responsabilidades</h3>
        <rama-table [columns]="columns" [rows]="rows" [toolbar]="true" [pageSize]="5" [actions]="['primary']" [actionLabels]="labels" caption="Entregas de turno">
          <rama-button table-bar-action variant="outlined" leadIcon="upload">Exportar</rama-button>
        </rama-table>
        <h3 style="margin-top:32px">Reportes</h3>
        <p class="sb-lead">Para muchas columnas: la primera queda fija (<code>sticky</code>), los textos largos bajan de línea (<code>wrap</code>) y una celda puede llevar una segunda línea (<code>subKey</code>).</p>
        <rama-table [columns]="columnsR" [rows]="rowsR" [toolbar]="true" [pageSize]="10" caption="No conformidades e incidentes">
          <rama-button table-bar-action variant="outlined" leadIcon="download">Exportar</rama-button>
          <rama-button table-bar-action leadIcon="eye">Ver reporte</rama-button>
        </rama-table>
      </div>`,
  }),
};

export const Anidada: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Con detalle (Nested)',
  args: { selectable: true, expandable: true, pageSize: 0 },
  render: (args) => ({
    props: { ...args, columns, rows: rows.slice(0, 4), nestedColumns, equipos },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">El chevrón de cada fila despliega una tabla con el detalle.</p>
        <rama-table [columns]="columns" [rows]="rows" [selectable]="selectable" [expandable]="expandable" [actions]="['primary', 'search']">
          <ng-template #detail let-row>
            <rama-table [columns]="nestedColumns" [rows]="equipos" [selectable]="true" [actions]="['primary', 'search']" [caption]="'Tareas de ' + row.ronda" />
          </ng-template>
        </rama-table>
      </div>`,
  }),
};

export const Celdas = figma({ 'Cell header': pick('Title', 'Checkbox', 'Title', 'Icon', 'Filter', 'Title sort', 'Empty'), 'Column Cell': pick('Text', 'Text', 'Tag', 'Porcentaje', 'Input', 'Icon text', 'Empty'), 'Action cell': pick('Button', 'Button', 'Avatar', 'Icon', 'Chevron', 'Empty') }, p => ({
  props: {
    todas: typeColumns, rows: typeRows, check: p['Cell header'] === 'Checkbox', chev: p['Action cell'] === 'Chevron', actions: p['Action cell'] === 'Button' ? ['primary'] : [],
    columns: [
      {
        ...({ Text: { key: 'ronda' }, Tag: { key: 'estado', type: 'tag', tagTypes: estadoTypes }, Porcentaje: { key: 'avance', type: 'percentage' }, Input: { key: 'observacion', type: 'input', placeholder: 'Escribir' }, 'Icon text': { key: 'fecha', type: 'icon-text' }, Empty: { key: 'vacia', type: 'empty' } } as any)[p['Column Cell']],
        header: 'Título', sortable: p['Cell header'] === 'Title sort', filterable: p['Cell header'] === 'Filter', headerIcon: p['Cell header'] === 'Icon' ? 'info-circle-24' : undefined,
        ...(p['Cell header'] === 'Empty' ? { type: 'empty' } : {}),
      },
      ...(p['Action cell'] === 'Avatar' ? [{ key: 'responsable', header: 'Responsable', type: 'avatar' }] : p['Action cell'] === 'Icon' ? [{ key: 'alerta', header: 'Información', type: 'icon', icon: 'edit-2' }] : p['Action cell'] === 'Empty' ? [{ key: 'vacia', header: 'Vacía', type: 'empty', width: 52 }] : []),
    ],
  },
  template: `<rama-table [columns]="columns" [rows]="rows" [selectable]="check" [expandable]="chev" [actions]="actions" caption="Celdas" />
    <h3 style="margin:32px 0 16px;font:600 18px/24px var(--rama-font)">Todos los tipos</h3>
    <rama-table [columns]="todas" [rows]="rows" [selectable]="true" [actions]="['edit']" caption="Todos los tipos de celda" />`,
}));
Celdas.name = 'Celdas';

export const Estados: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Sin registros y cargando',
  args: { selectable: true, expandable: false, pageSize: 0 },
  render: (args) => ({
    props: { ...args, columns, rows: [] },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:24px">
        <p class="sb-lead">Sin registros y cargando.</p>
        <rama-table [columns]="columns" [rows]="rows" [selectable]="selectable" [actions]="['primary']" caption="Sin registros" emptyText="No hay rondas programadas para este turno." />
        <rama-table [columns]="columns" [rows]="rows" [selectable]="selectable" [actions]="['primary']" caption="Cargando" [loading]="true" />
      </div>`,
  }),
};

export const Responsive: StoryObj<Args> = {
  parameters: { controls: { disable: true } },
  name: 'Responsive',
  args: { selectable: true, expandable: false, pageSize: 0 },
  render: (args) => ({
    props: { ...args, columns: wideColumns, rows: wideRows, widths: [879], page: 1 },
    template: `
      <div class="sb-doc" style="display:flex;flex-direction:column;gap:32px">
        <p class="sb-lead">Cuando las columnas no caben, la tabla se desplaza y la columna «Acciones» queda fija a la derecha.</p>
        @for (w of widths; track w) {
          <div [style.max-width.px]="w">
            <p class="sb-lead"><code>{{ w }} px</code></p>
            <rama-table [columns]="columns" [rows]="rows" [selectable]="selectable" [expandable]="expandable" [actions]="['primary', 'search']" [caption]="'Rondas (' + w + ' px)'" />
          </div>
        }
        <h3>Móvil</h3>
        <div style="max-width:390px;display:flex;flex-direction:column;gap:16px">
        <p class="sb-lead">En móvil (720 px o menos) cada fila pasa a ser una tarjeta. Pruébalo en «Tabla» con el selector de pantalla.</p>
        <rama-table-mobile-pagination [total]="2922" [pageSize]="50" [(page)]="page" />
        <div style="display:flex;flex-direction:column;gap:12px;padding:0 16px">
          <rama-table-mobile-card title="Ronda operacional 001 · Verificación de niveles y presiones" status="Asignada" statusType="success"
            fieldLabel="Puesto de trabajo" fieldValue="Operador-Seccion Crudos EC2" typeValue="Ronda" [progress]="44" />
          <rama-table-mobile-card title="Ronda operacional 002 · Bombas de transferencia" status="Pendiente" statusType="caution"
            fieldLabel="Puesto de trabajo" fieldValue="Operador-Seccion Crudos EC2" typeValue="Ronda" [progress]="91" />
        </div>
        </div>
      </div>`,
  }),
};

