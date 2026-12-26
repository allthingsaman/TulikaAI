// Shared by render.mjs and drive.mjs: where the engine and its browser are, and a meter for time and memory.
// Nothing is downloaded: the engine (hyperframes 0.10.41) and its headless browser are the copies already on this laptop.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const PAGE = path.join(HERE, 'hf');
export const ENGINE_HOME = process.env.TULIKA_ENGINE_HOME || path.join(os.homedir(), '.cache', 'editkaro', 'graphics', 'node_modules');
export const ENGINE = path.join(ENGINE_HOME, 'hyperframes', 'bin', 'hyperframes.mjs');
export const QUIET = { HYPERFRAMES_NO_TELEMETRY: '1', DO_NOT_TRACK: '1', HYPERFRAMES_NO_UPDATE_CHECK: '1', HYPERFRAMES_NO_AUTO_INSTALL: '1',
  HYPERFRAMES_NO_OPTIONAL_INSTALL: '1', HYPERFRAMES_NO_CAPTURE_DOTENV: '1' };

// The engine's own headless browser (the newest copy in its cache), or the one named in TULIKA_BROWSER.
export function browserPath() {
  if (process.env.TULIKA_BROWSER) return process.env.TULIKA_BROWSER;
  const root = path.join(os.homedir(), '.cache', 'hyperframes', 'chrome', 'chrome-headless-shell');
  const found = fs.readdirSync(root).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
    .map((v) => path.join(root, v, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe')).find((p) => fs.existsSync(p));
  if (!found) throw new Error('no headless browser found under ' + root);
  return found;
}

// Reads options like  --gpu hardware --env=A=1 --env=B=2 --info  into { gpu: 'hardware', env: ['A=1','B=2'], info: true }.
export function options(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { o._.push(argv[i]); continue; }
    const eq = argv[i].indexOf('=');          // --flags="--use-angle=d3d11 ..." keeps everything after the first =
    const k = eq > 0 ? argv[i].slice(2, eq) : argv[i].slice(2);
    const v = eq > 0 ? argv[i].slice(eq + 1) : argv[i + 1] === undefined || argv[i + 1].startsWith('--') ? true : argv[++i];
    o[k] = o[k] === undefined ? v : [].concat(o[k], v);
  }
  return o;
}

// Samples while a job runs: the memory of the job's own processes (browser, ffmpeg, the engine), the whole laptop's
// memory in use, and the NVIDIA card's memory and load (the whole card, other programs included). stop() gives the peaks.
export function meter(pids = []) {
  const t0 = Date.now(), usedAtStart = os.totalmem() - os.freemem();
  const got = { usedPeak: usedAtStart, procPeak: 0, gpuStart: null, gpuPeak: 0, gpuLoadPeak: 0 };
  const smi = spawn('nvidia-smi', ['--query-gpu=memory.used,utilization.gpu', '--format=csv,noheader,nounits', '-lms', '500']);
  smi.stdout.on('data', (d) => {
    for (const line of String(d).trim().split(/\r?\n/)) {
      const [mem, load] = line.split(',').map((x) => parseInt(x, 10));
      if (Number.isFinite(mem)) { if (got.gpuStart === null) got.gpuStart = mem; got.gpuPeak = Math.max(got.gpuPeak, mem); got.gpuLoadPeak = Math.max(got.gpuLoadPeak, load || 0); }
    }
  });
  smi.on('error', () => {});
  // Only this job's own processes are counted: the given ones and everything they started (browser, ffmpeg).
  const ps = spawn('powershell', ['-NoProfile', '-NonInteractive', '-Command', `$roots = @(${pids.join(',')})
    while ($true) {
      $all = Get-CimInstance Win32_Process -Property ProcessId,ParentProcessId,WorkingSetSize
      $sum = 0; $seen = @{}; $todo = New-Object System.Collections.Queue; foreach ($r in $roots) { $todo.Enqueue([int]$r) }
      while ($todo.Count) { $id = $todo.Dequeue(); if ($seen[$id]) { continue }; $seen[$id] = 1
        foreach ($p in $all) { if ($p.ProcessId -eq $id) { $sum += $p.WorkingSetSize }; if ($p.ParentProcessId -eq $id) { $todo.Enqueue([int]$p.ProcessId) } } }
      [Console]::Out.WriteLine($sum); Start-Sleep -Milliseconds 700 }`]);
  ps.stdout.on('data', (d) => { for (const line of String(d).trim().split(/\r?\n/)) got.procPeak = Math.max(got.procPeak, Number(line) || 0); });
  ps.on('error', () => {});
  const tick = setInterval(() => { got.usedPeak = Math.max(got.usedPeak, os.totalmem() - os.freemem()); }, 500);
  return {
    stop() {
      clearInterval(tick); smi.kill(); ps.kill();
      const gb = (b) => Math.round(b / 1024 / 1024 / 1024 * 100) / 100;
      return { seconds: Math.round((Date.now() - t0) / 100) / 10, laptopMemoryRiseGB: gb(got.usedPeak - usedAtStart), processesPeakGB: gb(got.procPeak),
        nvidiaMemoryStartMB: got.gpuStart, nvidiaMemoryPeakMB: got.gpuPeak, nvidiaLoadPeakPct: got.gpuLoadPeak };
    },
  };
}

export function record(entry) {
  const file = path.join(HERE, 'results', 'measurements.jsonl');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify({ at: new Date().toISOString(), ...entry }) + '\n');
  console.log(JSON.stringify(entry, null, 1));
}
