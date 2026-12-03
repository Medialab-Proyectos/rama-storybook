import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RamaIcon } from '../../lib/icon/icon.component';
import { RamaTopbar } from '../../lib/topbar/topbar.component';

/**
 * Plantilla "Home" (Figma 9.1 Home · "Home nuevo"): Top Bar y, sobre la foto con degradado negro al 60 %, la
 * organización y los accesos en 4 columnas (título Bold 18 blanco y enlace 16/20 en Information/Fill).
 * Se compone con rama-topbar y rama-icon; el resto son solo textos y enlaces.
 */
const meta: Meta = {
  title: 'Plantillas/Home',
  decorators: [moduleMetadata({ imports: [RamaIcon, RamaTopbar] })],
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
};
export default meta;

const STYLES = `
  .home { min-height: 100vh; display: flex; flex-direction: column; font-family: var(--rama-font); container-type: inline-size; }
  .home rama-topbar { z-index: 2; }
  .home-hero { flex: 1; padding: 40px 65px; background: linear-gradient(155deg, rgba(0, 0, 0, .6), rgba(0, 0, 0, 0)), url('home/fondo.jpg') center / cover no-repeat, var(--rama-neutral-700); }
  .home-org { margin: 0 0 var(--rama-space-12); font: var(--rama-weight-semibold) 16px/24px var(--rama-font); color: var(--rama-text-primary); }
  .home-title { margin: 0 0 33px; font: var(--rama-weight-semibold) 36px/44px var(--rama-font); letter-spacing: -.02em; color: var(--rama-text-default-white); }
  .home-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--rama-space-8) var(--rama-space-16); }
  .home-item { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: var(--rama-space-4); padding: var(--rama-space-16) 0; }
  .home-item h3 { margin: 0; font: var(--rama-weight-bold) 18px/22px var(--rama-font); color: var(--rama-text-default-white); }
  .home-link { display: inline-flex; align-items: center; gap: var(--rama-space-8); border-radius: var(--rama-radius-xs);
    font: var(--rama-weight-semibold) 16px/20px var(--rama-font); color: var(--rama-information-fill); text-decoration: none; }
  .home-link:hover { text-decoration: underline; }
  .home-link:focus-visible { outline: none; box-shadow: var(--rama-focus-ring); }
  /* Adaptación (no está en Figma): 2 columnas en tablet y 1 en móvil. */
  @container (max-width: 1024px) { .home-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .home-hero { padding: 40px 32px; } }
  @container (max-width: 600px) { .home-grid { grid-template-columns: 1fr; } .home-hero { padding: 24px 16px; } .home-title { font-size: 24px; line-height: 28px; } }
`;

export const HomeNuevo: StoryObj = {
  name: 'Home nuevo',
  render: () => ({
    props: {
      user: { name: 'Operador Área 3.2', role: 'Estación Castilla 2', initials: 'OP' },
      accesos: ['Rondas del turno', 'Entrega de turno', 'Mapa de proceso', 'Dashboard operación', 'Procedimientos', 'Análisis operacional', 'Reportes'],
    },
    template: `
      <style>${STYLES}</style>
      <div class="home">
        <rama-topbar [user]="user" />
        <main class="home-hero">
          <p class="home-org">Organización</p>
          <h1 class="home-title">Coordinación Producción Castilla</h1>
          <ul class="home-grid">
            @for (a of accesos; track a) {
              <li class="home-item"><h3>{{ a }}</h3><a class="home-link" href="javascript:void(0)" [attr.aria-label]="'Ver más de ' + a">Ver más <rama-icon name="arrow-right" [size]="20" /></a></li>
            }
          </ul>
        </main>
      </div>`,
  }),
};
