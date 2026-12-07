import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RamaButton } from './button.component';

@Component({
  imports: [RamaButton],
  template: `
    <rama-button id="guardar">Guardar</rama-button>
    <rama-button id="off" [disabled]="true">Eliminar</rama-button>
    <rama-button id="ico" leadIcon="eye" [iconOnly]="true" ariaLabel="Ver" />
  `,
})
class Host {}

describe('RamaButton', () => {
  const render = () => { const f = TestBed.createComponent(Host); f.detectChanges(); return f.nativeElement as HTMLElement; };

  it('muestra el texto y por defecto es filled medium', () => {
    const btn = render().querySelector('#guardar button')!;
    expect(btn.textContent?.trim()).toBe('Guardar');
    expect(btn.className).toContain('filled');
    expect(btn.className).toContain('size-medium');
    expect(btn.getAttribute('type')).toBe('button');
  });

  it('deshabilitado no se puede usar', () => {
    expect((render().querySelector('#off button') as HTMLButtonElement).disabled).toBe(true);
  });

  it('con solo ícono lleva nombre accesible y no muestra texto', () => {
    const btn = render().querySelector('#ico button')!;
    expect(btn.getAttribute('aria-label')).toBe('Ver');
    expect(btn.querySelector('.label')).toBeNull();
  });
});
