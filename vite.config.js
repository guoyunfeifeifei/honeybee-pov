import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

// Resolve directory junctions so Vite's optimizer and Rollup agree on one real project root.
const root = fs.realpathSync(process.cwd());
const outDir = path.join(root, 'docs'); // GitHub Pages publishes from main / docs

export default defineConfig({
  root,
  base: './',
  server: { host: '127.0.0.1', port: 5174, strictPort: true, fs: { allow: [root, path.dirname(root)] } },
  preview: { host: '127.0.0.1', port: 4174, strictPort: true },
  build: { target: 'es2022', outDir, emptyOutDir: true, chunkSizeWarningLimit: 1400 },
});
