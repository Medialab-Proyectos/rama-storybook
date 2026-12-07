import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RamaTabs, TabItem } from './tabs.component';

@Component({
  imports: [RamaTabs],
  template: `<rama-tabs [tabs]="tabs" [(selected)]="sel" ariaLabel="Turno" />`,
})
class Host { sel = 0; tabs: TabItem[] = [{ label: 'Pendientes' }, { label: 'Cerradas', disabled: true }, { label: 'Todas' }]; }

describe('RamaTabs', () => {
  it('flechas saltan las pestañas deshabilitadas y Fin va a la última', () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    const tabs = [...(f.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('[role=tab]')];
    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' })); f.detectChanges();
    expect(f.componentInstance.sel).toBe(2);
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
    tabs[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home' })); f.detectChanges();
    expect(f.componentInstance.sel).toBe(0);
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
  });
});
