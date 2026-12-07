// La versión de la librería tiene su sección en el Changelog (los dos números van juntos).
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { version } = JSON.parse(readFileSync(join(root, 'projects/rama/package.json'), 'utf8'));
const log = readFileSync(join(root, 'src/stories/Changelog.mdx'), 'utf8');
if (!log.includes(`## Versión ${version}`)) {
  console.error(`La librería está en la versión ${version} pero el Changelog no tiene la sección «## Versión ${version}».`);
  process.exit(1);
}
if (log.includes('Qué cambia, en una frase.')) { console.error('El Changelog tiene la fila de ejemplo sin completar.'); process.exit(1); }
console.log(`Versión ${version} con su sección en el Changelog.`);
