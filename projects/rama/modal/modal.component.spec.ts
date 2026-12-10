import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RamaModal } from './modal.component';

// jsdom no calcula el diseño (offsetParent siempre es null): sin esto el manejo de foco no ve ningún botón.
const layout = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetParent');
beforeAll(() => Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
  configurable: true, get(this: HTMLElement) { return this.isConnected ? this.parentElement : null; },
}));
afterAll(() => { if (layout) Object.defineProperty(HTMLElement.prototype, 'offsetParent', layout); else delete (HTMLElement.prototype as { offsetParent?: unknown }).offsetParent; });

@Component({
  imports: [RamaModal],
  template: `
    <button id="abrir" (click)="open.set(true)">Abrir</button>
    <rama-modal [(open)]="open" [variant]="variant()" title="Editar ronda" description="Cambia los datos de la ronda"
      [closeOnBackdrop]="backdrop()" [closeOnEscape]="escape()" (closed)="closedCount = closedCount + 1">
      <button id="primero">Primer campo</button>
      <button modal-footer id="guardar">Guardar</button>
    </rama-modal>
  `,
})
class Host {
  open = signal(false);
  variant = signal<'form' | 'confirm'>('form');
  backdrop = signal(true);
  escape = signal(true);
  closedCount = 0;
}

describe('RamaModal', () => {
  let f: ComponentFixture<Host>;
  let el: HTMLElement;
  const dialog = () => el.querySelector<HTMLElement>('[aria-modal="true"]');
  const press = (target: EventTarget, key: string, shiftKey = false) => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true })); f.detectChanges();
  };
  const openFromButton = () => {
    const opener = el.querySelector<HTMLButtonElement>('#abrir')!;
    opener.focus(); opener.click(); f.detectChanges();
    return opener;
  };

  beforeEach(() => { f = TestBed.createComponent(Host); f.detectChanges(); el = f.nativeElement; });

  it('cerrado no pinta nada; abierto es un diálogo con nombre y descripción', () => {
    expect(dialog()).toBeNull();
    openFromButton();
    const d = dialog()!;
    expect(d.getAttribute('role')).toBe('dialog');
    expect(el.querySelector('#' + d.getAttribute('aria-labelledby'))!.textContent).toBe('Editar ronda');
    expect(el.querySelector('#' + d.getAttribute('aria-describedby'))!.textContent).toContain('Cambia los datos');
  });

  it('el PopUp de confirmación se anuncia como alerta', () => {
    f.componentInstance.variant.set('confirm');
    openFromButton();
    expect(dialog()!.getAttribute('role')).toBe('alertdialog');
  });

  it('al abrir lleva el foco al primer campo (no a la X) y al cerrar lo devuelve a quien lo abrió', () => {
    const opener = openFromButton();
    expect(document.activeElement).toBe(el.querySelector('#primero'));
    el.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')!.click(); f.detectChanges();
    expect(dialog()).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it('Tab no se sale de la ventana', () => {
    openFromButton();
    const close = el.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')!;
    const last = el.querySelector<HTMLButtonElement>('#guardar')!;
    last.focus(); press(last, 'Tab');
    expect(document.activeElement).toBe(close);
    press(close, 'Tab', true);
    expect(document.activeElement).toBe(last);
  });

  it('cierra con la X, con Escape y con clic fuera, y avisa cada vez', () => {
    const host = f.componentInstance;
    openFromButton();
    el.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')!.click(); f.detectChanges();
    openFromButton();
    press(document, 'Escape');
    expect(dialog()).toBeNull();
    openFromButton();
    el.querySelector<HTMLElement>('.scrim')!.click(); f.detectChanges();
    expect(dialog()).toBeNull();
    expect(host.open()).toBe(false);
    expect(host.closedCount).toBe(3);
  });

  it('un clic dentro de la ventana no la cierra', () => {
    openFromButton();
    el.querySelector<HTMLElement>('#primero')!.click(); f.detectChanges();
    expect(dialog()).not.toBeNull();
  });

  it('con datos sin guardar se puede impedir el cierre por fondo y por Escape', () => {
    f.componentInstance.backdrop.set(false);
    f.componentInstance.escape.set(false);
    openFromButton();
    el.querySelector<HTMLElement>('.scrim')!.click(); f.detectChanges();
    press(document, 'Escape');
    expect(dialog()).not.toBeNull();
    expect(f.componentInstance.closedCount).toBe(0);
  });
});
