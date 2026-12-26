// Pure maths shared by the picture (browser) and the sound (Node): the same scene.json drives both,
// so a sound always lands on the frame it belongs to. Nothing here depends on the clock or on chance.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const smooth = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
const EASES = {
  linear: (u) => u,
  inOutSine: (u) => 0.5 - 0.5 * Math.cos(Math.PI * u),
  inOutCubic: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
};

// A smooth curve through the path's points (Catmull-Rom); u runs 0..1 over the whole path.
function catmull(points, u) {
  const n = points.length - 1;
  const s = clamp01(u) * n;
  const i = Math.min(n - 1, Math.floor(s));
  const f = s - i;
  const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(n, i + 2)];
  return [0, 1, 2].map((k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * f
    + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f * f + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f * f * f));
}

function keyed(keys, t, field) {
  if (t <= keys[0].t) return keys[0][field];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i].t) return lerp(keys[i - 1][field], keys[i][field], smooth((t - keys[i - 1].t) / (keys[i].t - keys[i - 1].t)));
  }
  return keys[keys.length - 1][field];
}

// Where the camera is, what it looks at, its lens and its focus distance at second t.
export function cameraAt(scene, t) {
  const c = scene.camera;
  const u = (EASES[c.ease] || EASES.inOutSine)(clamp01(t / scene.duration));
  return {
    position: catmull(c.path, u),
    lookAt: [0, 1, 2].map((k) => lerp(c.lookFrom[k], c.lookTo[k], u)),
    fov: lerp(c.fov[0], c.fov[1], u),
    focus: keyed(c.focus, t, 'metres'),
  };
}

// The second at which the camera passes a point on the street (its z), found by walking the path.
export function passTime(scene, z) {
  for (let t = 0; t <= scene.duration; t += 1 / 240) {
    if (cameraAt(scene, t).position[2] <= z) return Math.round(t * 1000) / 1000;
  }
  return null;
}

// A lamp starting: two short flickers, then it settles (0..1).
export function lampLevel(t, on) {
  const d = t - on;
  if (d < 0) return 0;
  if (d < 0.07) return 0.9;
  if (d < 0.15) return 0.08;
  if (d < 0.21) return 0.7;
  if (d < 0.28) return 0.15;
  return 0.15 + 0.85 * smooth((d - 0.28) / 0.5);
}

// Everything that makes a sound, in seconds: the lamps, the pass, the tower.
export function soundEvents(scene) {
  const ev = scene.street.lamps.map((l, i) => ({ t: l.on, kind: 'lamp', index: i, pan: l.x < 0 ? -0.5 : 0.5 }));
  const lamp = scene.street.lamps[scene.sound.whooshAtLamp];
  const pass = passTime(scene, lamp.z);
  if (pass !== null) ev.push({ t: pass, kind: 'whoosh', pan: lamp.x < 0 ? -0.7 : 0.7 });
  ev.push({ t: scene.street.tower.on, kind: 'bell', pan: 0 });
  return ev.sort((a, b) => a.t - b.t);
}
