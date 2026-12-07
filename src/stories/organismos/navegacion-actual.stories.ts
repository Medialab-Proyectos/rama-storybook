import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaSidebarLegacy } from '@medialab-proyectos/rama/sidebar';
import { RamaTopbarLegacy } from '@medialab-proyectos/rama/topbar';

const meta: Meta = {
  title: 'Organismos/Menú y Sidebar (Actual)',
  decorators: [moduleMetadata({ imports: [RamaTopbarLegacy, RamaSidebarLegacy] })],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
};
export default meta;

/** En Docs el ejemplo se reduce para que se vea completo. */
const fit = (docs: boolean, body: string) => docs ? `<div style="zoom:.7">${body}</div>` : body;

export const Topbar: StoryObj = {
  name: 'Topbar',
  render: (_, { viewMode }) => ({
    template: `
      ${fit(viewMode === 'docs', '<rama-topbar-legacy />')}
      <p class="sb-lead" style="padding:16px 24px">Menú actual: el que usa hoy la plataforma y viene de la plataforma Visión Empresarial. Barra gris de 80px,
        hamburguesa azul, "Búsquedas Personalizadas", enlaces de texto, usuario y accesos de calendario, galería y pantalla.
        El nuevo está en <b>Organismos / Menú y Sidebar (Nuevo)</b> y se usará cuando toda la plataforma se actualice al nuevo sistema de diseño.</p>`,
  }),
};

export const MenuLateral: StoryObj = {
  name: 'Menú lateral',
  render: (_, { viewMode }) => ({
    props: { open: true, alto: viewMode === 'docs' ? 1080 : null },
    template: `
      <div style="padding:24px;box-sizing:border-box" [style.min-height.px]="alto"><button type="button" (click)="open = true" style="padding:8px 14px;border:1px solid var(--rama-border-inset);border-radius:8px;background:white;cursor:pointer">Abrir menú</button></div>
      <rama-sidebar-legacy [(open)]="open" activeLink="Reportes/Entrega de turno" />`,
  }),
};

export const MenuCompleto: StoryObj = {
  name: 'Menú completo',
  render: (_, { viewMode }) => ({
    props: { open: false, docs: viewMode === 'docs' },
    template: `
      <div style="background:var(--rama-bg-subtle)" [style.min-height]="!docs ? '100vh' : open ? '1080px' : '240px'">
        ${fit(viewMode === 'docs', '<rama-topbar-legacy (menuClick)="open = true" />')}
        <p class="sb-lead" style="padding:24px">Usa la hamburguesa azul para abrir el menú lateral.</p>
        <rama-sidebar-legacy [(open)]="open" />
      </div>`,
  }),
};
