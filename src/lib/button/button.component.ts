import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RamaIcon } from '../icon/icon.component';

export type ButtonVariant = 'filled' | 'outlined' | 'ghost';
export type ButtonSize = 'xs' | 'small' | 'medium' | 'large' | 'xl';
/** Figma: propiedad "Focus" del botón. */
export type ButtonTone = 'primary' | 'secondary';

/**
 * Botón Rama (Figma: 3.2 Buttons, 58963:8782). Los estados hover/pressed/focus/disabled salen de los
 * pseudo-estados nativos; las clases de host `is-hover`, `is-pressed` e `is-focus` solo
 * existen para mostrar los estados fijos en la documentación.
 * `leadIcon` / `trailIcon` aceptan un nombre de ícono o `'dot'`.
 */
@Component({
  selector: 'rama-button',
  imports: [RamaIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button [attr.type]="type()" class="btn" [class]="classes()" [disabled]="disabled()" [attr.aria-label]="iconOnly() ? ariaLabel() : null">
      @if (leadIcon(); as lead) {
        @if (lead === 'dot') { <span class="dot-slot" aria-hidden="true"><span class="dot"></span></span> } @else { <rama-icon [name]="lead" [size]="iconSize()" /> }
      }
      @if (!iconOnly()) { <span class="label"><ng-content /></span> }
      @if (trailIcon(); as trail) {
        @if (trail === 'dot') { <span class="dot-slot" aria-hidden="true"><span class="dot"></span></span> } @else { <rama-icon [name]="trail" [size]="iconSize()" /> }
      }
    </button>
  `,
  styles: `
    :host { display: inline-flex; }
    :host([block]) { display: flex; }
    :host([block]) .btn { width: 100%; }

    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: var(--rama-space-10);
      border: var(--rama-border-width-thin) solid transparent; border-radius: var(--rama-radius-small);
      padding: 0 var(--rama-space-16); font-family: var(--rama-font); font-weight: var(--rama-weight-bold);
      letter-spacing: 0; white-space: nowrap; cursor: pointer; background: transparent;
      transition: background-color .15s, color .15s, border-color .15s, box-shadow .15s;
    }
    .btn:focus-visible { outline: none; }
    /* Lead/Trail Type=Dot: punto de 8px dentro de un espacio de 20px, como el ícono. */
    .dot-slot { width: 20px; height: 20px; flex: none; display: inline-flex; align-items: center; justify-content: center; }
    .size-large .dot-slot, .size-xl .dot-slot { width: 24px; height: 24px; }
    .dot { width: 8px; height: 8px; border-radius: var(--rama-radius-full); background: currentColor; flex: none; }

    /* Figma: separación 8 (XS, Small), 10 (Medium) y 12 (Large, XL); íconos de 24px en Large y XL. */
    .size-xs { height: 36px; font-size: 12px; line-height: 16px; gap: var(--rama-space-8); }
    .size-small { height: 40px; font-size: 14px; line-height: 16px; gap: var(--rama-space-8); }
    .size-medium { height: 44px; font-size: 16px; line-height: 20px; }
    .size-large { height: 48px; font-size: 16px; line-height: 20px; gap: var(--rama-space-12); }
    .size-xl { height: 56px; font-size: 18px; line-height: 28px; gap: var(--rama-space-12); }
    .icon-only { padding: 0; aspect-ratio: 1; }

    /* Tono (Figma: propiedad "Focus"). Primary = Primary/550 · Principal 2; Secondary = relleno
       Primary/300 con texto y borde Primary/400 (el botón de la versión anterior). */
    .btn { --btn-fill: var(--rama-primary-fill-2); --btn-line: var(--rama-border-primary-2); --btn-ink: var(--rama-text-primary-2);
      --btn-hover: linear-gradient(var(--rama-white-20), var(--rama-white-20)); }
    .tone-secondary { --btn-fill: var(--rama-primary-fill); --btn-line: var(--rama-border-primary); --btn-ink: var(--rama-text-primary); }

    /* Filled. Hover: el mismo relleno con blanco al 20 % encima (Transparencies/White/20). */
    .filled { background: var(--btn-fill); border-color: var(--btn-line); color: var(--rama-text-default-white); }
    .filled:hover, :host(.is-hover) .filled { background: var(--btn-hover), var(--btn-fill); border-color: transparent; }
    .filled:active, :host(.is-pressed) .filled { background: var(--rama-primary-on-fill); border-color: transparent; }
    .filled:focus-visible, :host(.is-focus) .filled { background: var(--btn-fill); border-color: transparent; box-shadow: var(--rama-focus-ring); }

    /* Outlined. Hover: se rellena como Filled hover, con texto blanco y borde Border/Semantic/Primary. */
    .outlined { border-color: var(--btn-line); color: var(--btn-ink); }
    .outlined:hover, :host(.is-hover) .outlined { background: var(--btn-hover), var(--btn-fill); border-color: var(--rama-border-primary); color: var(--rama-text-default-white); }
    .outlined:active, :host(.is-pressed) .outlined { background: transparent; border-color: var(--rama-border-primary-emphasis); color: var(--rama-primary-on-fill); }
    .outlined:focus-visible, :host(.is-focus) .outlined { background: var(--rama-bg-default-white); border-color: var(--btn-line); color: var(--btn-ink); box-shadow: var(--rama-focus-ring); }

    /* Ghost. Hover: fondo Background/Semantic/Primary/Selected. */
    .ghost { color: var(--btn-ink); }
    .ghost:hover, :host(.is-hover) .ghost { background: var(--rama-primary-selected); }
    .ghost:active, :host(.is-pressed) .ghost { background: transparent; color: var(--rama-primary-on-fill); }
    .ghost:focus-visible, :host(.is-focus) .ghost { background: var(--rama-bg-default-white); box-shadow: var(--rama-focus-ring); }

    /* Disabled (gana sobre los demás estados) */
    .btn:disabled { cursor: not-allowed; box-shadow: none; color: var(--rama-text-subtle); }
    .filled:disabled { background: var(--rama-neutro-on-fill); border-color: transparent; }
    .outlined:disabled { background: transparent; border-color: var(--rama-text-subtle); }
    .ghost:disabled { background: transparent; }
  `,
})
export class RamaButton {
  readonly variant = input<ButtonVariant>('filled');
  readonly size = input<ButtonSize>('medium');
  /** Tono de color (Figma "Focus"): primary = Principal 2 (550), secondary = relleno Primary/300. */
  readonly tone = input<ButtonTone>('primary');
  /** Large y XL usan íconos de 24px; los demás, 20px. */
  readonly iconSize = computed(() => (this.size() === 'large' || this.size() === 'xl' ? 24 : 20));
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly leadIcon = input<string>();
  readonly trailIcon = input<string>();
  /** Botón solo con ícono (usa `leadIcon`); requiere `ariaLabel`. */
  readonly iconOnly = input(false);
  readonly ariaLabel = input<string>();

  readonly classes = computed(() => `btn ${this.variant()} tone-${this.tone()} size-${this.size()}${this.iconOnly() ? ' icon-only' : ''}`);
}
