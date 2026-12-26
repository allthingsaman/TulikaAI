// Builds map-data.json once: country outlines, Iran, cities and a route, projected to 1920x1080.
// Natural Earth data (public domain) via world-atlas. The view stops west of 68°E (no Kashmir in frame).
import { readFileSync, writeFileSync } from 'node:fs';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));
const countries = feature(topo, topo.objects.countries).features;
const W = 1920, H = 1080;
const box = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[17, 24], [17, 40], [66, 40], [66, 24], [17, 24]]] } };
const proj = geoMercator().fitExtent([[0, 0], [W, H]], box).clipExtent([[-40, -40], [W + 40, H + 40]]);
const west = proj.invert([0, H / 2])[0], east = proj.invert([W, H / 2])[0];
if (east > 68.5) throw new Error('view reaches ' + east.toFixed(1) + '°E');
const path = geoPath(proj).digits(1);
const out = { W, H, view: { west: +west.toFixed(2), east: +east.toFixed(2) }, countries: [], iran: null };
for (const f of countries) {
  const d = path(f);
  if (!d) continue;
  if (f.properties.name === 'Iran') out.iran = d; else out.countries.push(d);
}
const cities = [
  ['persepolis', 'पर्सेपोलिस', 'Persepolis', 52.891, 29.935],
  ['isfahan', 'इस्फ़हान', 'Isfahan', 51.668, 32.654],
  ['tehran', 'तेहरान', 'Tehran', 51.389, 35.689],
  ['tabriz', 'तबरेज़', 'Tabriz', 46.292, 38.080],
  ['mashhad', 'मशहद', 'Mashhad', 59.606, 36.297],
];
out.cities = cities.map(([id, hi, en, lon, lat]) => { const [x, y] = proj([lon, lat]); return { id, hi, en, x: +x.toFixed(1), y: +y.toFixed(1) }; });
const route = ['persepolis', 'isfahan', 'tehran', 'tabriz'].map(id => out.cities.find(c => c.id === id));
out.route = 'M' + route.map(c => c.x + ' ' + c.y).join(' L');
const [ix, iy] = proj([57.2, 32.6]); out.iranLabel = { x: +ix.toFixed(1), y: +iy.toFixed(1) };
// camera: wide view, then a push in on Iran (viewBox x y w h)
const [x0, y0] = proj([42, 41.6]), [x1, y1] = proj([64, 23.6]);
const h = (y1 - y0), w = h * W / H;
const cx = Math.min(Math.max(x0 + (x1 - x0) / 2 - w / 2, 0), W - w);
out.cam = { wide: [0, 0, W, H], iran: [+cx.toFixed(1), +y0.toFixed(1), +w.toFixed(1), +h.toFixed(1)] };
writeFileSync('map-data.json', JSON.stringify(out));
console.log('ok', out.countries.length, 'countries; view', out.view, 'cam', out.cam.iran, (JSON.stringify(out).length / 1024).toFixed(0) + ' KB');
