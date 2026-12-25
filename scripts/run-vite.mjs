import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// Resolve directory junctions/symlinks before launching Vite so its dependency
// optimizer and Rollup agree on one real project root.
const root = fs.realpathSync(process.cwd());
const viteBin = fs.realpathSync(path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'));
const child = spawn(process.execPath, [viteBin, ...process.argv.slice(2)], { cwd: root, stdio: 'inherit', env: process.env });
child.on('exit', (code, signal) => { if (signal) process.kill(process.pid, signal); else process.exit(code ?? 0); });
child.on('error', (err) => { console.error(err); process.exit(1); });
