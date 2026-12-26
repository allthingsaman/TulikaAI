// The "map kit" of the engine test: one markup and one list of moves, used by both engines.
// A move: {sel, prop, from, to, at, dur, ease}. prop is opacity | x | y | scale | scaleX | viewBox | dash.

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function routeLength(map) {
  const pts = map.route.slice(1).split(' L').map(p => p.split(' ').map(Number));
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return Math.ceil(L) + 2;
}

export function markup(map, scene) {
  const L = routeLength(map);
  const cities = map.cities.map((c, i) => `<g id="c-${i}" class="city"><circle cx="${c.x}" cy="${c.y}" r="10"/>` +
    `<text class="chi" x="${c.x + 16}" y="${c.y - 2}">${esc(c.hi)}</text><text class="cen" x="${c.x + 17}" y="${c.y + 20}">${esc(c.en)}</text></g>`).join('');
  const lab = (id, hi, en) => `<g id="${id}" class="clabel"><text class="lhi" x="${map.iranLabel.x}" y="${map.iranLabel.y}" text-anchor="middle">${esc(hi)}</text>` +
    `<text class="len" x="${map.iranLabel.x}" y="${map.iranLabel.y + 42}" text-anchor="middle">${esc(en.toUpperCase())}</text></g>`;
  const n = scene.milestones.length;
  const years = scene.milestones.map((m, i) => `<div id="yb-${i}" class="yearbox"><div class="year">${esc(m.year)}</div>` +
    `<div class="ehi">${esc(m.hi)}</div><div class="een">${esc(m.en)}</div></div>`).join('');
  const ticks = scene.milestones.map((m, i) => `<div id="tk-${i}" class="tick" style="left:${(100 * i / (n - 1)).toFixed(3)}%">` +
    `<div class="dot"></div><div class="ty">${esc(m.year)}</div><div class="tn">${esc(m.hi)}</div></div>`).join('');
  return `<div class="stage">
<svg id="map" class="map" viewBox="${map.cam.wide.join(' ')}" preserveAspectRatio="xMidYMid slice">
<g id="m-land"><path class="land" d="${map.countries.join('')}"/></g>
<path id="m-iran" class="iran" d="${map.iran}"/>
<path id="route" class="route" d="${map.route}" stroke-dasharray="${L}" stroke-dashoffset="${L}"/>
${cities}${lab('lab-old', scene.label.old_hi, scene.label.old_en)}${lab('lab-new', scene.label.new_hi, scene.label.new_en)}
</svg>
<div id="title" class="title"><div id="t-hi" class="hi">${esc(scene.title.hi)}</div><div id="t-en" class="en">${esc(scene.title.en)}</div></div>
${years}
<div id="tl" class="tl"><div class="track"><div id="tl-fill" class="fill"></div></div>${ticks}</div>
<div id="quote" class="quote"><div class="qh">${esc(scene.quote.head)}</div><div class="qhi">${esc(scene.quote.hi)}</div><div class="qen">${esc(scene.quote.en)}</div></div>
<div id="black" class="black"></div>
</div>`;
}

export function moves(map, scene) {
  const M = [];
  const add = (sel, prop, from, to, at, dur, ease = 'power2.out') => M.push({ sel, prop, from, to, at, dur, ease });
  add('#t-hi', 'opacity', 0, 1, 0.3, 1); add('#t-hi', 'y', 40, 0, 0.3, 1);
  add('#t-en', 'opacity', 0, 1, 0.9, 1); add('#t-en', 'y', 24, 0, 0.9, 1);
  add('#title', 'opacity', 1, 0, 5, 1, 'power1.inOut');
  add('#m-land', 'opacity', 0, 1, 5.5, 2.5, 'power1.inOut');
  add('#m-iran', 'opacity', 0, 1, 8, 1.5, 'power1.inOut');
  add('#lab-old', 'opacity', 0, 1, 9, 1); add('#lab-old', 'scale', 0.8, 1, 9, 1, 'back.out(2)');
  add('#map', 'viewBox', map.cam.wide, map.cam.iran, 10, 6, 'power2.inOut');
  map.cities.forEach((c, i) => { add(`#c-${i}`, 'opacity', 0, 1, 16 + 2 * i, 0.5); add(`#c-${i}`, 'scale', 0, 1, 16 + 2 * i, 0.7, 'back.out(2)'); });
  const L = routeLength(map);
  add('#route', 'dash', L, 0, 26, 8, 'power1.inOut');
  add('#tl', 'opacity', 0, 1, 34, 1); add('#tl', 'y', 60, 0, 34, 1);
  const ms = scene.milestones;
  add('#tl-fill', 'scaleX', 0, 1, ms[0].t, ms[ms.length - 1].t - ms[0].t, 'none');
  ms.forEach((m, i) => {
    add(`#yb-${i}`, 'opacity', 0, 1, m.t, 0.6); add(`#yb-${i}`, 'y', 30, 0, m.t, 0.6);
    if (i < ms.length - 1) add(`#yb-${i}`, 'opacity', 1, 0, ms[i + 1].t - 0.35, 0.3, 'power1.inOut');
    add(`#tk-${i}`, 'opacity', 0.35, 1, m.t, 0.4);
  });
  const swap = ms[ms.length - 1].t;
  add('#lab-old', 'opacity', 1, 0, swap, 1.2, 'power1.inOut');
  add('#lab-new', 'opacity', 0, 1, swap + 0.4, 1.2); add('#lab-new', 'scale', 0.8, 1, swap + 0.4, 1.2, 'back.out(2)');
  add('#quote', 'opacity', 0, 1, 50, 0.8); add('#quote', 'x', 80, 0, 50, 0.8);
  add('#black', 'opacity', 0, 1, scene.duration - 2, 2, 'power1.inOut');
  return M;
}

// The same eases GSAP uses, for engines without GSAP.
export const EASE = {
  'none': p => p,
  'power1.out': p => 1 - (1 - p) ** 2,
  'power1.inOut': p => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2),
  'power2.out': p => 1 - (1 - p) ** 3,
  'power2.inOut': p => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2),
  'back.out(2)': p => { const s = 2, q = p - 1; return q * q * ((s + 1) * q + s) + 1; },
};

// Value of every (sel, prop) at time t: before its first move, that move's "from".
export function valuesAt(M, t) {
  const out = {};
  const groups = {};
  for (const m of M) (groups[m.sel + '|' + m.prop] ||= []).push(m);
  for (const k in groups) {
    const g = groups[k].sort((a, b) => a.at - b.at);
    let v = g[0].from;
    for (const m of g) {
      if (t < m.at) break;
      const p = m.dur > 0 ? Math.min(1, (t - m.at) / m.dur) : 1;
      const e = EASE[m.ease](p);
      v = Array.isArray(m.from) ? m.from.map((a, i) => a + (m.to[i] - a) * e) : m.from + (m.to - m.from) * e;
    }
    const [sel, prop] = k.split('|');
    (out[sel] ||= {})[prop] = v;
  }
  return out;
}
