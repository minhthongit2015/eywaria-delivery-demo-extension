// Copies the extension into dist/, where the build workflow zips it from.
import { cpSync, mkdirSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
for (const file of ['manifest.json', 'popup.html']) cpSync(file, `dist/${file}`);
console.log('wrote dist/');
