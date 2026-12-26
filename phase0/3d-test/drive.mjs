// The same page without the engine: this script starts the headless browser itself, asks the page for each frame,
// takes a picture of it and hands the pictures to ffmpeg. It exists to try browser flags the engine does not pass on
// (which graphics chip draws), and to see what the chip alone costs per frame.
//
//   node drive.mjs --probe  --flags="--use-angle=d3d11"         only say which chip the browser picks
//   node drive.mjs beauty   --flags="..." --out file.mp4        render all frames
//   node drive.mjs beauty   --flags="..." --draw-only           time the drawing alone, no pictures taken

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { HERE, PAGE, ENGINE_HOME, browserPath, options, meter, record } from './tools.mjs';

const o = options(process.argv.slice(2));
const mode = o._[0] || 'beauty';
const S = JSON.parse(fs.readFileSync(path.join(HERE, 'scene.json'), 'utf8'));
const flags = String(o.flags || '').split(/\s+/).filter(Boolean);
const env = { ...process.env };
for (const kv of [].concat(o.env || [])) { const i = kv.indexOf('='); env[kv.slice(0, i)] = kv.slice(i + 1); }
const puppeteer = createRequire(path.join(ENGINE_HOME, 'x.js'))('puppeteer-core');

const browser = await puppeteer.launch({
  executablePath: o.browser || browserPath(), headless: o.browser ? 'new' : 'shell', env,
  args: ['--enable-webgl', '--ignore-gpu-blocklist', '--force-color-profile=srgb', '--force-device-scale-factor=1', '--hide-scrollbars',
    '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', `--window-size=${S.width},${S.height}`, ...flags],
});
const pid = browser.process().pid;
let result = { tool: 'own driver', mode, flags: flags.join(' '), env: [].concat(o.env || []).join(' '), power: o.power || 'high-performance' };
try {
  const page = await browser.newPage();
  await page.setViewport({ width: S.width, height: S.height, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('page error: ' + e.message));
  const m = meter([pid, process.pid]);
  await page.goto(pathToFileURL(path.join(PAGE, 'index.html')).href + `?mode=${mode}&power=${o.power || 'high-performance'}`);
  await page.evaluate(() => window.__hf.buildReady.scene);
  result.chip = await page.evaluate(() => window.__gpu);
  const setupSeconds = m.stop().seconds;
  console.log('chip: ' + result.chip);

  if (!o.probe) {
    const frames = Number(o.frames) || Math.round(S.duration * S.fps);
    const draw = (t) => page.evaluate((t) => {
      const a = performance.now(); window.__renderAt(t);
      const gl = document.getElementById('shot').getContext('webgl2'); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      return performance.now() - a;
    }, t);
    const m2 = meter([pid, process.pid]);
    let ff = null, drawMs = 0, worst = 0;
    if (!o['draw-only']) {
      ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(S.fps), '-i', '-', '-i', path.join(PAGE, 'assets', 'soundtrack.wav'),
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', o.out],
      { stdio: ['pipe', 'inherit', 'inherit'] });
    }
    const every = Number(o.every) || 1;       // --every 10 draws each 10th frame only (a quick sample of the whole shot)
    let drawn = 0;
    for (let f = 0; f < frames; f += every) {
      const ms = await draw(f / S.fps); drawn++;
      drawMs += ms; worst = Math.max(worst, ms);
      if (ff) { const png = await page.screenshot({ type: 'png', optimizeForSpeed: true }); if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r)); }
    }
    if (ff) { ff.stdin.end(); await new Promise((r) => ff.on('close', r)); }
    result = { ...result, frames: drawn, setupSeconds, ...m2.stop(), drawMsPerFrame: Math.round(drawMs / drawn * 10) / 10, drawMsWorst: Math.round(worst),
      drawOnly: !!o['draw-only'], out: o.out ? path.basename(o.out) : null, label: o.label || '' };
  }
} finally {
  await browser.close();
}
if (o.probe) console.log(JSON.stringify(result)); else record(result);
