import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, TemplateRef, computed, contentChild,
  effect, inject, input, linkedSignal, model, output, signal, viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RamaIcon } from '@medialab-proyectos/rama/icon';
import { RamaButton } from '@medialab-proyectos/rama/button';
import { RamaCheckbox } from '@medialab-proyectos/rama/checkbox';
import { RamaBadge, BadgeType } from '@medialab-proyectos/rama/badge';
import { RamaAvatar } from '@medialab-proyectos/rama/avatar';
import { RamaTableButton, TableButtonType } from './table-button.component';
import { RamaPercentage } from './percentage.component';
import { RamaTableMobileCard } from './table-mobile-card.component';
import { DropdownOption, RamaDropdownList } from '@medialab-proyectos/rama/dropdown-list';
import { RamaTableMobilePagination } from './table-mobile-pagination.component';

/**
 * Tipos de celda de Figma ("Column Cell" y "Action cell"):
 * text · icon-text (ícono 24 + texto) · tag (badge large) · percentage (anillo) · input (campo editable)
 * · avatar (avatar 32) · icon (solo ícono 24) · empty (celda vacía).
 */
export type TableCellType = 'text' | 'icon-text' | 'tag' | 'percentage' | 'input' | 'avatar' | 'icon' | 'empty';
export type TableRow = Record<string, unknown>;
/** Valor de una celda `avatar`: URL de la imagen o datos del avatar. */
export type TableAvatarValue = string | { src?: string; initials?: string; label?: string };

export interface TableColumn {
  key: string;
  header: string;
  /** Ancho fijo en px; sin ancho la columna reparte el espacio sobrante. */
  width?: number;
  /** Ancho mínimo (px) antes de que la tabla pase a desplazarse en horizontal. Por defecto 160. */
  minWidth?: number;
  type?: TableCellType;
  align?: 'left' | 'center' | 'right';
  /** Encabezado "Title sort": título + flechas para ordenar. */
  sortable?: boolean;
  /** Encabezado "Filter": botón de filtro (emite `filter`). */
  filterable?: boolean;
  /** Encabezado "Icon": solo un ícono (el título queda como texto accesible y tooltip). */
  headerIcon?: string;
  /** Ícono de las celdas `icon-text` / `icon` (por defecto calendar-time / edit-2). */
  icon?: string;
  /** Tipo de badge por valor, para celdas `tag` (por defecto primary). */
  tagTypes?: Record<string, BadgeType>;
  /** Propiedad con la segunda línea de la celda (texto pequeño y gris). */
  subKey?: string;
  /** El texto baja de línea en vez de recortarse. */
  wrap?: boolean;
  /** Primera columna: queda fija a la izquierda cuando la tabla se desplaza. */
  sticky?: boolean;
  /** Placeholder de las celdas `input`. */
  placeholder?: string;
}

export interface TableActionEvent { type: TableButtonType; row: TableRow; }
export interface TableCellChangeEvent { row: TableRow; key: string; value: string; }

/** auto: tarjetas en móvil (≤ 720 px de ventana) y tabla en lo demás; table / cards: siempre esa forma. */
export type TableLayout = 'auto' | 'table' | 'cards';

type SortDir = 'asc' | 'desc';

const NARROW = 52;
const DEFAULT_MIN = 160;
/** Móvil de las grillas de Rama (Figma 1.7). A 744 px (tablet) sigue siendo tabla con desplazamiento. */
const CARDS_QUERY = '(max-width: 720px)';

/**
 * Tabla Rama (Figma: 15.2 Tables · "Table (detach me!)"). Encabezado gris, filas de 56px con borde inferior,
 * columna opcional de selección, columna opcional para expandir un detalle (variante "Nested": una tabla
 * interna pasada como `<ng-template #detail let-row>`), orden por columna, paginación y columna "Acciones"
 * fija a la derecha. Cuando el ancho no alcanza, la tabla se desplaza en horizontal y muestra la barra
 * "Scroll bar (Light version)" debajo de la tarjeta. En móvil (≤ 720 px) cada fila pasa a ser una tarjeta
 * ("Table Mobile card") con todas sus columnas, y la paginación va arriba.
 */
@Component({
  selector: 'rama-table',
  imports: [NgTemplateOutlet, RamaIcon, RamaButton, RamaCheckbox, RamaBadge, RamaAvatar, RamaTableButton, RamaPercentage, RamaTableMobileCard, RamaTableMobilePagination, RamaDropdownList],
  host: { '(document:click)': 'sortOpen.set(false)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #actionsSlot><ng-content select="[table-bar-action]" /></ng-template>
    <ng-template #bar>
      <div class="bar" [class.bar-cards]="cards()">
        <label class="bar-size">Filas por tabla
          <span class="bar-select">
            <select (change)="size.set(+$any($event.target).value)">
              @for (n of sizes(); track n) { <option [value]="n" [selected]="n === size()">{{ n }}</option> }
            </select>
            <rama-icon name="chevron-down" [size]="16" />
          </span>
        </label>
        <div class="bar-right">
          <nav class="pages" aria-label="Páginas">
            <button type="button" class="pg" aria-label="Primera página" [disabled]="page() === 0" (click)="goTo(0)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6l-6 6 6 6M19 6l-6 6 6 6" /></svg></button>
            <button type="button" class="pg" aria-label="Página anterior" [disabled]="page() === 0" (click)="goTo(page() - 1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
            @for (p of pageNumbers(); track p) { <button type="button" class="pg num" [class.current]="p === page()" [attr.aria-current]="p === page() ? 'page' : null" [attr.aria-label]="'Página ' + (p + 1)" (click)="goTo(p)">{{ p + 1 }}</button> }
            <button type="button" class="pg" aria-label="Página siguiente" [disabled]="page() >= pageCount() - 1" (click)="goTo(page() + 1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
            <button type="button" class="pg" aria-label="Última página" [disabled]="page() >= pageCount() - 1" (click)="goTo(pageCount() - 1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6l6 6-6 6M5 6l6 6-6 6" /></svg></button>
          </nav>
          <span class="bar-count" aria-live="polite">{{ page() + 1 }} de {{ pageCount() }}</span>
          @if (sortOptions().length) {
            <span class="bar-sort" (click)="$event.stopPropagation()" (keydown.escape)="sortOpen.set(false); sortBtn.focus()">
              <button #sortBtn type="button" class="pg az" aria-haspopup="listbox" [attr.aria-expanded]="sortOpen()" [attr.aria-label]="'Ordenar' + (sortLabel() ? ': ' + sortLabel() : '')" [title]="sortLabel() ? 'Ordenado por ' + sortLabel() : 'Ordenar'" (click)="sortOpen.set(!sortOpen())">AZ <rama-icon name="chevron-down" [size]="16" [class.up]="sortOpen()" /></button>
              @if (sortOpen()) { <rama-dropdown-list class="sort-menu" presentation="popover" type="text" size="medium" ariaLabel="Ordenar por" [options]="sortOptions()" [selected]="sortKey() ? [sortKey() + '|' + sortDir()] : []" (optionSelect)="sortBy($event.value); sortBtn.focus()" /> }
            </span>
          }
          <ng-container [ngTemplateOutlet]="actionsSlot" />
        </div>
      </div>
    </ng-template>
    @if (cards()) {
      @if (toolbar()) { <ng-container [ngTemplateOutlet]="bar" /> } @else if (paged()) { <rama-table-mobile-pagination class="m-pag" [total]="sortedRows().length" [pageSize]="size()" [showTools]="false" [page]="page() + 1" (pageChange)="goTo($event - 1)" /> }
      <div class="m-list" role="list" [attr.aria-label]="caption()" [attr.aria-busy]="loading() || null">
        @if (loading()) {
          <p class="m-state" role="listitem"><span class="loading"><rama-icon name="loading" [size]="20" class="spin" />{{ loadingText() }}</span></p>
        } @else {
          @for (row of pageRows(); track keyOf(row)) {
            <rama-table-mobile-card role="listitem" class="m-card" [class.m-selected]="isSelected(row)" [title]="text(row, titleCol())"
              [status]="text(row, statusCol())" [statusType]="statusCol()?.tagTypes?.[text(row, statusCol())] ?? 'primary'" [statusLabel]="statusCol()?.header ?? ''"
              [showStatus]="!!statusCol()" [progressLabel]="progressCol()?.header ?? ''" [progress]="progressCol() ? $any(row[progressCol()!.key]) ?? 0 : null" [showActions]="false">
              @for (c of otherCols(); track c.key) {
                <div class="m-field">
                  <span class="m-k">{{ c.header }}</span>
                  @switch (c.type ?? 'text') {
                    @case ('tag') { <rama-badge size="medium" [type]="c.tagTypes?.[$any(row[c.key])] ?? 'primary'">{{ row[c.key] }}</rama-badge> }
                    @case ('percentage') { <rama-percentage [value]="$any(row[c.key])" /> }
                    @case ('avatar') { @let av = avatarOf(row[c.key]); <span class="m-avatar"><rama-avatar size="3x" [src]="av.src" [initials]="av.initials" [label]="av.label ?? c.header" />{{ av.label }}</span> }
                    @case ('input') { <input class="cell-input" type="text" [value]="row[c.key] ?? ''" [placeholder]="c.placeholder ?? ''" [attr.aria-label]="c.header + ': ' + text(row, titleCol())"
                      (change)="cellChange.emit({ row, key: c.key, value: $any($event.target).value })" /> }
                    @default { <span class="m-v">{{ row[c.key] || '—' }}@if (c.subKey && row[c.subKey]) { <span class="sub">{{ row[c.subKey] }}</span> }</span> }
                  }
                </div>
              }
              @if (selectable() || expandable() || actions().length) {
                <div class="m-foot">
                  @if (selectable()) { <rama-checkbox [checked]="isSelected(row)" (checkedChange)="toggleRow(row)">Seleccionar<span class="sr-only"> {{ text(row, titleCol()) }}</span></rama-checkbox> }
                  <span class="m-acts">
                    @for (a of actions(); track a) { <rama-table-button [kind]="a" [ariaLabel]="(actionLabels()[a] ?? a) + ': ' + text(row, titleCol())" (click)="action.emit({ type: a, row })" /> }
                    @if (expandable()) {
                      <button type="button" class="icon-btn expand" [class.open]="isExpanded(row)" [attr.aria-expanded]="isExpanded(row)"
                        [attr.aria-label]="(isExpanded(row) ? 'Contraer ' : 'Expandir ') + text(row, titleCol())" (click)="toggleExpand(row)"><rama-icon name="chevron-down-lg" [size]="24" /></button>
                    }
                  </span>
                </div>
              }
              @if (expandable() && isExpanded(row) && detail()) { <ng-container [ngTemplateOutlet]="detail()!" [ngTemplateOutletContext]="{ $implicit: row }" /> }
            </rama-table-mobile-card>
          } @empty { <p class="m-state" role="listitem">{{ emptyText() }}</p> }
        }
      </div>
    } @else {
    <div class="wrap" [class.with-bar]="toolbar()">
      @if (toolbar()) { <ng-container [ngTemplateOutlet]="bar" /> }
      <div #scroller class="scroller" (scroll)="measure()" [attr.tabindex]="overflowing() ? 0 : null"
        [attr.role]="overflowing() ? 'region' : null" [attr.aria-label]="overflowing() ? (caption() ?? 'Tabla') + ', desplazable' : null">
        <table [attr.aria-label]="caption()" [attr.aria-busy]="loading() || null" [style.min-width.px]="minTableWidth()">
          <colgroup>
            @if (expandable()) { <col [style.width.px]="narrow" /> }
            @if (selectable()) { <col [style.width.px]="narrow" /> }
            @for (c of columns(); track c.key) { <col [style.width.px]="colWidth(c)" /> }
            @if (actions().length) { <col [style.width.px]="actionsWidth()" /> }
          </colgroup>
          <thead>
            <tr>
              @if (expandable()) { <th class="narrow"><span class="sr-only">Expandir</span></th> }
              @if (selectable()) {
                <th class="narrow">
                  <rama-checkbox class="cell-check" [checked]="allOnPageSelected()" [indeterminate]="someOnPageSelected()"
                    [disabled]="!pageRows().length" (checkedChange)="toggleAll()"><span class="sr-only">Seleccionar todas las filas de la página</span></rama-checkbox>
                </th>
              }
              @for (c of columns(); track c.key) {
                <th [style.text-align]="headerAlign(c)" [attr.aria-sort]="ariaSort(c)" [class.narrow]="isNarrow(c)" [class.wraps]="c.wrap" [class.sticky]="c.sticky && overflowing()">
                  @if (c.headerIcon) {
                    <rama-icon class="h-icon" [name]="c.headerIcon" [size]="24" [label]="c.header" [attr.title]="c.header" />
                  } @else if (c.sortable && !toolbar()) {
                    <button type="button" class="sort" (click)="toggleSort(c.key)">
                      <span class="h-text">{{ c.header }}</span>
                      <rama-icon name="arrow-3" [size]="24" [class.active]="sortKey() === c.key" [class.desc]="sortKey() === c.key && sortDir() === 'desc'" />
                    </button>
                  } @else if (c.filterable) {
                    <span class="h-filter">
                      @if (c.header) { <span class="h-text">{{ c.header }}</span> }
                      <button type="button" class="icon-btn" [attr.aria-label]="'Filtrar por ' + c.header" (click)="filter.emit(c.key)">
                        <rama-icon name="sort" [size]="24" />
                      </button>
                    </span>
                  } @else if (c.type === 'empty' || isNarrow(c)) {
                    <span class="sr-only">{{ c.header }}</span>
                  } @else {
                    <span class="h-text">{{ c.header }}</span>
                  }
                </th>
              }
              @if (actions().length) { <th class="actions-h">{{ actionsHeader() }}</th> }
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr><td class="state" [attr.colspan]="colCount()">
                <span class="loading"><rama-icon name="loading" [size]="20" class="spin" />{{ loadingText() }}</span>
              </td></tr>
            } @else {
              @for (row of pageRows(); track keyOf(row)) {
                <tr class="row" [class.selected]="isSelected(row)" [attr.aria-selected]="selectable() ? isSelected(row) : null">
                  @if (expandable()) {
                    <td class="narrow">
                      <button type="button" class="icon-btn expand" [class.open]="isExpanded(row)" [attr.aria-expanded]="isExpanded(row)"
                        [attr.aria-label]="(isExpanded(row) ? 'Contraer' : 'Expandir') + ' fila'" (click)="toggleExpand(row)">
                        <rama-icon name="chevron-down-lg" [size]="24" />
                      </button>
                    </td>
                  }
                  @if (selectable()) {
                    <td class="narrow">
                      <rama-checkbox class="cell-check" [checked]="isSelected(row)" (checkedChange)="toggleRow(row)"><span class="sr-only">Seleccionar fila</span></rama-checkbox>
                    </td>
                  }
                  @for (c of columns(); track c.key) {
                    <td [style.text-align]="cellAlign(c)" [class.narrow]="isNarrow(c)" [class.wraps]="c.wrap" [class.sticky]="c.sticky && overflowing()">
                      @switch (c.type ?? 'text') {
                        @case ('tag') { @if (row[c.key]) { <rama-badge size="large" [type]="c.tagTypes?.[$any(row[c.key])] ?? 'primary'">{{ row[c.key] }}</rama-badge> } }
                        @case ('percentage') { <rama-percentage [value]="$any(row[c.key])" /> }
                        @case ('avatar') {
                          @let av = avatarOf(row[c.key]);
                          <rama-avatar size="3x" [src]="av.src" [initials]="av.initials" [label]="av.label ?? c.header" [attr.title]="av.label" />
                        }
                        @case ('icon') { <rama-icon [name]="c.icon ?? 'edit-2'" [size]="24" [label]="$any(row[c.key]) || c.header" /> }
                        @case ('icon-text') {
                          <span class="icon-text"><rama-icon [name]="c.icon ?? 'calendar-time'" [size]="24" /><span class="text" [title]="$any(row[c.key])">{{ row[c.key] }}</span></span>
                        }
                        @case ('input') {
                          <input class="cell-input" type="text" [value]="row[c.key] ?? ''" [placeholder]="c.placeholder ?? ''" [attr.aria-label]="c.header"
                            (change)="cellChange.emit({ row, key: c.key, value: $any($event.target).value })" />
                        }
                        @case ('empty') {}
                        @default { <span class="text" [title]="$any(row[c.key])">{{ row[c.key] }}</span>@if (c.subKey && row[c.subKey]) { <span class="text sub" [title]="$any(row[c.subKey])">{{ row[c.subKey] }}</span> } }
                      }
                    </td>
                  }
                  @if (actions().length) {
                    <td class="actions">
                      <span class="actions-in">
                        <span class="divider" aria-hidden="true"></span>
                        @for (a of actions(); track a) {
                          <rama-table-button [kind]="a" [ariaLabel]="actionLabels()[a] ?? a" (click)="action.emit({ type: a, row })" />
                        }
                      </span>
                    </td>
                  }
                </tr>
                @if (expandable() && isExpanded(row) && detail()) {
                  <tr class="detail-row">
                    <td [attr.colspan]="colCount()"><div class="detail"><ng-container [ngTemplateOutlet]="detail()!" [ngTemplateOutletContext]="{ $implicit: row }" /></div></td>
                  </tr>
                }
              } @empty {
                <tr><td class="state" [attr.colspan]="colCount()">{{ emptyText() }}</td></tr>
              }
            }
          </tbody>
        </table>
      </div>
      @if (paged() && !toolbar()) {
        <div class="pager">
          <span>{{ rangeLabel() }}</span>
          <div class="pager-btns">
            <rama-button variant="outlined" size="xs" leadIcon="back" [iconOnly]="true" ariaLabel="Página anterior" [disabled]="page() === 0" (click)="goTo(page() - 1)" />
            <span class="page-num">{{ page() + 1 }} / {{ pageCount() }}</span>
            <rama-button variant="outlined" size="xs" leadIcon="chevron-right" [iconOnly]="true" ariaLabel="Página siguiente" [disabled]="page() >= pageCount() - 1" (click)="goTo(page() + 1)" />
          </div>
        </div>
      }
    </div>
    @if (overflowing()) {
      <div class="hbar" aria-hidden="true" (pointerdown)="onTrackDown($event)">
        <span class="thumb" [class.dragging]="dragging()" [style.left.%]="thumbLeft()" [style.width.%]="thumbWidth()" (pointerdown)="onThumbDown($event)"></span>
      </div>
    }
    }
  `,
  styles: `
    :host { display: block; --tbl-border: var(--rama-border-default); }
    .wrap { border: 1px solid var(--tbl-border); border-radius: var(--rama-radius-medium); overflow: hidden;
      box-shadow: var(--rama-shadow-x-small); background: var(--rama-bg-default-white); }
    /* El desplazamiento horizontal usa la barra propia de Figma (debajo de la tarjeta); la nativa se oculta. */
    .scroller { overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
    .scroller::-webkit-scrollbar { display: none; }
    .scroller:focus-visible { outline: none; box-shadow: inset var(--rama-focus-ring); }
    table { width: 100%; border-collapse: separate; border-spacing: 0; table-layout: fixed; font-family: var(--rama-font); }
    th, td { height: 56px; padding: var(--rama-space-4) var(--rama-space-8); border-bottom: 1px solid var(--tbl-border);
      vertical-align: middle; text-align: left; box-sizing: border-box; }
    th { background: var(--rama-bg-subtle); color: var(--rama-text-muted); font: var(--rama-weight-semibold) 14px/16px var(--rama-font); }
    td { background: var(--rama-bg-default-white); color: var(--rama-text-default-black); font: var(--rama-weight-regular) 14px/16px var(--rama-font);
      transition: background-color .15s; }
    /* Selectores con ">" para no afectar a una tabla anidada (comparte los mismos estilos del componente). */
    tbody > tr:last-child > td { border-bottom: 0; }
    .narrow { text-align: center; }
    .sub { display: block; margin-top: 2px; font: var(--rama-weight-regular) 12px/16px var(--rama-font); color: var(--rama-text-muted); }
    .wraps { padding-top: var(--rama-space-8); padding-bottom: var(--rama-space-8); }
    .wraps .text, .wraps .h-text { white-space: normal; overflow-wrap: anywhere; }
    .sticky { position: sticky; left: 0; z-index: 1; box-shadow: 1px 0 0 var(--tbl-border); }

    /* Barra superior (toolbar): filas por tabla, páginas, orden y acciones. */
    .with-bar { overflow: visible; }
    .with-bar .scroller { border-radius: 0 0 var(--rama-radius-medium) var(--rama-radius-medium); }
    .bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--rama-space-12) var(--rama-space-16);
      padding: var(--rama-space-12) var(--rama-space-16); border-bottom: 1px solid var(--tbl-border); font: var(--rama-weight-regular) 14px/16px var(--rama-font); color: var(--rama-text-muted); }
    .bar-cards { margin-bottom: var(--rama-space-12); border: 1px solid var(--tbl-border); border-radius: var(--rama-radius-medium); }
    .bar-size { display: inline-flex; align-items: center; gap: var(--rama-space-10); }
    .bar-select { position: relative; display: inline-flex; align-items: center; color: var(--rama-text-default-black); }
    .bar-select select { appearance: none; width: 96px; height: 44px; padding: 0 36px 0 var(--rama-space-12); border: var(--rama-border-width-thin) solid var(--rama-border-inset); border-radius: var(--rama-radius-xs);
      background: var(--rama-bg-default-white); color: inherit; font: var(--rama-weight-regular) 14px/16px var(--rama-font); cursor: pointer; }
    .bar-select rama-icon { position: absolute; right: var(--rama-space-12); pointer-events: none; }
    .bar-select select:focus-visible { outline: none; border-color: var(--rama-border-primary); box-shadow: var(--rama-focus-ring); }
    .bar-right { display: flex; flex-wrap: wrap; align-items: center; gap: var(--rama-space-12) var(--rama-space-16); }
    .pages { display: flex; align-items: center; gap: 2px; }
    .pg { display: inline-flex; align-items: center; justify-content: center; gap: var(--rama-space-4); min-width: 36px; height: 36px; padding: 0 var(--rama-space-4); border: 0; border-radius: var(--rama-radius-small);
      background: none; color: var(--rama-text-information); font: var(--rama-weight-bold) 12px/16px var(--rama-font); cursor: pointer; }
    .pg svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
    .pg:hover:not(:disabled) { background: var(--rama-primary-selected); }
    .pg.current { background: var(--rama-bg-subtle); color: var(--rama-text-default-black); }
    .pg:disabled { color: var(--rama-neutral-300); cursor: not-allowed; }
    .pg:focus-visible { outline: none; box-shadow: var(--rama-focus-ring); }
    .pg .up { transform: rotate(180deg); }
    .az { padding: 0 var(--rama-space-8); }
    .bar-count { white-space: nowrap; }
    .bar-sort { position: relative; }
    .sort-menu { position: absolute; top: calc(100% + 4px); right: 0; z-index: 60; }
    .text, .h-text { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

    /* Hover de fila (sin estado en Figma): completado con bg-inset. */
    tbody > tr.row:hover > td { background: var(--rama-bg-inset); }
    /* Fila seleccionada = estado "Pressed" de las celdas en Figma (bordes superior e inferior primarios). */
    tbody > tr.selected > td { box-shadow: inset 0 1px 0 var(--rama-border-primary), inset 0 -1px 0 var(--rama-border-primary); }

    /* Header "Title sort": gap 10, flechas arrow-3 24px en gris muted. */
    .sort { display: inline-flex; align-items: center; gap: var(--rama-space-10); width: 100%; padding: 0; border: 0; background: none;
      font: inherit; color: inherit; cursor: pointer; text-align: left; border-radius: var(--rama-radius-xs); }
    .sort .h-text { flex: 1; min-width: 0; }
    .sort rama-icon { color: var(--rama-text-muted); transition: transform .15s, color .15s; }
    .sort:hover, .sort:hover rama-icon { color: var(--rama-text-default-black); }
    .sort rama-icon.active { color: var(--rama-text-primary); }
    .sort rama-icon.desc { transform: scaleY(-1); }
    .h-icon { color: var(--rama-text-muted); vertical-align: middle; }
    .h-filter { display: flex; align-items: center; gap: var(--rama-space-10); }
    .h-filter .h-text { flex: 1; min-width: 0; }
    th.narrow .h-filter { justify-content: center; }

    .icon-btn { display: inline-flex; padding: 0; border: 0; background: none; color: var(--rama-text-muted); cursor: pointer;
      border-radius: var(--rama-radius-xs); transition: transform .15s, color .15s, background-color .15s; vertical-align: middle; }
    .icon-btn:hover { color: var(--rama-text-default-black); }
    .expand { color: var(--rama-text-default-black); }
    .expand.open { transform: rotate(180deg); }
    .sort:focus-visible, .icon-btn:focus-visible { outline: none; box-shadow: var(--rama-focus-ring); }

    /* rama-checkbox: se limita a la caja de 24px (el texto es solo para lectores de pantalla). */
    .cell-check { width: 24px; vertical-align: middle; }

    .icon-text { display: flex; align-items: center; gap: var(--rama-space-10); min-width: 0; }
    .icon-text .text { flex: 1; min-width: 0; }

    /* Celda "Input": Text Input de Figma (borde inset, radio xs, 48px de alto, padding 20). */
    .cell-input { width: 100%; box-sizing: border-box; min-height: 48px; padding: 0 var(--rama-space-20); border: 1px solid var(--rama-border-inset);
      border-radius: var(--rama-radius-xs); background: var(--rama-bg-default-white); color: var(--rama-text-default-black);
      font: var(--rama-weight-regular) 16px/normal var(--rama-font); outline: none; transition: border-color .15s, box-shadow .15s; }
    .cell-input::placeholder { color: var(--rama-text-subtle); }
    .cell-input:hover { border-color: var(--rama-border-primary); }
    .cell-input:focus-visible { border-color: var(--rama-border-primary); box-shadow: var(--rama-focus-ring); }

    /* Columna "Acciones": fija a la derecha cuando la tabla se desplaza (Figma 1024 / 744). */
    .actions, .actions-h { position: sticky; right: 0; z-index: 1; }
    .actions-h { text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .actions { padding: var(--rama-space-4) var(--rama-space-8) var(--rama-space-4) 0; }
    .actions-in { display: flex; align-items: center; justify-content: flex-end; gap: var(--rama-space-8); }
    .divider { flex: none; width: 1px; height: 32px; background: var(--tbl-border); margin-right: 1px; }

    .detail-row > td { height: auto; padding: 0 var(--rama-space-8) var(--rama-space-8); background: var(--rama-bg-default-white); }
    .detail { padding-top: var(--rama-space-8); }

    /* Estados vacío y cargando (sin variante en Figma): completados con tokens. */
    .state { text-align: center; color: var(--rama-text-muted); }
    .loading { display: inline-flex; align-items: center; gap: var(--rama-space-8); }
    .loading rama-icon { color: var(--rama-text-primary); }
    .spin { animation: rama-spin 1s linear infinite; }
    @keyframes rama-spin { to { transform: rotate(360deg); } }

    .pager { display: flex; align-items: center; justify-content: space-between; gap: var(--rama-space-16);
      padding: var(--rama-space-10) var(--rama-space-16); border-top: 1px solid var(--tbl-border);
      font: var(--rama-weight-regular) 13px/16px var(--rama-font); color: var(--rama-text-muted); }
    .pager-btns { display: inline-flex; align-items: center; gap: var(--rama-space-8); }
    .page-num { min-width: 48px; text-align: center; color: var(--rama-text-default-black); font-weight: var(--rama-weight-semibold); }

    /* "Scroll bar (Light version)": 16px de alto, 4px de padding, barra de 8px gris (neutral-300) con radio 8. */
    .hbar { position: relative; height: 16px; margin-top: var(--rama-space-8); padding: var(--rama-space-4); box-sizing: border-box; cursor: pointer; touch-action: none; }
    .thumb { position: absolute; top: var(--rama-space-4); height: 8px; border-radius: var(--rama-radius-small); background: var(--rama-border-default);
      cursor: grab; transition: background-color .15s; }
    .hbar:hover .thumb, .thumb.dragging { background: var(--rama-border-inset); }
    .thumb.dragging { cursor: grabbing; }

    /* Móvil: una tarjeta por fila, todas con el mismo ancho. */
    .m-pag { justify-content: flex-end; margin-bottom: var(--rama-space-12); }
    .m-list { display: flex; flex-direction: column; gap: var(--rama-space-12); }
    .m-card { max-width: none; }
    .m-card.m-selected { border-color: var(--rama-border-primary); }
    .m-field { display: flex; flex-direction: column; align-items: flex-start; gap: var(--rama-space-4); }
    .m-k { font: var(--rama-weight-regular) 12px/16px var(--rama-font); color: var(--rama-text-muted); }
    .m-v, .m-avatar { font: var(--rama-weight-regular) 14px/16px var(--rama-font); color: var(--rama-text-default-black); overflow-wrap: anywhere; }
    .m-avatar { display: inline-flex; align-items: center; gap: var(--rama-space-8); }
    .m-foot { display: flex; align-items: center; justify-content: space-between; gap: var(--rama-space-8); padding-top: var(--rama-space-12); border-top: var(--rama-border-width-thin) solid var(--tbl-border); }
    .m-acts { display: inline-flex; align-items: center; gap: var(--rama-space-8); margin-left: auto; }
    .m-state { margin: 0; padding: var(--rama-space-24) var(--rama-space-16); text-align: center; color: var(--rama-text-muted); font: var(--rama-weight-regular) 14px/20px var(--rama-font);
      border: var(--rama-border-width-thin) solid var(--tbl-border); border-radius: var(--rama-radius-medium); }
  `,
})
export class RamaTable {
  readonly columns = input.required<TableColumn[]>();
  readonly rows = input<TableRow[]>([]);
  /** Propiedad de cada fila que la identifica (selección, expansión). */
  readonly rowKey = input('id');
  readonly selectable = input(false);
  readonly expandable = input(false);
  readonly actions = input<TableButtonType[]>([]);
  readonly actionLabels = input<Partial<Record<TableButtonType, string>>>({ primary: 'Ver detalle', search: 'Buscar', success: 'Aprobar', edit: 'Editar', answer: 'Responder', error: 'Eliminar' });
  readonly actionsHeader = input('Acciones');
  /** Filas por página; 0 desactiva la paginación. */
  readonly pageSize = input(0);
  /** Barra superior con filas por tabla, páginas y orden; las acciones van en el slot `[table-bar-action]`. Requiere `pageSize`. */
  readonly toolbar = input(false);
  /** Opciones de «Filas por tabla» en la barra superior. */
  readonly pageSizes = input<number[]>([5, 10, 25, 50]);
  /** Forma según el espacio: `auto` pasa a tarjetas en móvil. */
  readonly layout = input<TableLayout>('auto');
  readonly caption = input<string>();
  readonly emptyText = input('No hay registros para mostrar.');
  readonly loading = input(false);
  readonly loadingText = input('Cargando registros…');
  /** Claves (`rowKey`) de las filas seleccionadas. */
  readonly selected = model<unknown[]>([]);
  readonly action = output<TableActionEvent>();
  /** Clic en el filtro de un encabezado "Filter" (clave de la columna). */
  readonly filter = output<string>();
  /** Cambio confirmado en una celda `input`. */
  readonly cellChange = output<TableCellChangeEvent>();

  readonly detail = contentChild<TemplateRef<unknown>>('detail');
  private readonly scroller = viewChild<ElementRef<HTMLElement>>('scroller');

  protected readonly narrow = NARROW;
  readonly sortKey = signal<string | null>(null);
  readonly sortDir = signal<SortDir>('asc');
  private readonly expanded = signal<Set<unknown>>(new Set());
  /** Vuelve a la primera página cuando cambian los datos. */
  readonly page = linkedSignal({ source: () => [this.rows(), this.size()], computation: () => 0 });
  readonly size = linkedSignal(() => this.pageSize());
  readonly sizes = computed(() => [...new Set([...this.pageSizes(), this.pageSize()])].filter(n => n > 0).sort((a, b) => a - b));
  readonly sortOpen = signal(false);
  readonly sortOptions = computed<DropdownOption[]>(() => this.columns().filter(c => c.sortable).flatMap(c => [
    { value: c.key + '|asc', label: c.header + ' (A–Z)' }, { value: c.key + '|desc', label: c.header + ' (Z–A)' }]));
  readonly sortLabel = computed(() => this.sortOptions().find(o => o.value === this.sortKey() + '|' + this.sortDir())?.label ?? '');
  /** Hasta cinco páginas alrededor de la actual. */
  readonly pageNumbers = computed(() => {
    const n = this.pageCount(), len = Math.min(5, n), start = Math.max(0, Math.min(this.page() - 2, n - len));
    return Array.from({ length: len }, (_, i) => start + i);
  });

  private readonly compact = signal(false);
  readonly cards = computed(() => this.layout() === 'cards' || (this.layout() === 'auto' && this.compact()));
  readonly paged = computed(() => this.size() > 0 && this.sortedRows().length > this.size() && !this.loading());
  /** Columnas con lugar propio en la tarjeta: título (primer texto), estado (primer tag) y avance (primer porcentaje). */
  readonly titleCol = computed(() => this.columns().find(c => (c.type ?? 'text') === 'text'));
  readonly statusCol = computed(() => this.columns().find(c => c.type === 'tag'));
  readonly progressCol = computed(() => this.columns().find(c => c.type === 'percentage'));
  readonly otherCols = computed(() => {
    const own = [this.titleCol(), this.statusCol(), this.progressCol()];
    return this.columns().filter(c => !own.includes(c) && c.type !== 'empty' && c.type !== 'icon');
  });

  readonly overflowing = signal(false);
  readonly thumbLeft = signal(0);
  readonly thumbWidth = signal(100);
  readonly dragging = signal(false);

  readonly actionsWidth = computed(() => {
    const n = this.actions().length;
    // Figma: primera acción 54px (divisor + gap 10 + botón 36 + 8), cada acción siguiente 44px.
    // Mínimo 98px (el de Figma con 2 acciones) para que quepa el título "Acciones".
    return n ? Math.max(98, n * 44 + 10) : 0;
  });
  readonly minTableWidth = computed(() =>
    (this.expandable() ? NARROW : 0) + (this.selectable() ? NARROW : 0) + this.actionsWidth()
    + this.columns().reduce((s, c) => s + (this.colWidth(c) ?? c.minWidth ?? DEFAULT_MIN), 0));

  readonly sortedRows = computed(() => {
    const key = this.sortKey();
    const rows = [...this.rows()];
    if (!key) return rows;
    const dir = this.sortDir() === 'asc' ? 1 : -1;
    return rows.sort((a, b) => {
      const va = a[key], vb = b[key];
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
      return String(va ?? '').localeCompare(String(vb ?? ''), 'es', { numeric: true, sensitivity: 'base' }) * dir;
    });
  });
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.sortedRows().length / (this.size() || this.sortedRows().length || 1))));
  readonly pageRows = computed(() => {
    const size = this.size();
    if (!size) return this.sortedRows();
    const start = this.page() * size;
    return this.sortedRows().slice(start, start + size);
  });
  readonly rangeLabel = computed(() => {
    const size = this.size(), total = this.sortedRows().length;
    const start = this.page() * size + 1;
    return `Mostrando ${start}–${Math.min(start + size - 1, total)} de ${total}`;
  });
  readonly colCount = computed(() => this.columns().length + (this.expandable() ? 1 : 0) + (this.selectable() ? 1 : 0) + (this.actions().length ? 1 : 0));
  readonly allOnPageSelected = computed(() => this.pageRows().length > 0 && this.pageRows().every(r => this.isSelected(r)));
  readonly someOnPageSelected = computed(() => !this.allOnPageSelected() && this.pageRows().some(r => this.isSelected(r)));

  constructor() {
    if (typeof matchMedia === 'function') {
      const mq = matchMedia(CARDS_QUERY);
      const sync = () => this.compact.set(mq.matches);
      sync();
      mq.addEventListener('change', sync);
      inject(DestroyRef).onDestroy(() => mq.removeEventListener('change', sync));
    }
    // La tabla aparece y desaparece al cambiar de forma: se observa la que esté en pantalla.
    effect(onCleanup => {
      const el = this.scroller()?.nativeElement;
      if (!el || typeof ResizeObserver === 'undefined') return;
      const ro = new ResizeObserver(() => this.measure());
      ro.observe(el);
      const table = el.querySelector('table');
      if (table) ro.observe(table);
      onCleanup(() => ro.disconnect());
    });
  }

  text(row: TableRow, c: TableColumn | undefined): string { return c ? String(row[c.key] ?? '') : ''; }
  keyOf(row: TableRow): unknown { return row[this.rowKey()]; }
  isSelected(row: TableRow): boolean { return this.selected().includes(this.keyOf(row)); }
  isExpanded(row: TableRow): boolean { return this.expanded().has(this.keyOf(row)); }
  isNarrow(c: TableColumn): boolean { return c.type === 'avatar' || c.type === 'icon' || (!!c.headerIcon && !c.width); }
  colWidth(c: TableColumn): number | undefined { return c.width ?? (this.isNarrow(c) ? NARROW : undefined); }
  headerAlign(c: TableColumn): string { return c.align ?? (this.isNarrow(c) ? 'center' : 'left'); }
  cellAlign(c: TableColumn): string {
    return c.align ?? (c.type === 'tag' || c.type === 'percentage' || this.isNarrow(c) ? 'center' : 'left');
  }
  avatarOf(v: unknown): { src?: string; initials?: string; label?: string } {
    if (!v) return {};
    return typeof v === 'string' ? { src: v } : (v as { src?: string; initials?: string; label?: string });
  }

  ariaSort(c: TableColumn): string | null {
    if (!c.sortable) return null;
    if (this.sortKey() !== c.key) return 'none';
    return this.sortDir() === 'asc' ? 'ascending' : 'descending';
  }

  toggleSort(key: string) {
    if (this.sortKey() === key) this.sortDir.update(d => (d === 'asc' ? 'desc' : 'asc'));
    else { this.sortKey.set(key); this.sortDir.set('asc'); }
  }

  sortBy(value: string) {
    const [key, dir] = value.split('|');
    this.sortKey.set(key);
    this.sortDir.set(dir as SortDir);
    this.page.set(0);
    this.sortOpen.set(false);
  }

  toggleRow(row: TableRow) {
    const k = this.keyOf(row);
    this.selected.update(s => (s.includes(k) ? s.filter(x => x !== k) : [...s, k]));
  }

  toggleAll() {
    const keys = this.pageRows().map(r => this.keyOf(r));
    this.selected.update(s => (this.allOnPageSelected() ? s.filter(k => !keys.includes(k)) : [...new Set([...s, ...keys])]));
  }

  toggleExpand(row: TableRow) {
    const k = this.keyOf(row);
    this.expanded.update(s => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });
  }

  goTo(p: number) { this.page.set(Math.max(0, Math.min(this.pageCount() - 1, p))); }

  /** Recalcula si hay desbordamiento horizontal y la posición de la barra. */
  measure() {
    const el = this.scroller()?.nativeElement;
    if (!el) { this.overflowing.set(false); return; }
    const { scrollWidth: sw, clientWidth: cw, scrollLeft: sl } = el;
    const over = sw - cw > 1;
    this.overflowing.set(over);
    if (!over) return;
    const w = Math.max(10, (cw / sw) * 100);
    this.thumbWidth.set(w);
    this.thumbLeft.set((sl / (sw - cw)) * (100 - w));
  }

  onThumbDown(e: PointerEvent) {
    e.stopPropagation();
    e.preventDefault();
    const thumb = e.currentTarget as HTMLElement;
    const track = thumb.parentElement!;
    const el = this.scroller()!.nativeElement;
    const startX = e.clientX, startScroll = el.scrollLeft;
    const trackW = track.clientWidth - 8;
    const ratio = (el.scrollWidth - el.clientWidth) / Math.max(1, trackW * (1 - this.thumbWidth() / 100));
    thumb.setPointerCapture(e.pointerId);
    this.dragging.set(true);
    const move = (ev: PointerEvent) => { el.scrollLeft = startScroll + (ev.clientX - startX) * ratio; };
    const up = () => {
      this.dragging.set(false);
      thumb.removeEventListener('pointermove', move);
      thumb.removeEventListener('pointerup', up);
      thumb.removeEventListener('pointercancel', up);
    };
    thumb.addEventListener('pointermove', move);
    thumb.addEventListener('pointerup', up);
    thumb.addEventListener('pointercancel', up);
  }

  /** Clic en la pista: centra la barra en ese punto. */
  onTrackDown(e: PointerEvent) {
    const track = e.currentTarget as HTMLElement;
    const el = this.scroller()!.nativeElement;
    const rect = track.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    el.scrollTo({ left: pct * el.scrollWidth - el.clientWidth / 2, behavior: 'smooth' });
  }
}
