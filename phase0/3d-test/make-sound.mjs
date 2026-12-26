// The soundtrack, made by plain maths and written as a WAV file: no sound card, no library, the same file every run.
// A soft drone under the whole shot, a small chime as each street lamp starts, a rush of air as the camera passes
// a lamp, and a bell with a low swell when the tower lights up. The times come from scene.json (src/shared.js).

import fs from 'node:fs';
import { mulberry32, soundEvents, smooth, clamp01 } from './src/shared.js';

const S = JSON.parse(fs.readFileSync(new URL('./scene.json', import.meta.url), 'utf8'));
const SR = 48000, N = Math.round(S.duration * SR), TAU = Math.PI * 2;
const dry = [new Float32Array(N), new Float32Array(N)], wet = [new Float32Array(N), new Float32Array(N)];
const rand = mulberry32(S.seed + 7);
const pan = (p) => [Math.cos((p + 1) * Math.PI / 4), Math.sin((p + 1) * Math.PI / 4)];
function put(buf, i, v, p) { if (i >= 0 && i < N) { const [l, r] = pan(p); buf[0][i] += v * l; buf[1][i] += v * r; } }

// The drone: a few low notes, each slightly out of tune left and right, breathing slowly. It warms at the tower.
const towerOn = S.street.tower.on;
S.sound.padNotesHz.forEach((hz, k) => {
  for (const [ch, detune] of [[0, 0.9985], [1, 1.0015]]) {
    const f = hz * detune, ph = rand() * TAU, lfo = 0.07 + rand() * 0.06, lph = rand() * TAU;
    for (let i = 0; i < N; i++) {
      const t = i / SR, breathe = 0.7 + 0.3 * Math.sin(TAU * lfo * t + lph);
      const tone = Math.sin(TAU * f * t + ph) + 0.28 * Math.sin(TAU * 2 * f * t + ph * 2) + 0.1 * Math.sin(TAU * 3 * f * t);
      dry[ch][i] += tone * breathe * 0.055 / (1 + k * 0.35);
    }
  }
});
for (const hz of [369.99, 440.0, 587.33]) {            // a major lift once the tower is lit
  const ph = rand() * TAU;
  for (let i = Math.round(towerOn * SR); i < N; i++) {
    const t = i / SR, v = Math.sin(TAU * hz * t + ph) * 0.022 * smooth((t - towerOn) / 1.6);
    dry[0][i] += v; dry[1][i] += v;
  }
}
{                                                       // evening air: soft filtered noise
  let a = 0, b = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    a += 0.02 * ((rand() * 2 - 1) - a); b += 0.02 * ((rand() * 2 - 1) - b);
    const v = 0.16 * (0.6 + 0.4 * Math.sin(TAU * 0.11 * t));
    dry[0][i] += a * v; dry[1][i] += b * v;
  }
}

for (const ev of soundEvents(S)) {
  const i0 = Math.round(ev.t * SR);
  if (ev.kind === 'lamp') {                             // a click, then a small glassy chime, higher for each lamp
    const hz = S.sound.lampNotesHz[ev.index % S.sound.lampNotesHz.length];
    for (let i = 0; i < SR * 1.6; i++) {
      const t = i / SR;
      const click = t < 0.02 ? (rand() * 2 - 1) * (1 - t / 0.02) * 0.2 : 0;
      const buzz = t > 0.07 && t < 0.28 ? Math.sin(TAU * 100 * t) * 0.02 : 0;          // the flicker
      const chime = (Math.sin(TAU * hz * t) * Math.exp(-t * 4.2) + 0.4 * Math.sin(TAU * hz * 2.76 * t) * Math.exp(-t * 7)) * 0.075 * clamp01(t / 0.004);
      put(dry, i0 + i, click + buzz + chime * 0.6, ev.pan);
      put(wet, i0 + i, chime, ev.pan);
    }
  } else if (ev.kind === 'whoosh') {                    // air rushing past: noise through a filter that sweeps up and down
    let low = 0, band = 0;
    const len = 1.3, start = i0 - Math.round(0.75 * SR);
    for (let i = 0; i < SR * len; i++) {
      const u = i / (SR * len), env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 2.2);
      const fc = 250 + 1500 * env, f = 2 * Math.sin(Math.PI * fc / SR);
      low += f * band; const high = (rand() * 2 - 1) - low - 0.55 * band; band += f * high;
      put(dry, start + i, band * env * 0.2, ev.pan * u);
      put(wet, start + i, band * env * 0.07, 0);
    }
  } else if (ev.kind === 'bell') {                      // a bell (partials that are not whole multiples) and a low swell
    const hz = S.sound.bellHz, parts = [[0.5, 0.5, 1.0], [1, 1, 1.4], [2.0, 0.55, 2.0], [2.76, 0.4, 2.6], [5.4, 0.2, 3.8], [8.93, 0.1, 5]];
    for (let i = 0; i < N - i0; i++) {
      const t = i / SR;
      let v = 0;
      for (const [ratio, amp, decay] of parts) v += Math.sin(TAU * hz * ratio * t) * amp * Math.exp(-t * decay);
      v *= 0.085 * clamp01(t / 0.006);
      const swell = Math.sin(TAU * 55 * t) * 0.2 * smooth(t / 0.5) * Math.exp(-t * 0.9) + Math.sin(TAU * 36.71 * t) * 0.12 * smooth(t / 0.8) * Math.exp(-t * 0.7);
      put(dry, i0 + i, v * 0.7 + swell, 0);
      put(wet, i0 + i, v, 0);
    }
  }
}

// A small room echo for the chimes and the bell (four delay loops and two smoothing steps per ear).
function echo(x, shift) {
  const out = new Float32Array(N);
  for (const [ms, fb] of [[29.7, 0.80], [37.1, 0.78], [41.1, 0.76], [43.7, 0.74]]) {
    const d = Math.round((ms + shift) * SR / 1000), buf = new Float32Array(d);
    let lp = 0;
    for (let i = 0; i < N; i++) { const y = buf[i % d]; lp += 0.35 * (y - lp); buf[i % d] = x[i] + lp * fb; out[i] += y * 0.25; }
  }
  for (const ms of [5.0, 1.7]) {
    const d = Math.round((ms + shift / 8) * SR / 1000), buf = new Float32Array(d);
    for (let i = 0; i < N; i++) { const b = buf[i % d], y = -0.5 * out[i] + b; buf[i % d] = out[i] + 0.5 * y; out[i] = y; }
  }
  return out;
}
const wetL = echo(wet[0], 0), wetR = echo(wet[1], 2.3);

// Mix, fade in and out, bring the loudest point to -3 dB, write 16-bit stereo.
const mix = [new Float32Array(N), new Float32Array(N)];
let peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR, fade = smooth(t / 1.2) * smooth((S.duration - t) / 0.6);
  mix[0][i] = (dry[0][i] + wetL[i] * 0.9) * fade; mix[1][i] = (dry[1][i] + wetR[i] * 0.9) * fade;
  peak = Math.max(peak, Math.abs(mix[0][i]), Math.abs(mix[1][i]));
}
const gain = 0.708 / peak, data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(Math.round(mix[0][i] * gain * 32767), i * 4);
  data.writeInt16LE(Math.round(mix[1][i] * gain * 32767), i * 4 + 2);
}
const head = Buffer.alloc(44);
head.write('RIFF', 0); head.writeUInt32LE(36 + data.length, 4); head.write('WAVEfmt ', 8); head.writeUInt32LE(16, 16);
head.writeUInt16LE(1, 20); head.writeUInt16LE(2, 22); head.writeUInt32LE(SR, 24); head.writeUInt32LE(SR * 4, 28);
head.writeUInt16LE(4, 32); head.writeUInt16LE(16, 34); head.write('data', 36); head.writeUInt32LE(data.length, 40);
fs.mkdirSync(new URL('./hf/assets/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('./hf/assets/soundtrack.wav', import.meta.url), Buffer.concat([head, data]));
console.log('hf/assets/soundtrack.wav: ' + S.duration + ' s, events at ' + soundEvents(S).map((e) => `${e.t} s ${e.kind}`).join(', '));
