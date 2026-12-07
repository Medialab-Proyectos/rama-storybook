// Sube la versión de la librería y abre su sección en el Changelog.
// Uso: npm run nueva-version -- <patch|minor|major>
//   patch  corrección que no cambia cómo se usa (1.2.0 → 1.2.1)
//   minor  algo nuevo que no rompe nada: componente, propiedad, variante (1.2.0 → 1.3.0)
//   major  cambio que obliga a los proyectos a tocar su código: se quita o renombra algo (1.2.0 → 2.0.0)
// Al unir el pull request a main, GitHub publica la versión nueva (flujo «Publicar librería»).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const kind = process.argv[2];
if (!['patch', 'minor', 'major'].includes(kind)) { console.error('Uso: npm run nueva-version -- <patch|minor|major>'); process.exit(1); }
const pkgFile = join(root, 'projects/rama/package.json');
const pkg = JSON.parse(readFileSync(pkgFile, 'utf8'));
const prev = pkg.version;
const [ma, mi, pa] = prev.split('.').map(Number);
const next = kind === 'major' ? `${ma + 1}.0.0` : kind === 'minor' ? `${ma}.${mi + 1}.0` : `${ma}.${mi}.${pa + 1}`;
pkg.version = next;
writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + '\n');

const logFile = join(root, 'src/stories/Changelog.mdx');
const log = readFileSync(logFile, 'utf8');
const nl = log.includes('\r\n') ? '\r\n' : '\n';
const now = new Date();
const date = `${now.getDate()} ${['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][now.getMonth()]} ${now.getFullYear()}`;
const section = [`## Versión ${next}`, '', date, '', '<table className="sb-table">',
  '  <thead><tr><th scope="col">Tipo</th><th scope="col">Dónde</th><th scope="col">Qué cambia</th></tr></thead>', '  <tbody>',
  '    {/* Una fila por cambio. Tipo: Nuevo, Cambia o Se elimina. Ejemplo: */}',
  '    <tr><td><Kind t="Cambia" /></td><td><To c="Átomos/Button" /></td><td>Qué cambia, en una frase.</td></tr>', '  </tbody>', '</table>', '', ''].join(nl);
const at = log.indexOf('## Versión');
writeFileSync(logFile, log.slice(0, at) + section + log.slice(at));
console.log(`Versión ${prev} → ${next}. Completa la sección «Versión ${next}» en src/stories/Changelog.mdx.`);
