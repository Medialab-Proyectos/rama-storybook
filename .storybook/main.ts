import type { StorybookConfig } from '@storybook/angular-vite';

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
  viteFinal: c => ({ ...c, server: { ...c.server, watch: { ...c.server?.watch, ignored: ['**/storybook-static/**', '**/dist/**'] } } })
};
export default config;
