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
6. Escribe la prueba del componente junto a él: `<componente>.component.spec.ts` (mira `projects/rama/input/input.component.spec.ts`). Prueba lo que hace, no cómo se ve: teclado, formularios, textos que se anuncian.
7. Comprueba antes de subir:

```bash
npm run revisar   # compila la librería, corre las pruebas, compila la documentación y abre todas las páginas
```

La versión HTML (`rama.js`, `rama.css`) se genera sola desde el componente: no hay que escribirla aparte.

## Cambiar un componente

- No quites ni renombres entradas o salidas sin anotarlo en el Changelog como cambio que rompe: los proyectos que usan Rama dependen de esos nombres.
- Si cambia lo visual, revisa la historia contra Figma en los dos temas (Rama y Ecopetrol, selector de la barra superior).

## Ramas y revisión

`main` está protegida: nadie sube directo. Todo entra por pull request.

1. Crea una rama desde `main` (`git checkout -b feat/mi-cambio`), haz el cambio y súbela.
2. Abre un pull request hacia `main`. GitHub corre la **Revisión**:
   - la librería compila,
   - pasan las pruebas de componentes (`npm test`),
   - la documentación compila y todas sus páginas abren sin errores,
   - no hay problemas nuevos de accesibilidad graves o críticos,
   - cada historia se ve igual que su captura de referencia.
3. Si todo pasa, se une el pull request y se publica la documentación.

### Si la comparación visual falla

Descarga **diferencias-visuales** en la ejecución que falló (Actions › la ejecución › Artifacts): para cada historia está cómo se ve ahora y, en rojo, lo que cambió.

- **Si el cambio no era el esperado:** corrígelo en la rama.
- **Si el cambio es el que querías:** en GitHub, Actions › **Actualizar capturas** › Run workflow › elige tu rama. Guarda las nuevas capturas en la rama y vuelve a lanzar la revisión.

Las capturas se generan siempre en GitHub (Linux): en Windows o macOS la letra se dibuja con diferencias mínimas, por eso `npm run test:visual` en tu equipo puede fallar aunque no hayas cambiado nada.

### Accesibilidad

`tests/a11y-pendientes.json` lista los problemas que ya existían (sobre todo contraste de colores). La revisión solo falla por problemas nuevos. Cuando arregles uno, quítalo de la lista; no agregues nuevos.
