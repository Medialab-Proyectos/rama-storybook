# Cómo contribuir a Rama

## Reglas

1. **Figma primero.** Un componente o cambio visual existe primero en el archivo Rama de Figma. El código copia Figma; lo que Figma no define (hover, foco, deshabilitado) se completa con tokens.
2. **Solo tokens.** Nada de colores, espacios ni radios fijos: usa las variables `--rama-*`. Si falta un valor, se agrega en `projects/rama/tokens/tokens.ts`.
3. **Atomic Design.** Un componente solo usa piezas de su nivel o de niveles inferiores (átomo → molécula → organismo).
4. **Importa por el nombre público.** Entre componentes y en las historias: `import { RamaIcon } from '@pensemos/rama/icon'`. Nunca `../icon/icon.component`.
5. **Accesible.** Se usa con teclado, el foco se ve y los botones con solo ícono tienen nombre (`ariaLabel`).
6. **No edites archivos generados** (`*.generated.ts`, `tokens.css`, `public/rama/*`). Se regeneran con los scripts.

## Agregar un componente

1. Crea la carpeta `projects/rama/<componente>/` con:
   - `<componente>.component.ts`: componente standalone, `selector: 'rama-<componente>'`, `ChangeDetectionStrategy.OnPush`, entradas con `input()` y salidas con `output()`. Documenta cada entrada con un comentario `/** … */`: es lo que aparece en la tabla de propiedades.
   - `index.ts`: `export * from './<componente>.component';`
   - `ng-package.json`: `{ "lib": { "entryFile": "index.ts" } }`
2. Agrégalo a `projects/rama/public-api.ts`: `export * from '@pensemos/rama/<componente>';`
3. Crea la historia en `src/stories/<nivel>/<componente>.stories.ts` con `title: '<Nivel>/<Nombre>'` y un `Playground` con las propiedades de Figma (usa `figma()` de `src/stories/figma.ts`).
4. Agrega la descripción de uso en `.storybook/code/descriptions.ts` y el nombre en el orden del menú (`ORDER` en `.storybook/preview.ts`).
5. Anota el cambio en `src/stories/Changelog.mdx`.
6. Comprueba antes de subir:

```bash
npm run build:lib        # el paquete compila
npm run build-storybook  # la documentación y la versión HTML compilan
```

La versión HTML (`rama.js`, `rama.css`) se genera sola desde el componente: no hay que escribirla aparte.

## Cambiar un componente

- No quites ni renombres entradas o salidas sin anotarlo en el Changelog como cambio que rompe: los proyectos que usan Rama dependen de esos nombres.
- Si cambia lo visual, revisa la historia contra Figma en los dos temas (Rama y Ecopetrol, selector de la barra superior).

## Ramas y revisión

Trabaja en una rama propia y abre un pull request hacia `main`. Lo que entra a `main` se publica de inmediato.
