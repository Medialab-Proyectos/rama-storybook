import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { signal } from '@angular/core';
import { RamaAlert } from '../../lib/alert/alert.component';
import { RamaBadge } from '../../lib/badge/badge.component';
import { RamaButton } from '../../lib/button/button.component';
import { RamaCard } from '../../lib/card/card.component';
import { RamaCheckbox } from '../../lib/checkbox/checkbox.component';
import { RamaInput } from '../../lib/input/input.component';
import { RamaTextarea } from '../../lib/input/textarea.component';
import { RamaPanelChip } from '../../lib/side-panel/panel-chip.component';
import { RamaPanelField } from '../../lib/side-panel/panel-field.component';
import { RamaPanelSection } from '../../lib/side-panel/panel-section.component';
import { RamaSidePanel, type SidePanelWidth } from '../../lib/side-panel/side-panel.component';
import { RamaTable, type TableColumn, type TableRow } from '../../lib/table/table.component';
import { RamaUploaderButton } from '../../lib/uploader/uploader-button.component';
import { figma, lower } from '../figma';

const meta: Meta<RamaSidePanel> = {
  title: 'Organismos/Panel lateral',
  component: RamaSidePanel,
  decorators: [moduleMetadata({
    imports: [RamaSidePanel, RamaPanelSection, RamaPanelField, RamaPanelChip, RamaButton, RamaAlert, RamaCheckbox, RamaInput, RamaTextarea,
      RamaUploaderButton, RamaCard, RamaBadge, RamaTable],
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

export const Playground = figma({ 'Size': ['Small', 'Medium', 'Large'], 'With Footer': ['Yes', 'No'] }, p => ({
  props: { open: true, campos: CAMPOS.slice(0, 4), w: lower(p['Size']), footer: p['With Footer'] === 'Yes' },
  template: `<rama-button (click)="open = true">Abrir panel</rama-button>
    <rama-side-panel [(open)]="open" size="full" [panelWidth]="w" title="${TITLE}" description="${DESC}">
      ${BODY('campos')}
      @if (footer) { <ng-container ngProjectAs="[panel-footer]"><rama-button variant="outlined" (click)="open = false">Devolver</rama-button><rama-button (click)="open = false">Aceptar</rama-button></ng-container> }
    </rama-side-panel>`,
}));

export const Elegir: StoryObj<RamaSidePanel> = {
  name: '¿Con fondo o sin fondo?',
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="sb-doc" style="overflow-x:auto">
        <table class="sb-table" style="margin:0;min-width:640px">
          <thead><tr><td></td><th scope="col">Con fondo</th><th scope="col">Sin fondo</th></tr></thead>
          <tbody>
            <tr><th scope="row">Sirve para</th><td>Terminar una tarea antes de volver a la página</td><td>Consultar o registrar mientras se sigue usando la página</td></tr>
            <tr><th scope="row">Ejemplo</th><td>Revisar una entrega de turno</td><td>Abrir una responsabilidad desde el dashboard</td></tr>
            <tr><th scope="row">La página</th><td>Se oscurece y queda bloqueada</td><td>Sigue activa y con scroll</td></tr>
            <tr><th scope="row">Se cierra con</th><td>X, Escape o clic en el fondo</td><td>X o Escape</td></tr>
            <tr><th scope="row">Foco del teclado</th><td>No sale del panel</td><td>Puede pasar a la página</td></tr>
            <tr><th scope="row">1280 px o más</th><td>Encima de la página</td><td>Al lado: la página se angosta</td></tr>
            <tr><th scope="row">Menos de 1280 px</th><td>Encima de la página</td><td>Encima de la página</td></tr>
            <tr><th scope="row">Menos de 768 px</th><td>Encima de la página</td><td>Pantalla completa</td></tr>
            <tr><th scope="row">En código</th><td><code>mode="overlay"</code></td><td><code>mode="docked"</code></td></tr>
          </tbody>
        </table>
      </div>`,
  }),
};

export const Anchos: StoryObj<RamaSidePanel> = {
  name: 'Anchos',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { anchos: [
      { n: 'Small', px: 390, uso: 'Leer pocos datos, como el detalle de un indicador.', c: 'small' },
      { n: 'Medium', px: 436, uso: 'Revisar un registro o cargar documentos.', c: 'medium' },
      { n: 'REVO', px: 720, uso: 'Todas las responsabilidades de REVO.', c: 'revo' },
      { n: 'Large', px: 900, uso: 'Lista y detalle a la vez, como una bandeja.', c: 'large' },
    ] },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">La barra muestra cuánto ocupa el panel en una pantalla de 1440 px.</p>
        <div style="overflow-x:auto">
          <table class="sb-table" style="margin:0;min-width:720px">
            <thead><tr><th scope="col">Ancho</th><th scope="col">Cuándo usarlo</th><th scope="col" style="width:36%">En pantalla</th><th scope="col">En código</th></tr></thead>
            <tbody>
              @for (a of anchos; track a.n) {
                <tr><td style="white-space:nowrap"><b>{{ a.n }}</b> · {{ a.px }} px</td><td>{{ a.uso }}</td>
                  <td><div aria-hidden="true" style="height:40px;display:flex;justify-content:flex-end;background:var(--rama-bg-inset);border-radius:4px;overflow:hidden"><span [style.width.%]="a.px / 14.4" style="background:var(--rama-primary-300)"></span></div></td>
                  <td><code style="white-space:nowrap">panelWidth="{{ a.c }}"</code></td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>`,
  }),
};

export const Partes: StoryObj<RamaSidePanel> = {
  name: 'Partes',
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
      <div class="sb-doc" style="display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start">
        <div style="display:flex;gap:12px;min-width:0;max-width:100%">
          <div aria-hidden="true" style="height:469px;box-sizing:border-box;padding:24px 0;display:flex;flex-direction:column;justify-content:space-between;font:700 16px/32px var(--rama-font)"><span>1</span><span>2</span><span>3</span></div>
          <rama-side-panel mode="inline" size="small" panelWidth="small" [open]="true" title="${TITLE}" description="${DESC}">
            <rama-panel-field label="Entrega">Operador Área 3.2</rama-panel-field>
            <rama-panel-field label="Recibe">Supervisor de turno</rama-panel-field>
            <rama-panel-field label="Turno">Turno A · 06:00 – 18:00</rama-panel-field>
            <rama-button panel-footer variant="outlined">Devolver</rama-button>
            <rama-button panel-footer>Aceptar</rama-button>
          </rama-side-panel>
        </div>
        <div style="flex:1 1 320px;min-width:0">
          <h3 style="margin-top:0">1. Encabezado</h3>
          <p class="sb-lead">Título y botón de cerrar, siempre visibles. La descripción es opcional. Si no lleva título, usa <code>ariaLabel</code> para nombrar el panel.</p>
          <h3>2. Contenido</h3>
          <p class="sb-lead">Es lo único que se desplaza cuando la información no cabe.</p>
          <h3>3. Pie</h3>
          <p class="sb-lead">Opcional y siempre visible. Uno o dos botones del mismo ancho, con el principal a la derecha (<code>panel-footer</code>). Si el panel es solo de lectura, no lo uses.</p>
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
  name: 'Con fondo: revisar un registro',
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { open: true, campos: CAMPOS.map(c => ({ ...c })) },
    template: `
      <rama-button (click)="open = true">Revisar entrega</rama-button>
      <rama-side-panel [(open)]="open" size="full" panelWidth="medium" title="${TITLE}" description="${DESC}">
        ${BODY('campos')}${COMMENT}${FOOTER}
      </rama-side-panel>`,
  }),
};

export const Adjuntar: StoryObj<RamaSidePanel> = {
  name: 'Con fondo: adjuntar documentos',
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

/* ───────────── Patrón REVO "Mis responsabilidades": panel sin fondo junto al dashboard ───────────── */

interface Registro extends TableRow { id: string; titulo: string; detalle: string; estado: string; }
interface Responsabilidad {
  id: string; nombre: string; resumen: string; pendientes: number; badge: 'primary' | 'warning' | 'error' | 'info' | 'success';
  ancho: SidePanelWidth; ampliado?: boolean; contexto: string; registros: Registro[];
}

const COLS: TableColumn[] = [
  { key: 'titulo', header: 'Registro', minWidth: 220 },
  { key: 'detalle', header: 'Detalle', minWidth: 180 },
  { key: 'estado', header: 'Estado', type: 'tag', width: 150,
    tagTypes: { Activa: 'error', 'En reparación': 'warning', Controlada: 'success', 'Por documentar': 'warning', Abierto: 'error', 'En proceso': 'info', 'Por realizar': 'primary' } },
];

const RESPONSABILIDADES: Responsabilidad[] = [
  { id: 'contencion', nombre: 'Registro de contención primaria', resumen: 'Fugas activas en la Estación Castilla 2', pendientes: 3, badge: 'error', ancho: 'm',
    contexto: 'Disponibilidad del equipo: 96 % · VOI estándar: 1 violación en el turno.',
    registros: [
      { id: 'f1', titulo: 'Fuga en válvula V-301 · Área 3.2', detalle: 'Goteo · Crudo', estado: 'Activa' },
      { id: 'f2', titulo: 'Fuga en brida de la Bomba P-101 · Área 3.2', detalle: 'Rezumado · Agua de producción', estado: 'Activa' },
      { id: 'f3', titulo: 'Fuga en línea de descarga del Tanque T-203', detalle: 'Chorro · Crudo', estado: 'En reparación' },
      { id: 'f4', titulo: 'Fuga en sello del Compresor K-102 · Área 3.1', detalle: 'Goteo · Gas', estado: 'Controlada' },
    ] },
  { id: 'entrega', nombre: 'Entrega de turno por documentar', resumen: 'Turno A · Sección Crudos EC2', pendientes: 2, badge: 'warning', ancho: 'm',
    contexto: '',
    registros: [
      { id: 'e1', titulo: 'Entrega Turno A · Operador Área 3.2', detalle: 'Ronda Sección Crudos EC2 – Turno A', estado: 'Por documentar' },
      { id: 'e2', titulo: 'Entrega Turno A · Operador Área 3.1', detalle: 'Ronda Área 3.1 – Turno A', estado: 'Por documentar' },
    ] },
  { id: 'ncr', nombre: 'NCR e incidentes', resumen: 'Abiertos, en proceso y vencidos', pendientes: 3, badge: 'info', ancho: 'm',
    contexto: 'Valor, ventana VOI y tendencia del equipo seleccionado.',
    registros: [
      { id: 'n1', titulo: 'NCR-0412 · Presión de descarga P-101 fuera de ventana', detalle: 'Supervisor de turno', estado: 'Abierto' },
      { id: 'n2', titulo: 'NCR-0415 · Nivel alto del Tanque T-203', detalle: 'Operador Área 3.2', estado: 'En proceso' },
      { id: 'n3', titulo: 'NCR-0419 · Temperatura de sello del Compresor K-102', detalle: 'Operador Área 3.1', estado: 'Abierto' },
    ] },
  { id: 'rondas', nombre: 'Rondas por realizar', resumen: 'Se abre ya ampliado', pendientes: 2, badge: 'primary', ancho: 'm', ampliado: true,
    contexto: 'Última lectura de cada tarea de la ronda.',
    registros: [
      { id: 'r1', titulo: 'Ronda Sección Crudos EC2 – Turno A', detalle: '18 tareas · 06:00 – 10:00', estado: 'Por realizar' },
      { id: 'r2', titulo: 'Ronda Área 3.2 – Turno A', detalle: '12 tareas · 10:00 – 14:00', estado: 'Por realizar' },
    ] },
];

/** Estado de la composición (signals: el dashboard reacciona sin depender de zone.js). */
function crearEstado() {
  const resps = signal(RESPONSABILIDADES.map(r => ({ ...r, registros: r.registros.map(x => ({ ...x })) })));
  const open = signal(false);
  const sel = signal<Responsabilidad | null>(null);
  const nivel = signal<1 | 2>(1);
  const idx = signal(0);
  const ampliado = signal(false);
  const reserva = signal(0);
  const fila = signal<HTMLElement | null>(null);
  const aviso = signal<string | null>(null);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const programarAviso = (ms = 4000) => { clearTimeout(timer); timer = setTimeout(() => aviso.set(null), ms); };
  return {
    resps, open, sel, nivel, idx, ampliado, reserva, fila, aviso, cols: COLS,
    abrir(r: Responsabilidad, el: EventTarget | null) {
      fila.set(el as HTMLElement);
      sel.set(r); nivel.set(1); idx.set(0); ampliado.set(!!r.ampliado); open.set(true);
    },
    verRegistro(row: TableRow) {
      const r = sel(); if (!r) return;
      idx.set(Math.max(0, r.registros.findIndex(x => x.id === row['id']))); nivel.set(2);
    },
    volver() { nivel.set(1); },
    mover(d: number) { const r = sel(); if (r) idx.set(Math.min(r.registros.length - 1, Math.max(0, idx() + d))); },
    registro() { const r = sel(); return r ? r.registros[idx()] : null; },
    guardar() {
      const r = sel(); const reg = r?.registros[idx()]; if (!r || !reg) return;
      resps.update(list => list.map(x => (x.id === r.id ? { ...x, pendientes: Math.max(0, x.pendientes - 1) } : x)));
      sel.set(resps().find(x => x.id === r.id) ?? null);
      aviso.set(`Registro guardado: ${reg.titulo}`); programarAviso();
      nivel.set(1);
    },
    deshacer() { aviso.set(null); clearTimeout(timer); },
    pausarAviso() { clearTimeout(timer); },
    reanudarAviso() { if (aviso()) programarAviso(2000); },
    cerrado() { nivel.set(1); },
  };
}

/** Contenido de los dos niveles (listado → documento) y footer, para la historia del patrón. */
const NIVELES = `
  @if (sel(); as r) {
    @if (r.contexto) { <rama-alert variant="compact" state="information" [dismissible]="false" title="Contexto del dashboard">{{ r.contexto }}</rama-alert> }
    @if (nivel() === 1) {
      <rama-table [columns]="cols" [rows]="r.registros" [actions]="['primary']" [actionLabels]="{ primary: 'Abrir registro' }"
        [caption]="r.nombre" (action)="verRegistro($event.row)" />
    } @else {
      @if (registro(); as reg) {
        <rama-panel-section type="stroke" title="Datos del registro">
          <rama-panel-field label="Registro">{{ reg.titulo }}</rama-panel-field>
          <rama-panel-field label="Detalle">{{ reg.detalle }}</rama-panel-field>
          <rama-panel-field label="Estado" size="medium">{{ reg.estado }}</rama-panel-field>
          <rama-panel-field label="Cargo responsable">Supervisor de turno</rama-panel-field>
        </rama-panel-section>
        <rama-textarea label="Observaciones" placeholder="Describe la acción tomada..." [rows]="4" />
      }
    }
  }
  @if (nivel() === 2) {
    <!-- Dentro de un bloque @if, el footer se proyecta con ngProjectAs (un solo nodo raíz). -->
    <ng-container ngProjectAs="[panel-footer]">
      <rama-button variant="outlined" (click)="volver()">Cancelar</rama-button>
      <rama-button (click)="guardar()">Guardar</rama-button>
    </ng-container>
  }`;

/** Aviso flotante: alerta compacta existente (rama-alert) posicionada abajo a la izquierda. */
const AVISO = `
  @if (aviso(); as texto) {
    <div class="aviso-flotante" style="position:fixed;left:16px;bottom:16px;z-index:500;width:min(420px,calc(100vw - 32px));box-shadow:var(--rama-shadow-large);border-radius:14px"
      (mouseenter)="pausarAviso()" (mouseleave)="reanudarAviso()" (focusin)="pausarAviso()" (focusout)="reanudarAviso()">
      <rama-alert variant="compact" state="success" title="Cambios guardados" closeLabel="Cerrar aviso" (closed)="deshacer()">
        {{ texto }} · <rama-button variant="ghost" size="xs" (click)="deshacer()">Deshacer</rama-button>
      </rama-alert>
    </div>
  }`;

const KPI = 'font:700 32px/40px var(--rama-font);color:var(--rama-text-default-black)';

export const JuntoAlDashboard: StoryObj<RamaSidePanel> = {
  name: 'Sin fondo: junto al dashboard',
  parameters: { controls: { disable: true },
    layout: 'fullscreen',
  },
  render: (_args, context) => {
    // En Docs el ejemplo es más angosto que una pantalla: se reduce y se reserva el espacio como a 1280 px o más.
    const docs = context.viewMode === 'docs' && window.innerWidth >= 900;
    const st = crearEstado();
    if (docs) st.abrir(RESPONSABILIDADES[0], null);
    return {
    props: { ...st, kpi: KPI, docs },
    template: `
      <div [style.zoom]="docs ? .7 : null">
      <div class="dashboard" [style.margin-right.px]="docs ? (open() ? 720 : 0) : reserva()" style="transition:margin-right .2s ease-out;min-height:100vh;box-sizing:border-box;padding:24px 16px;background:var(--rama-bg-subtle);font-family:var(--rama-font)">
        <h1 style="margin:0 0 4px;font:700 24px/32px var(--rama-font);color:var(--rama-text-default-black)">Dashboard · Estación Castilla 2</h1>
        <p style="margin:0 0 24px;font:400 14px/20px var(--rama-font);color:var(--rama-text-subtle)">Supervisor de turno · Turno A · Sección Crudos EC2</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:16px;margin-bottom:24px">
          <rama-card cardTitle="Cumplimiento del turno" info="Rondas"><strong [style]="kpi">92 %</strong></rama-card>
          <rama-card cardTitle="Violaciones VOI críticas" info="Turno A"><strong [style]="kpi">2</strong></rama-card>
          <rama-card cardTitle="Fugas activas" info="Contención primaria"><strong [style]="kpi">{{ resps()[0].pendientes }}</strong></rama-card>
          <rama-card cardTitle="Acciones de Análisis Operacional" info="Abiertas"><strong [style]="kpi">5</strong></rama-card>
        </div>
        <rama-card cardTitle="Mis responsabilidades" size="large" info="Clic en una fila para abrirla en el panel">
          <div style="display:flex;flex-direction:column;gap:8px">
            @for (r of resps(); track r.id) {
              <rama-card [interactive]="true" [cardTitle]="r.nombre" [info]="r.resumen" [class.is-hover]="open() && sel()?.id === r.id"
                role="button" [attr.aria-pressed]="open() && sel()?.id === r.id" [attr.data-resp]="r.id"
                (click)="abrir(r, $event.currentTarget)" (keydown.enter)="abrir(r, $event.currentTarget)" (keydown.space)="$event.preventDefault(); abrir(r, $event.currentTarget)">
                <rama-badge card-actions [type]="r.badge" [count]="r.pendientes">pendientes</rama-badge>
              </rama-card>
            }
          </div>
        </rama-card>
        <div style="height:24px"></div>
        <rama-card cardTitle="Rondas de la semana" size="large">
          <div style="display:flex;flex-direction:column">
            @for (d of [1,2,3,4,5,6,7]; track d) {
              <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 0;border-bottom:1px solid var(--rama-border-inset);font:400 14px/20px var(--rama-font)">
                <span>Ronda Sección Crudos EC2 – día {{ d }}</span><rama-badge [type]="d % 4 ? 'success' : 'warning'">{{ d % 4 ? 'Completada' : 'Cortada' }}</rama-badge>
              </div>
            }
          </div>
        </rama-card>
      </div>

      <rama-side-panel mode="docked" [(open)]="open" panelWidth="revo" [expandable]="true" [(expanded)]="ampliado"
        [returnFocus]="fila()" (dockedWidth)="reserva.set($event)" (closed)="cerrado()"
        [title]="nivel() === 2 ? (registro()?.titulo ?? '') : (sel()?.nombre ?? '')"
        [backLabel]="nivel() === 2 ? sel()?.nombre : undefined" (back)="volver()"
        [showPager]="false"
        [pagerText]="(idx() + 1) + ' de ' + (sel()?.registros?.length ?? 0)" (prev)="mover(-1)" (next)="mover(1)">
        ${NIVELES}
      </rama-side-panel>
      ${AVISO}
      </div>`,
    };
  },
};

export const EncabezadoNavegacion: StoryObj<RamaSidePanel> = {
  name: 'Dos niveles: lista y detalle',
  parameters: { controls: { disable: true } },
  render: () => {
    const fugas = RESPONSABILIDADES[0].registros;
    return {
      props: { fugas, idx: signal(0) },
      template: `
        <div class="sb-doc" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,390px),1fr));gap:32px;align-items:start">
          <div>
            <h3 style="margin-top:0">1. Lista</h3>
            <p class="sb-lead">El título nombra la lista. El botón de ampliar es opcional (<code>expandable</code>).</p>
            <rama-side-panel mode="inline" size="small" [open]="true" [expandable]="true" title="Registro de contención primaria" description="4 fugas en la Estación Castilla 2">
              @for (f of fugas; track f.id) { <rama-panel-field [label]="f.estado">{{ f.titulo }}</rama-panel-field> }
            </rama-side-panel>
          </div>
          <div>
            <h3 style="margin-top:0">2. Detalle</h3>
            <p class="sb-lead">La flecha vuelve a la lista (<code>backLabel</code>); ‹ › pasan al registro anterior o siguiente (<code>showPager</code>).</p>
            <rama-side-panel mode="inline" size="small" [open]="true" [expandable]="true"
              [title]="fugas[idx()].titulo" backLabel="Contención" [showPager]="true" [hasPrev]="idx() > 0" [hasNext]="idx() < fugas.length - 1"
              [pagerText]="(idx() + 1) + ' de ' + fugas.length" (prev)="idx.set(idx() - 1)" (next)="idx.set(idx() + 1)">
              <rama-panel-field label="Detalle">{{ fugas[idx()].detalle }}</rama-panel-field>
              <rama-panel-field label="Estado">{{ fugas[idx()].estado }}</rama-panel-field>
            </rama-side-panel>
          </div>
        </div>`,
    };
  },
};
