import { computed, signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaAvatar } from '../../lib/avatar/avatar.component';
import { RamaBreadcrumb } from '../../lib/breadcrumb/breadcrumb.component';
import { RamaButton } from '../../lib/button/button.component';
import { RamaButtonGroup } from '../../lib/button-group/button-group.component';
import { RamaDatepicker } from '../../lib/calendar/datepicker.component';
import { RamaIcon } from '../../lib/icon/icon.component';
import { RamaInput } from '../../lib/input/input.component';
import { RamaTextarea } from '../../lib/input/textarea.component';
import { RamaTabs } from '../../lib/tabs/tabs.component';
import { RamaTopbar } from '../../lib/topbar/topbar.component';

/**
 * Plantilla "Barra de búsqueda" (Figma 9.2 Search bar · "Editar perfil"): encabezado de página de trabajo
 * (ruta, título y acciones), aviso de campos obligatorios y bloques de formulario. Al enfocar el buscador del Top Bar
 * se abre el panel de búsquedas recientes y favoritas (544 de ancho, radio 24, sombra 2X-Large).
 * Se arma con componentes de Rama; el panel y los bloques son solo composición con tokens.
 */
const meta: Meta = {
  title: 'Plantillas/Barra de búsqueda',
  decorators: [moduleMetadata({ imports: [RamaAvatar, RamaBreadcrumb, RamaButton, RamaButtonGroup, RamaDatepicker, RamaIcon, RamaInput, RamaTextarea, RamaTabs, RamaTopbar] })],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
};
export default meta;

const STYLES = `
  .sp { position: relative; min-height: 100vh; background: var(--rama-bg-default-white); font-family: var(--rama-font); container-type: inline-size; color: var(--rama-text-default-black); }
  .sp-page { max-width: 1074px; margin: 0 auto; padding: 24px 16px; display: flex; flex-direction: column; gap: var(--rama-space-24); }
  .sp-head { display: flex; align-items: center; justify-content: space-between; gap: var(--rama-space-24); flex-wrap: wrap; }
  .sp-head h1 { margin: 0; font: var(--rama-weight-bold) 32px/39px var(--rama-font); }
  .sp-actions { display: flex; gap: var(--rama-space-8); }
  .sp-blocks { display: flex; flex-direction: column; gap: var(--rama-space-12); }
  .sp-note, .sp-block { border: var(--rama-border-width-thin) solid var(--rama-border-default); background: var(--rama-bg-default-white); }
  .sp-note { display: flex; align-items: center; gap: var(--rama-space-24); padding: var(--rama-space-24) var(--rama-space-32); border-radius: var(--rama-radius-large); box-shadow: var(--rama-shadow-medium); }
  .sp-note-ic { flex: none; width: 48px; height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border-radius: var(--rama-radius-full);
    background: var(--rama-primary-100); border: 8px solid var(--rama-primary-50); color: var(--rama-text-information); }
  .sp-note h2 { margin: 0 0 var(--rama-space-8); font: var(--rama-weight-bold) 24px/28px var(--rama-font); }
  .sp-note p, .sp-block-t p { margin: 0; font: var(--rama-weight-medium) 14px/20px var(--rama-font); color: var(--rama-text-muted); }
  .sp-block { display: grid; grid-template-columns: 400px minmax(0, 1fr); padding: var(--rama-space-24); border-radius: 23px; }
  .sp-block-t h2 { margin: 0 0 var(--rama-space-4); font: var(--rama-weight-bold) 20px/24px var(--rama-font); color: var(--rama-text-primary); }
  .sp-form { display: flex; flex-direction: column; gap: 14px; min-width: 0; --rama-field-label-color: var(--rama-text-muted); }
  .sp-form rama-datepicker { width: 100%; }
  .sp-photo { display: flex; align-items: center; justify-content: space-between; padding-bottom: 10px; }
  .sp-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--rama-space-8); }
  .sp-lbl { display: block; margin-bottom: var(--rama-space-4); font: var(--rama-weight-bold) 14px/16px var(--rama-font); color: var(--rama-text-muted); }
  /* Panel de búsqueda */
  .sp-pop { position: absolute; top: 72px; left: 50%; z-index: 30; width: 544px; max-width: calc(100% - 32px); transform: translateX(-50%); overflow: hidden; box-sizing: border-box;
    border: var(--rama-border-width-thin) solid var(--rama-border-inset); border-radius: var(--rama-radius-xl); background: var(--rama-bg-default-white); box-shadow: var(--rama-shadow-2x-large); }
  .sp-tabs { padding: var(--rama-space-16) var(--rama-space-24) 0; border-bottom: var(--rama-border-width-thin) solid var(--rama-border-default); }
  /* Las dos pestañas reparten todo el ancho (Figma 248 + 248). */
  .sp-tabs ::ng-deep .list { width: 100%; }
  .sp-tabs ::ng-deep .tab { flex: 1; justify-content: center; }
  .sp-list { max-height: min(592px, calc(100vh - 160px)); overflow-y: auto; padding: var(--rama-space-24); display: flex; flex-direction: column; gap: var(--rama-space-24);
    background: linear-gradient(180deg, var(--rama-bg-default-white), var(--rama-neutral-200)); }
  .sp-g h3 { margin: 0 0 var(--rama-space-16); font: var(--rama-weight-regular) 18px/28px var(--rama-font); color: var(--rama-text-muted); }
  .sp-row { display: flex; align-items: center; gap: var(--rama-space-8); height: 40px; box-sizing: border-box; padding: 6px var(--rama-space-8); border-radius: 6px; }
  .sp-row:hover, .sp-row:focus-within { background: var(--rama-information-surface); }
  .sp-go { flex: 1; min-width: 0; display: flex; align-items: center; gap: var(--rama-space-8); padding: 0; border: 0; background: none; text-align: left; cursor: pointer;
    font: var(--rama-weight-medium) 14px/17px var(--rama-font); color: var(--rama-text-default-black); border-radius: var(--rama-radius-xs); }
  .sp-go span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sp-path { margin-left: var(--rama-space-16); color: var(--rama-text-muted); }
  .sp-row:hover .sp-go, .sp-row:hover .sp-path, .sp-row:focus-within .sp-go, .sp-row:focus-within .sp-path { color: var(--rama-text-information); }
  .sp-fav { flex: none; display: inline-flex; padding: 5px 8px; border: 0; border-radius: 6px; background: transparent; color: var(--rama-text-muted); cursor: pointer; opacity: 0; }
  .sp-row:hover .sp-fav, .sp-row:focus-within .sp-fav, .sp-fav[aria-pressed='true'] { opacity: 1; background: var(--rama-bg-default-white); box-shadow: var(--rama-shadow-medium); }
  .sp-fav[aria-pressed='true'] { color: var(--rama-text-primary); }
  .sp-go:focus-visible, .sp-fav:focus-visible { outline: none; box-shadow: var(--rama-focus-ring); }
  .sp-empty { margin: 0; font: var(--rama-weight-regular) 14px/16px var(--rama-font); color: var(--rama-text-muted); }
  .sp-all { display: flex; justify-content: center; }
  /* Adaptación (no está en Figma). */
  @container (max-width: 900px) { .sp-block { grid-template-columns: 1fr; gap: var(--rama-space-16); } }
  @container (max-width: 600px) { .sp-2 { grid-template-columns: 1fr; } .sp-actions { width: 100%; flex-wrap: wrap; } }
`;

interface Busqueda { id: number; cuando: string; nombre: string; ruta: string; }
const BUSQUEDAS: Busqueda[] = [
  { id: 1, cuando: 'Hoy', nombre: 'Rondas', ruta: 'Rondas → Consultas' },
  { id: 2, cuando: 'Hoy', nombre: 'Directrices', ruta: 'Directrices → Consultas' },
  { id: 3, cuando: 'Hoy', nombre: 'Entrega de turno', ruta: 'Entrega de turno → Consultas' },
  { id: 4, cuando: 'Ayer', nombre: 'Indicadores', ruta: 'Indicadores → Consultas' },
  { id: 5, cuando: 'Ayer', nombre: 'Rondas', ruta: 'Rondas → Plantillas' },
  { id: 6, cuando: 'Hace una semana', nombre: 'Análisis operacional', ruta: 'Análisis operacional → Consultas' },
  { id: 7, cuando: 'Hace una semana', nombre: 'Reportes', ruta: 'Reportes → Consultas' },
];
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function estado(abierto: boolean, texto: string) {
  const open = signal(abierto), q = signal(texto), tab = signal(0), favs = signal<number[]>([3]);
  const grupos = computed(() => {
    const lista = BUSQUEDAS.filter(b => (tab() === 0 || favs().includes(b.id)) && norm(b.nombre + ' ' + b.ruta).includes(norm(q())));
    return [...new Set(lista.map(b => b.cuando))].map(titulo => ({ titulo, items: lista.filter(b => b.cuando === titulo) }));
  });
  return {
    open, q, tab, favs, grupos,
    tabs: [{ label: 'Búsquedas recientes' }, { label: 'Favoritas' }],
    user: { name: 'Operador Área 3.2', role: 'Estación Castilla 2', initials: 'OP' },
    ruta: [{ label: 'Inicio', icon: 'home-1', href: '#' }, { label: 'Perfil' }],
    siNo: [{ value: 'si', label: 'Sí' }, { value: 'no', label: 'No' }],
    vence: new Date(2026, 11, 16),
    foco: (e: FocusEvent) => { const t = e.target as HTMLElement; if (t.matches('input[type=search]')) open.set(true); else if (!t.closest('.sp-pop')) open.set(false); },
    escribe: (e: Event) => { const t = e.target as HTMLInputElement; if (t.matches('input[type=search]')) { q.set(t.value); if (t.value) open.set(true); } },
    fav: (id: number) => favs.set(favs().includes(id) ? favs().filter(f => f !== id) : [...favs(), id]),
  };
}

const TEMPLATE = `
  <style>${STYLES}</style>
  <div class="sp" (focusin)="foco($event)" (input)="escribe($event)" (keydown.escape)="open.set(false)">
    <rama-topbar [user]="user" searchPlaceholder="Búsquedas" (searchClick)="open.set(!open())" />
    @if (open()) {
      <div class="sp-pop" role="dialog" aria-label="Búsquedas">
        <div class="sp-tabs"><rama-tabs variant="secondary" [tabs]="tabs" [selected]="tab()" (selectedChange)="tab.set($event)" ariaLabel="Tipo de búsqueda" /></div>
        <div class="sp-list">
          @for (g of grupos(); track g.titulo) {
            <section class="sp-g"><h3>{{ g.titulo }}</h3>
              @for (b of g.items; track b.id) {
                <div class="sp-row">
                  <button type="button" class="sp-go" (click)="open.set(false)"><rama-icon name="extra-globe" [size]="20" /><span>{{ b.nombre }}</span><span class="sp-path">{{ b.ruta }}</span></button>
                  <button type="button" class="sp-fav" [attr.aria-pressed]="favs().includes(b.id)" [attr.aria-label]="'Favorita: ' + b.nombre" (click)="fav(b.id)"><rama-icon name="extra-star" [size]="18" /></button>
                </div>
              }
            </section>
          } @empty { <p class="sp-empty">{{ q() ? 'Sin resultados para "' + q() + '"' : 'Todavía no tienes búsquedas favoritas.' }}</p> }
          @if (grupos().length) { <div class="sp-all"><rama-button variant="outlined" size="xs" trailIcon="unfold">Ver todas las búsquedas</rama-button></div> }
        </div>
      </div>
    }
    <main class="sp-page">
      <rama-breadcrumb [items]="ruta" />
      <div class="sp-head"><h1>Perfil</h1>
        <div class="sp-actions"><rama-button variant="outlined" size="large">Generar acceso directo</rama-button><rama-button size="large">Guardar</rama-button></div>
      </div>
      <div class="sp-blocks">
        <div class="sp-note"><span class="sp-note-ic"><rama-icon name="alert-triangle" [size]="24" /></span>
          <div><h2>Campos obligatorios</h2><p>Para aplicar los cambios realizados deberá oprimir el botón "Guardar", de lo contrario ningún cambio será tenido en cuenta.</p></div></div>
        <section class="sp-block"><div class="sp-block-t"><h2>Información básica</h2><p>Ingresa algunos datos básicos del cargo.</p></div>
          <div class="sp-form">
            <div class="sp-photo"><rama-avatar size="7x" initials="OP" label="Operador Área 3.2" /><rama-button variant="outlined" size="xs" trailIcon="edit-2">Editar foto</rama-button></div>
            <rama-input label="Nombre completo" placeholder="Operador Área 3.2" />
            <rama-input label="Correo electrónico" type="email" placeholder="operador.area@empresa.com" />
            <rama-textarea label="Descripción" labelColor="secondary" placeholder="Ingrese una descripción acá..." [rows]="5" />
            <div><span class="sp-lbl">Activar envío de correo</span><rama-button-group [options]="siNo" value="si" ariaLabel="Activar envío de correo" /></div>
          </div></section>
        <section class="sp-block"><div class="sp-block-t"><h2>Seguridad</h2><p>Configura los accesos de tu cuenta.</p></div>
          <div class="sp-form">
            <div class="sp-2"><rama-input label="Login" placeholder="operador.area" /><rama-datepicker label="Fecha expiración clave" [value]="vence" helpText="" /></div>
            <rama-input label="Clave actual" type="password" placeholder="Ingrese su clave" />
            <rama-input label="Nueva contraseña" type="password" [required]="true" placeholder="Ingrese su nueva contraseña" [passwordStrength]="true" />
            <rama-input label="Confirmar nueva contraseña" type="password" [required]="true" placeholder="Ingrese su nueva contraseña" [passwordStrength]="true" />
          </div></section>
      </div>
    </main>
  </div>`;

export const Perfil: StoryObj = {
  name: 'Página de trabajo (Perfil)',
  render: () => ({ props: estado(false, ''), template: TEMPLATE }),
};

export const BusquedaAbierta: StoryObj = {
  name: 'Búsqueda abierta',
  render: () => ({ props: estado(true, ''), template: TEMPLATE }),
};
