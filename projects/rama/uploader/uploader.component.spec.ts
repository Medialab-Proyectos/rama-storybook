import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RamaUploader, UploadItem } from './uploader.component';

const pdf = (name = 'acta.pdf', bytes = 10) => new File(['x'.repeat(bytes)], name, { type: 'application/pdf' });

@Component({
  imports: [RamaUploader],
  template: `
    <rama-uploader [(items)]="items" [maxFiles]="maxFiles()" [maxSizeMb]="0.001" [disabled]="disabled()"
      (filesAdded)="added.push($event)" (fileRemoved)="removed.push($event)" />
  `,
})
class Host {
  items = signal<UploadItem[]>([]);
  maxFiles = signal(10);
  disabled = signal(false);
  added: UploadItem[][] = [];
  removed: UploadItem[] = [];
}

describe('RamaUploader', () => {
  let f: ComponentFixture<Host>;
  let el: HTMLElement;
  const fileInput = () => el.querySelector<HTMLInputElement>('input[type="file"]')!;
  const addButton = () => el.querySelector<HTMLButtonElement>('.drop-btn');
  const pick = (...files: File[]) => {
    const input = fileInput();
    Object.defineProperty(input, 'files', { value: files, configurable: true });
    input.dispatchEvent(new Event('change')); f.detectChanges();
  };
  const drop = (...files: File[]) => {
    const e = new Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(e, 'dataTransfer', { value: { files } });
    el.querySelector('.drop')!.dispatchEvent(e); f.detectChanges();
  };

  beforeEach(() => { f = TestBed.createComponent(Host); f.detectChanges(); el = f.nativeElement; });

  it('el botón explica qué se puede subir y el selector filtra por formato', () => {
    expect(el.querySelector('#' + addButton()!.getAttribute('aria-describedby'))!.textContent).toContain('PDF o Excel');
    expect(fileInput().getAttribute('accept')).toBe('.pdf,.xls,.xlsx');
    expect(fileInput().multiple).toBe(true);
  });

  it('agrega los archivos elegidos y avisa a la página', () => {
    pick(pdf('acta.pdf'), pdf('informe.xlsx'));
    const host = f.componentInstance;
    expect(host.items().map(i => [i.name, i.status])).toEqual([['acta.pdf', 'success'], ['informe.xlsx', 'success']]);
    expect(host.added[0].map(i => i.name)).toEqual(['acta.pdf', 'informe.xlsx']);
    expect(el.textContent).toContain('2/10 documentos cargados');
  });

  it('también acepta archivos arrastrados', () => {
    drop(pdf('soltado.pdf'));
    expect(f.componentInstance.items().map(i => i.name)).toEqual(['soltado.pdf']);
  });

  it('marca con error el formato no permitido y el archivo muy pesado', () => {
    pick(pdf('foto.png'), pdf('grande.pdf', 2000));
    const [formato, peso] = f.componentInstance.items();
    expect(formato.status).toBe('error');
    expect(formato.error).toBe('El formato .png no está permitido. Usa .pdf, .xls, .xlsx.');
    expect(peso.status).toBe('error');
    expect(peso.error).toBe('El documento supera los 0.001 MB permitidos.');
    expect(el.textContent).toContain('El formato .png no está permitido');
  });

  it('no pasa del máximo: avisa, carga los que caben y apaga el botón', () => {
    f.componentInstance.maxFiles.set(2); f.detectChanges();
    pick(pdf('a.pdf'), pdf('b.pdf'), pdf('c.pdf'));
    expect(f.componentInstance.items()).toHaveLength(2);
    expect(el.textContent).toContain('Solo puedes cargar 2 documentos.');
    expect(addButton()!.disabled).toBe(true);
  });

  it('quita un archivo con su botón y avisa a la página', () => {
    pick(pdf('acta.pdf'), pdf('informe.pdf'));
    el.querySelector<HTMLButtonElement>('[aria-label="Quitar acta.pdf"]')!.click(); f.detectChanges();
    expect(f.componentInstance.items().map(i => i.name)).toEqual(['informe.pdf']);
    expect(f.componentInstance.removed.map(i => i.name)).toEqual(['acta.pdf']);
  });

  it('mientras la página sube archivos muestra el avance en vez del botón', () => {
    f.componentInstance.items.set([
      { id: 1, name: 'a.pdf', size: 1, status: 'success' },
      { id: 2, name: 'b.pdf', size: 1, status: 'loading' },
    ]);
    f.detectChanges();
    expect(addButton()).toBeNull();
    const status = el.querySelector('.busy-state[role="status"]')!;
    expect(status.textContent).toContain('Cargando...');
    expect(status.textContent).toContain('1/2 documentos cargados');
  });

  it('deshabilitado no recibe archivos', () => {
    f.componentInstance.disabled.set(true); f.detectChanges();
    expect(addButton()!.disabled).toBe(true);
    drop(pdf());
    expect(f.componentInstance.items()).toHaveLength(0);
  });
});
