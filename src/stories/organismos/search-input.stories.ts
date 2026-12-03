import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { FormsModule } from '@angular/forms';
import { RamaSearchInput, SearchTreeNode } from '../../lib/search-input/search-input.component';
import { figma, lower, syncOpen } from '../figma';

/** Árbol de áreas REVO en tres niveles: Gerencia (0) → Departamento (1) → Estación / Sección (2). */
const arbol: SearchTreeNode[] = [
  { value: 'gca', code: '2100', label: 'Gerencia Castilla-Apiay', children: [
    { value: 'dpto-castilla', code: '2110', label: 'Departamento Castilla', children: [
      { value: 'ec1', label: 'Estación Castilla 1' },
      { value: 'ec2', label: 'Estación Castilla 2' },
      { value: 'crudos-ec2', label: 'Sección Crudos EC2' },
    ] },
    { value: 'dpto-apiay', code: '2120', label: 'Departamento Apiay', children: [
      { value: 'apiay', label: 'Estación Apiay' },
      { value: 'suria', label: 'Estación Suria (fuera de operación)', disabled: true },
    ] },
    { value: 'coord-mantenimiento', label: 'Coordinación de Mantenimiento Castilla-Apiay' },
  ] },
  { value: 'gch', code: '2200', label: 'Gerencia Chichimene', children: [
    { value: 'dpto-chichimene', code: '2210', label: 'Departamento Chichimene', children: [
      { value: 'chichimene', label: 'Estación Chichimene' },
      { value: 'acacias', label: 'Estación Acacías' },
    ] },
  ] },
  { value: 'grb', code: '2300', label: 'Gerencia Rubiales', children: [
    { value: 'dpto-rubiales', code: '2310', label: 'Departamento Rubiales', children: [
      { value: 'cpf1', label: 'Estación CPF-1' },
      { value: 'cpf2', label: 'Estación CPF-2' },
    ] },
  ] },
  { value: 'gmm', code: '2400', label: 'Gerencia Magdalena Medio', children: [
    { value: 'casabe', label: 'Departamento Casabe' },
    { value: 'llanito', label: 'Departamento Llanito' },
  ] },
  { value: 'gor', code: '2500', label: 'Gerencia Orinoquía', children: [] },
  { value: 'ghs', code: '2600', label: 'Gerencia de HSE y Seguridad de Procesos', children: [
    { value: 'hse-crudos', label: 'Coordinación HSE Crudos' },
  ] },
  { value: 'gin', code: '2700', label: 'Gerencia de Integridad de Activos', children: [
    { value: 'integridad-llanos', label: 'Coordinación de Integridad Llanos' },
  ] },
];

const meta: Meta = {
  title: 'Organismos/Search input',
  component: RamaSearchInput,
  decorators: [moduleMetadata({ imports: [RamaSearchInput, FormsModule] })],
  parameters: { controls: { disable: true }, layout: 'padded' },
};
export default meta;

export const Playground = figma({
  'Menu open': ['False', 'True'], 'Select item': ['False', 'True'], 'Input Size': ['Medium', 'Small', 'XSmall'], 'Menu Type': ['Search tree', 'Description'], 'Menu Size': ['Medium', 'Small'], 'Item Type': ['Radio Button', 'Checkbox'],
}, p => {
  const multiple = p['Item Type'] === 'Checkbox', desc = p['Menu Type'] === 'Description', on = p['Select item'] === 'True';
  return {
    props: {
      arbol, multiple, type: desc ? 'description' : 'tree', size: lower(p['Input Size']), menuSize: lower(p['Menu Size']), abierto: p['Menu open'] === 'True', sync: syncOpen,
      valor: desc ? (on ? 'Mantenimiento de bombas de la Estación Castilla 2' : '') : on ? (multiple ? ['ec2'] : 'ec2') : (multiple ? [] : null), titulo: desc ? 'Describe la necesidad' : 'Seleccionar área',
    },
    template: `<div style="min-height:600px"><div style="width:240px"><rama-search-input #s label="Área" placeholder="Selecciona un área" [required]="true" [size]="size" [multiple]="multiple" [menuType]="type" [menuSize]="menuSize" [panelTitle]="titulo" searchPlaceholder="Buscar área" descriptionLabel="Descripción" descriptionPlaceholder="Escribe la descripción" [tree]="arbol" [initiallyExpanded]="['gca', 'dpto-castilla']" [ngModel]="valor" />{{ sync(s, abierto) }}</div></div>`,
  };
});

export const SeleccionSimple: StoryObj = {
  name: 'Elegir una opción',
  render: () => ({
    props: { arbol, valor: null },
    template: `
      <div class="sb-doc" style="min-height:640px">
        <p class="sb-lead">Abre el campo, despliega las carpetas o busca, y elige: el panel se cierra y la opción queda en el campo.</p>
        <div style="width:240px"><rama-search-input label="Estación" placeholder="Selecciona una estación" panelTitle="Seleccionar estación" searchPlaceholder="Buscar estación" [required]="true" [multiple]="false" [tree]="arbol" [initiallyExpanded]="['gca', 'dpto-castilla']" [(ngModel)]="valor" /></div>
      </div>`,
  }),
};

export const SeleccionMultiple: StoryObj = {
  name: 'Elegir varias opciones',
  render: () => ({
    props: { arbol, valor: ['ec1'] },
    template: `
      <div class="sb-doc" style="min-height:640px">
        <p class="sb-lead">El panel sigue abierto mientras marcas opciones; ciérralo con la X, «Volver» o Escape.</p>
        <div style="width:320px"><rama-search-input label="Áreas" placeholder="Selecciona áreas" panelTitle="Seleccionar áreas" searchPlaceholder="Buscar área" [required]="true" [tree]="arbol" [initiallyExpanded]="['gca', 'dpto-castilla']" [(ngModel)]="valor" /></div>
      </div>`,
  }),
};

export const Descripcion: StoryObj = {
  name: 'Escribir una descripción',
  render: () => ({
    props: { texto: '' },
    template: `
      <div class="sb-doc" style="min-height:460px">
        <p class="sb-lead">En lugar del árbol, el panel trae un área de texto (<code>menuType="description"</code>).</p>
        <div style="width:320px"><rama-search-input label="Objeto o necesidad contractual" placeholder="Escribe el objeto" panelTitle="Objeto o necesidad contractual" menuType="description" [required]="true"
          descriptionLabel="Descripción del requerimiento" descriptionPlaceholder="Descripción breve del bien o servicio que se requiere" [(ngModel)]="texto" /></div>
      </div>`,
  }),
};

export const Tamanos: StoryObj = {
  name: 'Tamaños del campo',
  render: () => ({
    props: { arbol },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Los mismos de Input text.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:24px;max-width:800px">
          <rama-search-input label="Medium" placeholder="Selecciona un área" [required]="true" [tree]="arbol" />
          <rama-search-input size="small" label="Small" placeholder="Selecciona un área" [required]="true" [tree]="arbol" />
          <rama-search-input size="xsmall" label="XSmall" placeholder="Selecciona un área" [required]="true" [tree]="arbol" />
        </div>
      </div>`,
  }),
};

export const Estados: StoryObj = {
  name: 'Estados del campo',
  render: () => ({
    props: { arbol },
    template: `
      <div class="sb-doc" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:24px;max-width:800px">
        <rama-search-input label="Vacío" placeholder="Selecciona un área" [required]="true" [tree]="arbol" />
        <rama-search-input label="Con selección" [required]="true" [tree]="arbol" [multiple]="false" ngModel="crudos-ec2" />
        <rama-search-input label="Error" placeholder="Selecciona un área" [required]="true" [tree]="arbol" error="Selecciona un área" />
        <rama-search-input label="Deshabilitado" placeholder="Selecciona un área" [required]="true" [tree]="arbol" [disabled]="true" />
      </div>`,
  }),
};

export const EstadosDelArbol: StoryObj = {
  name: 'Estados del panel',
  render: () => ({
    props: { arbol },
    template: `
      <div class="sb-doc">
        <p class="sb-lead">Los paneles se muestran fijos para compararlos.</p>
        <div style="display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start">
          <div style="width:428px;max-width:100%"><b>Opción deshabilitada y carpeta vacía</b><rama-search-input placeholder="Selecciona un área" [staticOpen]="true" menuSize="small" panelTitle="Seleccionar área" [tree]="arbol" [initiallyExpanded]="['gca','dpto-apiay','gor']" /></div>
          <div style="width:428px;max-width:100%"><b>Cargando</b><rama-search-input placeholder="Selecciona un área" [staticOpen]="true" menuSize="small" panelTitle="Seleccionar área" [tree]="[]" [loading]="true" /></div>
          <div style="width:428px;max-width:100%"><b>Sin elementos</b><rama-search-input placeholder="Selecciona un área" [staticOpen]="true" menuSize="small" panelTitle="Seleccionar área" [tree]="[]" /></div>
        </div>
      </div>`,
  }),
};
