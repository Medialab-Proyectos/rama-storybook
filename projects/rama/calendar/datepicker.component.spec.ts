import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DateRange } from './date-utils';
import { RamaDatepicker } from './datepicker.component';

const HOY = new Date(2026, 11, 10); // miércoles 10 de diciembre de 2026

@Component({
  imports: [RamaDatepicker],
  template: `
    <rama-datepicker id="una" label="Fecha de la ronda" [today]="hoy" [(value)]="fecha" [min]="min()" />
    <rama-datepicker id="rango" mode="range" label="Periodo" [today]="hoy" [(range)]="periodo" />
  `,
})
class Host {
  hoy = HOY;
  fecha = signal<Date | null>(null);
  periodo = signal<DateRange>({ start: null, end: null });
  min = signal<Date | null>(null);
}

describe('RamaDatepicker', () => {
  let f: ComponentFixture<Host>;
  let el: HTMLElement;
  const control = (id: string) => el.querySelector<HTMLButtonElement>(`#${id} button.control`)!;
  const panel = (id: string) => el.querySelector<HTMLElement>(`#${id} [role="dialog"]`);
  const day = (id: string, iso: string) => el.querySelector<HTMLButtonElement>(`#${id} [data-date="${iso}"]`)!;
  const footer = (id: string, text: string) => Array.from(el.querySelectorAll<HTMLButtonElement>(`#${id} .fbtn`)).find(b => b.textContent!.trim() === text)!;
  const click = (b: HTMLElement) => { b.click(); f.detectChanges(); };

  beforeEach(() => { f = TestBed.createComponent(Host); f.detectChanges(); el = f.nativeElement; });

  it('cerrado muestra el formato esperado y abre un panel con nombre', () => {
    expect(control('una').textContent).toContain('DD/MM/AAAA');
    expect(control('una').getAttribute('aria-expanded')).toBe('false');
    click(control('una'));
    expect(control('una').getAttribute('aria-expanded')).toBe('true');
    expect(panel('una')!.getAttribute('aria-label')).toBe('Fecha de la ronda');
    expect(day('una', '2026-12-10').getAttribute('aria-current')).toBe('date');
  });

  it('la fecha se aplica solo con «Seleccionar», que está apagado hasta elegir un día', () => {
    click(control('una'));
    expect(footer('una', 'Seleccionar').disabled).toBe(true);
    click(day('una', '2026-12-15'));
    expect(f.componentInstance.fecha()).toBeNull();
    click(footer('una', 'Seleccionar'));
    expect(f.componentInstance.fecha()).toEqual(new Date(2026, 11, 15));
    expect(control('una').textContent).toContain('15/12/2026');
    expect(panel('una')).toBeNull();
    expect(document.activeElement).toBe(control('una'));
  });

  it('«Cancelar», Escape y un clic fuera cierran sin cambiar la fecha', () => {
    click(control('una'));
    click(day('una', '2026-12-15'));
    click(footer('una', 'Cancelar'));
    expect(panel('una')).toBeNull();

    click(control('una'));
    click(day('una', '2026-12-16'));
    panel('una')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); f.detectChanges();
    expect(panel('una')).toBeNull();

    click(control('una'));
    document.body.click(); f.detectChanges();
    expect(panel('una')).toBeNull();
    expect(f.componentInstance.fecha()).toBeNull();
  });

  it('los días antes de la fecha mínima no se pueden elegir', () => {
    f.componentInstance.min.set(new Date(2026, 11, 10)); f.detectChanges();
    click(control('una'));
    expect(day('una', '2026-12-09').disabled).toBe(true);
    expect(day('una', '2026-12-10').disabled).toBe(false);
  });

  it('las flechas mueven el foco entre días', () => {
    click(control('una'));
    const grid = el.querySelector<HTMLElement>('#una [role="grid"]')!;
    grid.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true })); f.detectChanges();
    expect(document.activeElement).toBe(day('una', '2026-12-11'));
    grid.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })); f.detectChanges();
    expect(document.activeElement).toBe(day('una', '2026-12-18'));
  });

  it('en rango el primer clic es el inicio y el segundo el fin', () => {
    click(control('rango'));
    click(day('rango', '2026-12-10'));
    expect(day('rango', '2026-12-10').getAttribute('aria-label')).toContain('inicio del rango');
    click(day('rango', '2026-12-15'));
    click(footer('rango', 'Seleccionar'));
    expect(f.componentInstance.periodo()).toEqual({ start: new Date(2026, 11, 10), end: new Date(2026, 11, 15) });
    expect(control('rango').textContent).toContain('10/12/2026 - 15/12/2026');
  });

  it('en rango con un solo día, el fin es el mismo día', () => {
    click(control('rango'));
    click(day('rango', '2026-12-10'));
    click(footer('rango', 'Seleccionar'));
    expect(control('rango').textContent).toContain('10/12/2026 - 10/12/2026');
  });
});
