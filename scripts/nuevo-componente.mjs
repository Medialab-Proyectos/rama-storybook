// Crea un componente nuevo con todo lo que necesita para entrar a la librería y a la documentación.
// Uso: npm run nuevo-componente -- <nombre-en-kebab> --nivel <atomos|moleculas|organismos> [--titulo "Nombre en el menú"]
// Ejemplo: npm run nuevo-componente -- chip --nivel atomos --titulo "Chip"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const name = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const level = opt('--nivel');
const LEVELS = { atomos: ['Átomos', 'Átomo', 'Animación de carga'], moleculas: ['Moléculas', 'Molécula', 'Uploader button'], organismos: ['Organismos', 'Organismo', 'Uploader de documentos'] };

const fail = m => { console.error(m + '\nUso: npm run nuevo-componente -- <nombre-en-kebab> --nivel <atomos|moleculas|organismos> [--titulo "Nombre"]'); process.exit(1); };
if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) fail('El nombre va en minúsculas y con guiones, por ejemplo: chip o date-range.');
if (!LEVELS[level]) fail('Falta --nivel: atomos, moleculas u organismos.');
const dir = join(root, 'projects/rama', name);
if (existsSync(dir)) fail(`Ya existe projects/rama/${name}.`);

const [levelTitle, levelName, lastOfLevel] = LEVELS[level];
const pascal = name.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('');
const cls = 'Rama' + pascal, selector = 'rama-' + name;
const title = opt('--titulo') ?? pascal.replace(/([a-z])([A-Z])/g, '$1 $2');
const pkg = '@medialab-proyectos/rama';
const write = (f, s) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); console.log('  creado   ' + f.slice(root.length + 1).replace(/\\/g, '/')); };
const edit = (f, fn) => { const p = join(root, f); const s = readFileSync(p, 'utf8'); const t = fn(s); if (t === s) throw new Error('No se pudo editar ' + f); writeFileSync(p, t); console.log('  editado  ' + f); };

write(join(dir, `${name}.component.ts`), `import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * ${title} Rama (Figma: <página y nombre del componente>). ${levelName}.
 * Describe aquí qué es y qué partes tiene, con los tokens que usa.
 */
@Component({
  selector: '${selector}',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<span class="${name}">{{ label() }}<ng-content /></span>\`,
  styles: \`
    :host { display: inline-flex; font-family: var(--rama-font); }
    .${name} { padding: var(--rama-space-8) var(--rama-space-12); border-radius: var(--rama-radius-small); color: var(--rama-text-default-black); }
  \`,
})
export class ${cls} {
  /** Texto del componente. */
  readonly label = input('');
}
`);
write(join(dir, 'index.ts'), `// Punto de entrada público: ${pkg}/${name}\nexport * from './${name}.component';\n`);
write(join(dir, 'ng-package.json'), '{\n  "lib": { "entryFile": "index.ts" }\n}\n');
write(join(dir, `${name}.component.spec.ts`), `import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ${cls} } from './${name}.component';

@Component({ imports: [${cls}], template: \`<${selector} label="Ejemplo" />\` })
class Host {}

describe('${cls}', () => {
  it('muestra el texto', () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    expect((f.nativeElement as HTMLElement).textContent).toContain('Ejemplo');
  });
});
`);
write(join(root, 'src/stories', level, `${name}.stories.ts`), `import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { ${cls} } from '${pkg}/${name}';
import { figma } from '../figma';

const meta: Meta = {
  title: '${levelTitle}/${title}',
  component: ${cls},
  decorators: [moduleMetadata({ imports: [${cls}] })],
  parameters: { layout: 'padded' },
};
export default meta;

// Las propiedades del Playground son las del componente en Figma, con sus mismos nombres y valores.
export const Playground: StoryObj = figma({ Texto: 'Ejemplo' }, p => ({
  props: { label: p['Texto'] },
  template: \`<div class="sb-doc"><${selector} [label]="label" /></div>\`,
}));
`);

edit('projects/rama/public-api.ts', s => {
  const lines = s.trimEnd().split('\n'); const head = lines.filter(l => !l.startsWith('export')); const ex = lines.filter(l => l.startsWith('export'));
  ex.push(`export * from '${pkg}/${name}';`); ex.sort();
  return [...head, ...ex].join('\n') + '\n';
});
edit('.storybook/preview.ts', s => s.replace(`'${lastOfLevel}',`, `'${lastOfLevel}', '${title}',`));
edit('.storybook/code/descriptions.ts', s => s.replace(/\n};\s*$/, `\n  '${levelTitle}/${title}': {\n    what: 'Para qué sirve, en una frase.',\n    use: ['Cuándo usarlo.'],\n    avoid: ['Cuándo no usarlo y qué usar en su lugar.'],\n    a11y: ['Cómo se usa con teclado y qué anuncia el lector de pantalla.'],\n  },\n};\n`));

console.log(`
Listo: ${selector} (${cls}). Sigue con:
  1. Copia el diseño de Figma en projects/rama/${name}/${name}.component.ts (solo tokens --rama-*).
  2. Completa la descripción en .storybook/code/descriptions.ts y las propiedades del Playground.
  3. Anota el componente en src/stories/Changelog.mdx.
  4. npm run revisar`);
