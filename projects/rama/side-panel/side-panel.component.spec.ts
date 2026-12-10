import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidePanelMode } from './side-panel.component';
import { RamaSidePanel } from './side-panel.component';

// jsdom no calcula el diseño (offsetParent siempre es null): sin esto el manejo de foco no ve ningún botón.
const layout = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetParent');
beforeAll(() => Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
  configurable: true, get(this: HTMLElement) { return this.isConnected ? this.parentElement : null; },
}));
afterAll(() => { if (layout) Object.defineProperty(HTMLElement.prototype, 'offsetParent', layout); else delete (HTMLElement.prototype as { offsetParent?: unknown }).offsetParent; });

@Component({
  imports: [RamaSidePanel],
  template: `
    <button id="abrir" (click)="open.set(true)">Ver detalle</button>
    <rama-side-panel [(open)]="open" [mode]="mode()" title="NCR 1024" description="Estación A"
      backLabel="Mis responsabilidades" [showPager]="true" [hasPrev]="false" pagerText="1 de 5"
      [expandable]="true" [(expanded)]="expanded" [closeOnBackdrop]="backdrop()"
      (closed)="log.push('cerrado')" (back)="log.push('volver')" (prev)="log.push('anterior')" (next)="log.push('siguiente')">
      <button id="campo">Primer campo</button>
      <button panel-footer id="guardar">Guardar</button>
    </rama-side-panel>
  `,
})
class Host {
  open = signal(false);
  mode = signal<SidePanelMode>('overlay');
  expanded = signal(false);
  backdrop = signal(true);
  log: string[] = [];
}

describe('RamaSidePanel', () => {
  let f: ComponentFixture<Host>;
  let el: HTMLElement;
  const panel = () => el.querySelector<HTMLElement>('.panel');
  const button = (label: string) => el.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`)!;
  const click = (b: HTMLElement) => { b.click(); f.detectChanges(); };
  const press = (target: EventTarget, key: string, shiftKey = false) => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true })); f.detectChanges();
  };
  const openFromButton = () => { const b = el.querySelector<HTMLButtonElement>('#abrir')!; b.focus(); click(b); return b; };

  beforeEach(() => { f = TestBed.createComponent(Host); f.detectChanges(); el = f.nativeElement; });

  it('con fondo es un diálogo modal nombrado por su título', () => {
    expect(panel()).toBeNull();
    openFromButton();
    const p = panel()!;
    expect(p.getAttribute('role')).toBe('dialog');
    expect(p.getAttribute('aria-modal')).toBe('true');
    expect(el.querySelector('#' + p.getAttribute('aria-labelledby'))!.textContent).toBe('NCR 1024');
  });

  it('al abrir el foco va al contenido (no a los íconos) y al cerrar vuelve a quien lo abrió', () => {
    const opener = openFromButton();
    expect(document.activeElement).toBe(button('Volver a Mis responsabilidades'));
    click(button('Cerrar panel'));
    expect(panel()).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it('Tab no se sale del panel', () => {
    openFromButton();
    const first = button('Volver a Mis responsabilidades');
    const last = el.querySelector<HTMLButtonElement>('#guardar')!;
    last.focus(); press(last, 'Tab');
    expect(document.activeElement).toBe(first);
    press(first, 'Tab', true);
    expect(document.activeElement).toBe(last);
  });

  it('cierra con la X, Escape y clic en el fondo; un clic dentro no lo cierra', () => {
    openFromButton();
    click(el.querySelector<HTMLElement>('#campo')!);
    expect(panel()).not.toBeNull();
    click(button('Cerrar panel'));
    openFromButton();
    press(document, 'Escape');
    expect(panel()).toBeNull();
    openFromButton();
    click(el.querySelector<HTMLElement>('.scrim')!);
    expect(panel()).toBeNull();
    expect(f.componentInstance.log).toEqual(['cerrado', 'cerrado', 'cerrado']);
  });

  it('con datos sin guardar el fondo no lo cierra', () => {
    f.componentInstance.backdrop.set(false);
    openFromButton();
    click(el.querySelector<HTMLElement>('.scrim')!);
    expect(panel()).not.toBeNull();
  });

  it('volver, ‹ › y ampliar avisan a la página', () => {
    openFromButton();
    expect(button('Registro anterior').disabled).toBe(true);
    click(button('Registro anterior'));
    click(button('Registro siguiente'));
    click(button('Volver a Mis responsabilidades'));
    expect(f.componentInstance.log).toEqual(['siguiente', 'volver']);
    expect(el.textContent).toContain('1 de 5');

    click(button('Ampliar panel'));
    expect(f.componentInstance.expanded()).toBe(true);
    expect(panel()!.classList).toContain('expanded');
    click(button('Reducir panel'));
    expect(f.componentInstance.expanded()).toBe(false);
  });

  it('sin fondo no bloquea la página: no es modal y no atrapa el Tab', () => {
    f.componentInstance.mode.set('docked'); f.detectChanges();
    const opener = openFromButton();
    const p = panel()!;
    expect(p.getAttribute('aria-modal')).toBe('false');
    expect(document.activeElement).toBe(p);
    const last = el.querySelector<HTMLButtonElement>('#guardar')!;
    last.focus();
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    last.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(false);
    press(document, 'Escape');
    expect(panel()).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it('fijo en la página es una región complementaria y Escape no lo cierra', () => {
    f.componentInstance.mode.set('inline');
    f.componentInstance.open.set(true); f.detectChanges();
    expect(panel()!.getAttribute('role')).toBe('complementary');
    press(document, 'Escape');
    expect(panel()).not.toBeNull();
  });
});
