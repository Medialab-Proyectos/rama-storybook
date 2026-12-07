import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RamaIcon } from '@medialab-proyectos/rama/icon';

/**
 * Animación de carga Rama (Figma: 6.2 Animaciones · "Animación de carga"). Ícono de 18 px que gira y
 * puntos suspensivos que cambian en 6 fotogramas de 200 ms (bucle de 1,2 s). Texto 14/16 bold Primary 2.
 * Con "reducir movimiento" queda fijo en el fotograma 1. El texto se pasa sin los puntos finales.
 */
@Component({
  selector: 'rama-loading',
  imports: [RamaIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status' },
  template: `<rama-icon name="loading" [size]="18" class="ic" /><span class="text">{{ label() }}<span class="dots" aria-hidden="true"></span></span>`,
  styles: `
    :host { display: inline-flex; align-items: center; justify-content: center; gap: var(--rama-space-8); height: 22px; box-sizing: border-box;
      padding: 1px var(--rama-space-12); font: var(--rama-weight-bold) 14px/16px var(--rama-font); color: var(--rama-text-primary-2); white-space: nowrap; }
    .ic { transform: rotate(180deg); animation: rama-load-icon 1.2s step-end infinite; }
    .dots { display: inline-block; width: 12px; text-align: left; }
    .dots::after { content: '...'; animation: rama-load-dots 1.2s step-end infinite; }
    /* Giros leídos de los 6 fotogramas de Figma. */
    @keyframes rama-load-icon {
      0% { transform: rotate(180deg); } 16.667% { transform: rotate(135deg); } 33.333% { transform: rotate(75deg); }
      50% { transform: rotate(15deg); } 66.667% { transform: rotate(-60deg); } 83.333% { transform: rotate(-105deg); }
    }
    @keyframes rama-load-dots { 0%, 50% { content: '...'; } 16.667%, 83.333% { content: '.'; } 33.333%, 66.667% { content: '..'; } }
    @media (prefers-reduced-motion: reduce) { .ic, .dots::after { animation: none; } }
  `,
})
export class RamaLoading {
  readonly label = input('Cargando');
}
