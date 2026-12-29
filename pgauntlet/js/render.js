// pGAUNTLET: all drawing. Reads the game state, never changes it.
import * as T from 'three';
import { EffectComposer } from '../lib/three/postprocessing/EffectComposer.js';
import { RenderPass } from '../lib/three/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../lib/three/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../lib/three/postprocessing/OutputPass.js';
import { ShaderPass } from '../lib/three/postprocessing/ShaderPass.js';
import { mergeGeometries } from '../lib/three/utils/BufferGeometryUtils.js';
import { CELL, HEROES, FOES, wingOf, rngFrom } from './sim.js';

// One look per wing: floor tint, wall tint, glow, sky light, fog
const WINGS = [
   { floor: 0x8a8474, wall: 0x5a5648, glow: 0xffb04a, sky: 0xffc878, fog: 0x0a0806 },
   { floor: 0x8a6a52, wall: 0x6a4030, glow: 0xff6a22, sky: 0xffa060, fog: 0x0c0503 },
   { floor: 0x6a6278, wall: 0x3e3850, glow: 0x8a70ff, sky: 0x9aa0d8, fog: 0x06050c },
   { floor: 0x8a7a4a, wall: 0x5a4a28, glow: 0xffd24a, sky: 0xf0d080, fog: 0x0a0804 },
];
const FOE_GLOW = [0xb8e8ff, 0xc8a060, 0xff4a28, 0x8ad0ff, 0xff3355];
const WALL = 2.4; // wall height
const LOOT_GLOW = [0xffb04a, 0xffe08a, 0xffe14d, 0x4dffb0, 0x6ab0ff];
const V = new T.Vector3(), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), SC = new T.Vector3(), COL = new T.Color(), WHITE = new T.Color(1, 1, 1);
const lerp = (a, b, k) => a + (b - a) * k, TAU = Math.PI * 2;

// ---------- procedural stone: flagstones, normal map, glowing veins. Tiles seamlessly. ----------
function stone(size, cells, seed) {
   const R = rngFrom(seed), pts = (n, j) => Array.from({ length: n * n }, () => [.5 + (R() - .5) * j, .5 + (R() - .5) * j, R()]);
   const A = pts(cells, .75), B = pts(3, .95), G = [4, 8, 16, 32].map(n => ({ n, v: Array.from({ length: n * n }, R) }));
   const noise = (u, v) => {
      let s = 0, a = .5;
      for (const { n, v: g } of G) {
         const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y); let fx = x - i, fy = y - j; fx *= fx * (3 - 2 * fx); fy *= fy * (3 - 2 * fy);
         const w = (a, b) => g[(b % n) * n + a % n];
         s += a * lerp(lerp(w(i, j), w(i + 1, j), fx), lerp(w(i, j + 1), w(i + 1, j + 1), fx), fy); a *= .5;
      }
      return s;
   };
   const edge = (P, n, u, v) => {
      const x = u * n, y = v * n, cx = Math.floor(x), cy = Math.floor(y); let d1 = 9, d2 = 9, id = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
         const p = P[((cy + j + n) % n) * n + (cx + i + n) % n], d = Math.hypot(cx + i + p[0] - x, cy + j + p[1] - y);
         if (d < d1) { d2 = d1; d1 = d; id = p[2]; } else if (d < d2) d2 = d;
      }
      return [d2 - d1, id];
   };
   const H = new Float32Array(size * size), mk = () => { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'); return { c, x, d: x.createImageData(size, size) }; };
   const map = mk(), nor = mk(), rough = mk(), glow = mk();
   for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size, i = y * size + x, o = i * 4, n = noise(u, v), w = (n - .47) * .05;
      const [e, id] = edge(A, cells, (u + w + 1) % 1, (v - w + 1) % 1), e2 = edge(B, 3, (u - w * 1.6 + 1) % 1, (v + w * 1.6 + 1) % 1)[0];
      const slab = Math.min(1, e / .1), s = slab * slab * (3 - 2 * slab);
      H[i] = s * (.75 + id * .25) + n * .35;
      const c = (.3 + s * .42 + (id - .5) * .16) * (.62 + n * .75) * 255;
      map.d.data.set([c, c * (.97 + id * .04), c * (.95 + n * .08), 255], o);
      const ro = 255 * (.95 - s * .32 * (1 - n * .5)); rough.d.data.set([0, ro, 0, 255], o);
      const vein = Math.max(0, 1 - e2 / .035) * Math.max(0, Math.min(1, (noise((u + .37) % 1, (v + .61) % 1) - .43) * 9)); const g = vein * 255; glow.d.data.set([g, g, g, 255], o);
   }
   for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const h = (a, b) => H[((b + size) % size) * size + (a + size) % size], k = size / 512 * 5, dx = (h(x - 1, y) - h(x + 1, y)) * k, dy = (h(x, y - 1) - h(x, y + 1)) * k, l = Math.hypot(dx, dy, 1);
      nor.d.data.set([(dx / l * .5 + .5) * 255, (-dy / l * .5 + .5) * 255, (1 / l * .5 + .5) * 255, 255], (y * size + x) * 4);
   }
   const tex = (m, srgb) => { m.x.putImageData(m.d, 0, 0); const t = new T.CanvasTexture(m.c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
   return { map: tex(map, true), normalMap: tex(nor), roughnessMap: tex(rough), emissiveMap: tex(glow) };
}

// ---------- small model helpers ----------
// Every part becomes one merged mesh with colour and glow stored per vertex, so a whole monster is one draw call.
function part(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = 1, g = 0 } = {}) {
   geo = geo.index ? geo.toNonIndexed() : geo.clone();
   for (const k of Object.keys(geo.attributes)) if (!['position', 'normal'].includes(k)) geo.deleteAttribute(k);
   geo.applyMatrix4(M.compose(V.set(...p), Q.setFromEuler(E.set(...r)), Array.isArray(s) ? SC.set(...s) : SC.setScalar(s)));
   // A missing normal turns into an invalid pixel on the graphics card, so point any bad one up
   const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) if (!(Math.hypot(N.getX(i), N.getY(i), N.getZ(i)) > .01)) N.setXYZ(i, 0, 1, 0);
   const n = geo.attributes.position.count, c = new T.Color(color), col = new Float32Array(n * 3), gl = new Float32Array(n).fill(g);
   for (let i = 0; i < n; i++) c.toArray(col, i * 3);
   geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.setAttribute('aGlow', new T.BufferAttribute(gl, 1));
   return geo;
}
const lathe = (pts, n = 14) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n);
const box = (x, y, z) => new T.BoxGeometry(x, y, z), ball = (r, d = 1) => new T.IcosahedronGeometry(r, d), cyl = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n), cone = (r, h, n = 6) => new T.ConeGeometry(r, h, n), torus = (r, t, a = TAU, n = 20) => new T.TorusGeometry(r, t, 6, n, a);
function plate(pts, d = .05) { const s = new T.Shape(pts.map(p => new T.Vector2(...p))); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; }
function glowMat(opts = {}) {
   const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .15, ...opts });
   m.onBeforeCompile = s => {
      s.vertexShader = 'attribute float aGlow; varying float vGlow;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow;');
      s.fragmentShader = 'varying float vGlow;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * vGlow; float rim = pow(clamp(1. - abs(dot(normalize(vNormal + 1e-5), normalize(vViewPosition))), 0., 1.), 3.); totalEmissiveRadiance += vColor.rgb * rim * .55;');
   };
   return m;
}

const BONE = 0xd9ccb0, IRON = 0x39434a, DARK = 0x1a2024;
// Heroes face +z. Returns { group, tick(h, t, dt) }.
function heroModel(slot, mat) {
   const g = new T.Group(), body = new T.Group(), c = HEROES[slot].color, add = (geos, to = body) => { const m = new T.Mesh(mergeGeometries(geos), mat); m.castShadow = true; to.add(m); return m; };
   g.add(body); const legs = [], foot = (x, col, w = .2) => { const p = new T.Group(); p.position.set(x, .55, 0); add([part(cyl(w * .75, w, .5), col, { p: [0, -.25, 0] }), part(box(w * 2, .16, w * 2.9), DARK, { p: [0, -.47, .1] })], p); g.add(p); legs.push(p); };
   const arm = new T.Group(); body.add(arm); const spin = new T.Group(); body.add(spin);
   if (slot === 0) {
      // Warrior: plated knight, crimson cape, heavy battle axe
      foot(-.34, 0x3a3e46, .23); foot(.34, 0x3a3e46, .23);
      add([part(lathe([[0, .42], [.58, .48], [.74, .92], [.7, 1.32], [.5, 1.62], [.18, 1.74], [0, 1.75]]), 0x5a616a, { s: [1, 1, .86] }), part(box(.52, .58, .14), 0x8a3030, { p: [0, 1.16, .4] }), part(torus(.6, .055), 0xc9a24a, { p: [0, .8, 0], r: [Math.PI / 2, 0, 0], g: .45 }), part(ball(.36), 0x6a727c, { p: [-.76, 1.46, 0], s: [1.2, .75, 1] }), part(ball(.36), 0x6a727c, { p: [.76, 1.46, 0], s: [1.2, .75, 1] }), part(lathe([[.3, 0], [.34, .16], [.3, .42], [.16, .56], [0, .58]], 10), 0x6e7680, { p: [0, 1.64, .04] }), part(box(.3, .06, .08), c, { p: [0, 1.84, .32], g: 4 }), part(cone(.1, .55, 5), 0xd42828, { p: [0, 2.32, -.04] }), part(plate([[-.42, 0], [.42, 0], [.52, -1.25], [-.52, -1.25]]), 0xa01818, { p: [0, 1.52, -.4], r: [.32, 0, 0] }), part(cyl(.16, .18, .7), 0x4a5058, { p: [-.88, 1.08, .18], r: [-.55, 0, 0] })]);
      arm.position.set(.82, 1.18, 0);
      add([part(cyl(.15, .18, .7), 0x6a7078, { p: [.06, -.08, .2], r: [-.65, 0, 0] }), part(cyl(.055, .055, 2.15), 0x5a3a22, { p: [.08, .05, .95], r: [Math.PI / 2, 0, 0] }), part(plate([[-.08, -.55], [.08, -.55], [.12, .55], [-.12, .55], [-.42, .72], [-.55, .35], [-.42, 0], [-.55, -.35], [-.42, -.72]]), 0xc8d0d8, { p: [.08, 0, 2.05], r: [0, Math.PI / 2, 0], g: .18 }), part(box(.08, .22, .22), c, { p: [.08, 0, 2.05], g: 2.4 })], arm);
   } else if (slot === 1) {
      // Elf: slim hunter, pointed ears, hood, longbow and quiver
      foot(-.17, 0x2a4a28, .13); foot(.17, 0x2a4a28, .13);
      add([part(lathe([[0, .42], [.32, .4], [.24, .95], [.32, 1.28], [.12, 1.48], [0, 1.48]], 8), 0x2f6a38), part(ball(.25), 0xe8d4b0, { p: [0, 1.66, 0] }), part(cone(.12, .38, 5), 0xe8d4b0, { p: [-.28, 1.7, -.02], r: [0, 0, 1.15] }), part(cone(.12, .38, 5), 0xe8d4b0, { p: [.28, 1.7, -.02], r: [0, 0, -1.15] }), part(cone(.34, .7, 6), 0x245830, { p: [0, 1.92, -.1], r: [-.35, 0, 0] }), part(box(.28, .05, .06), c, { p: [0, 1.66, .24], g: 4 }), part(plate([[-.12, 0], [.12, 0], [.16, -.85], [0, -1.05], [-.16, -.85]]), 0x3a7a40, { p: [0, 1.38, -.28], r: [.45, 0, 0] }), part(cyl(.08, .1, .7), 0x3a5a28, { p: [-.18, 1.15, -.28], r: [.2, 0, .15] }), part(cyl(.015, .015, .55), 0xd8c070, { p: [-.22, 1.45, -.28] }), part(cyl(.015, .015, .5), 0xd8c070, { p: [-.14, 1.42, -.32] })]);
      arm.position.set(.42, 1.12, .1);
      add([part(torus(.55, .035, 3.5, 16), 0xc8a060, { p: [.08, .05, .55], r: [Math.PI / 2, 0, -.4], g: .25 }), part(cyl(.02, .02, 1.05), 0xe8dcc0, { p: [.08, .05, .55], r: [0, 0, 1.15] }), part(cyl(.06, .07, .5), 0x2f6a38, { p: [-.05, -.05, .15], r: [-.9, 0, 0] })], arm);
   } else if (slot === 2) {
      // Valkyrie: winged helm, round shield, spear, steel-blue plate
      foot(-.22, 0x2a3a58, .16); foot(.22, 0x2a3a58, .16);
      add([part(lathe([[0, .4], [.48, .44], [.58, .95], [.52, 1.38], [.36, 1.62], [.14, 1.74], [0, 1.75]], 12), 0x3a5a88), part(box(.4, .5, .12), 0x2a6aaa, { p: [0, 1.18, .36] }), part(torus(.5, .045), c, { p: [0, .78, 0], r: [Math.PI / 2, 0, 0], g: 1 }), part(ball(.3), 0x4a6a98, { p: [-.6, 1.42, 0], s: [1.15, .72, 1] }), part(ball(.3), 0x4a6a98, { p: [.6, 1.42, 0], s: [1.15, .72, 1] }), part(lathe([[.26, 0], [.28, .14], [.24, .38], [.12, .5], [0, .52]], 10), 0x4a6a98, { p: [0, 1.64, .02] }), part(box(.24, .05, .07), c, { p: [0, 1.82, .28], g: 4 }), part(plate([[0, 0], [.85, .45], [.35, .08], [.8, -.35], [0, -.1]]), 0xe8f4ff, { p: [-.28, 1.95, -.1], r: [-.15, .5, .2], g: .7 }), part(plate([[0, 0], [-.85, .45], [-.35, .08], [-.8, -.35], [0, -.1]]), 0xe8f4ff, { p: [.28, 1.95, -.1], r: [-.15, -.5, -.2], g: .7 }), part(cyl(.58, .58, .1, 16), 0x6a90c8, { p: [-.66, 1.15, .3], r: [1.2, 0, .2], g: .35 }), part(torus(.52, .055, TAU, 16), c, { p: [-.66, 1.15, .34], r: [1.2, 0, .2], g: 2 })]);
      arm.position.set(.55, 1.2, 0);
      add([part(cyl(.07, .08, .55), 0x6a7a98, { p: [.05, -.08, .18], r: [-.8, 0, 0] }), part(cyl(.035, .035, 2.2), 0xc9a24a, { p: [.08, .1, 1.05], r: [Math.PI / 2, 0, 0] }), part(cone(.1, .42, 6), 0xe8eef8, { p: [.08, .1, 2.2], r: [Math.PI / 2, 0, 0], g: .5 }), part(box(.04, .18, .18), c, { p: [.08, .1, 1.95], g: 2 })], arm);
   } else {
      // Wizard: pointed hat, long robe, staff with a glowing orb, orbiting runes
      foot(-.18, 0x3a2a18, .14); foot(.18, 0x3a2a18, .14);
      add([part(lathe([[.62, .04], [.54, .32], [.34, 1.05], [.28, 1.42], [.36, 1.62], [.12, 1.78], [0, 1.78]], 14), 0x6a4a18), part(torus(.58, .04), c, { p: [0, .1, 0], r: [Math.PI / 2, 0, 0], g: 1.4 }), part(ball(.24), 0xf0ddcc, { p: [0, 1.94, .04] }), part(box(.22, .05, .06), c, { p: [0, 1.94, .26], g: 4 }), part(cone(.42, .95, 8), 0x8a5a18, { p: [0, 2.42, -.04], r: [-.08, 0, 0] }), part(cyl(.46, .46, .06, 12), c, { p: [0, 1.98, -.02], g: .8 }), part(plate([[-.1, .15], [.1, .15], [.08, -1.05], [-.08, -1.05]]), 0xf0d080, { p: [0, 1.42, .4], r: [-.1, 0, 0], g: .25 }), part(cyl(.09, .11, .55), 0x6a4a18, { p: [-.42, 1.08, .2], r: [-1, 0, -.2] })]);
      arm.position.set(.48, 1.22, 0);
      add([part(cyl(.08, .1, .5), 0x6a4a18, { p: [.04, -.06, .16], r: [-.85, 0, 0] }), part(cyl(.04, .045, 2.05), 0x5a3a18, { p: [.06, .15, .95], r: [Math.PI / 2, 0, 0] }), part(ball(.18), c, { p: [.06, .15, 2.05], g: 4.5 }), part(torus(.24, .03), 0xffe08a, { p: [.06, .15, 2.05], r: [1.1, 0, 0], g: 2 })], arm);
      spin.position.y = 1.25; add([0, 1, 2, 3, 4].map(i => part(new T.OctahedronGeometry(.12), c, { p: [Math.cos(i / 5 * TAU) * 1.02, Math.sin(i * 2) * .18, Math.sin(i / 5 * TAU) * 1.02], s: [.7, 1.6, .7], g: 2.2 })), spin);
   }
   const ring = new T.Mesh(new T.RingGeometry(.86, .96, 40), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .8, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = .06;
   const tip = new T.Mesh(new T.CircleGeometry(.17, 3), ring.material); tip.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); tip.position.set(0, .06, 1.14); g.add(ring, tip);
   let walk = 0, swing = 0;
   return {
      group: g, ring, swing() { swing = 1; },
      tick(h, t, dt) {
         const sp = Math.min(1, Math.hypot(h.vx || 0, h.vy || 0) / 6); walk += dt * (5 + sp * 9) * (sp > .1 ? 1 : 0); swing = Math.max(0, swing - dt * (slot === 0 ? 3.2 : 6));
         legs.forEach((l, i) => l.rotation.x = Math.sin(walk + i * Math.PI) * .75 * sp);
         const fall = h.down ? 1 : 0; body.rotation.x = lerp(body.rotation.x, fall * -1.45 + sp * .13, Math.min(1, dt * 10)); body.position.y = lerp(body.position.y, h.down ? .25 : Math.abs(Math.sin(walk)) * .09 + Math.sin(t * 2.4 + slot) * .03, .5);
         const e = 1 - swing; if (slot === 0) arm.rotation.y = swing ? lerp(1.5, -1.5, Math.min(1, e * 2.2)) * (e < .45 ? 1 : 1 - (e - .45) / .55) : .35;
         else { arm.rotation.x = -swing * .5; arm.position.z = swing * .3; }
         g.userData.wings?.forEach(w => w.rotation.y = w.userData.s * (.35 + Math.sin(t * 3) * .1 + sp * .35 + (h.dashT > 0 ? .7 : 0)));
         if (g.userData.head) { g.userData.head.position.y = 1.86 + Math.sin(t * 2) * .06; g.userData.head.rotation.y = t * .8; }
         spin.rotation.y = -t * 2.2; spin.visible = !h.down;
      },
   };
}
function foeGeos() {
   const G = FOE_GLOW;
   return [
      // Ghost: a hooded wraith with a pale glow and empty eyes
      mergeGeometries([part(lathe([[.5, .08], [.42, .45], [.28, 1.05], [.38, 1.4], [.3, 1.72], [.1, 1.95], [0, 1.96]], 10), 0xc8d8e8, { g: .35 }), part(ball(.24), 0x101820, { p: [0, 1.52, .16] }), part(ball(.07), G[0], { p: [-.09, 1.54, .34], g: 5 }), part(ball(.07), G[0], { p: [.09, 1.54, .34], g: 5 }), part(cone(.42, .7, 8), 0xa8c0d4, { p: [0, 1.95, -.06], r: [-.25, 0, 0], g: .2 }), part(plate([[-.28, 0], [.28, 0], [.18, -.7], [-.18, -.7]]), 0xb0c8dc, { p: [0, .55, -.22], r: [.2, 0, 0], g: .25 })]),
      // Grunt: a squat goblin with a club
      mergeGeometries([part(lathe([[0, .28], [.38, .32], [.42, .7], [.34, 1.05], [.16, 1.22], [0, 1.24]], 8), 0x6a7a38), part(ball(.28), 0x7a8a40, { p: [0, 1.38, .04] }), part(cone(.1, .32, 4), 0x7a8a40, { p: [-.26, 1.42, 0], r: [0, 0, 1.1] }), part(cone(.1, .32, 4), 0x7a8a40, { p: [.26, 1.42, 0], r: [0, 0, -1.1] }), part(box(.16, .06, .06), G[1], { p: [-.1, 1.4, .24], g: 3 }), part(box(.16, .06, .06), G[1], { p: [.1, 1.4, .24], g: 3 }), part(cyl(.07, .09, .7), 0x5a3a22, { p: [.42, .85, .28], r: [-.7, 0, .3] }), part(ball(.16), 0x4a4a40, { p: [.55, 1.15, .55] }), part(box(.18, .22, .26), 0x3a3a28, { p: [-.16, .12, .04] }), part(box(.18, .22, .26), 0x3a3a28, { p: [.16, .12, .04] })]),
      // Demon: horned fiend that hurls fire
      mergeGeometries([part(lathe([[.5, .06], [.42, .5], [.32, 1.15], [.4, 1.48], [.28, 1.78], [.1, 2.02], [0, 2.04]], 9), 0x6a2018), part(ball(.26), 0x3a100c, { p: [0, 1.62, .16] }), part(ball(.08), G[2], { p: [-.1, 1.64, .38], g: 6 }), part(ball(.08), G[2], { p: [.1, 1.64, .38], g: 6 }), part(cone(.1, .55, 5), 0x2a100c, { p: [-.22, 2.05, -.04], r: [0, 0, .45] }), part(cone(.1, .55, 5), 0x2a100c, { p: [.22, 2.05, -.04], r: [0, 0, -.45] }), part(cyl(.07, .09, .7), 0x4a1810, { p: [.5, 1.15, .22], r: [-.9, 0, .2] }), part(ball(.16), G[2], { p: [.62, 1.42, .55], g: 3.5 }), part(box(.2, .28, .3), 0x2a100c, { p: [-.18, .14, .04] }), part(box(.2, .28, .3), 0x2a100c, { p: [.18, .14, .04] })]),
      // Golem: a walking stone brute with a lit rune
      mergeGeometries([part(box(1.35, 1.7, .7), 0x6a7068, { p: [0, 1.15, 0] }), part(box(.7, .55, .55), 0x5a6058, { p: [0, 2.2, .04] }), part(box(.18, .08, .08), G[3], { p: [-.16, 2.22, .3], g: 4 }), part(box(.18, .08, .08), G[3], { p: [.16, 2.22, .3], g: 4 }), part(torus(.28, .05, TAU, 6), G[3], { p: [0, 1.35, .38], g: 2.4 }), part(box(.38, .7, .42), 0x4a5048, { p: [-.85, 1.15, .08] }), part(box(.38, .7, .42), 0x4a5048, { p: [.85, 1.15, .08] }), part(box(.42, .55, .5), 0x4a5048, { p: [-.32, .28, 0] }), part(box(.42, .55, .5), 0x4a5048, { p: [.32, .28, 0] })]),
   ];
}
function deathBoss(mat) {
   // Death: a hooded reaper with a scythe. Classic Gauntlet, still fully 3D.
   const g = new T.Group(), c = FOE_GLOW[4], add = (geos, to) => { const m = new T.Mesh(mergeGeometries(geos), mat); m.castShadow = true; to.add(m); return m; }, body = new T.Group(); g.add(body);
   add([part(lathe([[.85, .05], [.72, .55], [.48, 1.4], [.62, 1.9], [.5, 2.35], [.18, 2.7], [0, 2.72]], 12), 0x1a1014), part(lathe([[.7, .2], [.55, .7], [.4, 1.3]], 10), 0x2a181c, { p: [0, .1, 0] }), part(ball(.38), BONE, { p: [0, 2.15, .18] }), part(ball(.1), c, { p: [-.14, 2.18, .48], g: 7 }), part(ball(.1), c, { p: [.14, 2.18, .48], g: 7 }), part(box(.28, .08, .08), 0x2a1014, { p: [0, 2.02, .48] }), part(cone(.7, 1.15, 8), 0x140c10, { p: [0, 2.85, -.08], r: [-.2, 0, 0] }), part(cyl(.08, .1, .9), 0x2a181c, { p: [-.7, 1.55, .2], r: [-.8, 0, -.3] }), part(cyl(.08, .1, .9), 0x2a181c, { p: [.7, 1.55, .2], r: [-.8, 0, .3] })], body);
   const scythe = new T.Group(); scythe.position.set(.85, 1.7, .35); body.add(scythe);
   add([part(cyl(.05, .06, 3.1), 0x4a3020, { p: [0, 0, .2], r: [Math.PI / 2, 0, 0] }), part(torus(.85, .07, 2.4, 14), 0xc8d0d8, { p: [0, .15, 1.7], r: [0, Math.PI / 2, .4], g: .25 }), part(box(.08, .18, .7), c, { p: [0, .05, 1.55], g: 2.2 })], scythe);
   const cloak = [-1, 1].map(s => {
      const a = new T.Group(); a.position.set(s * .2, 1.6, -.15); body.add(a);
      add([part(plate([[0, 0], [s * 1.6, .4], [s * 2.1, -.8], [s * 1.2, -1.6], [s * .2, -1.1]]), 0x1a1014, { r: [Math.PI / 2, 0, 0], g: .08 })], a);
      return { a, s };
   });
   g.scale.setScalar(1.2);
   return { group: g, tick(f, t) { const dive = f.mode === 2, fl = Math.sin(t * (f.mode === 1 ? 11 : 4)); cloak.forEach(w => { w.a.rotation.z = w.s * (dive ? -.15 : fl * .28 + .08); w.a.rotation.y = w.s * (dive ? .4 : fl * .12); }); scythe.rotation.x = f.mode === 3 || f.mode === 1 ? -.55 : -.15 + Math.sin(t * 2) * .08; g.position.y = (dive ? 1.2 : 2.2) + fl * .12; body.rotation.x = dive ? .18 : 0; } };
}

// ---------- particles ----------
class Sparks {
   constructor(n) {
      this.n = n; this.i = 0; this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.c = new Float32Array(n * 3); this.s = new Float32Array(n); this.l = new Float32Array(n); this.m = new Float32Array(n).fill(1); this.b = new Float32Array(n); this.g = new Float32Array(n);
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('color', new T.BufferAttribute(this.c, 3)); g.setAttribute('aS', new T.BufferAttribute(this.s, 1));
      this.mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { h: { value: 800 } }, vertexShader: 'attribute float aS; attribute vec3 color; varying vec3 vC; uniform float h; void main(){ vC=color; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=aS*h/-q.z; if(gl_PointSize<1.5) gl_Position=vec4(2.,2.,2.,1.); }', fragmentShader: 'varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(0.,1.-d); gl_FragColor=vec4(vC*(a*a*1.5+pow(a,8.)*2.),1.); }' });
      this.mesh = new T.Points(g, this.mat); this.mesh.frustumCulled = false;
   }
   add(x, y, z, vx, vy, vz, size, life, col, grav = 6) { const i = this.i = (this.i + 1) % this.n, j = i * 3; this.p[j] = x; this.p[j + 1] = y; this.p[j + 2] = z; this.v[j] = vx; this.v[j + 1] = vy; this.v[j + 2] = vz; this.b[i] = size; this.l[i] = this.m[i] = life; this.g[i] = grav; this.c[j] = col.r; this.c[j + 1] = col.g; this.c[j + 2] = col.b; }
   burst(x, y, z, n, speed, size, life, hex, up = 1, grav = 8) { COL.set(hex); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = speed * (.3 + Math.random()); this.add(x, y, z, Math.cos(a) * s, (Math.random() * .9 + .1) * speed * up, Math.sin(a) * s, size * (.5 + Math.random()), life * (.5 + Math.random() * .7), COL, grav); } }
   tick(dt) {
      for (let i = 0; i < this.n; i++) { if (this.l[i] <= 0) { this.s[i] = 0; continue; } this.l[i] -= dt; const j = i * 3; this.v[j + 1] -= this.g[i] * dt; const k = 1 - dt * 2.2; this.v[j] *= k; this.v[j + 2] *= k; this.p[j] += this.v[j] * dt; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt; if (this.p[j + 1] < .06) { this.p[j + 1] = .06; this.v[j + 1] *= -.35; } this.s[i] = this.b[i] * Math.max(0, this.l[i] / this.m[i]); }
      for (const a of ['position', 'color', 'aS']) this.mesh.geometry.attributes[a].needsUpdate = true;
   }
}

export function createRenderer(canvas, { low = false, touch = false } = {}) {
   const gl = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
   gl.shadowMap.enabled = !low; gl.shadowMap.type = T.PCFSoftShadowMap; gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12;
   const scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, 1, 120); scene.fog = new T.Fog(0, 37, 66);
   const hemi = new T.HemisphereLight(0xffffff, 0x1a1420, .5), moon = new T.DirectionalLight(0xffffff, 1.35); moon.castShadow = true; moon.shadow.mapSize.setScalar(touch ? 1024 : 2048); moon.shadow.bias = -.0006; moon.shadow.normalBias = .04;
   Object.assign(moon.shadow.camera, { left: -26, right: 26, top: 22, bottom: -22, near: 1, far: 70 }); scene.add(hemi, moon, moon.target);
   const lamps = HEROES.map(h => { const l = new T.PointLight(new T.Color(h.color).lerp(WHITE, .5), 0, 18, 1.35); l.position.y = 4; scene.add(l); return l; });
   if (!touch && !low) for (const l of lamps.slice(0, 1)) { l.castShadow = true; l.shadow.mapSize.setScalar(512); l.shadow.bias = -.004; l.shadow.normalBias = .06; }
   const flashes = Array.from({ length: touch || low ? 2 : 6 }, () => { const l = new T.PointLight(0xffffff, 0, 16, 1.6); l.life = 0; scene.add(l); return l; });

   const texF = stone(low ? 128 : 512, 5, 11), texW = stone(low ? 64 : 256, 2, 29);
   const matF = new T.MeshStandardMaterial({ ...texF, vertexColors: true, metalness: .1, emissiveIntensity: .8, normalScale: new T.Vector2(1.1, 1.1) }), matW = new T.MeshStandardMaterial({ map: texW.map, normalMap: texW.normalMap, roughnessMap: texW.roughnessMap, metalness: .12, normalScale: new T.Vector2(1.3, 1.3) }), matShade = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), matTop = new T.MeshStandardMaterial({ map: texF.map, normalMap: texF.normalMap, roughnessMap: texF.roughnessMap, metalness: .1 }), matTrim = new T.MeshBasicMaterial(), matBody = glowMat(), matFoe = glowMat();
   const level = new T.Group(); scene.add(level);
   const heroes = HEROES.map((_, i) => { const m = heroModel(i, matBody); m.group.visible = false; m.group.scale.setScalar(1.12); scene.add(m.group); return m; });
   const boss = deathBoss(matBody); boss.group.visible = false; scene.add(boss.group);

   const inst = (geo, mat, n, shadow = true) => { const m = new T.InstancedMesh(geo, mat, n); m.count = 0; m.frustumCulled = false; m.castShadow = shadow; m.setColorAt(0, WHITE); scene.add(m); return m; };
   const foeMesh = foeGeos().map(g => inst(g, matFoe, 170));
   const wingGeo = s => mergeGeometries([part(plate([[0, .25], [.75, .5], [.95, .2], [.6, -.05], [.7, -.45], [.35, -.5], [0, -.15]], .03), 0xb8ab98, { r: [Math.PI / 2, 0, 0], s: [s, 1, 1] }), part(new T.CircleGeometry(.12, 10), FOE_GLOW[1], { p: [s * .62, .04, .22], r: [-Math.PI / 2, 0, 0], g: 2.5 })]);
   const wingMesh = [-1, 1].map(s => inst(wingGeo(s), matFoe, 170)); matFoe.side = T.DoubleSide;
   const glowBasic = (o = {}) => new T.MeshBasicMaterial({ color: 0xffffff, ...o });
   const shotMesh = { 1: inst(mergeGeometries([part(cyl(.035, .035, .85, 6), 0xffffff, { r: [Math.PI / 2, 0, 0] }), part(cone(.08, .22, 5), 0xffffff, { p: [0, 0, .5], r: [Math.PI / 2, 0, 0] }), part(box(.18, .02, .12), 0xffffff, { p: [0, 0, -.38] })]), glowBasic(), 160, false), 2: inst(mergeGeometries([part(cyl(.42, .42, .08, 16), 0xffffff, { r: [Math.PI / 2, 0, 0] }), part(torus(.42, .05, TAU, 16), 0xffffff, { r: [Math.PI / 2, 0, 0] })]), glowBasic({ transparent: true, opacity: .9 }), 40, false), 3: inst(ball(.22, 1), glowBasic(), 160, false), 4: inst(ball(1), glowBasic(), 220, false) };
   // Generators: a stone maw that spits monsters. Base, body and orbiting skulls react to damage.
   const CR = rngFrom(77), facet = g => { if (g.index) g = g.toNonIndexed(); g.computeVertexNormals(); return g; };
   const cluster = [
      part(lathe([[.2, 0], [.85, .18], [1.05, .7], [.88, 1.35], [.5, 1.85], [.18, 2.05], [0, 2.08]], 10), 0x5a4a3a, { g: .18 }),
      part(cyl(.7, .78, .22, 10), 0x2a2218, { p: [0, .14, 0] }),
      part(ball(.34), 0x120c0c, { p: [0, 1.85, .12] }),
      part(ball(.11), 0xff6a22, { p: [-.16, 2.02, .18], g: 6 }),
      part(ball(.11), 0xff6a22, { p: [.16, 2.02, .18], g: 6 }),
      part(cone(.14, .5, 5), 0x3a3028, { p: [-.34, 2.05, 0], r: [0, 0, .4] }),
      part(cone(.14, .5, 5), 0x3a3028, { p: [.34, 2.05, 0], r: [0, 0, -.4] }),
      part(torus(.62, .06, TAU, 12), 0xffb04a, { p: [0, .85, 0], r: [Math.PI / 2, 0, 0], g: 2.4 }),
   ];
   for (let i = 0; i < 8; i++) { const d = i / 8 * TAU + CR() * .3, q = .78 + CR() * .18; cluster.push(part(facet(new T.IcosahedronGeometry(.12 + CR() * .08, 0)), 0x5a5044, { p: [Math.cos(d) * q, .18, Math.sin(d) * q] })); }
   const wreck = [part(new T.CircleGeometry(1.12, 11), 0x8a7a68, { p: [0, .03, 0], r: [-Math.PI / 2, 0, 0], g: .7 })];
   for (let i = 0; i < 11; i++) { const d = i / 11 * TAU + CR() * .25, q = 1.22 + CR() * .2, w = .5 + CR() * .35; wreck.push(part(facet(new T.CylinderGeometry(w * .62, w * .78, .24 + CR() * .16, 5)), 0x4a4038, { p: [Math.cos(d) * q, .13 + CR() * .08, Math.sin(d) * q], r: [Math.sin(d) * -.42, CR() * 6, Math.cos(d) * .42], s: [1, 1, .8] })); }
   for (let i = 0; i < 9; i++) { const d = CR() * TAU, q = 1.75 + CR() * .7; wreck.push(part(facet(new T.IcosahedronGeometry(.08 + CR() * .11, 0)), 0x4a4038, { p: [Math.cos(d) * q, .07, Math.sin(d) * q] })); }
   for (let i = 0; i < 7; i++) { let d = i / 7 * TAU + CR() * .5, x = Math.cos(d) * 1.2, z = Math.sin(d) * 1.2, w = .13; for (let k = 0; k < 4; k++) { const l = .42 + CR() * .25, nx = x + Math.cos(d) * l, nz = z + Math.sin(d) * l; wreck.push(part(new T.PlaneGeometry(l * 1.08, w), 0xffffff, { p: [(x + nx) / 2, .045, (z + nz) / 2], r: [-Math.PI / 2, 0, -d], g: 1.25 - k * .27 })); x = nx; z = nz; w *= .66; d += (CR() - .5) * 1.5; } }
   const orbit = mergeGeometries([0, 1, 2, 3, 4].map(i => { const d = i / 5 * TAU; return part(ball(.14 + i % 2 * .04, 0), 0xf0e4cc, { p: [Math.cos(d) * 1.15, Math.sin(i * 2.3) * .22, Math.sin(d) * 1.15], g: 1.1 }); }));
   const crackMesh = inst(mergeGeometries(cluster), matFoe, 60), wreckMesh = inst(mergeGeometries(wreck), matFoe, 60, false), orbitMesh = inst(orbit, matFoe, 60, false);
   wreckMesh.receiveShadow = true;
   const lootGeo = [mergeGeometries([part(lathe([[0, 0], [.28, .05], [.34, .22], [.18, .38], [0, .42]], 10), 0xc47838, { p: [0, .08, 0], g: .4 }), part(cyl(.08, .12, .28), BONE, { p: [.22, .28, 0], r: [0, 0, 1.1] }), part(ball(.16), 0xe8c090, { p: [-.12, .22, .1] })]), mergeGeometries([part(cyl(.22, .26, .12, 10), 0xc9a24a, { p: [0, .08, 0], g: .4 }), part(cyl(.18, .22, .1, 10), 0xe8c060, { p: [.08, .2, .04], g: .5 }), part(ball(.16), LOOT_GLOW[1], { p: [-.06, .32, 0], g: 2 })]), ...[2, 3, 4].map(k => mergeGeometries([part(lathe([[0, 0], [.16, .04], [.2, .28], [.1, .48], [.12, .58]], 10), LOOT_GLOW[k], { p: [0, .15, 0], g: 1.6 }), part(cyl(.08, .08, .12), BONE, { p: [0, .78, 0] }), part(ball(.1), LOOT_GLOW[k], { p: [0, .55, 0], g: 3 })]))];
   const lootMesh = lootGeo.map(g => inst(g, matFoe, 60));

   const sparks = new Sparks(low ? 700 : touch ? 1600 : 3600); scene.add(sparks.mesh);
  
   const waves = Array.from({ length: 14 }, () => { const m = new T.Mesh(new T.RingGeometry(.9, 1, 64), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); m.rotation.x = -Math.PI / 2; m.visible = false; m.life = 0; scene.add(m); return m; });
   const arcs = Array.from({ length: 8 }, () => { const m = new T.Mesh(new T.RingGeometry(1.5, 4.1, 28, 1, -1.05, 2.1), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, c: { value: new T.Color(HEROES[0].color) } }, vertexShader: 'varying vec2 p; void main(){p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 p; uniform float k; uniform vec3 c; void main(){ float a=atan(p.y,p.x), r=length(p), s=mix(1.2,-1.2,k); float t=smoothstep(1.3,0.,a-s)*step(s,a+.05); gl_FragColor=vec4(c*.9*t*(1.-k*.6)*smoothstep(1.5,3.9,r),1.); }' })); m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
   const nextOf = (L, st) => L[st.i = ((st.i || 0) + 1) % L.length], wi = {}, ai = {}, fi = {};
   const wave = (x, z, r, hex, life = .5, y = .15) => { const m = nextOf(waves, wi); m.position.set(x, y, z); m.r = r; m.life = m.max = life; m.material.color.set(hex).multiplyScalar(1.8); m.visible = true; };
   const flash = (x, z, hex, power, life = .3) => { const l = nextOf(flashes, fi); l.position.set(x, 2.2, z); l.color.set(hex); l.pw = power; l.life = l.max = life; };

   // Post: bloom, then tone map, then a light grade with vignette
   const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: low || touch ? 0 : 4 }), comp = new EffectComposer(gl, rt); comp.addPass(new RenderPass(scene, cam));
   const bloom = new UnrealBloomPass(new T.Vector2(4, 4), .5, .5, 1); // Never let one invalid pixel spread through the blur as a black square
   const hp = bloom.materialHighPassFilter, before = hp.fragmentShader; hp.fragmentShader = before.replace(/vec4 texel = (texture2D\([^;]*\));/, 'vec4 texel = $1; if (any(isnan(texel)) || any(isinf(texel))) texel = vec4(0.); texel = clamp(texel, 0., 200.);'); if (hp.fragmentShader === before) console.warn('bloom guard not applied');
   if (!low) comp.addPass(bloom); comp.addPass(new OutputPass());
   const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, hurt: { value: 0 }, dark: { value: 0 }, cold: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform sampler2D tDiffuse; uniform float hurt,dark,cold,t; void main(){ vec2 d=u-.5; float r=dot(d,d); vec2 o=d*r*(.006+hurt*.012+cold*.012); vec3 c=vec3(texture2D(tDiffuse,u-o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+o).b); float l=dot(c,vec3(.3,.6,.1)); c=mix(c,vec3(l)*vec3(.85,1.02,.95),cold*.7); c=mix(c,c*vec3(1.08,1.02,.92)+vec3(.012,.006,.0),.82); c*=1.-r*1.15; c+=vec3(.6,.02,.06)*hurt*r*r*2.6; c+=(fract(sin(dot(u+t,vec2(12.9,78.2)))*43758.5)-.5)*.018; gl_FragColor=vec4(c*(1.-dark),1.); }' }); comp.addPass(grade);

   let S0 = null, floor0 = -1, seed0 = -1, W = WINGS[0], shake = 0, hurt = 0, scale = 1, time = 0, slow = 0, frames = 0, fsum = 0;
   const look = new T.Vector3(), cur = new T.Vector3(); let bz = [], exitG = null, snap = true;
   const size = () => { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio, low ? .5 : touch ? 1.5 : 2) * scale; gl.setPixelRatio(pr); gl.setSize(w, h, false); comp.setPixelRatio(pr); comp.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); sparks.mat.uniforms.h.value = h * pr * 1.5; };
   addEventListener('resize', size); size();

   function build(S) {
      level.traverse(o => { if (o.geometry && !o.userData.keep) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); level.clear();
      const m = S.map, n = m.n; W = WINGS[wingOf(S.floor)]; floor0 = S.floor; seed0 = S.seed; snap = true;
      scene.background = new T.Color(W.fog); scene.fog.color.set(W.fog); hemi.color.set(W.sky); moon.color.set(W.sky).lerp(WHITE, .35); matF.color.set(W.floor); matW.color.set(W.wall); matTop.color.set(W.wall).multiplyScalar(.4); matF.emissive.set(W.glow);
      const is = (x, y) => x >= 0 && y >= 0 && x < n && y < n && m.t[y * n + x] === 1, rock = (x, y) => !is(x, y);
      // Floor quads, darker where they meet a wall
      const P = [], N = [], U = [], C = [], I = [], ao = (x, y) => 1 - (rock(x, y) + rock(x - 1, y) + rock(x, y - 1) + rock(x - 1, y - 1)) * .2;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (!is(x, y) && m.t[y * n + x] !== 2) continue; const b = P.length / 3; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { P.push((x + i) * CELL, 0, (y + j) * CELL); N.push(0, 1, 0); U.push((x + i) * CELL / 9, -(y + j) * CELL / 9); const a = ao(x + i, y + j); C.push(a, a, a); } I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I);
      const fm = new T.Mesh(g, matF); fm.receiveShadow = true; level.add(fm);
      const walls = [], pillars = [], trims = [], R = rngFrom(S.seed + S.floor);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
         if (m.t[y * n + x] === 2) { pillars.push([x, y]); continue; } if (is(x, y)) continue;
         let near = false; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (is(x + i, y + j)) near = true; if (!near) continue;
         walls.push([x, y]);
         for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (is(x + i, y + j)) trims.push([x, y, i, j]);
      }
      const mk = (geo, mat, count, cast = true) => { const o = new T.InstancedMesh(geo, mat, count); o.castShadow = cast; o.receiveShadow = true; o.frustumCulled = false; level.add(o); return o; };
      // Walls are one level height. The blocks only cast shadows. What you see is one stone surface across
      // every top, plus the faces that border a floor. Hidden inner faces would leak through as dotted lines.
      const wm = mk(new T.BoxGeometry(CELL, WALL, CELL), matShade, walls.length); wm.receiveShadow = false; walls.forEach(([x, y], i) => wm.setMatrixAt(i, M.makeTranslation((x + .5) * CELL, WALL / 2 - .01, (y + .5) * CELL)));
      const RP = [], RN = [], RU = [], RI = [], pad = 22; // reaches well past the map edge, so the view never runs out into empty black
      for (let y = -pad; y < n + pad; y++) for (let x = -pad; x < n + pad; x++) {
         if (x >= 0 && y >= 0 && x < n && y < n && m.t[y * n + x]) continue;
         const b = RP.length / 3; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { RP.push((x + i) * CELL, WALL, (y + j) * CELL); RN.push(0, 1, 0); RU.push((x + i) * CELL / 11 + .4, -(y + j) * CELL / 11 + .3); } RI.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
      }
      const rg = new T.BufferGeometry(); for (const [k, a, d] of [['position', RP, 3], ['normal', RN, 3], ['uv', RU, 2]]) rg.setAttribute(k, new T.Float32BufferAttribute(a, d)); rg.setIndex(RI);
      const FP = [], FN = [], FU = [], FI = [];
      for (const [x, y, i, j] of trims) {
         const b = FP.length / 3, cx = (x + .5 + i * .5) * CELL, cy = (y + .5 + j * .5) * CELL, tx = j * CELL / 2, ty = -i * CELL / 2; // left to right along the face, seen from the floor
         for (const [k, h] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { FP.push(cx + tx * k, h * WALL, cy + ty * k); FN.push(i, 0, j); FU.push(((cx + tx * k) * j - (cy + ty * k) * i) / CELL, h); } FI.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
      }
      const fg = new T.BufferGeometry(); for (const [k, a, d] of [['position', FP, 3], ['normal', FN, 3], ['uv', FU, 2]]) fg.setAttribute(k, new T.Float32BufferAttribute(a, d)); fg.setIndex(FI);
      const faces = new T.Mesh(fg, matW); faces.receiveShadow = true; level.add(faces);
      const tops = new T.Mesh(rg, matTop); tops.receiveShadow = true; level.add(tops);
      if (trims.length) { const tm = mk(new T.BoxGeometry(CELL + .05, .05, .05), matTrim, trims.length, false); tm.receiveShadow = false; trims.forEach(([x, y, i, j], k) => tm.setMatrixAt(k, M.compose(V.set((x + .5 + i * .5) * CELL, WALL, (y + .5 + j * .5) * CELL), Q.setFromEuler(E.set(0, i ? Math.PI / 2 : 0, 0)), SC.setScalar(1)))); }
      if (pillars.length) { const pm = mk(new T.LatheGeometry([[1, 0], [1, .3], [.72, .45], [.62, 1.4], [.7, 2.6], [.95, 2.8], [.95, 3.1], [0, 3.1]].map(p => new T.Vector2(...p)), 8), matW, pillars.length), pt = mk(torus(.68, .05), matTrim, pillars.length, false); pillars.forEach(([x, y], i) => { V.set((x + .5) * CELL, 0, (y + .5) * CELL); pm.setMatrixAt(i, M.makeTranslation(V)); pt.setMatrixAt(i, M.compose(V.setY(1.95), Q.setFromEuler(E.set(Math.PI / 2, 0, 0)), SC.setScalar(1))); }); }
      // Braziers
      bz = S.braziers.map(b => { const o = new T.Group(); o.position.set(b.x, 0, b.y); const s = new T.Mesh(mergeGeometries([part(cyl(1.15, 1.3, .22, 8), IRON), part(cyl(.18, .34, 1.1, 8), IRON, { p: [0, .7, 0] }), part(lathe([[.2, 0], [.75, .25], [.92, .55], [.8, .55], [.6, .35], [0, .3]], 10), 0xa8783c, { p: [0, 1.15, 0], g: .1 })]), matBody); s.castShadow = true; const zone = new T.Mesh(new T.RingGeometry(3.28, 3.4, 64), new T.MeshBasicMaterial({ color: W.glow, transparent: true, opacity: .4, depthWrite: false })); zone.rotation.x = -Math.PI / 2; zone.position.y = .05; const fill = new T.Mesh(new T.CircleGeometry(3.3, 48), new T.MeshBasicMaterial({ color: 0xffb04a, transparent: true, opacity: .22, depthWrite: false, blending: T.AdditiveBlending })); fill.rotation.x = -Math.PI / 2; fill.position.y = .04; o.add(s, zone, fill); level.add(o); return { o, zone, fill }; });
      // Way down: nested rings that sink and glow when it opens
      exitG = new T.Group(); exitG.position.set(S.exit.x, 0, S.exit.y); exitG.rings = [];
      for (let i = 0; i < 5; i++) { const r = new T.Mesh(new T.CylinderGeometry(2.9 - i * .52, 2.9 - i * .52, .16, 40), matW.clone()); r.material.color.set(W.wall).multiplyScalar(.8 - i * .1); r.position.y = .02 + i * .035; r.receiveShadow = true; const e = new T.Mesh(torus(2.9 - i * .52, .035, TAU, 48), matTrim); e.rotation.x = Math.PI / 2; e.position.y = .08; r.add(e); exitG.add(r); exitG.rings.push(r); }
      exitG.beam = new T.Mesh(new T.CylinderGeometry(2.1, 2.7, 14, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { c: { value: new T.Color(W.glow) }, t: { value: 0 }, k: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform vec3 c; uniform float t,k; void main(){ float s=.55+.45*sin(u.x*62.8+t*2.)*sin(u.x*25.1-t); gl_FragColor=vec4(c*pow(clamp(1.-u.y,0.,1.),2.4)*s*k*.75,1.); }' })); exitG.beam.position.y = 7; exitG.add(exitG.beam); level.add(exitG);
   }
   const put = (m, x, y, z, ry, s, col, rx = 0, rz = 0, sy = s) => { if (m.count >= m.instanceMatrix.count) return; m.setMatrixAt(m.count, M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), SC.set(s, sy, s))); m.setColorAt(m.count, col); m.count++; };

   const api = {
      canvas, cam, get shake() { return shake; },
      // World position under a screen point, for mouse aim
      pick(px, py) { V.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, .5).unproject(cam).sub(cam.position); const k = (.9 - cam.position.y) / V.y; return { x: cam.position.x + V.x * k, y: cam.position.z + V.z * k }; },
      project(x, y, h) { V.set(x, h, y).project(cam); return { x: (V.x + 1) / 2 * innerWidth, y: (1 - V.y) / 2 * innerHeight, on: Math.abs(V.x) < 1.1 && Math.abs(V.y) < 1.1 }; },
      snap() { snap = true; },
      // Turn one-off game events into effects
      event(e, S, me) {
         const [k, x, y, a, b] = e, near = Math.hypot(x - cur.x, y - cur.z) < 26;
         if (k === 'n') return; if (!near && !'boz'.includes(k)) return;
         const hc = HEROES[a]?.color;
         if (k === 'h') sparks.burst(x, 1, y, low ? 1 : 3, 5, .22, .3, HEROES[b]?.color || 0xffc070);
         else if (k === 'k') { const c = FOE_GLOW[a]; if (a === 4) { sparks.burst(x, 2.5, y, 260, 17, .7, 1.8, c); sparks.burst(x, 2.5, y, 160, 9, .5, 2.4, 0xffe0a0); for (let i = 0; i < 4; i++) wave(x, y, 9 + i * 6, c, .8 + i * .3); flash(x, y, c, 900, 1.4); shake = 1.4; } else { sparks.burst(x, .9, y, low ? 4 : a === 3 ? 26 : 11, 6.5, .34, .65, c); sparks.burst(x, .6, y, 4, 4, .5, .4, W.glow, .6, 2); if (a === 3) { wave(x, y, 3.4, c); shake = Math.max(shake, .25); } } }
         else if (k === 'c') { sparks.burst(x, .8, y, 70, 11, .55, 1, W.glow); wave(x, y, 6.5, W.glow, .6); wave(x, y, 3.5, 0xffffff, .35); flash(x, y, W.glow, 300, .55); shake = Math.max(shake, .5); }
         else if (k === 'f') { heroes[a].swing(); if (a === 0) { const m = nextOf(arcs, ai); m.position.set(x, .9, y); m.rotation.y = -b; m.life = .24; m.visible = true; } else sparks.burst(x + Math.cos(b), 1.1, y + Math.sin(b), 2, 3, .28, .18, hc, .5, 0); }
         else if (k === 's') { flash(x, y, hc, 700, .9); shake = Math.max(shake, .8); [0, 1, 2].forEach(i => wave(x, y, [11, 6, 9, 14][a] - i * 2.4, i ? hc : 0xffffff, .55 + i * .2)); sparks.burst(x, 1, y, 120, 15, .55, 1, hc); }
         else if (k === 'u') { sparks.burst(x, 1.1, y, 8, 5, .3, .35, 0xff3050); if (a === me) { hurt = .8; shake = Math.max(shake, .3); } }
         else if (k === 'd') { wave(x, y, 5, 0xff3050, .8); sparks.burst(x, 1, y, 50, 7, .5, 1.1, hc); }
         else if (k === 'r' || k === 'j') { wave(x, y, 4, hc, .7); sparks.burst(x, .3, y, 60, 3, .5, 1.2, hc, 3, 1); flash(x, y, hc, 260, .7); }
         else if (k === 'q') sparks.burst(x, 1, y, 50, 3, .5, 1.4, hc, 2, -2);
         else if (k === 'v') { wave(x, y, 2.6, 0xffe08a, .7); sparks.burst(x, .4, y, 26, 2, .4, 1, 0xffe08a, 4, 0); }
         else if (k === 'b') { wave(x, y, 8.5, 0xffb04a, .8); wave(x, y, 5, 0xffffff, .5); flash(x, y, 0xffa040, 700, 1); sparks.burst(x, 1.6, y, 140, 11, .6, 1.4, 0xffa040, 1.5); shake = Math.max(shake, .6); }
         else if (k === 'o') { wave(x, y, 12, W.glow, 1.2); flash(x, y, W.glow, 600, 1.2); shake = Math.max(shake, .5); }
         else if (k === 'l') { sparks.burst(x, .8, y, 18, 4, .35, .6, LOOT_GLOW[a], 1.6, 3); wave(x, y, 1.8, LOOT_GLOW[a], .35); }
         else if (k === 'p') sparks.burst(x, 1, y, 4, 4, .22, .25, hc || FOE_GLOW[2]);
         else if (k === 'a') sparks.burst(x, .2, y, 5, 3, .35, .5, W.glow, 1.4, 2);
         else if (k === 'w') sparks.burst(x, 1.6, y, 5, 3, .3, .25, FOE_GLOW[2], .5, 0);
         else if (k === 'y') { shake = Math.max(shake, .55); wave(x, y, 8, FOE_GLOW[4], .6, 2); }
         else if (k === 'm') { shake = Math.max(shake, .3); sparks.burst(x, .5, y, 16, 6, .4, .5, 0xb0b8bc); }
         else if (k === 'e') { wave(x, y, 9, 0xffb04a, 1); flash(x, y, 0xffa040, 700, 1); shake = .7; }
      },
      draw(S, me, dt, { orbit = false, dark = 0, aim = null } = {}) {
         time += dt; const t = time;
         if (S.floor !== floor0 || S.seed !== seed0 || S.map !== S0) { S0 = S.map; build(S); }
         // camera
         const mine = S.heroes[me], live = S.heroes.filter(Boolean), tgt = mine || live[0], portrait = innerHeight > innerWidth;
         if (orbit && live.length) { look.set(0, 0, 0); for (const h of live) look.add(V.set(h.x / live.length, 0, h.y / live.length)); } else if (tgt) { look.set(tgt.x, 0, tgt.y); if (aim) look.add(V.set(Math.max(-3.5, Math.min(3.5, (aim.x - tgt.x) * .13)), 0, Math.max(-3, Math.min(3, (aim.y - tgt.y) * .13)))); if (mine?.down && !portrait) { const o = live.find(h => !h.down); if (o) look.lerp(V.set(o.x, 0, o.y), .5); } }
         if (snap) { cur.copy(look); snap = false; } else cur.lerp(look, 1 - Math.exp(-dt * (orbit ? 1.5 : 7)));
         const diving = S.phase === 'down' ? Math.min(1, S.phaseT / 1.5) : 0, D = (orbit ? 23 : portrait ? 38 : 30) * (1 - diving * diving * .7), an = orbit ? Math.sin(t * .07) * .7 : 0, tilt = orbit ? .82 : 1.08;
         shake = Math.max(0, shake - dt * 2.2); hurt = Math.max(0, hurt - dt * 1.8); const q = shake * shake * .9;
         cam.position.set(cur.x + Math.sin(an) * Math.cos(tilt) * D + Math.sin(t * 61) * q, Math.sin(tilt) * D + Math.sin(t * 53) * q, cur.z + Math.cos(an) * Math.cos(tilt) * D + Math.cos(t * 47) * q);
         cam.lookAt(cur.x, .5, cur.z + (orbit ? 0 : .4)); cam.updateMatrixWorld();
         moon.position.set(cur.x - 13, 27, cur.z - 11); moon.target.position.copy(cur);
         const lit = S.braziers.filter(b => b.lit).length, part01 = S.exit.open ? 1 : S.braziers.length ? lit / S.braziers.length * .8 : .5, pulse = .85 + Math.sin(t * 1.7) * .15;
         matF.emissiveIntensity = (.35 + part01 * 2.4) * pulse; matTrim.color.set(W.glow).multiplyScalar((.16 + part01 * .8) * pulse);
         // heroes
         heroes.forEach((m, i) => { const h = S.heroes[i], l = lamps[i], g = m.group; g.visible = !!h; l.intensity = 0; if (!h) return;
            g.position.set(h.x, diving ? -diving * diving * 4 : 0, h.y); g.rotation.y = Math.PI / 2 - h.a; m.tick(h, t, dt); m.ring.material.opacity = h.inv > .4 ? .35 + Math.sin(t * 26) * .35 : h.down ? .25 : .8;
            // Lanterns share their light when heroes stand together, so a full party never washes out the scene
            let crowd = 1; for (const o of live) if (o !== h) crowd += .85 * Math.max(0, 1 - Math.hypot(o.x - h.x, o.y - h.y) / 12);
            l.position.set(h.x, 4, h.y + .8); l.intensity = (h.down ? 5 : 27 + Math.sin(t * 9 + i) * 1.5) / crowd;
            if (h.dashT > 0) sparks.burst(h.x, .8, h.y, 3, 1.2, .55, .35, HEROES[i].color, .4, 0);
            if (h.relic >= 0 && Math.random() < dt * 30) { const a = Math.random() * TAU; COL.set(LOOT_GLOW[h.relic + 2]); sparks.add(h.x + Math.cos(a), .2, h.y + Math.sin(a), 0, 2.4, 0, .32, .8, COL, 0); }
            if (h.charge >= 100 && !h.down && Math.random() < dt * 14) { const a = t * 6 + Math.random(); COL.set(HEROES[i].color); sparks.add(h.x + Math.cos(a) * 1.05, .15, h.y + Math.sin(a) * 1.05, 0, 1, 0, .34, .6, COL, 0); } });
         // foes
         for (const m of [...foeMesh, ...wingMesh, crackMesh, wreckMesh, orbitMesh, ...lootMesh, ...Object.values(shotMesh)]) m.count = 0;
         boss.group.visible = false; const frozen = S.freeze > 0;
         for (const f of S.foes) { if (f.hp <= 0) continue;
            const v = f.hit > 0 ? 2.1 : frozen ? .45 : 1; COL.setRGB(v, v, v * (frozen ? .7 : 1)); const ry = Math.PI / 2 - f.a, w = frozen || f.stun > 0 ? 0 : t;
            if (f.type === 4) { boss.group.visible = true; boss.group.position.set(f.x, 0, f.y); boss.group.rotation.y = ry; boss.tick(f, frozen ? t * .3 : t); if (Math.random() < dt * 40) sparks.burst(f.x, 2.4, f.y, 1, 2, .4, .8, FOE_GLOW[4], .5, 1); }
            else if (f.type === 0) { const b = w * 9 + f.id; put(foeMesh[0], f.x, Math.abs(Math.sin(b)) * .16, f.y, ry, 1.05, COL, 0, Math.sin(b) * .17); }
            else if (f.type === 1) { const b = w * 11 + f.id; put(foeMesh[1], f.x, Math.abs(Math.sin(b)) * .18, f.y, ry, 1.05, COL, 0, Math.sin(b) * .12); }
            else if (f.type === 2) put(foeMesh[2], f.x, .12 + Math.sin(w * 2 + f.id) * .1, f.y, ry, 1.05, COL, .1);
            else { const b = w * 5 + f.id, up = f.mode === 1; if (up && Math.random() < dt * 25) sparks.burst(f.x, .2, f.y, 2, 3, .3, .4, FOE_GLOW[3]); put(foeMesh[3], f.x, 0, f.y, ry, 1, COL, up ? -.28 : f.mode === 2 ? .35 : 0, Math.sin(b) * .09); } }
         for (const c of S.cracks) {
            // A smashed generator leaves its dead rubble behind
            if (c.hp <= 0) { put(wreckMesh, c.x, -.02, c.y, c.id * 2.4, .95, COL.setRGB(.012, .013, .015)); continue; }
            const left = c.hp / c.max, hit = c.hit > 0, near = Math.hypot(c.x - cur.x, c.y - cur.z) < 24, beat = frozen ? .6 : .85 + Math.sin(t * (3 + (1 - left) * 9) + c.id) * .2, jig = hit ? .07 : 0, x = c.x + (Math.random() - .5) * jig, z = c.y + (Math.random() - .5) * jig;
            COL.set(W.glow).lerp(WHITE, .04).multiplyScalar(hit ? 1.8 : beat); put(wreckMesh, c.x, 0, c.y, c.id * 2.4, 1, COL);
            COL.set(W.glow).lerp(WHITE, .2).multiplyScalar(hit ? 1.8 : beat * .9); const k = .8 + left * .2; put(crackMesh, x, 0, z, c.id * 2.4, k, COL, 0, 0, .5 + left * .55);
            put(orbitMesh, c.x, .9 + left * .7 + Math.sin(t * 1.6 + c.id) * .14, c.y, frozen ? c.id : t * (.9 + (1 - left) * 2) + c.id, 1, COL);
            if (near && Math.random() < dt * (4 + (1 - left) * 14)) { COL.set(W.glow); const a = Math.random() * TAU; sparks.add(c.x + Math.cos(a) * .9, .2, c.y + Math.sin(a) * .9, Math.cos(a) * .3, 1.9, Math.sin(a) * .3, .3, 1, COL, 0); }
         }
         for (const l of S.loot) put(lootMesh[l.k], l.x, .15 + Math.sin(t * 2.5 + l.id) * .12, l.y, t * 1.5 + l.id, 1.15, WHITE);
         for (const s of S.shots) { const a = Math.atan2(s.vy, s.vx);
            if (s.k === 1) { COL.set(HEROES[1].color).multiplyScalar(1.6); put(shotMesh[1], s.x, 1.1, s.y, Math.PI / 2 - a, 1, COL); }
            else if (s.k === 2) { COL.set(HEROES[2].color).multiplyScalar(1.5); put(shotMesh[2], s.x, 1.1, s.y, Math.PI / 2 - a, s.r, COL, t * 8); put(shotMesh[2], s.x - Math.cos(a) * .4, 1.1, s.y - Math.sin(a) * .4, Math.PI / 2 - a, s.r * .7, COL, t * 8); }
            else if (s.k === 3) { COL.set(HEROES[3].color).multiplyScalar(1.5); put(shotMesh[3], s.x, 1.1, s.y, t * 6 + s.id, 1.05, COL); }
            else { COL.set(s.k === 5 ? FOE_GLOW[4] : FOE_GLOW[2]).multiplyScalar(1.35 + Math.sin(t * 20) * .25); put(shotMesh[4], s.x, 1.1, s.y, 0, s.r * .85, COL); }
            if (Math.random() < dt * 28) { COL.set(s.slot >= 0 ? HEROES[s.slot].color : s.k === 5 ? FOE_GLOW[4] : FOE_GLOW[2]); sparks.add(s.x, 1.1, s.y, 0, .3, 0, .3, .32, COL, 0); } }
         for (const m of [...foeMesh, ...wingMesh, crackMesh, wreckMesh, orbitMesh, ...lootMesh, ...Object.values(shotMesh)]) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
         // braziers, exit
         S.braziers.forEach((b, i) => { const o = bz[i]; if (!o) return; o.fill.scale.setScalar(Math.max(.01, b.lit ? .01 : b.p)); o.zone.material.opacity = b.lit ? 0 : .3 + Math.sin(t * 3) * .15; if (b.lit || b.p > .02) { const k = b.lit ? 1 : b.p; if (Math.hypot(b.x - cur.x, b.y - cur.z) < 26 && Math.random() < dt * 75 * k) { COL.set(Math.random() < .3 ? 0xffe08a : 0xff7a20); sparks.add(b.x + (Math.random() - .5) * .9, 1.6, b.y + (Math.random() - .5) * .9, (Math.random() - .5) * .8, 2.6 + Math.random() * 2, (Math.random() - .5) * .8, .95 * k, .75, COL, -1); } } });
         exitG.rings.forEach((r, i) => { r.position.y = lerp(r.position.y, S.exit.open ? .02 - i * .32 : .02 + i * .035, Math.min(1, dt * 2)); r.rotation.y = S.exit.open ? t * .3 * (i % 2 ? 1 : -1) : 0; });
         exitG.beam.material.uniforms.t.value = t; const bk = exitG.beam.material.uniforms.k; bk.value = lerp(bk.value, S.exit.open ? 1 + S.exitT * 2 + diving * 3 : 0, Math.min(1, dt * 2));
         // effects
         for (const m of waves) if (m.life > 0) { m.life -= dt; const k = 1 - Math.max(0, m.life / m.max), e = 1 - (1 - k) ** 3; m.scale.setScalar(.3 + m.r * e); m.material.opacity = (1 - k) * .9; if (m.life <= 0) m.visible = false; }
         for (const m of arcs) if (m.life > 0) { m.life -= dt; m.material.uniforms.k.value = 1 - Math.max(0, m.life / .24); if (m.life <= 0) m.visible = false; }
         for (const l of flashes) { l.life = Math.max(0, l.life - dt); l.intensity = l.life > 0 ? l.pw * (l.life / l.max) ** 2 : 0; }
         // Idle lights visit the nearest lit braziers
         const fires = S.braziers.filter(b => b.lit && Math.hypot(b.x - cur.x, b.y - cur.z) < 28); let fk = 0; for (const l of flashes) if (l.life <= 0 && fk < fires.length) { const b = fires[fk++]; l.position.set(b.x, 3, b.y); l.color.set(0xff9a3c); l.intensity = 95 + Math.sin(t * 13 + fk) * 12 + Math.sin(t * 7.7) * 10; }
         sparks.tick(dt);
         const u = grade.uniforms; u.hurt.value = hurt + (mine && !mine.down && mine.hp / mine.max < .3 ? .22 + Math.sin(t * 5) * .1 : 0); u.dark.value = Math.max(dark, S.phase === 'down' ? Math.max(0, S.phaseT - .9) / .6 : 0, S.phase === 'play' && S.phaseT < .6 ? 1 - S.phaseT / .6 : 0); u.cold.value = lerp(u.cold.value, frozen ? 1 : 0, Math.min(1, dt * 6)); u.t.value = t % 1;
         comp.render(dt);
         // Drop resolution if the device can't keep up, raise it again when it can
         if (!low && document.visibilityState === 'visible') { fsum += dt; if (++frames >= 60) { const ms = fsum / frames * 1000; if (ms > 21 && scale > .5) { scale = Math.max(.5, scale - .13); size(); slow = 8; } else if (ms < 17.2 && scale < 1 && slow-- < 0) { scale = Math.min(1, scale + .1); size(); slow = 14; } frames = fsum = 0; } }
      },
      // Little hero pictures for the menu, drawn with the real models
      portraits(px = 320) {
         const s = new T.Scene(), c = new T.PerspectiveCamera(26, .85, .1, 30), r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(px * .85, px); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
         const k = new T.DirectionalLight(0xfff0dc, 2.6), b = new T.DirectionalLight(0xffc080, 1.8); k.position.set(3, 5, 5); b.position.set(-4, 3, -4); s.add(k, b, new T.HemisphereLight(0xffe8c8, 0x302018, .9)); c.position.set(0, 2.5, 8.2); c.lookAt(0, 1.22, 0);
         const out = HEROES.map((h, i) => { const m = heroModel(i, glowMat()); m.group.rotation.y = i === 0 ? -.45 : .4; m.tick({ vx: 0, vy: 0, down: false, dashT: 0 }, .4, .5); m.group.scale.setScalar(i === 0 ? .94 : 1.05); s.add(m.group); r.render(s, c); const u = r.domElement.toDataURL(); s.remove(m.group); return u; });
         r.dispose(); r.forceContextLoss(); return out;
      },
   };
   return api;
}
