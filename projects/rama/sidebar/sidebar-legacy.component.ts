import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, input, model, output, viewChild } from '@angular/core';
import { DialogFocus } from '@medialab-proyectos/rama/modal';
import { LEGACY_COLUMNS, LEGACY_MODULES, LegacyNavColumn, LegacyNavModule } from './nav-legacy-data';

export type { LegacyNavColumn, LegacyNavModule } from './nav-legacy-data';

/**
 * Menú lateral · versión actual (el que usa hoy la plataforma). Panel gris translúcido con los módulos
 * y, al lado, el submenú del módulo activo en dos columnas.
 * Convive con `rama-sidebar` (versión nueva).
 */
@Component({
  selector: 'rama-sidebar-legacy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'open() && close()' },
  template: `
    <div class="scrim" [class.open]="open()" (click)="close()">
      <aside #drawer class="drawer" role="dialog" aria-modal="true" [attr.aria-label]="title()" tabindex="-1"
        (click)="$event.stopPropagation()" (keydown)="onKeydown($event)">
        <div class="menu">
          <div class="head">
            <button type="button" class="shuffle" [attr.aria-label]="shuffleLabel()" [title]="shuffleLabel()" (click)="shuffleClick.emit()">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M1 4.500h2.500c3.500 0 4.500 7 8 7H14M1 11.500h2.500c1.200 0 2-.8 2.700-1.800M8.800 6.300c.7-1 1.500-1.800 2.700-1.800H14M12 2l2.600 2.500L12 7M12 9l2.600 2.500L12 14"/></svg>
            </button>
            <span class="title">{{ title() }}</span>
            <button type="button" class="close" data-dialog-close aria-label="Cerrar" (click)="close()">
              <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>
            </button>
          </div>
          <nav class="modules" aria-label="Módulos">
            @for (m of items(); track m.label) {
              <button type="button" class="module" [class.active]="m.label === activeModule()" [attr.aria-current]="m.label === activeModule() ? 'true' : null"
                [title]="m.label" (click)="activeModule.set(m.label)">
                <svg class="ic" width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">@if (m.icon) { <path fill-rule="evenodd" [attr.d]="m.icon" /> }</svg>
                <span class="txt">{{ m.label }}</span>
              </button>
            }
          </nav>
        </div>
        <div class="flyout" role="region" [attr.aria-label]="activeModule()" tabindex="0">
          @if (topLinks().length) {
            <div class="top-links">
              @for (l of topLinks(); track l) { <button type="button" class="link" [class.active]="l === activeLink()" (click)="go('', l)">{{ l }}</button> }
            </div>
          }
          <div class="columns">
            @for (c of grid(); track $index) {
              <div class="col">
                @for (col of c; track col.title) {
                  <div class="section">
                    <h4>{{ col.title }}</h4>
                    @for (it of col.items; track $index) { <button type="button" class="link" [class.active]="col.title + '/' + it === activeLink()" (click)="go(col.title, it)">{{ it }}</button> }
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </aside>
    </div>
  `,
  styles: `
    /* Colores y tipografías de la plataforma actual, fijos en los dos temas. */
    .scrim { position: fixed; inset: 0; z-index: 300; background: rgba(0, 0, 0, .5); visibility: hidden; opacity: 0; transition: opacity .2s, visibility .2s; }
    .scrim.open { visibility: visible; opacity: 1; }
    .drawer { position: fixed; top: 0; left: 0; bottom: 0; max-width: 100vw; display: flex; outline: none; font-family: Roboto, Arial, sans-serif; font-size: 13.5px;
      transform: translateX(-100%); transition: transform .2s; }
    .scrim.open .drawer { transform: translateX(0); }
    button { border: 0; padding: 0; background: transparent; font: inherit; color: inherit; cursor: pointer; text-align: left; }
    .menu { position: relative; z-index: 1; width: 267px; flex: none; display: flex; flex-direction: column; border-radius: 0 10px 0 0; overflow: hidden;
      background: rgba(234, 234, 233, .96); box-shadow: 3px 0 9px rgba(0, 0, 0, .4); }
    .head { position: relative; z-index: 1; flex: none; height: 51px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; padding: 0 20px 0 15px;
      background: #f0f2f0; box-shadow: 0 1px 6px rgba(0, 0, 0, .35); }
    .title { position: absolute; left: 50%; transform: translateX(-50%); font-size: 16.5px; color: #666; }
    .shuffle { width: 24px; height: 20px; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px; background: #bec3c0; color: #fff; }
    .close { width: 25px; height: 25px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; background: #757575; color: #fff; }
    .modules { flex: 1; min-height: 0; overflow-y: auto; padding: 10px 12px 10px 9px; scrollbar-width: none; }
    .module { display: flex; align-items: center; gap: 9px; width: 243px; max-width: 100%; height: 29px; margin-bottom: 5.7px; padding: 0 8px; border-radius: 6px; color: #616161; }
    .module .ic { flex: none; color: #757575; }
    .txt { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .module:hover { background: rgba(255, 255, 255, .75); }
    .module.active { background: #02b4ee; color: #fff; font-family: Lato, Roboto, sans-serif; font-weight: 900; font-size: 13.5px; }
    .module.active .ic { color: #fff; }
    .flyout { width: 520px; min-width: 0; flex: 0 1 auto; margin-top: 50px; box-sizing: border-box; padding: 14px 20px 20px 22px; overflow-y: auto; outline: none;
      background: rgba(240, 240, 240, .97); color: #616161; scrollbar-width: thin; scrollbar-color: #5f5f5f transparent; }
    .top-links { display: flex; flex-direction: column; margin-bottom: 8px; }
    .columns { display: grid; grid-template-columns: 224px 224px; gap: 0 16px; }
    .section { margin-bottom: 8px; }
    h4 { margin: 0; height: 28px; line-height: 28px; font: 700 13.5px/28px Lato, Roboto, sans-serif; color: #444; }
    .link { display: block; width: 224px; max-width: 100%; height: 28px; box-sizing: border-box; padding: 0 8px 0 26px; line-height: 28px; border-radius: 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .top-links .link { padding-left: 0; }
    .link:hover, .link.active { background: #fff; }
    .module:focus-visible, .link:focus-visible, .close:focus-visible, .shuffle:focus-visible, .flyout:focus-visible { outline: 2px solid #005794; outline-offset: -2px; }
    @media (max-width: 800px) {
      .drawer { width: 100%; flex-direction: column; overflow-y: auto; background: #ececec; }
      .menu { width: 100%; overflow: visible; border-radius: 0; box-shadow: none; }
      .modules { overflow: visible; }
      .module { width: 100%; }
      .flyout { width: 100%; margin: 0; overflow: visible; }
      .columns { grid-template-columns: minmax(0, 1fr); }
      .link { width: 100%; }
    }
    @media (prefers-reduced-motion: reduce) { .scrim, .drawer { transition: none; } }
  `,
})
export class RamaSidebarLegacy {
  readonly open = model(false);
  readonly title = input('Menú');
  /** Módulos: solo el nombre, o nombre e ícono. */
  readonly modules = input<(string | LegacyNavModule)[]>(LEGACY_MODULES);
  readonly activeModule = model('Integridad operativa');
  readonly topLinks = input<string[]>([]);
  /** Enlace resaltado: «Sección/Enlace», o solo el nombre si es un enlace superior. */
  readonly activeLink = model('');
  readonly columns = input<LegacyNavColumn[]>(LEGACY_COLUMNS);
  readonly shuffleLabel = input('Cambiar el orden del menú');
  readonly shuffleClick = output<void>();
  readonly linkClick = output<{ section: string; item: string }>();
  readonly closed = output<void>();

  readonly items = computed(() => this.modules().map(m => typeof m === 'string' ? { label: m } as LegacyNavModule : m));
  readonly grid = computed(() => [1, 2].map(n => this.columns().filter(c => (c.column ?? 1) === n)).filter(c => c.length));

  private readonly drawer = viewChild<ElementRef<HTMLElement>>('drawer');
  private readonly focus = new DialogFocus();
  private wasOpen = false;

  constructor() {
    effect(() => {
      const el = this.drawer()?.nativeElement;
      if (this.open() && el && !this.wasOpen) { this.wasOpen = true; this.focus.activate(el); }
      if (!this.open() && this.wasOpen) { this.wasOpen = false; this.focus.restore(); }
    });
  }

  onKeydown(event: KeyboardEvent) { const el = this.drawer()?.nativeElement; if (el) this.focus.trap(event, el); }
  go(section: string, item: string) { this.activeLink.set(section ? section + '/' + item : item); this.linkClick.emit({ section, item }); }
  close() { this.open.set(false); this.closed.emit(); }
}
