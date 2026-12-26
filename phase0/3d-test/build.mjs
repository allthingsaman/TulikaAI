// Packs src/main.js, three.js and scene.json into one file the page loads: hf/scene.bundle.js
import { build } from 'esbuild';
import fs from 'node:fs';

const r = await build({
  entryPoints: ['src/main.js'], bundle: true, format: 'iife', target: 'chrome120', minify: true,
  outfile: 'hf/scene.bundle.js', loader: { '.json': 'json' }, logLevel: 'warning',
  alias: { 'three/addons': './node_modules/three/examples/jsm' },
});
console.log(`hf/scene.bundle.js: ${(fs.statSync('hf/scene.bundle.js').size / 1024).toFixed(0)} KB` + (r.warnings.length ? `, ${r.warnings.length} warnings` : ''));
