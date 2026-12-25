import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (rel) => path.join(root, rel);
const digest = (name) => {
  const normalized = readFileSync(p('dist/' + name), 'utf8').replace(/\r\n/g, '\n');
  return createHash('sha256').update(normalized, 'utf8').digest('hex').slice(0, 12);
};

const iconsVersion = digest('icons.js');
const nativeVersion = digest('native.js');

let settings = readFileSync(p('dist/settings.js'), 'utf8')
  .replace(/from '\.\/native\.js(?:\?[^']*)?'/, "from './native.js?v=" + nativeVersion + "'");
writeFileSync(p('dist/settings.js'), settings);
const settingsVersion = digest('settings.js');

let backup = readFileSync(p('dist/backup.js'), 'utf8')
  .replace(/from '\.\/settings\.js(?:\?[^']*)?'/, "from './settings.js?v=" + settingsVersion + "'");
writeFileSync(p('dist/backup.js'), backup);
const backupVersion = digest('backup.js');

const entriesVersion = digest('entries.js');
const plateDimsVersion = digest('plate-dims.js');

let app = readFileSync(p('dist/app.js'), 'utf8')
  .replace(/from '\.\/entries\.js(?:\?[^']*)?'/, "from './entries.js?v=" + entriesVersion + "'")
  .replace(/from '\.\/plate-dims\.js(?:\?[^']*)?'/, "from './plate-dims.js?v=" + plateDimsVersion + "'")
  .replace(/from '\.\/icons\.js(?:\?[^']*)?'/, "from './icons.js?v=" + iconsVersion + "'")
  .replace(/from '\.\/native\.js(?:\?[^']*)?'/, "from './native.js?v=" + nativeVersion + "'")
  .replace(/from '\.\/settings\.js(?:\?[^']*)?'/, "from './settings.js?v=" + settingsVersion + "'")
  .replace(/from '\.\/backup\.js(?:\?[^']*)?'/, "from './backup.js?v=" + backupVersion + "'");
writeFileSync(p('dist/app.js'), app);

let html = readFileSync(p('dist/index.html'), 'utf8')
  .replace(/src="app\.js(?:\?[^"]*)?"/, 'src="app.js?v=' + digest('app.js') + '"')
  .replace(/href="style\.css(?:\?[^"]*)?"/, 'href="style.css?v=' + digest('style.css') + '"');
writeFileSync(p('dist/index.html'), html);
console.log('Updated asset version hashes in dist/.');
