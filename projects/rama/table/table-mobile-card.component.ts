import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { BadgeType, RamaBadge } from '@medialab-proyectos/rama/badge';
import { RamaPercentage } from './percentage.component';
import { RamaTableButton } from './table-button.component';

/**
 * Tarjeta de fila para móvil (Figma: 5.1 Tables · "Table Mobile card", 358 de ancho). Reemplaza la fila de la
 * tabla en pantallas angostas: estado y acciones arriba, título, un campo y, bajo la línea, tipo y avance.
 */
@Component({
  selector: 'rama-table-mobile-card',
  imports: [RamaBadge, RamaPercentage, RamaTableButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (showStatus() || showActions()) {
    <div class="top">
      @if (showStatus()) { <span class="pair"><span class="k">{{ statusLabel() }}</span><rama-badge size="medium" [type]="statusType()">{{ status() }}</rama-badge></span> }
      @if (showActions()) {
        <span class="acts"><span class="acts-k">Acciones</span>
          <rama-table-button kind="primary" icon="settings-more" [ariaLabel]="'Acciones de ' + title()" (click)="actions.emit()" /></span>
      }
    </div>
    }
    <div class="slot">
      <p class="title">{{ title() }}</p>
      @if (fieldLabel()) { <p class="k">{{ fieldLabel() }}</p><p class="v">{{ fieldValue() }}</p> }
      @if (typeValue() || progress() != null) {
        <div class="bottom">
          @if (typeValue()) { <span class="pair"><span class="k">{{ typeLabel() }}</span><span class="v">{{ typeValue() }}</span></span> }
          @if (progress() != null) { <span class="pair"><span class="k">{{ progressLabel() }}</span><rama-percentage [value]="progress()!" /></span> }
        </div>
      }
      <ng-content />
    </div>
  `,
  styles: `
    /* El borde de Figma va por dentro del relleno de 16. */
    :host { display: flex; flex-direction: column; gap: var(--rama-space-16); box-sizing: border-box; width: 100%; max-width: 358px;
      padding: calc(var(--rama-space-16) - 1px); border: var(--rama-border-width-thin) solid var(--rama-border-default);
      border-radius: var(--rama-radius-medium); background: var(--rama-bg-default-white); font-family: var(--rama-font); }
    p { margin: 0; }
    .top, .bottom { display: flex; align-items: center; justify-content: space-between; gap: var(--rama-space-8); }
    .pair { display: inline-flex; align-items: center; gap: var(--rama-space-10); min-width: 0; }
    .acts { display: inline-flex; align-items: center; gap: var(--rama-space-8); }
    .acts-k { font: var(--rama-weight-medium) 10px/12px var(--rama-font); color: var(--rama-text-muted); }
    .k { font: var(--rama-weight-regular) 12px/16px var(--rama-font); color: var(--rama-text-muted); }
    .top .k { font-weight: var(--rama-weight-medium); }
    .slot { display: flex; flex-direction: column; gap: var(--rama-space-12); }
    .title { font: var(--rama-weight-medium) 14px/16px var(--rama-font); color: var(--rama-text-default-black); overflow-wrap: anywhere; }
    .v { font: var(--rama-weight-regular) 14px/16px var(--rama-font); color: var(--rama-text-default-black); }
    :host ::ng-deep .bottom .num { font-weight: var(--rama-weight-regular); }
    .bottom { padding-top: calc(var(--rama-space-16) - 1px); border-top: var(--rama-border-width-thin) solid var(--rama-border-default); }
  `,
})
export class RamaTableMobileCard {
  readonly title = input.required<string>();
  readonly status = input('');
  readonly statusType = input<BadgeType>('success');
  readonly statusLabel = input('Estado');
  readonly fieldLabel = input('');
  readonly fieldValue = input('');
  readonly typeLabel = input('Tipo');
  readonly typeValue = input('');
  readonly progressLabel = input('Avance');
  readonly progress = input<number | null>(null);
  readonly showStatus = input(true);
  readonly showActions = input(true);
  readonly actions = output<void>();
}
