// Renders the shot with the engine (HyperFrames: a headless browser draws each frame, ffmpeg joins them with the sound)
// and writes down the time and the memory it took.
//
//   node render.mjs beauty                       the film, with bloom and depth of field, on the built-in graphics chip
//   node render.mjs beauty --nvidia              the same on the NVIDIA card (one environment variable, see README)
//   node render.mjs plain                        the same scene without bloom and depth of field
//   node render.mjs depth | edges                the two "blueprint" passes
//   options: --gpu hardware|software|auto (default hardware)  --out file.mp4  --start s --end s  --workers n  --crf n  --max-bitrate 5M  --info  --label text

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { HERE, PAGE, ENGINE, QUIET, options, meter, record } from './tools.mjs';

const o = options(process.argv.slice(2));
const mode = o._[0] || 'beauty', gpu = o.gpu || 'hardware';
const out = path.resolve(o.out || path.join(HERE, 'results', mode === 'beauty' ? 'shot-10s.mp4' : `pass-${mode}.mp4`));
const env = { ...process.env, ...QUIET };
if (o.nvidia) Object.assign(env, { SHIM_MCCOMPAT: '0x800000001', HYPERFRAMES_CHROME_ENV_PASSTHROUGH: 'SHIM_MCCOMPAT' });
const args = [ENGINE, 'render', '--output', out, '--variables', JSON.stringify({ mode, info: o.info ? '1' : '0' })];
if (gpu === 'hardware') args.push('--browser-gpu'); else if (gpu === 'software') args.push('--no-browser-gpu');
// Film grain is costly to compress: a quality target with a ceiling keeps 10 seconds near 6 MB.
const enc = { crf: '20', 'max-bitrate': '5M', ...o };
for (const k of ['start', 'end', 'workers', 'crf', 'max-bitrate']) if (enc[k] !== undefined) args.push(`--${k}`, String(enc[k]));

const child = spawn(process.execPath, args, { cwd: PAGE, env });
const m = meter([child.pid]);
let log = '';
for (const s of [child.stdout, child.stderr]) s.on('data', (d) => { log += d; if (o.verbose) process.stdout.write(d); });
const code = await new Promise((r) => child.on('close', r));
const used = m.stop();
fs.mkdirSync(path.join(HERE, 'scratch'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'scratch', `engine-${mode}-${o.label || gpu}.log`), log);
if (code !== 0 || !fs.existsSync(out)) { console.error(log.split(/\r?\n/).slice(-25).join('\n')); throw new Error('the engine failed, exit code ' + code); }
const workers = (log.match(/(\d+)\s+workers?/i) || [])[1] || null;
record({ tool: 'engine', mode, gpu: o.nvidia ? 'hardware + NVIDIA variable' : gpu, ...used, workers, fileMB: Math.round(fs.statSync(out).size / 1024 / 1024 * 100) / 100,
  out: path.basename(out), range: o.start || o.end ? `${o.start || 0}-${o.end || 'end'}` : 'all', label: o.label || '' });
