import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Build the Vite site into docs/ and add the files GitHub Pages needs.
const root = fs.realpathSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const viteBin = fs.realpathSync(path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'));
const res = spawnSync(process.execPath, [viteBin, 'build'], { cwd: root, stdio: 'inherit', env: process.env });
if (res.status !== 0) process.exit(res.status ?? 1);
const docs = path.join(root, 'docs');
fs.writeFileSync(path.join(docs, '.nojekyll'), '');
for (const name of ['og-cover.jpg']) {
  const src = path.join(root, 'public', name);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(docs, name));
}
console.log('Pages build ready in docs/ (.nojekyll + og-cover.jpg included)');
