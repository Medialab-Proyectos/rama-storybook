# Cómo contribuir a Rama

## Reglas

1. **Figma primero.** Un componente o cambio visual existe primero en el archivo Rama de Figma. El código copia Figma; lo que Figma no define (hover, foco, deshabilitado) se completa con tokens.
2. **Solo tokens.** Nada de colores, espacios ni radios fijos: usa las variables `--rama-*`. Si falta un valor, se agrega en `projects/rama/tokens/tokens.ts`.
3. **Atomic Design.** Un componente solo usa piezas de su nivel o de niveles inferiores (átomo → molécula → organismo).
4. **Importa por el nombre público.** Entre componentes y en las historias: `import { RamaIcon } from '@medialab-proyectos/rama/icon'`. Nunca `../icon/icon.component`.
5. **Accesible.** Se usa con teclado, el foco se ve y los botones con solo ícono tienen nombre (`ariaLabel`).
6. **No edites archivos generados** (`*.generated.ts`, `tokens.css`, `public/rama/*`). Se regeneran con los scripts.

## Agregar un componente

Créalo con el comando, que arma la carpeta, el punto de entrada, la prueba, la historia, su lugar en el menú y su descripción:

```bash
npm run nuevo-componente -- chip --nivel atomos --titulo "Chip"
```

Después:

1. Copia el diseño de Figma en `projects/rama/<componente>/<componente>.component.ts`: componente standalone, `ChangeDetectionStrategy.OnPush`, entradas con `input()` y salidas con `output()`. Documenta cada entrada con un comentario `/** … */`: es lo que aparece en la tabla de propiedades.
2. Pon en el `Playground` de la historia las propiedades del componente en Figma (función `figma()` de `src/stories/figma.ts`).
3. Completa la descripción de uso en `.storybook/code/descriptions.ts`.
4. Anota el componente en `src/stories/Changelog.mdx`.
5. Completa su prueba (`<componente>.component.spec.ts`).

Si lo haces a mano, revisa que tenga los mismos archivos: `<componente>.component.ts`, `index.ts`, `ng-package.json` y la línea en `projects/rama/public-api.ts`.

La prueba revisa lo que hace el componente, no cómo se ve: teclado, formularios, textos que se anuncian (ejemplo: `projects/rama/input/input.component.spec.ts`).

Comprueba antes de subir:

```bash
npm run revisar   # compila la librería, corre las pruebas, compila la documentación y abre todas las páginas
```

La versión HTML (`rama.js`, `rama.css`) se genera sola desde el componente: no hay que escribirla aparte.

## Cambiar un componente

- No quites ni renombres entradas o salidas sin anotarlo en el Changelog como cambio que rompe: los proyectos que usan Rama dependen de esos nombres.
- Si cambia lo visual, revisa la historia contra Figma en los dos temas (Rama y Ecopetrol, selector de la barra superior).

## Versiones

Cuando un pull request cambia la librería y debe llegar a los proyectos, sube la versión en ese mismo pull request:

```bash
npm run nueva-version -- patch   # corrección que no cambia cómo se usa
npm run nueva-version -- minor   # algo nuevo que no rompe nada
npm run nueva-version -- major   # se quita o se renombra algo: los proyectos tienen que cambiar su código
```

El comando cambia `projects/rama/package.json` y abre la sección de la versión en `src/stories/Changelog.mdx`: completa las filas. La revisión falla si la versión no tiene su sección o si queda la fila de ejemplo.

Al unir el pull request, el flujo **Publicar librería** publica la versión en GitHub Packages y crea la etiqueta `vX.Y.Z` con su Release. Si un pull request no sube la versión, la documentación se publica igual, pero el paquete no cambia.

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

### Pruebas de componentes

Cada componente con comportamiento (abrir, cerrar, elegir, validar, teclado, foco) tiene su archivo `*.component.spec.ts` junto al componente. Prueba lo que hace la persona y lo que recibe la página, no los detalles internos: «Escape cierra el modal y emite `closed`», «el formulario recibe el valor elegido», «el foco vuelve al botón que abrió el panel». Un componente nuevo entra con sus pruebas (`npm run nuevo-componente` ya crea el archivo).

Las pruebas corren en jsdom, que no calcula el diseño: no hay `offsetParent` ni `scrollIntoView`. Si el componente los usa, simúlalos en la prueba como en `modal.component.spec.ts` y `autocomplete.component.spec.ts`.

**En Windows**, si `npm test` falla en todos los archivos con *Vitest failed to find the runner*, la terminal está en `c:\…` con minúscula. Abre la carpeta del proyecto con `C:\…` (mayúscula) y vuelve a correrlo.

### Accesibilidad

`tests/a11y-pendientes.json` lista los problemas que ya existían (sobre todo contraste de colores). La revisión solo falla por problemas nuevos. Cuando arregles uno, quítalo de la lista; no agregues nuevos.
