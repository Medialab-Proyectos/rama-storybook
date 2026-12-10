import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RamaAutocomplete } from './autocomplete.component';

// jsdom no implementa scrollIntoView (la lista lo usa para mantener visible la opción activa).
const scroll = Element.prototype.scrollIntoView;
beforeAll(() => { Element.prototype.scrollIntoView = () => {}; });
afterAll(() => { Element.prototype.scrollIntoView = scroll; });

const AREAS = [
  { value: 'ec2', label: 'Estación Castilla 2' },
  { value: 'ap', label: 'Apiay' },
  { value: 'cr', label: 'Sección Crudos' },
];

@Component({
  imports: [RamaAutocomplete, ReactiveFormsModule],
  template: `
    <rama-autocomplete id="uno" label="Área" [options]="areas" [formControl]="area" error="Elige un área" />
    <rama-autocomplete id="varios" label="Áreas" [options]="areas" [multiple]="true" [formControl]="varias" />
  `,
})
class Host {
  areas = AREAS;
  area = new FormControl<string | null>(null);
  varias = new FormControl<string[]>([]);
}

describe('RamaAutocomplete', () => {
  let f: ComponentFixture<Host>;
  let el: HTMLElement;
  const field = (id: string) => el.querySelector<HTMLInputElement>(`#${id} input`)!;
  const options = (id: string) => Array.from(el.querySelectorAll<HTMLElement>(`#${id} [role="option"]`));
  const type = (id: string, text: string) => { const i = field(id); i.value = text; i.dispatchEvent(new Event('input')); f.detectChanges(); };
  const press = (id: string, key: string) => { field(id).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })); f.detectChanges(); };

  beforeEach(() => { f = TestBed.createComponent(Host); f.detectChanges(); el = f.nativeElement; });

  it('es un combobox unido a su etiqueta, a su lista y a su error', () => {
    const input = field('uno');
    expect(input.getAttribute('role')).toBe('combobox');
    expect(el.querySelector('#uno label')!.getAttribute('for')).toBe(input.id);
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(el.querySelector('#' + input.getAttribute('aria-describedby'))!.textContent).toContain('Elige un área');
    press('uno', 'ArrowDown');
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelector(`#${input.getAttribute('aria-controls')}`)!.getAttribute('role')).toBe('listbox');
  });

  it('filtra mientras se escribe, sin importar tildes ni mayúsculas', () => {
    type('uno', 'ESTACION');
    expect(options('uno').map(o => o.textContent!.trim())).toEqual(['Estación Castilla 2']);
    type('uno', 'zzz');
    expect(options('uno')).toHaveLength(0);
  });

  it('con el teclado: ↓ abre y luego marca, Enter elige, el formulario recibe el valor y la lista se cierra', () => {
    const input = field('uno');
    press('uno', 'ArrowDown');
    expect(options('uno')).toHaveLength(3);
    expect(input.getAttribute('aria-activedescendant')).toBeNull();
    press('uno', 'ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toBe(options('uno')[0].id);
    press('uno', 'ArrowDown');
    press('uno', 'Enter');
    expect(f.componentInstance.area.value).toBe('ap');
    expect(input.value).toBe('Apiay');
    expect(options('uno')).toHaveLength(0);
  });

  it('Escape cierra la lista sin elegir', () => {
    type('uno', 'a');
    press('uno', 'Escape');
    expect(options('uno')).toHaveLength(0);
    expect(f.componentInstance.area.value).toBeNull();
  });

  it('muestra el valor que llega del formulario y se deshabilita con él', () => {
    const { area } = f.componentInstance;
    area.setValue('cr'); f.detectChanges();
    expect(field('uno').value).toBe('Sección Crudos');
    area.disable(); f.detectChanges();
    expect(field('uno').disabled).toBe(true);
  });

  it('en selección múltiple suma y quita con clic, y Backspace quita el último', () => {
    const { varias } = f.componentInstance;
    press('varios', 'ArrowDown');
    options('varios')[0].click(); f.detectChanges();
    options('varios')[2].click(); f.detectChanges();
    expect(varias.value).toEqual(['ec2', 'cr']);
    expect(options('varios')).toHaveLength(3); // la lista sigue abierta para elegir más
    options('varios')[0].click(); f.detectChanges();
    expect(varias.value).toEqual(['cr']);
    press('varios', 'Backspace');
    expect(varias.value).toEqual([]);
  });

  it('con la lista cerrada cada elegido se ve como etiqueta que se puede quitar', () => {
    const { varias } = f.componentInstance;
    varias.setValue(['ec2', 'ap']); f.detectChanges();
    const quitar = el.querySelector<HTMLButtonElement>('#varios [aria-label="Quitar Apiay"]')!;
    expect(quitar).not.toBeNull();
    quitar.click(); f.detectChanges();
    expect(varias.value).toEqual(['ec2']);
  });
});

@Component({
  imports: [RamaAutocomplete],
  template: `<rama-autocomplete label="Área" [options]="areas" presentation="sheet" />`,
})
class SheetHost { areas = AREAS; }

describe('RamaAutocomplete en celular (hoja inferior)', () => {
  it('abre la lista como hoja y elegir la cierra', () => {
    const f = TestBed.createComponent(SheetHost); f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    const input = el.querySelector<HTMLInputElement>('input.control')!;
    expect(input.readOnly).toBe(true);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); f.detectChanges();
    const opts = el.querySelectorAll<HTMLElement>('[role="option"]');
    expect(opts).toHaveLength(3);
    opts[1].click(); f.detectChanges();
    expect(el.querySelectorAll('[role="option"]')).toHaveLength(0);
    expect(input.value).toBe('Apiay');
  });
});
