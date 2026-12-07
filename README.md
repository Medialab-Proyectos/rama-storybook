# Rama · Sistema de diseño

Componentes de Angular del sistema de diseño Rama, su versión para HTML y JavaScript, y la documentación en Storybook.

- Documentación: https://rama-storybook.vercel.app
- Diseño de origen: archivo **Rama** de Figma.

## Estructura

```
projects/rama/            La librería @pensemos/rama (lo que se instala)
  <componente>/            Un componente por carpeta = un punto de entrada: @pensemos/rama/<componente>
    *.component.ts         Código del componente
    index.ts               Lo que la carpeta hace público
    ng-package.json        Declara el punto de entrada
  tokens/tokens.ts         Fuente única de colores, tipografía, espacios, radios y sombras
  styles/                  CSS que viaja con el paquete (tokens.css se genera)
  public-api.ts            Todo Rama en un solo import

src/stories/              Documentación: una historia por componente, organizada por nivel (Atomic Design)
src/elements/             rama.js: los mismos componentes como etiquetas <rama-*> para HTML
.storybook/               Configuración de Storybook y bloques de las páginas Docs
scripts/                  Generadores: tokens, íconos y versión HTML
```

Una sola fuente: los componentes de `projects/rama`. De ahí salen el paquete de Angular, `rama.css`, `rama.js` y la documentación.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run storybook` | Documentación en local, en http://localhost:6006 |
| `npm run build:lib` | Compila el paquete en `dist/rama` |
| `npm run build-storybook` | Compila la documentación en `storybook-static` (también regenera tokens y la versión HTML) |
| `npm run tokens` | Regenera `projects/rama/styles/tokens.css` desde `tokens.ts` |
| `npm run icons` | Regenera los íconos desde `scripts/figma-icons` |
| `npm run html` | Regenera `rama.css`, `rama.js` y el ejemplo HTML en `public/rama` |

## Publicación

Cada cambio en `main` publica la documentación en Vercel y en GitHub Pages.

Para agregar o cambiar un componente, sigue [CONTRIBUTING.md](CONTRIBUTING.md).
