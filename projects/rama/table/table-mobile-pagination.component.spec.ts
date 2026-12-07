import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RamaTableMobilePagination } from './table-mobile-pagination.component';

@Component({ imports: [RamaTableMobilePagination], template: `<rama-table-mobile-pagination [total]="2922" [pageSize]="50" [(page)]="page" />` })
class Host { page = signal(1); }

describe('RamaTableMobilePagination', () => {
  it('muestra el rango con miles con punto y no pasa de la primera ni la última página', () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    expect(el.querySelector('.range')!.textContent).toBe('1-50 de 2.922');
    const [prev, next] = [...el.querySelectorAll<HTMLButtonElement>('.chev')];
    expect(prev.disabled).toBe(true);
    next.click(); f.detectChanges();
    expect(el.querySelector('.range')!.textContent).toBe('51-100 de 2.922');
    f.componentInstance.page.set(59); f.detectChanges();
    expect(el.querySelector('.range')!.textContent).toBe('2.901-2.922 de 2.922');
    expect(next.disabled).toBe(true);
  });
});
