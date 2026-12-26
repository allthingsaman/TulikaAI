// One 10-second 3D shot, drawn by code: a street at dusk. Every frame is a pure function of the time t (seconds),
// so the engine may ask for frames in any order and gets the same picture every run.
//
// Modes (the page's "mode" variable): beauty (bloom + depth of field), plain (the same scene, both off),
// depth (a grey depth pass, near = white), edges (a white outline pass on black).

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { BokehShader } from 'three/addons/shaders/BokehShader.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import S from '../scene.json';
import { mulberry32, cameraAt, lampLevel, smooth, lerp } from './shared.js';

// ---------------------------------------------------------------- the page's choices

const fromEngine = (window.__hyperframes && window.__hyperframes.getVariables && window.__hyperframes.getVariables()) || {};
const fromLink = Object.fromEntries(new URLSearchParams(location.search));
const V = { mode: 'beauty', info: '0', power: 'high-performance', ...fromEngine, ...fromLink };
const W = S.width, H = S.height;
const canvas = document.getElementById('shot');

// ---------------------------------------------------------------- the renderer

const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: V.power });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = S.look.exposure;

// Which graphics chip is drawing: kept on the page so a measurement can read it.
const gl = renderer.getContext();
const dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.__gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
console.log('[3d-test] WebGL renderer: ' + window.__gpu);
if (String(V.info) === '1') {
  const tag = document.getElementById('info');
  tag.textContent = window.__gpu + '  |  mode ' + V.mode;
  tag.style.display = 'block';
}

// ---------------------------------------------------------------- helpers

const rand = mulberry32(S.seed);
const pick = (list) => list[Math.floor(rand() * list.length)];
const between = (a, b) => lerp(a, b, rand());
const TOWER_Z = S.street.tower.z;

function hash2(ix, iz) {
  let h = (Math.imul(ix, 374761393) ^ Math.imul(iz, 668265263) ^ S.seed) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function noise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z), fx = smooth(x - ix), fz = smooth(z - iz);
  return lerp(lerp(hash2(ix, iz), hash2(ix + 1, iz), fx), lerp(hash2(ix, iz + 1), hash2(ix + 1, iz + 1), fx), fz);
}
// The land: flat along the street, rolling further out, a mound under the tower.
function groundY(x, z) {
  const away = smooth((Math.abs(x) - 11) / 32);
  const dz = z - TOWER_Z;
  return away * (noise(x / 24, z / 24) * 8 + noise(x / 7, z / 7) * 1.6 - 1.2) + 5.5 * Math.exp(-(x * x + dz * dz) / (2 * 9 * 9));
}
const solid = (color, more = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, flatShading: true, ...more });
function add(parent, geo, mat, x, y, z, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow; m.receiveShadow = shadow;
  parent.add(m);
  return m;
}

// ---------------------------------------------------------------- the scene

const scene = new THREE.Scene();
const FOG = new THREE.Color(0x3b2f58);
scene.fog = new THREE.FogExp2(FOG, S.look.fog);
const camera = new THREE.PerspectiveCamera(S.camera.fov[0], W / H, 0.3, 700);
const extras = [];          // sky, stars, moon, fireflies: left out of the depth and outline passes
const animated = [];        // functions (t) that move or light something

// Sky: a dusk gradient with the last glow behind the tower.
{
  const sky = new THREE.Mesh(new THREE.SphereGeometry(450, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir); float h = max(d.y, 0.0);
        vec3 col = mix(vec3(0.95, 0.36, 0.14), vec3(0.42, 0.17, 0.36), smoothstep(0.02, 0.26, h));
        col = mix(col, vec3(0.045, 0.06, 0.17), smoothstep(0.14, 0.6, h));
        float toward = pow(max(dot(normalize(d.xz + 1e-5), vec2(0.0, -1.0)), 0.0), 5.0);
        col += vec3(1.25, 0.5, 0.16) * toward * exp(-h * 5.0);
        col *= mix(0.55, 1.0, toward * 0.6 + 0.4);
        gl_FragColor = vec4(col, 1.0);
      }`,
  }));
  scene.add(sky); extras.push(sky);

  const moon = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 12), new THREE.MeshBasicMaterial({ fog: false }));
  moon.material.color.setRGB(1.9, 1.85, 1.7);
  moon.position.set(-78, 92, -300);
  scene.add(moon); extras.push(moon);

  const stars = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshBasicMaterial({ fog: false }), 520);
  stars.material.color.setRGB(1.5, 1.5, 1.8);
  const m = new THREE.Matrix4();
  for (let i = 0; i < stars.count; i++) {
    const az = between(0, Math.PI * 2), el = Math.asin(between(0.2, 1));
    const s = between(0.35, 1.0) * (el < 0.45 ? 0.6 : 1);
    m.makeScale(s, s, s).setPosition(Math.cos(el) * Math.sin(az) * 430, Math.sin(el) * 430, Math.cos(el) * Math.cos(az) * 430);
    stars.setMatrixAt(i, m);
  }
  scene.add(stars); extras.push(stars);
}

// Light: a cool sky, the warm afterglow from behind the tower (it throws the long shadows), a faint cool fill.
{
  scene.add(new THREE.HemisphereLight(0x7482c8, 0x2a1d18, S.look.lights.sky));
  const glow = new THREE.DirectionalLight(0xff8a52, S.look.lights.afterglow);
  glow.position.set(-26, 24, -150);
  glow.target.position.set(0, 0, -20);
  glow.castShadow = true;
  glow.shadow.mapSize.set(2048, 2048);
  Object.assign(glow.shadow.camera, { left: -55, right: 55, top: 60, bottom: -60, near: 1, far: 320 });
  glow.shadow.bias = -0.0006; glow.shadow.normalBias = 0.06;
  scene.add(glow, glow.target);
  const fill = new THREE.DirectionalLight(0x5868b0, 0.28);
  fill.position.set(12, 30, 40);
  scene.add(fill);
}

// Land and street.
{
  const g = new THREE.PlaneGeometry(520, 520, 130, 130).rotateX(-Math.PI / 2);
  const p = g.attributes.position, colors = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i) - 60;
    p.setXYZ(i, x, groundY(x, z), z);
    c.setHex(0x26392f).lerp(new THREE.Color(0x3a3b2c), noise(x / 9 + 40, z / 9)).multiplyScalar(0.8 + 0.4 * hash2(i, 7));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  add(scene, g, solid(0xffffff, { vertexColors: true }), 0, 0, 0);

  const s = new THREE.PlaneGeometry(4.8, 96, 2, 64).rotateX(-Math.PI / 2);
  const sp = s.attributes.position;
  for (let i = 0; i < sp.count; i++) sp.setY(i, groundY(0, sp.getZ(i) - 20) + 0.05);
  s.computeVertexNormals();
  add(scene, s, solid(0x4a4452, { roughness: 0.42 }), 0, 0, -20);
}

// Far mountains: layered silhouettes that the fog pushes back.
for (let i = 0; i < 18; i++) {
  const az = lerp(-2.0, 2.0, i / 17) + between(-0.08, 0.08), dist = between(150, 250), r = between(38, 75), h = between(34, 82);
  const mat = solid(new THREE.Color(0x2b3050).multiplyScalar(between(0.7, 1.1)));
  add(scene, new THREE.ConeGeometry(r, h, 5 + Math.floor(rand() * 3), 1), mat, Math.sin(az) * dist, h / 2 - 4, TOWER_Z - Math.cos(az) * dist, false)
    .rotation.y = between(0, 3);
}

// Houses on both sides: a box, a gabled roof, windows that come on one house at a time.
function prism(a, rh, b) {
  const tri = new THREE.Shape([new THREE.Vector2(-a / 2, 0), new THREE.Vector2(a / 2, 0), new THREE.Vector2(0, rh)]);
  return new THREE.ExtrudeGeometry(tri, { depth: b, bevelEnabled: false }).translate(0, 0, -b / 2);
}
const WALLS = [0xb9a58d, 0x9d9087, 0xa9968b, 0x8e9ba4, 0xb19b7b, 0x9b8579, 0xc0ad9a];
const ROOFS = [0x6a3a34, 0x4a4e63, 0x5c4238, 0x3f4a55, 0x7a4a3a];
const glass = new THREE.PlaneGeometry(0.95, 1.25);
const darkGlass = new THREE.MeshStandardMaterial({ color: 0x0c1018, roughness: 0.25 });
const H_CFG = S.street.houses;
for (const side of [-1, 1]) {
  for (let i = 0; i < H_CFG.perSide; i++) {
    const w = between(5, 7), d = between(5.6, 7.4), h = between(3.6, 6.6);
    const x = side * (5.6 + between(0, 1.5) + w / 2), z = H_CFG.firstZ - i * H_CFG.step + between(-1, 1) + (side > 0 ? -3.5 : 0);
    const y = groundY(x, z) - 0.2;
    const house = new THREE.Group();
    house.position.set(x, y, z);
    scene.add(house);
    add(house, new THREE.BoxGeometry(w, h, d), solid(pick(WALLS)), 0, h / 2, 0);
    const alongZ = rand() < 0.5, rh = between(1.8, 3.0);
    const roof = add(house, alongZ ? prism(w + 0.7, rh, d + 0.7) : prism(d + 0.7, rh, w + 0.7), solid(pick(ROOFS)), 0, h, 0);
    if (!alongZ) roof.rotation.y = Math.PI / 2;
    add(house, new THREE.BoxGeometry(0.6, 1.7, 0.6), solid(0x4a3d3a), between(-1.5, 1.5), h + rh * 0.75, between(-1.5, 1.5));

    const on = between(H_CFG.windowsOn[0], H_CFG.windowsOn[1]), phase = between(0, 6);
    const lit = new THREE.MeshStandardMaterial({ color: 0x120e0a, emissive: pick([0xffb45e, 0xffa648, 0xffc27a]), emissiveIntensity: 0, roughness: 0.3 });
    animated.push((t) => { lit.emissiveIntensity = S.look.lights.window * smooth((t - on) / 0.7) * (0.94 + 0.06 * Math.sin(t * 5 + phase)); });
    const floors = h > 5.2 ? 2 : 1;
    for (let f = 0; f < floors; f++) {
      const wy = floors === 2 ? 1.7 + f * 2.5 : h * 0.5;
      for (let k = -1; k <= 1; k++) {         // the wall that faces the street
        const win = add(house, glass, rand() < 0.22 ? darkGlass : lit, -side * (w / 2 + 0.03), wy, k * (d / 3.4), false);
        win.rotation.y = -side * Math.PI / 2;
      }
      for (const k of [-1, 1]) add(house, glass, rand() < 0.3 ? darkGlass : lit, k * (w / 4), wy, d / 2 + 0.03, false);   // the wall that faces the camera
    }
  }
}

// Street lamps: each starts with two flickers at its own second.
{
  const pole = new THREE.CylinderGeometry(0.06, 0.1, 4.2, 6), arm = new THREE.BoxGeometry(0.9, 0.07, 0.07);
  const cap = new THREE.ConeGeometry(0.3, 0.22, 6), bulb = new THREE.SphereGeometry(0.17, 12, 8), iron = solid(0x1c1d24, { roughness: 0.6 });
  for (const l of S.street.lamps) {
    const s = Math.sign(l.x), y = groundY(l.x, l.z), bx = l.x - s * 0.85;
    add(scene, pole, iron, l.x, y + 2.1, l.z);
    add(scene, arm, iron, l.x - s * 0.42, y + 4.15, l.z);
    add(scene, cap, iron, bx, y + 4.1, l.z);
    const mat = new THREE.MeshBasicMaterial();
    const glowBall = add(scene, bulb, mat, bx, y + 3.88, l.z, false);
    const light = new THREE.PointLight(0xffbe78, 0, 30, 2);
    light.position.copy(glowBall.position);
    scene.add(light);
    animated.push((t) => {
      const v = lampLevel(t, l.on);
      mat.color.setRGB(0.05 + 5.5 * v, 0.045 + 3.7 * v, 0.04 + 1.7 * v);
      light.intensity = S.look.lights.lamp * v;
    });
  }
}

// The tower at the end of the street: its round window is the last light to come on.
{
  const y = groundY(0, TOWER_Z) - 0.4, tower = new THREE.Group();
  tower.position.set(0, y, TOWER_Z);
  scene.add(tower);
  add(tower, new THREE.BoxGeometry(5.4, 15, 5.4), solid(0x8d8480), 0, 7.5, 0);
  add(tower, new THREE.BoxGeometry(6.2, 0.5, 6.2), solid(0x6f6763), 0, 15.2, 0);
  add(tower, new THREE.ConeGeometry(4.6, 7, 4, 1), solid(0x4a4e63), 0, 18.9, 0).rotation.y = Math.PI / 4;
  add(tower, new THREE.BoxGeometry(1.5, 2.6, 0.2), solid(0x2a2220), 0, 1.3, 2.72);
  const mat = new THREE.MeshBasicMaterial();
  add(tower, new THREE.CircleGeometry(1.3, 24), mat, 0, 11, 2.73, false);
  const light = new THREE.PointLight(0xffd6a0, 0, 90, 2);
  light.position.set(0, y + 10.5, TOWER_Z + 7);
  scene.add(light);
  animated.push((t) => {
    const v = smooth((t - S.street.tower.on) / 0.9);
    mat.color.setRGB(0.03 + 6 * v, 0.03 + 4.4 * v, 0.03 + 2.3 * v);
    light.intensity = S.look.lights.tower * v;
  });
}

// Trees (two cones each) and a fence close to the camera's start, for things passing in front.
{
  const n = 150, low = new THREE.InstancedMesh(new THREE.ConeGeometry(1.5, 3.4, 6), solid(0xffffff), n);
  const top = new THREE.InstancedMesh(new THREE.ConeGeometry(1.0, 2.6, 6), solid(0xffffff), n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const x = (rand() < 0.5 ? -1 : 1) * between(13.5, 85), z = between(28, -135), s = between(0.8, 1.9), y = groundY(x, z);
    q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, between(0, 6));
    low.setMatrixAt(i, m.compose(new THREE.Vector3(x, y + 1.9 * s, z), q, new THREE.Vector3(s, s, s)));
    top.setMatrixAt(i, m.compose(new THREE.Vector3(x, y + 3.7 * s, z), q, new THREE.Vector3(s, s, s)));
    c.setHex(0x1d3a2e).multiplyScalar(between(0.7, 1.25));
    low.setColorAt(i, c); top.setColorAt(i, c);
  }
  for (const t of [low, top]) { t.castShadow = true; t.receiveShadow = true; scene.add(t); }

  const wood = solid(0x3a2c24), post = new THREE.BoxGeometry(0.13, 1.05, 0.13), rail = new THREE.BoxGeometry(0.06, 0.09, 13.4);
  for (let z = 15.5; z >= 2.5; z -= 1.3) add(scene, post, wood, -3.95, 0.52, z);
  add(scene, rail, wood, -3.95, 0.9, 9); add(scene, rail, wood, -3.95, 0.5, 9);
}

// Fireflies: small lights that drift on fixed loops (their place is a function of t).
{
  const n = 60, flies = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 6, 4), new THREE.MeshBasicMaterial(), n);
  flies.material.color.setRGB(2.6, 2.3, 0.9);
  const base = Array.from({ length: n }, () => [between(-5.5, 5.5), between(0.4, 3.4), between(13, -34), between(0, 6), between(0, 6), between(0.5, 1.2)]);
  const m = new THREE.Matrix4();
  animated.push((t) => {
    base.forEach(([x, y, z, a, b, sp], i) => {
      const k = 0.55 + 0.45 * Math.sin(t * 2.3 * sp + a * 3);
      m.makeScale(k, k, k).setPosition(x + Math.sin(t * 0.6 * sp + a) * 0.6, y + Math.sin(t * 0.9 * sp + b) * 0.35, z + Math.cos(t * 0.5 * sp + b) * 0.6);
      flies.setMatrixAt(i, m);
    });
    flies.instanceMatrix.needsUpdate = true;
  });
  flies.frustumCulled = false;
  scene.add(flies); extras.push(flies);
}

// ---------------------------------------------------------------- the look (passes)

const target = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, target);
composer.addPass(new RenderPass(scene, camera));
let dof = null;
if (V.mode === 'beauty') {
  // The stock pass blurs by plain distance; a lens blurs near things more, so the one line is swapped for a lens's.
  BokehShader.fragmentShader = BokehShader.fragmentShader.replace('float factor = ( focus + viewZ );',
    'float dist = max( - viewZ, 0.05 ); float factor = ( dist - focus ) / ( dist * focus );');
  dof = new BokehPass(scene, camera, { focus: 10, aperture: S.look.dof.aperture, maxblur: S.look.dof.maxblur });
  composer.addPass(dof);
  const b = S.look.bloom;
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), b.strength, b.radius, b.threshold));
}
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uFrame: { value: 0 }, uVignette: { value: S.look.vignette }, uGrain: { value: S.look.grain } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uFrame, uVignette, uGrain; varying vec2 vUv;
    float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      vec2 d = (vUv - 0.5) * vec2(1.0, 0.72);
      c *= 1.0 - uVignette * smoothstep(0.22, 0.62, length(d));
      c += (hash(vUv * vec2(${W}.0, ${H}.0) + uFrame * 13.0) - 0.5) * uGrain;
      gl_FragColor = vec4(c, 1.0);
    }`,
});
composer.addPass(grade);

// The two "blueprint" passes: how far each pixel is (near = white), and where shapes end (white lines).
const NEAR_M = 2.5, FAR_M = 170;
const depthMat = new THREE.ShaderMaterial({
  uniforms: { uNear: { value: NEAR_M }, uFar: { value: FAR_M } },
  vertexShader: `varying float vDist;
    void main(){
      vec4 p = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      vec4 mv = modelViewMatrix * p; vDist = -mv.z; gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `uniform float uNear, uFar; varying float vDist;
    void main(){ float v = 1.0 - clamp(log(max(vDist, uNear) / uNear) / log(uFar / uNear), 0.0, 1.0); gl_FragColor = vec4(vec3(v), 1.0); }`,
});
const normalMat = new THREE.MeshNormalMaterial({ flatShading: true });
const passOpts = { type: THREE.HalfFloatType, samples: 4 };
const depthRT = new THREE.WebGLRenderTarget(W, H, passOpts), normalRT = new THREE.WebGLRenderTarget(W, H, passOpts);
const edgeQuad = new FullScreenQuad(new THREE.ShaderMaterial({
  uniforms: { tDepth: { value: depthRT.texture }, tNormal: { value: normalRT.texture }, uPx: { value: new THREE.Vector2(1 / W, 1 / H) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D tDepth, tNormal; uniform vec2 uPx; varying vec2 vUv;
    void main(){
      float d0 = texture2D(tDepth, vUv).r; vec3 n0 = texture2D(tNormal, vUv).rgb; float dd = 0.0, dn = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = (i == 0 ? vec2(1.0, 0.0) : i == 1 ? vec2(-1.0, 0.0) : i == 2 ? vec2(0.0, 1.0) : vec2(0.0, -1.0)) * uPx * 1.5;
        dd = max(dd, abs(texture2D(tDepth, vUv + o).r - d0)); dn = max(dn, length(texture2D(tNormal, vUv + o).rgb - n0));
      }
      float e = max(smoothstep(0.012, 0.03, dd), smoothstep(0.35, 0.7, dn) * step(0.02, d0));
      gl_FragColor = vec4(vec3(e), 1.0);
    }`,
}));

function drawPass(material, rt) {
  const fog = scene.fog, shadows = renderer.shadowMap.autoUpdate;
  extras.forEach((o) => { o.visible = false; });
  scene.fog = null; scene.overrideMaterial = material; renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(rt);
  renderer.setClearColor(0x000000, 1);
  renderer.clear();
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  scene.overrideMaterial = null; scene.fog = fog; renderer.shadowMap.autoUpdate = shadows;
  extras.forEach((o) => { o.visible = true; });
}

// ---------------------------------------------------------------- one frame

const look = new THREE.Vector3();
function renderAt(t) {
  const cam = cameraAt(S, t);
  camera.position.fromArray(cam.position);
  camera.fov = cam.fov;
  camera.updateProjectionMatrix();
  camera.lookAt(look.fromArray(cam.lookAt));
  for (const f of animated) f(t);
  if (V.mode === 'depth') return drawPass(depthMat, null);
  if (V.mode === 'edges') {
    drawPass(depthMat, depthRT);
    drawPass(normalMat, normalRT);
    return edgeQuad.render(renderer);
  }
  if (dof) dof.uniforms.focus.value = cam.focus;
  grade.uniforms.uFrame.value = Math.round(t * S.fps);
  composer.render();
}
window.__renderAt = renderAt;

// The engine waits for this promise, then asks for each frame with an "hf-seek" event.
const hf = window.__hf ?? (window.__hf = {});
(hf.buildReady ?? (hf.buildReady = {})).scene = (async () => {
  await renderer.compileAsync(scene, camera);
  renderAt(0);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));   // makes the chip finish its first, slowest frame here
})();
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
