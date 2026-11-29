import { AfterContentInit, ChangeDetectionStrategy, Component, ElementRef, inject, input, signal } from '@angular/core';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

let nextId = 0;

/**
 * Tooltip Rama (Figma: 7.3 Tooltip · "Tooltip plain", 59936:102131). Átomo.
 * Caja de fondo Neutral/50 con borde de 1px Text/Base/Complementary, relleno 4/6 y texto
 * Inter Regular 12/16 en Text/Base/Muted; sin radio ni sombra.
 *
 * Envuelve al elemento que lo dispara: `<rama-tooltip text="Consultar detalle"><button>…</button></rama-tooltip>`.
 * Aparece con hover y con foco de teclado, se cierra con Escape y se enlaza al disparador con
 * `aria-describedby`. La posición (`placement`) y la separación de 4px no están en Figma: se completan con tokens.
 */
@Component({
  selector: 'rama-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mouseenter)': 'show()', '(mouseleave)': 'hide()',
    '(focusin)': 'show()', '(focusout)': 'hide()',
    '(keydown.escape)': 'hide()',
    '[class.is-open]': 'open() || forceOpen()',
  },
  template: `
    <ng-content />
    @if (text()) {
      <span class="tip" [class]="'tip ' + placement()" role="tooltip" [id]="id">{{ text() }}</span>
    }
  `,
  styles: `
    :host { position: relative; display: inline-flex; }
    .tip {
      position: absolute; z-index: 50; pointer-events: none; white-space: nowrap; box-sizing: border-box;
      padding: var(--rama-space-4) 6px; /* 6px: Figma, sin token de espacio */
      background: var(--rama-neutral-50); border: var(--rama-border-width-thin) solid var(--rama-text-complementary);
      font: var(--rama-weight-regular) 12px/16px var(--rama-font); color: var(--rama-text-muted);
      opacity: 0; visibility: hidden; transition: opacity .15s ease, visibility .15s ease;
    }
    :host(.is-open) .tip { opacity: 1; visibility: visible; }
    .top { bottom: calc(100% + var(--rama-space-4)); left: 50%; transform: translateX(-50%); }
    .bottom { top: calc(100% + var(--rama-space-4)); left: 50%; transform: translateX(-50%); }
    .left { right: calc(100% + var(--rama-space-4)); top: 50%; transform: translateY(-50%); }
    .right { left: calc(100% + var(--rama-space-4)); top: 50%; transform: translateY(-50%); }
    @media (prefers-reduced-motion: reduce) { .tip { transition: none; } }
  `,
})
export class RamaTooltip implements AfterContentInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly text = input<string>('');
  readonly placement = input<TooltipPlacement>('top');
  /** Lo deja visible siempre (solo para documentación). */
  readonly forceOpen = input(false);

  protected readonly id = `rama-tooltip-${++nextId}`;
  protected readonly open = signal(false);

  ngAfterContentInit() {
    const trigger = this.host.nativeElement.firstElementChild as HTMLElement | null;
    if (trigger && trigger.getAttribute('role') !== 'tooltip') {
      const prev = trigger.getAttribute('aria-describedby');
      trigger.setAttribute('aria-describedby', prev ? `${prev} ${this.id}` : this.id);
    }
  }

  show() { this.open.set(true); }
  hide() { this.open.set(false); }
}
