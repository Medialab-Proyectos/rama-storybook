import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RamaInput, passwordStrength } from './input.component';

@Component({
  imports: [RamaInput, ReactiveFormsModule],
  template: `<rama-input label="Responsable" [required]="true" error="Escribe el nombre" [formControl]="ctrl" />`,
})
class Host { ctrl = new FormControl('Operador Área 3.2'); }

describe('RamaInput', () => {
  function render() { const f = TestBed.createComponent(Host); f.detectChanges(); return { f, el: f.nativeElement as HTMLElement, host: f.componentInstance }; }

  it('la etiqueta está unida al campo', () => {
    const { el } = render();
    const input = el.querySelector('input')!;
    expect(el.querySelector('label')!.getAttribute('for')).toBe(input.id);
    expect(input.getAttribute('aria-required')).toBe('true');
  });

  it('funciona con formularios reactivos en los dos sentidos', () => {
    const { f, el, host } = render();
    const input = el.querySelector('input')!;
    expect(input.value).toBe('Operador Área 3.2');
    input.value = 'Supervisor de turno';
    input.dispatchEvent(new Event('input'));
    expect(host.ctrl.value).toBe('Supervisor de turno');
    host.ctrl.disable(); f.detectChanges();
    expect(input.disabled).toBe(true);
  });

  it('el error se anuncia junto al campo', () => {
    const { el } = render();
    const input = el.querySelector('input')!;
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('#' + input.getAttribute('aria-describedby'))!.textContent).toContain('Escribe el nombre');
  });
});

describe('passwordStrength', () => {
  it('califica la contraseña', () => {
    expect(passwordStrength('')).toBeNull();
    expect(passwordStrength('abc')).toBe('weak');
    expect(passwordStrength('Abcdef12')).toBe('moderate');
    expect(passwordStrength('Abcdef12!xyz')).toBe('strong');
  });
});
