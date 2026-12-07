import type { StorybookConfig } from '@storybook/angular-vite';
import { fileURLToPath } from 'node:url';

// La librería se importa por su nombre público (@medialab-proyectos/rama/<componente>), igual que en los proyectos que la instalan.
const lib = fileURLToPath(new URL('../projects/rama', import.meta.url));

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/angular-vite",
  // Imágenes del sistema (ayudas del menú, foto de usuario de ejemplo) servidas desde /public.
  "staticDirs": ["../public"],
  "features": { "sidebarOnboardingChecklist": false, "menuOnboardingChecklist": false, "interactions": false, "actions": false, "backgrounds": false },
  "core": { "disableTelemetry": true, "disableWhatsNewNotifications": true },
  // Compilar la versión estática no recarga el servidor local.
  viteFinal: c => ({ ...c,
    resolve: { ...c.resolve, alias: [...[].concat(c.resolve?.alias ?? []), { find: /^@medialab-proyectos\/rama$/, replacement: lib + '/public-api.ts' }, { find: /^@medialab-proyectos\/rama\/(.+)$/, replacement: lib + '/$1/index.ts' }] },
    server: { ...c.server, watch: { ...c.server?.watch, ignored: ['**/storybook-static/**', '**/dist/**'] } } })
};
export default config;
