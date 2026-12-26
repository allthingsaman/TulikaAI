// Writes hf/index.html: the shared markup and moves as a HyperFrames composition (GSAP timeline).
import { readFileSync, writeFileSync } from 'node:fs';
import { markup, moves } from './kit.mjs';
const map = JSON.parse(readFileSync(new URL('./map-data.json', import.meta.url)));
const scene = JSON.parse(readFileSync(new URL('./scene.json', import.meta.url)));
const css = readFileSync(new URL('./scene.css', import.meta.url), 'utf8');
const M = moves(map, scene);
const html = `<!doctype html>
<html lang="hi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1920, height=1080" />
<script src="assets/gsap.min.js"></script>
<style>
@font-face { font-family: 'Noto Sans Devanagari'; src: url('assets/fonts/NotoSansDevanagari.ttf'); font-weight: 100 900; }
@font-face { font-family: 'Poppins'; src: url('assets/fonts/Poppins-ExtraBold.ttf'); font-weight: 800; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #000; }
#root { position: relative; width: 1920px; height: 1080px; }
${css}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${scene.duration}" data-width="1920" data-height="1080">
${markup(map, scene)}
</div>
<script>
const M = ${JSON.stringify(M)};
const tl = gsap.timeline({ paused: true });
const seen = new Set();
const vars = (m, v) => {
  if (m.prop === 'viewBox') return { attr: { viewBox: v.join(' ') } };
  if (m.prop === 'dash') return { strokeDashoffset: v };
  const o = { [m.prop]: v };
  if (m.prop === 'scale' || m.prop === 'scaleX') o.transformOrigin = m.prop === 'scaleX' ? '0% 50%' : '50% 50%';
  return o;
};
for (const m of M) {
  const key = m.sel + '|' + m.prop;
  const first = !seen.has(key); seen.add(key);
  tl.fromTo(m.sel, vars(m, m.from), Object.assign(vars(m, m.to), { duration: m.dur, ease: m.ease, immediateRender: first }), m.at);
}
tl.set({}, {}, ${scene.duration});
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body>
</html>
`;
writeFileSync(new URL('../hf/index.html', import.meta.url), html);
console.log('hf/index.html', (html.length / 1024).toFixed(0) + ' KB,', M.length, 'moves');
