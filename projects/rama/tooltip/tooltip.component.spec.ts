import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RamaTooltip } from './tooltip.component';

@Component({ imports: [RamaTooltip], template: `<rama-tooltip text="Ver detalle"><button>Ver</button></rama-tooltip>` })
class Host {}

describe('RamaTooltip', () => {
  it('se enlaza al botón y aparece con el foco y se va con Escape', () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    const host = (f.nativeElement as HTMLElement).querySelector('rama-tooltip')!;
    const btn = host.querySelector('button')!;
    expect(host.querySelector('#' + btn.getAttribute('aria-describedby'))!.textContent).toBe('Ver detalle');
    btn.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); f.detectChanges();
    expect(host.classList).toContain('is-open');
    btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); f.detectChanges();
    expect(host.classList).not.toContain('is-open');
  });
});
