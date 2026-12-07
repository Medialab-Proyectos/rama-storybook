import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { RamaButton } from '@medialab-proyectos/rama/button';
import { RamaIcon } from '@medialab-proyectos/rama/icon';

/**
 * Barra superior de la tabla en móvil (Figma: 5.1 Tables · "Top pagination mobile", 390×53): botón de agregar,
 * buscar y "Mobile pagination" con el rango visible y los chevrons de 38×39.
 * Con `showTools` en false queda solo la paginación.
 */
@Component({
  selector: 'rama-table-mobile-pagination',
  imports: [RamaButton, RamaIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.tools]': 'showTools()' },
  template: `
    @if (showTools()) {
      <span class="left">
        <rama-button variant="outlined" size="xs" leadIcon="add" (click)="add.emit()">{{ addLabel() }}</rama-button>
        <button type="button" class="search" aria-label="Buscar" (click)="search.emit()"><rama-icon name="search-normal" [size]="20" /></button>
      </span>
    }
    <nav class="pag" aria-label="Paginación">
      <span class="range" aria-live="polite">{{ range() }}</span>
      <span class="chevs">
        <button type="button" class="chev" aria-label="Página anterior" [disabled]="page() <= 1" (click)="page.set(page() - 1)">
          <svg width="38" height="39" viewBox="0 0 38 39" aria-hidden="true"><path d="M24.5 8 13.5 19.5 24.5 31" /></svg></button>
        <button type="button" class="chev" aria-label="Página siguiente" [disabled]="page() >= pages()" (click)="page.set(page() + 1)">
          <svg width="38" height="39" viewBox="0 0 38 39" aria-hidden="true"><path d="M13.5 8 24.5 19.5 13.5 31" /></svg></button>
      </span>
    </nav>
  `,
  styles: `
    :host { display: flex; align-items: center; justify-content: space-between; gap: var(--rama-space-8); box-sizing: border-box; font-family: var(--rama-font); }
    :host(.tools) { width: 100%; max-width: 390px; padding: 6px var(--rama-space-8) 6px var(--rama-space-12); background: var(--rama-bg-default-white);
      border-bottom: var(--rama-border-width-thin) solid var(--rama-border-default); }
    .left { display: inline-flex; align-items: center; gap: var(--rama-space-12); }
    .search { display: inline-flex; align-items: center; justify-content: center; width: 45px; height: 40px; padding: 0; cursor: pointer;
      border: var(--rama-border-width-thin) solid var(--rama-border-default); border-radius: var(--rama-radius-small);
      background: var(--rama-bg-default-white); color: var(--rama-text-subtle); }
    .pag { display: inline-flex; align-items: center; gap: 5px; }
    .range { padding-right: var(--rama-space-10); font: var(--rama-weight-regular) 12px/16px var(--rama-font); color: var(--rama-text-subtle); white-space: nowrap; }
    .chevs { display: inline-flex; gap: var(--rama-space-20); }
    .chev { display: inline-flex; padding: 0; border: 0; background: none; color: var(--rama-text-default-black); cursor: pointer; border-radius: var(--rama-radius-xs); }
    .chev:disabled { color: var(--rama-neutral-300); cursor: not-allowed; }
    .chev path { fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
    /* Hover y foco no están en Figma: se completan con tokens. */
    .chev:hover:not(:disabled), .search:hover { background: var(--rama-bg-subtle); }
    .chev:focus-visible, .search:focus-visible { outline: none; box-shadow: var(--rama-focus-ring); }
  `,
})
export class RamaTableMobilePagination {
  readonly total = input.required<number>();
  readonly pageSize = input(50);
  readonly page = model(1);
  readonly showTools = input(true);
  readonly addLabel = input('Agregar');
  readonly add = output<void>();
  readonly search = output<void>();
  readonly pages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())));
  /** "1-50 de 2.922" (miles con punto). */
  readonly range = computed(() => {
    const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (!this.total()) return '0 de 0';
    return `${fmt((this.page() - 1) * this.pageSize() + 1)}-${fmt(Math.min(this.page() * this.pageSize(), this.total()))} de ${fmt(this.total())}`;
  });
}
