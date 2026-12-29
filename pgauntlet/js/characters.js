// pGAUNTLET: heroes and monsters, in 1600s castle dress. All built in code, no model files.
import * as T from 'three';
import { mergeGeometries, mergeVertices } from '../lib/three/utils/BufferGeometryUtils.js';
import { HEROES } from './sim.js';

export const FOE_GLOW = [0xb8e8ff, 0xc8a060, 0xff4a28, 0x8ad0ff, 0xff3355], BONE = 0xd9ccb0;
export const TAU = Math.PI * 2, lerp = (a, b, k) => a + (b - a) * k;
const V = new T.Vector3(), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), SC = new T.Vector3(), PI = Math.PI, { sin, cos, max, min, abs, exp } = Math;

// ---------- surfaces: [kind, metalness, roughness]. The kind picks the fine detail in charMat. ----------
const PLAIN = [0, .15, .55], CLOTH = [1, 0, .92], LEATHER = [2, 0, .58], STEEL = [3, .9, .45], SKIN = [4, 0, .55], HAIR = [5, 0, .86], WOOD = [6, 0, .68], STONE = [7, 0, .93], MAIL = [8, .8, .42], GILT = [3, .95, .36], RUST = [3, .55, .68];

// ---------- shapes ----------
let detail = 1; // below 1 builds lighter models for phones
export const lathe = (pts, n = 14) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n);
export const box = (x, y, z) => new T.BoxGeometry(x, y, z), ball = (r, d = 1) => new T.IcosahedronGeometry(r, d), cyl = (a, b, h, n = 8) => new T.CylinderGeometry(a, b, h, n), cone = (r, h, n = 6) => new T.ConeGeometry(r, h, n), torus = (r, t, a = TAU, n = 20) => new T.TorusGeometry(r, t, 6, n, a);
export function plate(pts, d = .05, bevel = 0) { const s = new T.Shape(pts.map(p => new T.Vector2(...p))); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: d * .8, bevelSegments: 1 }); g.translate(0, 0, -d / 2); return g; }
const orb = (r, n = 12) => new T.SphereGeometry(r, max(6, Math.round(n * detail)), max(4, Math.round(n * .7 * detail)));
const dome = (r, th = PI / 2, n = 18) => new T.SphereGeometry(r, max(8, Math.round(n * detail)), max(4, Math.round(8 * detail)), 0, TAU, 0, th);
const tube = (pts, r, n = 12, k = 6) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, k);
const spline = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
function grid(rows, cols, at, wrap) {
   const P = [], I = [], w = wrap ? cols : cols - 1;
   for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) P.push(...at(i, j));
   for (let j = 0; j < rows - 1; j++) for (let i = 0; i < w; i++) { const a = j * cols + i, b = j * cols + (i + 1) % cols; I.push(a, b, a + cols, b, b + cols, a + cols); }
   return { P, I };
}
const solid = (P, I) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
// Smooth body through oval rings, listed from the bottom up: [y, width, depth, x, z]. f(angle, height 0 to 1) bends the outline, angle 0 is the front.
function loft(keys, { n = 18, sub = 3, f = null, open = false } = {}) {
   n = max(7, Math.round(n * detail)); sub = max(1, Math.round(sub * detail)); const rows = [], K = i => keys[max(0, min(keys.length - 1, i))];
   for (let i = 0; i < keys.length - 1; i++) for (let s = 0; s < sub; s++) rows.push([0, 1, 2, 3, 4].map(c => { const v = spline(K(i - 1)[c] || 0, K(i)[c] || 0, K(i + 1)[c] || 0, K(i + 2)[c] || 0, s / sub); return c === 1 || c === 2 ? max(.001, v) : v; }));
   rows.push([0, 1, 2, 3, 4].map(c => K(keys.length - 1)[c] || 0));
   const { P, I } = grid(rows.length, n, (i, j) => { const a = i / n * TAU, [y, rx, rz, x, z] = rows[j], k = f ? f(a > PI ? a - TAU : a, j / (rows.length - 1)) : 1; return [x + sin(a) * rx * k, y, z + cos(a) * rz * k]; }, true);
   if (!open) for (const j of [0, rows.length - 1]) { const c = P.length / 3, r = rows[j], b = j * n; P.push(r[3], r[0], r[4]); for (let i = 0; i < n; i++) j ? I.push(b + i, b + (i + 1) % n, c) : I.push(b + (i + 1) % n, b + i, c); }
   return solid(P, I);
}
// Thin cloth or metal surface from f(across 0 to 1, down 0 to 1)
function sheet(nu, nv, f) { nu = max(5, Math.round(nu * detail)); nv = max(4, Math.round(nv * detail)); const { P, I } = grid(nv, nu, (i, j) => f(i / (nu - 1), j / (nv - 1)), false); return solid(P, I); }

// Every part stores its colour, surface and glow per vertex, so a whole figure draws in one call.
// l = [swing, height of the joint] lets a monster's limb swing while it walks.
export function part(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = 1, g = 0, m = PLAIN, l = [0, 0] } = {}) {
   geo = geo.index ? geo.toNonIndexed() : geo.clone();
   for (const k of Object.keys(geo.attributes)) if (!['position', 'normal'].includes(k)) geo.deleteAttribute(k);
   geo.applyMatrix4(M.compose(V.set(...p), Q.setFromEuler(E.set(...r)), Array.isArray(s) ? SC.set(...s) : SC.setScalar(s)));
   // A missing normal turns into an invalid pixel on the graphics card, so point any bad one up
   const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) if (!(Math.hypot(N.getX(i), N.getY(i), N.getZ(i)) > .01)) N.setXYZ(i, 0, 1, 0);
   const n = N.count, c = new T.Color(color), col = new Float32Array(n * 3), a = new Float32Array(n * 4), b = new Float32Array(n * 3);
   for (let i = 0; i < n; i++) { c.toArray(col, i * 3); a.set([g, m[1], m[2], m[0]], i * 4); b.set([l[0], l[1], 1], i * 3); }
   geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.setAttribute('aSurf', new T.BufferAttribute(a, 4)); geo.setAttribute('aLimb', new T.BufferAttribute(b, 3));
   return geo;
}
// Merge parts and bake soft contact shadow into the creases: mark the filled cells, then see how open each vertex is.
const DIRS = Array.from({ length: 26 }, (_, i) => { const y = 1 - (i + .5) / 13, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [cos(a) * r, y, sin(a) * r]; });
function fuse(geos) {
   const g = mergeGeometries(geos), P = g.attributes.position.array, N = g.attributes.normal.array, A = g.attributes.aLimb.array, C = .045; g.computeBoundingBox();
   const o = g.boundingBox.min, z = g.boundingBox.max, nx = Math.ceil((z.x - o.x) / C) + 3, ny = Math.ceil((z.y - o.y) / C) + 3, nz = Math.ceil((z.z - o.z) / C) + 3, fill = new Uint8Array(nx * ny * nz);
   const cell = (x, y, w) => { const i = Math.floor((x - o.x) / C) + 1, j = Math.floor((y - o.y) / C) + 1, k = Math.floor((w - o.z) / C) + 1; return i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz ? -1 : (k * ny + j) * nx + i; };
   for (let i = 0; i < P.length; i += 9) for (const [a, b, c] of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [.5, .5, 0], [0, .5, .5], [.5, 0, .5], [.33, .33, .34]]) fill[cell(P[i] * a + P[i + 3] * b + P[i + 6] * c, P[i + 1] * a + P[i + 4] * b + P[i + 7] * c, P[i + 2] * a + P[i + 5] * b + P[i + 8] * c)] = 1;
   for (let i = 0; i < P.length; i += 3) {
      let hit = 0, all = 0; const a = N[i], b = N[i + 1], c = N[i + 2], x = P[i] + a * C * 1.3, y = P[i + 1] + b * C * 1.3, w = P[i + 2] + c * C * 1.3;
      for (const d of DIRS) { const k = d[0] * a + d[1] * b + d[2] * c; if (k < .2) continue; all += k; for (const s of [1, 2.2, 3.8, 6]) { const q = cell(x + d[0] * C * s, y + d[1] * C * s, w + d[2] * C * s); if (q >= 0 && fill[q]) { hit += k * (1 - s / 8); break; } } }
      A[i + 2] = 1 - hit / all;
   }
   return g;
}

// ---------- materials ----------
// Plain glowing parts: braziers, loot, generators
export function glowMat(opts = {}) {
   const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .15, ...opts });
   m.onBeforeCompile = s => {
      s.vertexShader = 'attribute vec4 aSurf; varying float vGlow;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aSurf.x;');
      s.fragmentShader = 'varying float vGlow;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * vGlow; float rim = pow(clamp(1. - abs(dot(normalize(vNormal + 1e-5), normalize(vViewPosition))), 0., 1.), 3.); totalEmissiveRadiance += vColor.rgb * rim * .55;');
   };
   return m;
}
// Characters: hammered steel, woven cloth, leather grain, mail rings, hair, wood and stone, all worked out per pixel.
// Fine patterns fade out before they get smaller than a pixel, so nothing shimmers from the high camera.
export function charMat(env, power = 1) {
   const m = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, envMap: env, envMapIntensity: power });
   m.onBeforeCompile = s => {
      s.vertexShader = 'attribute vec4 aSurf; attribute vec3 aLimb; attribute vec2 aStep; varying vec4 vSurf; varying vec3 vAt; varying float vOpen;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
         vSurf = aSurf; vAt = aLimb.x > 5. ? vec3(aLimb.xy, 0.) : position; vOpen = aLimb.z;
         if (aLimb.x != 0. && aLimb.x < 5.) { float w = aLimb.x * sin(aStep.x), y = transformed.y - aLimb.y, z = transformed.z; transformed.y = aLimb.y + y * cos(w) - z * sin(w); transformed.z = y * sin(w) + z * cos(w); }
         if (aStep.y != 0.) { float w = aStep.y * smoothstep(1.25, .45, position.y), x = transformed.x, z = transformed.z; transformed.x = x * cos(w) + z * sin(w); transformed.z = z * cos(w) - x * sin(w); } // monsters' hips and legs trail their shoulders in a turn`);
      s.fragmentShader = `varying vec4 vSurf; varying vec3 vAt; varying float vOpen;
         float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
         float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
         float seen(float freq){ vec3 w = fwidth(vAt) * freq; return clamp(1.4 - max(w.x, max(w.y, w.z)) * 2., 0., 1.); }
         float fine(vec3 k, float freq){ float a = seen(freq); return a > 0. ? (vn(vAt * k * freq) - .5) * a : 0.; }
         ` + s.fragmentShader
         .replace('#include <color_fragment>', `#include <color_fragment>
         int kind = int(vSurf.w + .5); float bump = 0., tone = 1., rgh = vSurf.z, met = vSurf.y; vec3 one = vec3(1.); float big = fine(one, 7.), mid = fine(one, 24.);
         if (kind == 1) { float a = seen(170.); bump = big * .022 + mid * .003 + a * .0009 * sin(vAt.x * 560. + vAt.z * 560.) * sin(vAt.y * 560.); tone = 1. + big * .5 + mid * .3; }
         else if (kind == 2) { float g = fine(one, 60.); bump = big * .012 + mid * .009 + g * .004; tone = 1. + big * .6 + mid * .35 + g * .25; rgh += mid * .35; }
         else if (kind == 3) { float sc = fine(vec3(1., .12, 1.), 90.) + fine(vec3(.15, 1., .3), 110.); bump = big * .009 + mid * .002 + sc * .0003; tone = 1. + big * .34 + mid * .12 + sc * .07; rgh += big * .3 + mid * .14 + sc * .07 + (1. - vOpen) * .3; }
         else if (kind == 4) { bump = mid * .003 + fine(one, 80.) * .0012; tone = 1. + big * .09 + mid * .12; }
         else if (kind == 5) { float g = fine(vec3(1., .07, 1.), 85.); bump = g * .006 + big * .01; tone = 1. + g * .9 + big * .3; }
         else if (kind == 6) { float g = fine(vec3(1., 1., .1), 60.); bump = g * .005; tone = 1. + g * .7 + big * .3; }
         else if (kind == 7) { float g = fine(one, 55.); bump = big * .05 + mid * .02 + g * .006; tone = 1. + big * .8 + mid * .45 + g * .3; }
         else if (kind == 8) { float a = seen(30.); vec2 q = vec2(atan(vAt.x, vAt.z) * 11., vAt.y * 34.); q.x += .5 * mod(floor(q.y), 2.); q = fract(q) - .5; float ring = 1. - smoothstep(.06, .17, abs(length(q) - .33)); bump = ring * a * .008; tone = mix(.62, .3 + ring * .95, a); }
         // grime gathers in the creases, open edges stay clean
         diffuseColor.rgb *= max(tone, .1) * mix(.3, 1.06, vOpen) ;`)
         .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rgh, .12, 1.);')
         .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = met;')
         .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
         { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), rx = cross(py, normal), ry = cross(normal, px); float det = dot(px, rx) * faceDirection; vec3 gr = sign(det) * (dFdx(bump) * rx + dFdy(bump) * ry); vec3 nn = abs(det) * normal - gr; if (dot(nn, nn) > 1e-20) normal = normalize(nn); }`)
         .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
         float edge = pow(clamp(1. - abs(dot(normal, normalize(vViewPosition))), 0., 1.), 3.); totalEmissiveRadiance += vColor.rgb * (vSurf.x + edge * (kind == 1 ? .12 : .08) * vOpen);`)
         .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vOpen; reflectedLight.indirectSpecular *= vOpen * vOpen; reflectedLight.directSpecular *= mix(.35, 1., vOpen);');
   };
   return m;
}
// What polished steel reflects: a dark hall with torches and one high window
export function hallLight(gl) {
   const s = new T.Scene(), lamp = (x, y, z, w, h, hex, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
   s.add(new T.Mesh(new T.BoxGeometry(20, 12, 20), new T.MeshBasicMaterial({ color: 0x2a2521, side: T.BackSide })));
   lamp(0, 5.6, 2, 7, 5, 0xdfe6f2, 3.4); lamp(-8, 2, 5, 2, 5, 0xffa050, 7); lamp(8, 2.5, 3, 2, 5, 0xffa050, 6); lamp(3, 1.5, 9, 3, 4, 0xffd8a8, 3); lamp(-2, 3, -9, 5, 3, 0x7f9cd0, 3.5);
   const p = new T.PMREMGenerator(gl), t = p.fromScene(s, .02).texture; p.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return t;
}

// ---------- shared anatomy ----------
const HIP = 1.12, both = f => [-1, 1].flatMap(f), hoop = (y, rx, rz, t, x = 0, z = 0) => ({ geo: torus(1, t / max(rx, rz), TAU, Math.round(26 * detail)), p: [x, y, z], r: [PI / 2, 0, 0], s: [rx, rz, max(rx, rz)] });
const trim = (col, m, ...a) => { const { geo, ...o } = hoop(...a); return part(geo, col, { ...o, m }); };
const bump = (x, at, w) => exp(-((x - at) ** 2) / (w * w));
const rivets = (n, rx, rz, y, col, r = .012, from = 0, to = TAU, z = 0) => Array.from({ length: n }, (_, i) => { const a = from + (to - from) * i / n; return part(orb(r, 6), col, { p: [sin(a) * rx, y, cos(a) * rz + z], m: GILT }); });
// A strand of hair: a tube that thins toward both ends
function strand(pts, r, n = 14, k = 6, tip = .12) {
   const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), g = new T.TubeGeometry(c, n, r, k), P = g.attributes.position, o = new T.Vector3();
   for (let i = 0; i <= n; i++) { c.getPointAt(i / n, o); const q = max(tip, sin(min(1, i / n * .9 + .08) * PI) ** .55); for (let j = 0; j <= k; j++) { const a = i * (k + 1) + j; V.fromBufferAttribute(P, a).sub(o).multiplyScalar(q).add(o); P.setXYZ(a, V.x, V.y, V.z); } }
   return g;
}
// Strands combed down over a beard shaped by the same rings as its loft
const combed = (keys, n, wide, r, A, B, mid = 0) => Array.from({ length: n }, (_, i) => { const a = mid + (i / (n - 1) - .5) * wide; return part(strand(keys.slice().reverse().map((k, j) => { const b = a + sin(j * 1.7 + i * 2.1) * .07; return [sin(b) * k[1] * 1.03, k[0] + sin(i * 2.6) * .006, (k[4] || 0) + cos(b) * k[2] * 1.03]; }), r * (.8 + (i * 5 % 4) * .15), 16, 6), i % 3 ? A : B, { m: HAIR }); });
// One sculpted surface: skull rings, then brow, sockets, cheekbones, nose, lips and chin pushed in or out of the front.
// man 0 to 1 sets the weight of brow, jaw and chin; age 0 to 1 sinks the cheeks and lines the skin.
const SKULL = [[1.935, .012, .014, .06], [1.947, .036, .044, .062], [1.962, .06, .07, .048], [2.01, .086, .102, .02], [2.07, .097, .117, .006], [2.13, .103, .125, 0], [2.19, .106, .132, -.008], [2.25, .094, .118, -.014], [2.3, .058, .075, -.02], [2.318, .006, .008, -.02]];
function head(skin, { brow = 0x4a3524, lip = 0x9a5a4a, eye = 0x4a6a78, ears = 0, lash = .0017, man = .5, age = 0, wide = 1 } = {}) {
   const G = (x, y, u, v, w, h) => exp(-(((x - u) / w) ** 2) - ((y - v) / h) ** 2), step = (a, b, x) => { x = max(0, min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
   const ring = y => { let i = 0; while (i < SKULL.length - 2 && y > SKULL[i + 1][0]) i++; const K = q => SKULL[max(0, min(SKULL.length - 1, q))], t = (y - K(i)[0]) / (K(i + 1)[0] - K(i)[0]), r = [1, 2, 3].map(c => spline(K(i - 1)[c], K(i)[c], K(i + 1)[c], K(i + 2)[c], t)); r[0] = max(.004, r[0]) * wide * (1 + (man - .4) * .13 * G(0, y, 0, 1.995, 1, .04) - .05 * age * G(0, y, 0, 2.035, 1, .03)); r[1] = max(.004, r[1]); return r; };
   const relief = (x, y) => { x = abs(x); const n = max(0, min(1, (2.135 - y) / .085)), nose = (.004 + (.027 + man * .005) * n ** 1.25) * step(2.027, 2.049, y) * step(2.17, 2.12, y);
      return nose * exp(-((x / (.0075 + n * .0045 + man * .001)) ** 2)) + .011 * G(x, y, .0145, 2.0435, .0068, .0075) - .0025 * G(x, y, .0075, 2.0345, .004, .003) // nose, wings, nostrils
         - .0135 * G(x, y, .039, 2.107, .019, .0135) - .004 * G(x, y, .02, 2.108, .008, .012) + (.0025 + man * .0055) * G(x, y, .034, 2.139, .026, .0095) + man * .003 * G(x, y, 0, 2.142, .015, .012) // sockets, brow
         + .0065 * G(x, y, .06, 2.072, .02, .015) - (.003 + man * .002 + age * .006) * G(x, y, .056, 2.024, .017, .02) // cheekbones, hollows
         + .0055 * G(x, y, 0, 2.01, .03, .02) - .0022 * G(x, y, 0, 2.024, .0042, .008) + .006 * G(x, y, .006, 2.0125, .013, .0045) + (.0078 - man * .001) * G(x, y, 0, 1.9995, .0145, .0052) - .0052 * G(x, y, 0, 2.0062, .024, .0021) // lips
         - .004 * G(x, y, 0, 1.987, .018, .0055) + (.006 + man * .005) * G(x, y, man * .008, 1.968, .016 + man * .006, .011) // chin
         - (.0012 + age * .003) * G(x - (2.045 - y) * .55, y, .024, 2.03, .0038, .018) - age * .0016 * (.5 + .5 * sin(y * 620)) * G(x, y, 0, 2.18, .06, .02) - age * .003 * G(x, y, .036, 2.084, .014, .004); }; // folds and lines
   const point = (a, y) => { const [rx, rz, z] = ring(y), x = sin(a) * rx, f = max(0, cos(a)), d = relief(x, y) * step(0, .35, f); return [x + sin(a) * d * .35, y, z + cos(a) * rz + d]; }, front = (x, y) => point(Math.asin(max(-1, min(1, x / ring(y)[0]))), y)[2];
   const ys = []; for (let y = 1.935; y < 2.318; y += (y > 1.99 && y < 2.055 ? .0024 : y < 2.16 ? .0042 : .012) / detail) ys.push(y); ys.push(2.318);
   const n = Math.round(76 * detail), { P, I } = grid(ys.length, n, (i, j) => { const t = i / n * 2 - 1; return point(PI * (.4 * t + .6 * t ** 3), ys[j]); }, true), face = part(solid(P, I), skin, { m: SKIN }), at = face.attributes.position, col = face.attributes.color;
   const base = new T.Color(skin), lips = new T.Color(lip), flush = base.clone().multiply(new T.Color(1.12, .74, .68)), dark = base.clone().multiplyScalar(.32), o = new T.Color(), beard = base.clone().lerp(new T.Color(brow), .35);
   for (let i = 0; i < at.count; i++) { const x = abs(at.getX(i)), y = at.getY(i); if (at.getZ(i) < .03) continue; // paint the skin: warm cheeks and nose, shaded sockets, lips
      o.copy(base).lerp(flush, min(.6, .42 * G(x, y, .058, 2.055, .024, .02) + .35 * G(x, y, 0, 2.048, .014, .012) + .2 * G(x, y, 0, 1.97, .02, .012))).lerp(dark, .3 * G(x, y, .038, 2.108, .02, .011) + .45 * G(x, y, .0078, 2.0345, .0034, .0024)).lerp(beard, man * .3 * step(2.045, 2.02, y));
      const up = .0095 * (1 - (x / .025) ** 2) - .0022 * G(x, y, 0, y, .004, 1), lo = .0105 * (1 - (x / .022) ** 2), q = y - 2.0062; o.lerp(lips, .85 * (q > 0 ? step(up + .001, up - .002, q) : step(lo + .001, lo - .0025, -q)) * (x < .025 ? 1 : 0)).lerp(dark, .8 * G(x, y, 0, 2.0062, .021, .0015)); o.toArray(col.array, i * 3); }
   const iris = new T.Color(eye).multiplyScalar(.6), ez = front(.039, 2.105) - .0085, shift = ez - .099, lid = base.clone().lerp(dark, .12);
   return [face,
      part(loft([[1.8, .075, .075, 0, -.02], [1.9, .062, .068, 0, -.012], [2.02, .066, .07, 0, -.01]], { n: 14 }), skin, { m: SKIN }),
      ...both(s => [// dull eyeball, iris, pupil, a wet glint, both lids, and lashes along the upper one
         part(orb(.0165, 14), 0x9a8f84, { p: [s * .039, 2.105, ez], m: [4, 0, .3] }), part(orb(.0088, 12), iris, { p: [s * .038, 2.105, .1105 + shift], s: [1, 1, .62], m: [4, 0, .25] }), part(orb(.0044, 8), 0x050404, { p: [s * .038, 2.105, .1148 + shift], s: [1, 1, .5], m: [4, 0, .2] }), part(orb(.0012, 6), 0xd8d4cc, { p: [s * .038 + .0025, 2.108, .1168 + shift], m: [4, 0, .2] }),
         part(dome(.0186, 1.34, 20), lid, { p: [s * .039, 2.105, ez], r: [.12, 0, s * -.1], s: [1.18, 1, 1.01], m: SKIN }), part(dome(.0182, 1.04, 20), lid, { p: [s * .039, 2.105, ez], r: [PI - .1, 0, 0], s: [1.18, 1, 1.01], m: SKIN }),
         part(tube([[s * .0195, 2.103, .108], [s * .029, 2.1095, .1166], [s * .041, 2.1105, .1184], [s * .052, 2.108, .1125], [s * (.0575 + lash * 1.5), 2.106 + lash, .104]].map(p => [p[0], p[1], p[2] + shift]), lash, 10, 5), 0x120c08, { m: HAIR }), ...(lash > .002 ? [0, 1, 2, 3].map(i => part(cone(.0016, .011, 4), 0x120c08, { p: [s * (.036 + i * .0065), 2.1145 - i * .0008, .1195 - i * i * .0012 + shift], r: [1.0, 0, s * -(.15 + i * .28)], m: HAIR })) : []),
         ...[0, 1, 2].map(i => part(strand([[.014, 2.1315], [.03, 2.139], [.047, 2.1425], [.066, 2.134]].map(([x, y], j) => { const h = y + (i - 1) * .0026 * (1 - j * .22) - man * .003; return [s * (x + i * .001), h, front(x, h) + .0012]; }), .0024 + man * .0014, 12, 5), brow, { m: HAIR })),
         ...(ears ? [part(plate([[0, -.03], [.03, -.02], [ears, .1], [.02, .035], [0, .03]].map(([x, y]) => [s * x, y]), .012, .004), skin, { p: [s * .098, 2.09, -.01], r: [0, s * .55, 0], m: SKIN })] : [part(orb(.028, 10), lid, { p: [s * .104 * wide, 2.085, -.012], s: [.3, 1, .66], m: SKIN }), part(tube([[.108, 2.068, .004], [.114, 2.09, .008], [.119, 2.112, -.006], [.119, 2.104, -.026], [.114, 2.078, -.026], [.108, 2.058, -.008]].map(p => [s * p[0] * wide, p[1], p[2]]), .0048, 16, 6), skin, { m: SKIN })])]),
   ];
}
// Heads are drawn long and narrow. This sets the true proportions, hair and helmet included, and seats them on the neck.
const lower = (d, list) => list.map(g => g.translate(0, -1.93, 0).scale(1.12, .87, 1.05).translate(0, 1.93 - d * .6, 0));
// Long loose hair, swept back off the brow in streams that read from above. The crown stays put; the hanging locks swing.
function mane(A, B, len, { n = 15, wide = .075 } = {}) {
   const a0 = new T.Color(A), b0 = new T.Color(B), tint = i => b0.clone().lerp(a0, .5 + .5 * abs(sin(i * 12.9)));
   const crown = [part(loft([[2.07, .108, .1, 0, -.045], [2.15, .118, .126, 0, -.03], [2.23, .115, .136, 0, -.018], [2.295, .08, .1, 0, -.02], [2.32, .016, .02, 0, -.02]], { n: 26, f: (a, v) => 1 - .3 * bump(a, 0, .75) * bump(v, 0, .5) }), B, { m: HAIR })], hang = [];
   const lock = (a, i, r, l, w) => hang.push(part(loft([1, .8, .55, .28, 0].map((t, j) => { const q = r + wide * t ** .8, k = sin(t * 6.5 + i * 1.9) * .02 * t; return [2.09 - t * l, [.003, .02, .029, .027, .02][j] * w, [.003, .015, .02, .02, .016][j] * w, sin(a) * q + cos(a) * k, cos(a) * (q + .015) - .03 - t * .02 + sin(a) * k]; }), { n: 7, sub: 3 }), tint(i + 7), { m: HAIR }));
   const M = 41; for (let i = 0; i < M; i++) { // over the top, front to back
      const u = i / (M - 1) * 2 - 1, up = [.004, .006, .012, .006, .002, 0], w = .0098 + (i * 5 % 4) * .0016;
      const lead = -1.2 + abs(u) ** 2 * .1 + (i * 7 % 5) * .035; crown.push(part(strand([lead, -.75, -.2, .4, 1, 1.6].map((q, j) => { const th = u * 1.22 + sin(q * 2.2 + i * 2.3) * .07, k = (j ? 1.02 : .9) + (i * 3 % 5) * .008; return [sin(th) * .118 * k, 2.185 + cos(th) * cos(q) * .142 * k + up[j], cos(th) * -sin(q) * .142 * k - .015]; }), w, 20, 6, .2), tint(i), { m: HAIR }));
   }
   for (const s of [-1, 1]) for (let i = 0; i < n; i++) { // round the sides, then loose
      const q = i / (n - 1), a = s * lerp(1.0, PI - .1, q), on = (el, k) => [sin(a) * cos(el) * .118 * k, 2.185 + sin(el) * .142 * k, cos(a) * cos(el) * .14 * k - .015];
      crown.push(part(strand([on(.72, .99), on(.3, 1.07), [sin(a) * .134, 2.08, cos(a) * .149 - .03], [sin(a) * .148, 1.97, cos(a) * .163 - .034]], .02 + (i % 3) * .002, 14, 6, .25), tint(i + 31 * s), { m: HAIR }));
      lock(a, i + (s > 0 ? 20 : 0), .13, len * (.72 + .28 * q + (i * 5 % 4) * .035), 1.1);
   }
   for (let i = 0; i < 11; i++) lock(PI + (i / 10 - .5) * 2.6, i + 40, .1, len * (.9 + (i % 3) * .06), 1.35);
   return [crown, hang];
}
const FUR = 0x5a4a3a, FUR_D = 0x3a2e24, tuft = (n, y, rx, rz, len, x = 0, z = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, l = len * (.75 + (i * 7 % 5) * .12); return part(cone(.024, l, 4), i % 3 ? FUR : FUR_D, { p: [x + sin(a) * rx, y - l * .3, z + cos(a) * rz], r: [PI - cos(a) * .35, 0, sin(a) * .35], m: HAIR }); });
// Closed hand around a grip that runs front to back
const fist = (col, m, k = 1) => [part(orb(.052 * k, 10), col, { p: [0, -.4, 0], s: [.85, 1.05, .95], m }), ...[0, 1, 2, 3].map(i => part(new T.CapsuleGeometry(.0145 * k, .05 * k, 2, 6), col, { p: [.028 * k, -.43 * k - (1 - k) * .4, (-.036 + i * .024) * k], r: [0, 0, 1.0], m })), part(new T.CapsuleGeometry(.016 * k, .045 * k, 2, 6), col, { p: [-.03 * k, -.4, .04 * k], r: [.5, 0, -.5], m })];
const boot = (col, m, k = 1) => [part(loft([[-.095, .04, .038, 0, .03], [-.05, .06, .062, 0, 0], [.04, .056, .058, 0, .008], [.14, .066, .042, 0, .03], [.22, .054, .03, 0, .04], [.262, .018, .014, 0, .045]].map(r => [r[0], r[1] * k, r[2] * k, 0, r[4]]), { n: 14 }), col, { r: [PI / 2, 0, 0], p: [0, -.01, 0], m }), part(loft([[-.1, .045, .012], [0, .062, .012], [.15, .07, .012], [.262, .03, .01]], { n: 12, sub: 2 }), 0x17110c, { r: [PI / 2, 0, 0], p: [0, -.08, 0], m: LEATHER }), part(box(.09, .035, .08), 0x17110c, { p: [0, -.09, -.05], m: LEATHER })];
const thigh = (col, m, k = 1) => part(loft([[-.56, .066 * k, .072 * k, 0, .004], [-.4, .08 * k, .086 * k], [-.18, .1 * k, .108 * k], [.04, .108 * k, .115 * k]], { n: 14 }), col, { m });
const shin = (col, m, k = 1) => part(loft([[-.5, .046 * k, .052 * k], [-.36, .054 * k, .06 * k, 0, -.008], [-.18, .074 * k, .082 * k, 0, -.02], [-.04, .066 * k, .072 * k], [.04, .062 * k, .068 * k]], { n: 14 }), col, { m });
const upperArm = (col, m, k = 1, f = null) => part(loft([[-.4, .05 * k, .052 * k], [-.24, .064 * k, .068 * k], [-.08, .074 * k, .08 * k], [.05, .06 * k, .066 * k]], { n: 14, f }), col, { m });
const foreArm = (col, m, k = 1) => part(loft([[-.36, .036 * k, .038 * k], [-.2, .05 * k, .052 * k], [-.06, .058 * k, .06 * k], [.03, .05 * k, .052 * k]], { n: 14 }), col, { m });

// A jointed body. Arms and legs bend to reach a point, so hands stay on their weapon and feet on the floor.
function rig(mat) {
   const g = new T.Group(), body = new T.Group(), pivot = new T.Group(), up = new T.Group(), arms = [], legs = []; g.add(body); body.add(pivot); pivot.position.y = HIP; up.position.y = -HIP; pivot.add(up);
   const add = (geos, to) => { const m = new T.Mesh(fuse(geos), mat); m.castShadow = m.receiveShadow = true; to.add(m); return m; };
   const limb = (to, S, a, b, A, B) => { const u = new T.Group(), l = new T.Group(); u.position.set(...S); to.add(u, l); add(A, u); add(B, l); return { u, l, S: new T.Vector3(...S), a, b }; };
   const arm = (s, A, B, x = .25) => arms.push(limb(up, [s * x, 1.74, -.01], .38, .4, A, B));
   const leg = (s, A, B, F) => { const l = limb(body, [s * .105, HIP - .02, 0], .52, .5, A, B); l.f = new T.Group(); body.add(l.f); add(F, l.f); l.s = s; legs.push(l); };
   return { g, body, pivot, up, arms, legs, add, arm, leg };
}
const DOWN = new T.Vector3(0, -1, 0), dA = new T.Vector3(), dB = new T.Vector3(), el = new T.Vector3();
const wrap = a => a - TAU * Math.round(a / TAU);
function reach(L, x, y, z, px, py, pz) {
   dA.set(x, y, z).sub(L.S); const d = max(.05, min(L.a + L.b - .002, dA.length())), k = max(-1, min(1, (L.a * L.a + d * d - L.b * L.b) / (2 * L.a * d))); dA.normalize();
   dB.set(px, py, pz); dB.addScaledVector(dA, -dB.dot(dA)).normalize(); el.copy(dA).multiplyScalar(k).addScaledVector(dB, Math.sqrt(1 - k * k));
   L.u.quaternion.setFromUnitVectors(DOWN, el); el.multiplyScalar(L.a).add(L.S); L.l.position.copy(el); dB.set(x, y, z).sub(el).normalize(); L.l.quaternion.setFromUnitVectors(DOWN, dB);
}
// A cape or gown as simulated cloth: a net of points pinned along the shoulders or waist, pulled by gravity, held back by the air, kept off
// the body and the floor. The drawn sheet is a smooth surface through the net with fine pleats added.
// What loose hair must stay outside of: the collar and the cape, as a height map. Heights point up and back and rows run down and back, so
// the map holds whether the cape hangs or streams.
const BX = 13, BT = 13, R2 = Math.SQRT1_2;
function shell(collar) {
   const raw = new Float32Array(BX * BT), map = new Float32Array(BX * BT), put = (x, y, z) => { const i = Math.round((x + .42) / .07), j = Math.round(((-z - y) * R2 + 1.2) / .06); if (i >= 0 && i < BX && j >= 0 && j < BT) raw[j * BX + i] = max(raw[j * BX + i], (y - z) * R2); };
   return { fill(at, inv) { raw.fill(1.2); for (const p of collar) put(...p); for (let i = 0; i < at.length; i += 3) { V.set(at[i], at[i + 1], at[i + 2]).applyMatrix4(inv); put(V.x, V.y, V.z); }
         for (let j = 0; j < BT; j++) for (let i = 0; i < BX; i++) { let h = 0; for (let b = max(0, j - 1); b <= min(BT - 1, j + 1); b++) for (let a = max(0, i - 1); a <= min(BX - 1, i + 1); a++) h = max(h, raw[b * BX + a]); map[j * BX + i] = h; } },
      push(P, j, hold) { const x = (P[j] + .42) / .07, t = ((-P[j + 2] - P[j + 1]) * R2 + 1.2) / .06; if (x < 0 || t < 0 || x >= BX - 1 || t >= BT - 1) return; const a = x | 0, b = t | 0, u = x - a, v = t - b, k = b * BX + a, top = lerp(lerp(map[k], map[k + 1], u), lerp(map[k + BX], map[k + BX + 1], u), v) + .012, gap = top - (P[j + 1] - P[j + 2]) * R2 + .06;
         if (gap > 0) { const d = (gap - .06 + .06 * exp(-gap / .06)) * hold * R2; P[j + 1] += d; P[j + 2] -= d; } } };
}
// Values between keys [time, ...values], eased from each to the next
function track(keys, t) { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], k = max(0, min(1, (t - a[0]) / (b[0] - a[0]))), e = k * k * (3 - 2 * k); return a.slice(1).map((v, j) => lerp(v, b[j + 1], e)); }
// Special powers. move: time, jump, crouch, turn, lean. hold: time, then where the weapon goes and how it points.
const POWER = [
   { len: 1.1, move: [[0, 0, 0, 0, 0], [.08, .3, 0, 0, -.4], [.16, 0, -.24, 0, .55], [.65, 0, -.24, 0, .5], [1.1, 0, 0, 0, 0]], hold: [[0, 0, 2.05, .05, -1.9, 0, 0], [.07, 0, 2.05, .05, -1.9, 0, 0], [.16, 0, 1.25, .6, -.04, 0, 0], [1.1, 0, 1.25, .6, -.04, 0, 0]] },
   { len: 1.05, move: [[0, 0, 0, 0, 0], [.14, .3, 0, 1.6, -.12], [.5, .55, 0, TAU * 1.4, -.16], [.84, 0, -.16, TAU * 2, .12], [1.05, 0, 0, TAU * 2, 0]] },
   { len: 1.6, move: [[0, 0, 0, 0, 0], [.16, .55, 0, 0, -.16], [1.15, .62, 0, 0, -.12], [1.4, 0, -.16, 0, .12], [1.6, 0, 0, 0, 0]], hold: [[0, -.36, 1.92, .24, -1.45, 0, 0], [1.6, -.36, 1.92, .24, -1.45, 0, 0]] },
   { len: 1.4, move: [[0, 0, 0, 0, 0], [.08, .12, .04, 0, -.18], [.17, 0, -.1, 0, .16], [1, 0, -.08, 0, .1], [1.4, 0, 0, 0, 0]], hold: [[0, -.36, 1.85, .34, .04, 0, 0], [.08, -.36, 1.85, .34, .04, 0, 0], [.17, -.34, 1.16, .5, .04, 0, 0], [1.4, -.34, 1.16, .5, .04, 0, 0]] },
];
// Dying. hips: time, x, y, z, pitch, roll, turn, bend, twist. Then the two feet and two hands on the floor plan, [x, y, z] each, turned with the body.
const side = (s, turn, slow = 1) => ({ hips: [[0, 0, 1.12, 0, 0, 0, 0, 0, 0], [.16, 0, 1.03, -.14, -.14, 0, turn * .25, -.28, .3 * s], [.42, 0, .57, .02, .05, 0, turn * .6, .34, 0], [.68 * slow, 0, .55, .04, .09, .06 * s, turn * .7, .48, .1 * s], [1.08 * slow, -.2 * s, .25, .12, .34, 1.4 * s, turn, .3, -.5 * s], [1.16 * slow, -.22 * s, .29, .12, .32, 1.34 * s, turn, .26, -.45 * s], [1.28 * slow, -.23 * s, .24, .12, .34, 1.42 * s, turn, .3, -.5 * s]],
   feet: s => [[.72, .1, -.3], [.42, .12, -.5]], hands: s => [[-1.35, .09, .5], [-.55, .1, .78]], s });
const FALL = [side(1, .35, 1.1), side(-1, 2.6, .92), side(-1, -.9),
   { hips: [[0, 0, 1.12, 0, 0, 0, 0, 0, 0], [.2, 0, 1.04, -.08, -.08, 0, 0, -.2, 0], [.55, 0, .57, 0, .05, 0, .1, .2, 0], [.85, 0, .56, 0, .1, .04, .12, .55, 0], [1.22, .05, .28, -.1, 1.3, .22, .3, .12, .25], [1.4, .05, .25, -.1, 1.36, .24, .3, .1, .3]], feet: () => [[.3, .1, -.85], [-.22, .1, -.98]], hands: () => [[-.62, .09, .55], [.42, .09, 1.15]], s: 1 }];
const DROP = .36, KNEEL = [[.17, .1, -.44], [-.17, .1, -.44]];
const NY = 10, STEP = 1 / 90;
function cloth(g, mat, chain, { nx: NX = 9, cols = 41, pins, spread, skirt = null, len, folds, col, hem = col, edge = null, seed = 0, over = null, heavy = 0 }) {
   const N = NX * NY, P = new Float32Array(N * 3), O = new Float32Array(N * 3), pin = new Float32Array(NX * 3), was = new Float32Array(NX * 3), links = [], seg = len / (NY - 1), wide = j => lerp(...spread, (j / (NY - 1)) ** .8) / (NX - 1);
   for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const k = j * NX + i; if (i < NX - 1 && j) links.push([k, k + 1, wide(j), .9]); if (j < NY - 1) links.push([k, k + NX, seg, 1]); if (i < NX - 1 && j < NY - 1) { const d = Math.hypot(wide(j + .5), seg); links.push([k, k + NX + 1, d, .25], [k + 1, k + NX, d, .25]); } if (i < NX - 2 && j) links.push([k, k + 2, wide(j) * 1.9, .12]); }
   const U = max(17, Math.round(cols * detail)), W = max(12, Math.round(24 * detail)), n = U * W, geo = new T.BufferGeometry(), at = new Float32Array(n * 3), rgb = new Float32Array(n * 3), surf = new Float32Array(n * 4), limb = new Float32Array(n * 3), pleat = new Float32Array(n), idx = [], mix = [], A = new T.Color(col), B = new T.Color(hem), F = new T.Color(edge ?? col);
   const near = (t, m) => { const f = min(m - 1.001, t * (m - 1)), b = Math.floor(f); return [0, 1, 2, 3].map(c => [max(0, min(m - 1, b - 1 + c)), spline(...[0, 1, 2, 3].map(e => +(e === c)), f - b)]); };
   for (let j = 0; j < W; j++) for (let i = 0; i < U; i++) {
      const u = i / (U - 1), v = j / (W - 1), k = j * U + i, f = sin(u * PI * folds + seed) * .6 + sin(u * PI * folds * 1.9 + seed * 2) * .3;
      pleat[k] = f * lerp(.022, .034, v); const fur = edge !== null && min(u, 1 - u) < .035, kind = fur ? HAIR : CLOTH; if (fur) pleat[k] = .03; (fur ? F : v > .955 ? B : A).toArray(rgb, k * 3); surf.set([0, kind[1], kind[2], kind[0]], k * 4); limb.set([10 + u, v * len, .78 + f * .28], k * 3); // 10 + u marks cloth: its weave stays put while it moves
      mix.push(near(v, NY).flatMap(([r, a]) => near(u, NX).map(([q, b]) => [(r * NX + q) * 3, a * b])).filter(e => abs(e[1]) > 1e-4)); if (i < U - 1 && j < W - 1) idx.push(k, k + U, k + 1, k + 1, k + U, k + U + 1);
   }
   for (const [name, a, c] of [['position', at, 3], ['normal', new Float32Array(n * 3), 3], ['color', rgb, 3], ['aSurf', surf, 4], ['aLimb', limb, 3]]) geo.setAttribute(name, new T.BufferAttribute(a, c)); geo.setIndex(idx);
   const mesh = new T.Mesh(geo, mat); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; g.add(mesh);
   const q = new T.Vector3(), M = new T.Matrix4(); let live = false, time = seed * 7, spare = 0;
   return (down, dt) => {
      const sc = g.scale.x, gx = g.position.x / sc, gz = g.position.z / sc, S = sin(g.rotation.y), C = cos(g.rotation.y);
      M.identity(); for (const o of chain) { o.updateMatrix(); M.multiply(o.matrix); }
      was.set(pin); for (let i = 0; i < NX; i++) { q.set(...pins(i / (NX - 1))).applyMatrix4(M); pin.set([q.x * C + q.z * S + gx, q.y, q.z * C - q.x * S + gz], i * 3); }
      let steps = 0;
      if (!live || Math.hypot(pin[0] - was[0], pin[2] - was[2]) > 1.2) { live = true; was.set(pin); for (let k = 0; k < N; k++) { const i = k % NX, j = Math.floor(k / NX), d = j * seg; const ox = skirt ? (pin[i * 3] - gx) * 4.5 : -S, oz = skirt ? (pin[i * 3 + 2] - gz) * 4.5 : -C; P[k * 3] = pin[i * 3] + ox * d * .2; P[k * 3 + 1] = pin[i * 3 + 1] - d * .97; P[k * 3 + 2] = pin[i * 3 + 2] + oz * d * .2; } O.set(P); steps = 40; spare = 0; }
      else { spare = min(spare + dt, STEP * 6); steps = Math.floor(spare / STEP); spare -= steps * STEP; }
      const total = steps, keep = exp(-lerp(3.3, 1.5, heavy) * STEP), pull = lerp(12, 22, heavy), light = 1 - heavy * .8; // heavy cloth hangs, swings and shrugs off the wind
      for (let n = 1; n <= total; n++) {
         time += STEP; const gust = (sin(time * 1.3) * .5 + sin(time * 2.9 + 1) * .3) * light;
         for (let k = NX; k < N; k++) { const a = k * 3, x = P[a], h = P[a + 1], w = P[a + 2], r = sin(time * 7 + x * 5 + h * 6) * 1.1, move = min(1, Math.hypot(x - O[a], w - O[a + 2]) / STEP / 3) * 1.6 * light; // still air barely stirs it, speed makes it flutter
            P[a] = x + (x - O[a]) * keep + ((r * move + gust * .5) * C - S * .5) * STEP * STEP * 2; P[a + 1] = h + (h - O[a + 1]) * keep - pull * STEP * STEP; P[a + 2] = w + (w - O[a + 2]) * keep + ((r * move + gust * .5) * -S - C * .5) * STEP * STEP * 2; O[a] = x; O[a + 1] = h; O[a + 2] = w; }
         for (let i = 0; i < NX * 3; i++) P[i] = O[i] = lerp(was[i], pin[i], n / total);
         for (let r = 0; r < 5; r++) {
            for (const [a, b, d, stiff] of links) { const i = a * 3, j = b * 3, x = P[j] - P[i], h = P[j + 1] - P[i + 1], w = P[j + 2] - P[i + 2], l = Math.sqrt(x * x + h * h + w * w) || 1e-6, f = (l - d) / l * stiff, m = a < NX ? 0 : .5, e = b < NX ? 0 : 1 - m; P[i] += x * f * m; P[i + 1] += h * f * m; P[i + 2] += w * f * m; P[j] -= x * f * e; P[j + 1] -= h * f * e; P[j + 2] -= w * f * e; }
            for (let k = NX; k < N; k++) { const a = k * 3; if (P[a + 1] < .04) P[a + 1] = .04; if (down) continue; // body: an oval that widens from the back to the legs
               const x = P[a] - gx, w = P[a + 2] - gz, lx = x * C - w * S, lz = x * S + w * C, t = max(0, min(1, (1.35 - P[a + 1]) / .7)), rx = skirt ? skirt(P[a + 1]) : lerp(.27, .32, t), rz = skirt ? rx * .97 : lerp(.23, .35, t), l = Math.hypot(lx / rx, lz / rz); if (l < 1) { const f = 1 / max(l, .05), nx = lx * f, nz = (!skirt && lz > 0 && l < .6 ? -lz : lz) * f; P[a] = nx * C + nz * S + gx; P[a + 2] = nz * C - nx * S + gz; } }
         }
      }
      for (let k = 0; k < n; k++) { let x = 0, h = 0, w = 0; for (const [a, f] of mix[k]) { x += P[a] * f; h += P[a + 1] * f; w += P[a + 2] * f; } x -= gx; w -= gz; at[k * 3] = x * C - w * S; at[k * 3 + 1] = h; at[k * 3 + 2] = x * S + w * C; }
      geo.computeVertexNormals(); const nn = geo.attributes.normal.array; for (let k = 0; k < n; k++) for (let c = 0; c < 3; c++) at[k * 3 + c] += nn[k * 3 + c] * pleat[k]; geo.computeVertexNormals();
      geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true; over?.fill(at, M.invert());
   };
}
const shoulders = (w, y, z, back) => u => { const a = (u - .5) * PI * 1.05; return [sin(a) * w, y, z - cos(a) * back]; };

const IRON = 0x565b62, PLATE = 0x868b92, DARKS = 0x4a4e55, GOLD = 0xb98e48, BRASS = 0x967238, HIDE = 0x4a3120, HIDE_D = 0x2f1e13, BUFF = 0x8a6c44, ASH = 0x7d5a37, LINEN = 0x9a907c;

// How tall each hero stands beside the Valkyrie
export const SIZE = [1.15, .85, 1, 1];
// Heroes face +z, right hand on the -x side. Returns { group, ring, swing(), tick(h, t, dt) }.
export function heroModel(slot, mat) {
   const R = rig(mat), { g, body, pivot, up, arms, legs, add, arm, leg } = R, c = HEROES[slot].color, weapon = new T.Group(), spin = new T.Group(), cape = new T.Group(); up.add(weapon, spin, cape);
   // Loose hair bends like a hanging spring: air, strides and turning push it, it swings past and settles. Waves run down it to the tips.
   let drapes = null, sway = null; const flow = (locks, d, under = null) => {
      const m = add(lower(d, locks), up); m.geometry = mergeVertices(m.geometry); const a = m.geometry.attributes.position, base = a.array.slice(); m.geometry.computeBoundingBox(); const { min: lo, max: hi } = m.geometry.boundingBox, wt = Float32Array.from({ length: a.count }, (_, i) => ((hi.y - base[i * 3 + 1]) / (hi.y - lo.y)) ** 1.5), v = [0, 0], b = [0, 0]; let px = 0, pz = 0, pa = 0; m.frustumCulled = false;
      sway = (yaw, down, t, dt, step, sp) => {
         const sc = g.scale.x, k = max(dt, .004), dx = (g.position.x - px) / sc / k, dz = (g.position.z - pz) / sc / k, spinning = max(-9, min(9, wrap(yaw - pa) / k)), jump = Math.hypot(dx, dz) > 40; px = g.position.x; pz = g.position.z; pa = yaw; const S = sin(yaw), C = cos(yaw), side = jump ? 0 : dx * C - dz * S, ahead = jump ? 0 : dx * S + dz * C;
         const goal = [max(-.3, min(.3, -side * .05 - spinning * .035)), down ? 0 : max(-.24, min(.03, -ahead * .04 - abs(spinning) * .012 - .02)) * (.8 + (sin(t * 2.3) * .34 + sin(t * 5.3 + 1) * .24) * sp)]; goal[0] += (sin(step) * .11 + sin(t * 3.1) * .08) * sp; goal[1] += cos(step * 2) * .11 * sp; // gusts, and a bounce with every stride
         for (let n = 0, h = min(dt, .1) / 4; n < 4; n++) for (const c of [0, 1]) { v[c] += ((goal[c] - b[c]) * 70 - v[c] * 6) * h; b[c] += v[c] * h; } b[1] = min(.05, b[1]);
         const P = a.array, lift = (b[0] * b[0] + b[1] * b[1]) * .6, run = min(1, Math.hypot(side, ahead) / 6), stir = .008 + run * .075, beat = t * (4 + 5 * run);
         for (let i = 0; i < wt.length; i++) { const w = wt[i], j = i * 3, x = base[j], z = base[j + 2], q = beat - w * 5 + x * 13, r = sin(q) * stir, h = sin(q * 1.27 + z * 9 + 2) * stir; P[j] = x + (b[0] + r) * w; P[j + 1] = base[j + 1] + (lift + h * .8) * w; P[j + 2] = z + (b[1] + h * .6) * w; if (under && z < -.02 && P[j + 1] < 1.98) under.push(P, j, min(1, (-z - .02) / .07)); } a.needsUpdate = true;
      };
   };
   let pose, chop = null;
   if (slot === 0) {
      // Warrior: a bare-chested northern giant. Heavy muscle, long fair hair and a braided beard, a leather kilt under a
      // wide belt, fur-topped boots, wrapped forearms, a red cape on a wolf-fur collar, and a greatsword.
      const RED = 0x6e1416, TAN = 0xa8724e, BLOND = 0x7d5729, BLOND_D = 0x573a1a, [crown, locks] = mane(BLOND, BLOND_D, .56);
      for (const s of [-1, 1]) leg(s,
         [thigh(HIDE_D, LEATHER, 1.3)],
         [shin(HIDE_D, LEATHER, 1.2), part(loft([[-.46, .066, .074, 0, .004], [-.3, .08, .088, 0, -.006], [-.14, .1, .108, 0, -.014]], { n: 16, open: true }), HIDE, { m: LEATHER }), ...[-.4, -.32, -.24].map((y, i) => part(torus(1, .1, TAU, 18), BUFF, { p: [0, y, -.004], r: [PI / 2 + (i % 2 ? .25 : -.25), 0, 0], s: [.074 + i * .008, .081 + i * .008, .075], m: LEATHER })), part(loft([[-.17, .108, .116, 0, -.014], [-.12, .124, .132, 0, -.012], [-.07, .108, .116, 0, -.008]], { n: 18 }), FUR, { m: HAIR }), ...tuft(13, -.15, .11, .118, .11, 0, -.012)],
         boot(HIDE, LEATHER, 1.15));
      add([ // leather kilt in overlapping strips, wide belt with a gold boss
         part(loft([[.8, .27, .25], [.92, .25, .228], [1.04, .222, .198], [1.15, .2, .18]], { n: 40, open: true, f: (a, v) => 1 + (1 - v) * .05 * sin(a * 9) }), HIDE_D, { m: LEATHER }),
         ...Array.from({ length: 13 }, (_, i) => { const a = i / 13 * TAU; return [part(sheet(5, 6, (u, v) => { const b = a + (u - .5) * .42, w = .222 + v * .075, h = 1.1 - v * (.36 + (i % 2) * .03); return [sin(b) * w, h - (1 - abs(u - .5) * 2) * .025 * v, cos(b) * w * .92]; }), i % 2 ? HIDE : 0x5b3d28, { m: LEATHER }), part(orb(.013, 6), GOLD, { p: [sin(a) * .292, .79 - (i % 2) * .03, cos(a) * .27], m: GILT })]; }).flat(),
         part(loft([[1.07, .232, .21], [1.12, .238, .214], [1.18, .226, .204]], { n: 28, open: true }), 0x3b2416, { m: LEATHER }), trim(BUFF, LEATHER, 1.072, .234, .212, .008), trim(BUFF, LEATHER, 1.178, .228, .206, .008), ...rivets(14, .238, .214, 1.125, GOLD, .011, .35, TAU - .1),
         part(cyl(.066, .07, .02, 20), GOLD, { p: [0, 1.125, .218], r: [PI / 2, 0, 0], m: GILT }), part(torus(.047, .008, TAU, 20), BRASS, { p: [0, 1.125, .23], m: GILT }), part(orb(.022, 10), c, { p: [0, 1.125, .23], s: [1, 1, .6], g: .8 }),
      ], body);
      add([ // chest, belly and back, cut deep enough to read from the high camera
         part(loft([[1.08, .19, .168], [1.2, .186, .162], [1.32, .212, .17, 0, .004], [1.45, .275, .19, 0, .008], [1.58, .325, .205, 0, .008], [1.69, .3, .17], [1.77, .19, .128], [1.85, .1, .095]], { n: 60, sub: 7, f: (a, v) => { const b = abs(a), back = PI - b; return 1
            + .21 * bump(b, .5, .34) * bump(v, .59, .1) - .11 * bump(b, .5, .5) * bump(v, .445, .035) - .13 * bump(b, 0, .1) * bump(v, .57, .14) // pectorals
            + bump(b, .21, .17) * bump(v, .22, .19) * (.07 + .075 * cos(v * 58)) - .1 * bump(b, 0, .07) * bump(v, .22, .2) - .05 * bump(b, .52, .09) * bump(v, .24, .17) // stomach
            + .035 * bump(b, 1.05, .22) * bump(v, .34, .12) * (1 + sin(v * 75)) // ribs
            - .13 * bump(back, 0, .13) * bump(v, .4, .4) + .09 * bump(back, .55, .32) * bump(v, .6, .13) + .05 * bump(back, .22, .14) * bump(v, .15, .15); } }), TAN, { m: SKIN }),
         ...both(s => [part(orb(.012, 8), 0x9a5a44, { p: [s * .15, 1.51, .222], s: [1, 1, .4], m: SKIN }), part(loft([[-.17, .03, .04], [-.06, .066, .075], [.06, .06, .07], [.15, .03, .04]], { n: 12 }), TAN, { p: [s * .155, 1.795, -.025], r: [0, 0, s * 1.05], m: SKIN }), part(tube([[s * .022, 1.76, .098], [s * .055, 1.87, .055], [s * .075, 1.95, -.01]], .018, 8, 6), TAN, { m: SKIN }),
            part(cyl(.044, .048, .018, 16), GOLD, { p: [s * .2, 1.755, .135], r: [PI / 2 - .3, 0, 0], m: GILT }), part(torus(.03, .006, TAU, 14), BRASS, { p: [s * .2, 1.758, .147], r: [-.3, 0, 0], m: GILT })]),
         part(tube([[-.2, 1.75, .14], [-.1, 1.7, .2], [0, 1.685, .205], [.1, 1.7, .2], [.2, 1.75, .14]], .013, 18, 6), HIDE_D, { m: LEATHER }),
         ...lower(.03, [
         ...head(TAN, { brow: BLOND_D, eye: 0x3d7ab8, lip: 0x7a4436, man: 1 }),
         // beard with one thick braid, moustache
         part(loft([[1.855, .022, .02, 0, .115], [1.9, .056, .046, 0, .094], [1.95, .082, .07, 0, .066], [2.0, .096, .1, 0, .036], [2.045, .102, .1, 0, .02], [2.09, .106, .07, 0, .005]], { n: 30, sub: 4, open: true, f: (a, v) => 1 + .03 * sin(a * 15 + v * 5) }), BLOND_D, { m: HAIR }), ...combed([[1.855, .022, .02, 0, .115], [1.9, .056, .046, 0, .094], [1.95, .082, .07, 0, .066], [2.0, .096, .1, 0, .036], [2.045, .102, .1, 0, .02], [2.09, .106, .07, 0, .005]], 27, 3.3, .0085, BLOND, BLOND_D),
         ...both(s => [0, 1, 2].map(i => part(strand([[s * .003, 2.029 - i * .005, .144], [s * .034, 2.023 - i * .007, .143 - i * .002], [s * (.06 + i * .003), 1.988 - i * .003, .128], [s * (.07 - i * .004), 1.935 - i * .01, .114]], .0085, 12, 6), i % 2 ? BLOND_D : BLOND, { m: HAIR }))),
         ...[0, 1, 2, 3, 4].map(i => part(orb(.027 - i * .002, 8), i % 2 ? BLOND_D : BLOND, { p: [(i % 2 ? 1 : -1) * .006, 1.862 - i * .031, .128 + i * .012], s: [1, .95, .9], m: HAIR })), part(cyl(.022, .022, .026, 10), GOLD, { p: [0, 1.712, .184], m: GILT }), part(cone(.02, .06, 7), BLOND, { p: [0, 1.678, .186], r: [PI, 0, 0], m: HAIR }),
         ...crown,
         ]),
      ], up);
      for (const s of [-1, 1]) arm(s, [ // shoulder, biceps and triceps, gold arm ring
            part(loft([[-.4, .066, .07], [-.33, .078, .082], [-.22, .104, .11], [-.13, .1, .106], [-.05, .118, .126], [.03, .112, .118], [.09, .06, .064]], { n: 26, sub: 4, f: (a, v) => 1 + .06 * cos(a * 2) * bump(v, .36, .16) - .05 * bump(v, .52, .05) + .025 * cos(a * 6) * bump(v, .72, .14) }), TAN, { m: SKIN }), trim(GOLD, GILT, -.155, .106, .112, .012)],
         [part(loft([[-.36, .046, .048], [-.26, .062, .064], [-.13, .09, .094], [-.05, .086, .09], [.03, .068, .072]], { n: 20, f: (a, v) => 1 + .03 * cos(a * 5) * v }), TAN, { m: SKIN }), part(loft([[-.34, .056, .058], [-.24, .074, .076], [-.15, .096, .1]], { n: 18, open: true }), HIDE, { m: LEATHER }), ...[-.32, -.265, -.21, -.165].map((y, i) => part(torus(1, .09, TAU, 16), BUFF, { p: [0, y, 0], r: [PI / 2 + (i % 2 ? .2 : -.2), 0, 0], s: [.062 + i * .011, .064 + i * .011, .07], m: LEATHER })), ...fist(TAN, SKIN, 1.25)], .31);
      add([ // greatsword: a slab of a blade with a lit fuller, gold guard, wrapped two-hand grip
         part(loft([[0, .098, .034], [.1, .118, .036], [.5, .124, .034], [.95, .134, .03], [1.12, .122, .026], [1.36, .006, .006]], { n: 24, sub: 4, f: a => 1 / (abs(sin(a)) + abs(cos(a))) }), 0xb4bcc6, { p: [0, 0, .46], r: [PI / 2, 0, 0], m: [3, .55, .4] }),
         ...both(s => [part(box(.05, .008, .86), DARKS, { p: [0, s * .032, .94], m: STEEL }), ...[0, 1, 2, 3, 4].map(i => part(plate([[0, .045], [.016, 0], [0, -.045], [-.016, 0]], .006), c, { p: [0, s * .037, .64 + i * .15], r: [PI / 2, 0, i % 2 ? .5 : -.5], g: 1.1 }))]),
         part(loft([[-.27, .026, .03], [-.2, .046, .044], [0, .056, .058], [.2, .046, .044], [.27, .026, .03]], { n: 14 }), GOLD, { p: [0, 0, .43], r: [0, 0, PI / 2], m: GILT }), ...both(s => part(orb(.046, 10), GOLD, { p: [s * .28, 0, .44], m: GILT })), part(cyl(.062, .062, .09, 12), DARKS, { p: [0, 0, .47], r: [PI / 2, 0, 0], s: [1.5, 1, .75], m: STEEL }),
         part(cyl(.029, .029, .6, 12), HIDE_D, { p: [0, 0, .12], r: [PI / 2, 0, 0], m: LEATHER }), ...Array.from({ length: 9 }, (_, i) => part(torus(.03, .005, TAU, 12), BUFF, { p: [0, 0, -.15 + i * .066], r: [.25, 0, 0], m: LEATHER })), part(orb(.062, 14), GOLD, { p: [0, 0, -.22], s: [1, .8, 1], m: GILT }), part(orb(.026, 10), c, { p: [0, 0, -.276], g: .9 }),
      ], weapon);
      const nape = Array.from({ length: 11 }, (_, i) => { const a = (i / 10 - .5) * PI * 1.2; return [sin(a) * .29, -.07 * ((i - 5) / 5) ** 2, -cos(a) * .13 - .02]; });
      const over = shell(nape.flatMap(([x, y, z]) => [[x, 1.85 + y, z - .15], [x * 1.1, 1.8 + y, z - .21], [x * 1.12, 1.73 + y, z - .23]])); flow(locks, .03, over); drapes = cloth(g, mat, [body, pivot, up], { pins: shoulders(.29, 1.79, -.09, .15), spread: [.49, 1], len: 1.18, folds: 9, col: RED, hem: 0x46090b, over }); cape.position.set(0, 1.8, -.1); add([part(tube(nape, .055, 24, 9), FUR, { m: HAIR }), ...Array.from({ length: 34 }, (_, i) => { const a = (i / 33 - .5) * PI * 1.2, l = .13 + (i * 7 % 5) * .016, o = i % 2; return part(cone(.03, l, 4), i % 3 ? FUR : FUR_D, { p: [sin(a) * (.31 + o * .02), -.035 - o * .02 - .07 * (i / 16.5 - 1) ** 2, -cos(a) * .16 - .03], r: [PI + cos(a) * .55, 0, sin(a) * .5], m: HAIR }); })], cape);
      weapon.rotation.order = 'YXZ';
      // Two unlike blows in turn: a crash down from over the shoulder, then a low backhand ripped up the other way.
      // The blade is heavy: it hangs back, gathers speed all the way through the cut, and drags him past the end of it.
      // Each key is [yaw, pitch, x, y, z]. The sword rolls half a turn between blows so the same edge always leads.
      const REST = [.5, .1, -.16, 1.3, .28], BLOWS = { 1: [[1.45, -1.2, .16, 1.6, .06], [-1.05, .5, -.12, 1.14, .36]], [-1]: [[-1.75, .34, -.16, 1.1, .2], [1.6, -.5, .12, 1.44, .24]] };
      let st = 9, side = -1, now = REST, from = REST, roll0 = PI;
      chop = s => { side = s || -side; st = 0; from = now; roll0 = side > 0 ? 0 : PI; return side; };
      pose = (sw, e, dt) => {
         st += dt; const [A, B] = BLOWS[side], mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
         const wind = min(1, st / .08), p = (st - .08) / .15, k = p < 1 ? max(0, p) ** 2.8 : 1 + .16 * (1 - exp(-(p - 1) * 7)), back = max(0, min(1, (st - .62) / .45)), b = back * back * (3 - 2 * back);
         now = p > 0 ? mix(mix(A, B, k), REST, b) : mix(from, A, 1 - (1 - wind) ** 2);
         const live = st < .62 ? 1 : 1 - b, turn = now[0] * .42 * live, heave = max(0, min(1, k)) * live;
         pivot.rotation.y += turn; up.rotation.x = live * (side > 0 ? lerp(-.16, .3, heave) : lerp(.24, -.08, heave)); up.rotation.z = -now[0] * .07 * live;
         const lx = up.rotation.x, lz = up.rotation.z; up.position.set(HIP * sin(lz), up.position.y + HIP * (1 - cos(lz) * cos(lx)), -HIP * cos(lz) * sin(lx)); // lean from the hips, not the feet
         weapon.position.set(now[2], now[3], now[4]); weapon.rotation.set(now[1], now[0] - turn, roll0 + PI * wind);
         grip(0, 0, 0, 0, -1, -.35, -.5); grip(1, 0, 0, lerp(.31, .15, max(0, min(1, -now[0] / 1.75))), .9, -.6, -.1);
      };
   } else if (slot === 1) {
      // Elf: a royal forester. Slashed doublet under a laced jerkin, falling collar, breeches and bucket-top boots,
      // hood thrown back over long braided hair, baldric and quiver, and a horn-tipped longbow.
      const GREEN = 0x2c3b26, GREEN_D = 0x1a2719, MOSS = 0x4a5232, FAIR = 0xd9b394, HAIRC = 0x80592e, k = .9, [crown, locks] = mane(HAIRC, 0x5c3e1e, .6, { wide: .05 });
      for (const s of [-1, 1]) leg(s,
         [part(loft([[-.5, .07, .076], [-.4, .098, .102], [-.2, .118, .124], [.04, .106, .114]], { n: 26, f: (a, v) => 1 + .05 * sin(a * 7) * sin(v * PI) }), 0x4a3a28, { m: CLOTH }), part(torus(.076, .012, TAU, 16), GREEN, { p: [0, -.48, 0], r: [PI / 2, 0, 0], m: CLOTH })],
         [shin(HIDE, LEATHER, 1.0), part(loft([[-.12, .078, .084], [-.05, .094, .1], [.0, .118, .126]], { n: 20, open: true, f: a => 1 + .03 * sin(a * 5) }), HIDE, { m: LEATHER }), part(loft([[-.05, .112, .118], [0, .12, .128]], { n: 20, open: true }), BUFF, { m: LEATHER }), part(torus(.058, .009, TAU, 14), HIDE_D, { p: [0, -.38, 0], r: [PI / 2, 0, 0], m: LEATHER }), part(box(.024, .028, .012), BRASS, { p: [s * .05, -.38, .035], r: [0, s * .9, 0], m: GILT })], boot(HIDE, LEATHER, .95));
      add([
         part(loft([[.88, .225, .195], [1.0, .2, .17], [1.1, .172, .145], [1.2, .155, .128]], { n: 36, open: true, f: (a, v) => (1 + (1 - v) * .06 * sin(a * 8)) * (1 - .25 * bump(a, 0, .16) * (1 - v)) }), GREEN, { m: CLOTH }), part(loft([[1.14, .166, .138], [1.2, .164, .136]], { n: 22, sub: 1 }), HIDE_D, { m: LEATHER }), part(torus(.03, .007, TAU, 12), BRASS, { p: [0, 1.17, .143], s: [1, .8, 1], m: GILT }),
         part(loft([[1.02, .04, .035], [1.08, .055, .045], [1.15, .042, .035]], { n: 12 }), HIDE, { p: [.16, 0, .06], m: LEATHER }), part(box(.03, .3, .012), 0x6b7077, { p: [-.17, .96, .04], r: [.15, 0, -.12], m: LEATHER }), part(cyl(.013, .015, .11, 8), HIDE_D, { p: [-.185, 1.16, .025], r: [.15, 0, -.12], m: LEATHER }), part(orb(.018, 8), BRASS, { p: [-.193, 1.225, .015], m: GILT }),
      ], body);
      add([
         part(loft([[1.14, .148, .122], [1.26, .15, .125], [1.42, .178, .142], [1.58, .205, .15], [1.7, .2, .135], [1.79, .13, .1], [1.86, .07, .072]], { n: 26 }), GREEN, { m: CLOTH }),
         part(loft([[1.15, .155, .13], [1.28, .157, .133], [1.44, .187, .152], [1.6, .212, .158], [1.71, .195, .138]], { n: 30, open: true, f: a => 1 - .12 * bump(a, 0, .13) }), HIDE, { m: LEATHER }),
         ...Array.from({ length: 7 }, (_, i) => part(tube([[-.03, 1.24 + i * .062, .137 + i * .0035], [0, 1.255 + i * .062, .148 + i * .003], [.03, 1.27 + i * .062, .137 + i * .0035]], .004, 5, 5), LINEN, { m: CLOTH })),
         ...both(s => part(sheet(10, 6, (u, v) => { const a = s * (.12 + u * 1.7), w = .078 + v * .1; return [sin(a) * w * 1.15, 1.862 - v * v * .085 - v * .02, cos(a) * w * .95]; }), LINEN, { m: CLOTH })),
         ...both(s => [part(loft([[1.68, .085, .098, s * .24], [1.74, .095, .108, s * .235], [1.8, .06, .075, s * .2]], { n: 18, f: a => 1 + .06 * sin(a * 9) }), HIDE, { m: LEATHER })]),
         // baldric, hood thrown back, quiver with fletched arrows
         part(sheet(4, 26, (u, v) => { const a = .8 - v * TAU, y = 1.73 - .5 * (.5 - .5 * cos(v * TAU)); return [sin(a) * (.175 + (y - 1.2) * .09), y + u * .038, cos(a) * .165]; }), HIDE_D, { m: LEATHER }),
         part(loft([[1.68, .19, .1, 0, -.12], [1.76, .175, .125, 0, -.125], [1.85, .14, .105, 0, -.12], [1.89, .115, .06, 0, -.1]], { n: 24, f: (a, v) => 1 + .05 * sin(a * 6 + v * 5) }), GREEN_D, { m: CLOTH }),
         part(cyl(.06, .05, .52, 14), HIDE, { p: [-.1, 1.48, -.25], r: [.1, 0, .42], m: LEATHER }), ...[.04, .25].map(d => part(torus(.061, .008, TAU, 16), BRASS, { p: [-.1 - sin(.42) * d, 1.48 + cos(.42) * d, -.25 + d * .1], r: [PI / 2 + .1, .42, 0], m: GILT })),
         ...[0, 1, 2, 3, 4, 5].flatMap(i => { const x = -.2 + cos(i * 1.05) * .03, z = -.225 + sin(i * 1.05) * .03, h = 1.8 + (i % 3) * .025; return [part(cyl(.005, .005, .3, 5), 0xc8a878, { p: [x, h - .08, z], r: [.1, 0, .42], m: WOOD }), ...[0, 1, 2].map(j => part(plate([[0, 0], [.022, .015], [.02, .075], [0, .095]], .002), i % 2 ? 0xe6dcc4 : 0x8c2a20, { p: [x - .035, h - .005, z], r: [0, j * TAU / 3, .42], m: CLOTH }))]; }),
         // head, long hair, two braids, circlet
         ...lower(.045, [
         ...head(FAIR, { brow: 0x7a5a34, eye: 0x3f7a4a, ears: .1, lash: .0023, lip: 0x9c5c4e, man: .2 }),
         ...crown,
         ...both(s => Array.from({ length: 9 }, (_, i) => part(orb(.0165 - i * .0007, 8), i % 2 ? HAIRC : 0x74502a, { p: [s * (.112 + i * .004 + (i % 2) * .007), 2.08 - i * .03, .062 + i * .008], s: [1, 1.5, .9], r: [0, 0, s * (i % 2 ? .5 : -.5)], m: HAIR }))),
         part(torus(1, .05, TAU, 30), GOLD, { p: [0, 2.195, -.016], r: [PI / 2 - .12, 0, 0], s: [.137, .163, .12], m: GILT }), part(new T.OctahedronGeometry(.016), c, { p: [0, 2.208, .15], s: [1, 1.4, .6], g: 1.6 }),
         ]),
      ], up);
      for (const s of [-1, 1]) arm(s, [upperArm(GREEN, CLOTH, 1.16, (a, v) => 1 + .07 * sin(a * 6) * sin(v * PI)), ...[0, 1, 2, 3, 4].map(i => { const a = i / 5 * TAU; return part(orb(.04, 8), LINEN, { p: [sin(a) * .062, -.17, cos(a) * .066], s: [.3, 1.7, .3], r: [0, a, 0], m: CLOTH }); })],
         [foreArm(GREEN, CLOTH, .98), part(loft([[-.33, .044, .046], [-.2, .056, .058], [-.1, .063, .065]], { n: 16, open: true }), HIDE_D, { m: LEATHER }), ...[-.29, -.21, -.13].map(y => part(torus(.047 + (y + .29) * .09, .005, TAU, 14), BUFF, { p: [0, y, 0], r: [PI / 2, 0, 0], m: LEATHER })), ...fist(s < 0 ? FAIR : HIDE_D, s < 0 ? SKIN : LEATHER, .88)], .222);
      const half = s => [part(tube([[0, 0, 0], [0, s * .25, .035], [0, s * .52, .0], [0, s * .74, -.1], [0, s * .85, -.13]], .0155, 16, 8), 0x6b4322, { m: WOOD }), part(cone(.016, .09, 7), BONE, { p: [0, s * .88, -.133], r: [s > 0 ? .1 : PI - .1, 0, 0], m: SKIN }), part(torus(.018, .005, TAU, 10), GOLD, { p: [0, s * .5, .003], r: [PI / 2, 0, 0], m: GILT })];
      add([...half(1), ...half(-1), part(cyl(.022, .022, .16, 10), HIDE_D, { m: LEATHER }), part(cyl(.0032, .0032, 1.7, 4), LINEN, { p: [0, 0, -.13], m: CLOTH }), part(cyl(.006, .006, .72, 6), 0xc8a878, { p: [.02, .02, .13], r: [PI / 2, 0, 0], m: WOOD }), part(cone(.017, .075, 4), 0x666c74, { p: [.02, .02, .52], r: [PI / 2, 0, 0], m: STEEL }), ...[0, 1, 2].map(j => part(box(.002, .03, .08), j ? 0xe6dcc4 : 0x8c2a20, { p: [.02 + sin(j * 2.1) * .015, .02 + cos(j * 2.1) * .015, -.18], r: [0, 0, -j * 2.1], m: CLOTH }))], weapon);
      const over = shell(Array.from({ length: 11 }, (_, i) => { const a = (i / 10 - .5) * 2.8; return [[sin(a) * .19, 1.78, -.125 - cos(a) * .14], [sin(a) * .16, 1.85, -.12 - cos(a) * .12]]; }).flat()); flow(locks, .045, over); drapes = cloth(g, mat, [body, pivot, up], { pins: shoulders(.22, 1.765, -.08, .14), spread: [.374, .84], len: 1.22, folds: 8, col: GREEN_D, hem: MOSS, seed: 1, over });
      pose = sw => { weapon.position.set(.1, 1.56, .6); weapon.rotation.set(-.08, -.1, -.75); grip(1, 0, 0, 0, .8, -.6, -.2); const z = -.15 - (sw > .5 ? (1 - sw) * .4 : sw * .4); reach(arms[0], .1 - sw * .06, 1.58, .6 + z, -1, .1, -.5); };
   } else if (slot === 2) {
      // Valkyrie: a huntress of the wild wood. Bare limbs, a laced leather top on one shoulder strap, a ragged hide skirt,
      // fur-cuffed boots, a tooth necklace, long loose hair under a band with small feathers, a hide shield and a partisan.
      const BLUE = 0x1f3f78, BLUE_D = 0x111d38, FAIR = 0xb9805c, SUEDE = 0x7a5432, SUEDE_D = 0x553820, [crown, locks] = mane(0x7a4a22, 0x4e2e14, .62);
      for (const s of [-1, 1]) leg(s,
         [thigh(FAIR, SKIN, 1.06), part(orb(.066, 12), FAIR, { p: [0, -.52, .012], m: SKIN })],
         [shin(FAIR, SKIN, 1), part(loft([[-.47, .056, .064, 0, .004], [-.32, .068, .076, 0, -.008], [-.2, .084, .092, 0, -.018]], { n: 16, open: true }), SUEDE_D, { m: LEATHER }), ...[-.41, -.34, -.27].map((y, i) => part(torus(1, .1, TAU, 16), BUFF, { p: [0, y, -.004], r: [PI / 2 + (i % 2 ? .28 : -.28), 0, 0], s: [.062 + i * .007, .07 + i * .007, .06], m: LEATHER })), part(loft([[-.235, .09, .098, 0, -.018], [-.2, .102, .11, 0, -.018], [-.165, .09, .098, 0, -.018]], { n: 16 }), FUR, { m: HAIR }), ...tuft(11, -.21, .092, .1, .09, 0, -.018)],
         boot(SUEDE_D, LEATHER, .95));
      add([ // hips, hide skirt cut in rough points, cord belt, blue sash
         part(loft([[.88, .17, .16], [.98, .2, .176], [1.07, .178, .152], [1.14, .15, .126], [1.2, .125, .105]], { n: 26 }), FAIR, { m: SKIN }), part(loft([[.8, .238, .222], [.9, .225, .205], [1.0, .212, .187], [1.07, .195, .17]], { n: 32, open: true, f: (a, v) => 1 + (1 - v) * .05 * sin(a * 7) }), SUEDE_D, { m: LEATHER }),
         ...Array.from({ length: 11 }, (_, i) => { const a = i / 11 * TAU; return part(sheet(7, 7, (u, v) => { const b = a + (u - .5) * .74 * (1 - v * .25), w = .2 + v * .062 + (i % 2) * .006; return [sin(b) * w, 1.07 - v * (.3 + (i * 5 % 4) * .028) * (1 - abs(u - .5) * .75 * v), cos(b) * w * .92]; }), i % 3 ? SUEDE : 0x684628, { m: LEATHER }); }),
         ...[0, 1].map(i => part(torus(1, .055, TAU, 30), i ? BUFF : HIDE_D, { p: [0, 1.075 - i * .02, 0], r: [PI / 2 + .05, i ? -.07 : .06, 0], s: [.204, .18, .2], m: LEATHER })),
         ...[0, 1].map(i => part(sheet(7, 9, (u, v) => [.13 + i * .035 + (u - .5) * (.07 + v * .07), 1.07 - v * (.4 - i * .09), .15 + v * .11 + sin(u * 8) * .014 * v]), i ? BLUE_D : BLUE, { m: CLOTH })), part(orb(.032, 10), BLUE, { p: [.14, 1.07, .165], m: CLOTH }),
         part(box(.036, .24, .02), HIDE_D, { p: [-.205, .95, .04], r: [.12, 0, -.1], m: LEATHER }), part(cyl(.014, .016, .1, 8), BONE, { p: [-.218, 1.115, .025], r: [.12, 0, -.1], m: SKIN }),
      ], body);
      // One outline for the body and the leather over it, so the top always fits. Heights are evenly spaced.
      const TK = [[.16, .138, 0], [.15, .125, .004], [.168, .135, .006], [.192, .148, .01], [.205, .145, .008], [.195, .118, 0], [.085, .08, 0]], K = i => TK[max(0, min(6, i))], ring = (y, p) => { const u = (y - 1.1) / .12, i = min(5, Math.floor(u)), [w, d, z] = [0, 1, 2].map(c => spline(K(i - 1)[c], K(i)[c], K(i + 1)[c], K(i + 2)[c], u - i)); return [y, w + p, d + p, 0, z]; };
      const form = (a, v) => { const b = abs(a), k = PI - b; return 1 + .33 * bump(b, .5, .34) * bump(v, .59, .125) - .035 * bump(b, 0, .1) * bump(v, .22, .2) + .025 * bump(b, .22, .16) * bump(v, .24, .16) - .08 * bump(k, 0, .14) * bump(v, .4, .35) + .04 * bump(k, .5, .3) * bump(v, .66, .14); };
      const strap = new T.CatmullRomCurve3([[.1, 1.6, .185], [.135, 1.7, .128], [.15, 1.775, .03], [.14, 1.73, -.09], [.1, 1.6, -.148]].map(p => new T.Vector3(...p)));
      add([
         part(loft([0, 1, 2, 3, 4, 5, 6].map(i => ring(1.1 + i * .12, 0)), { n: 52, sub: 6, f: form }), FAIR, { m: SKIN }),
         ...both(s => part(loft([[-.13, .024, .032], [-.04, .044, .052], [.05, .042, .05], [.12, .024, .032]], { n: 10 }), FAIR, { p: [s * .115, 1.785, -.015], r: [0, 0, s * 1.08], m: SKIN })),
         part(loft([1.38, 1.44, 1.5, 1.56, 1.62].map(y => ring(y, .009)), { n: 52, sub: 4, open: true, f: (a, v) => form(a, (.28 + .24 * v) / .72) }), SUEDE, { m: LEATHER }), ...[1.385, 1.615].map(y => part(loft([y - .012, y, y + .012].map((q, i) => ring(q, i === 1 ? .017 : .008)), { n: 52, sub: 1, open: true, f: a => form(a, (y - 1.1) / .72) }), SUEDE_D, { m: LEATHER })),
         part(sheet(4, 16, (u, v) => { const p = strap.getPoint(v); return [p.x + (u - .5) * .062, p.y + .012, p.z + (v < .4 ? .008 : v > .6 ? -.008 : 0)]; }), SUEDE_D, { m: LEATHER }),
         ...[0, 1, 2, 3].flatMap(i => both(s => part(tube([[s * .034, 1.42 + i * .045, .176 + i * .004], [0, 1.442 + i * .045, .19 + i * .003], [-s * .034, 1.465 + i * .045, .18 + i * .004]], .0045, 6, 5), BUFF, { m: LEATHER }))),
         // teeth and a blue stone on a cord
         part(tube([[-.1, 1.815, .03], [-.075, 1.765, .1], [0, 1.725, .135], [.075, 1.765, .1], [.1, 1.815, .03]], .006, 20, 5), HIDE_D, { m: LEATHER }), ...[-3, -2, -1, 1, 2, 3].map(i => part(cone(.011, .05, 6), BONE, { p: [i * .024, 1.71 + i * i * .0045, .142 - abs(i) * .009], r: [PI, 0, i * -.1], m: SKIN })), part(new T.OctahedronGeometry(.022), c, { p: [0, 1.7, .148], s: [1, 1.4, .6], g: 1.4 }),
         ...lower(.045, [
         ...head(FAIR, { brow: 0x4e2e14, eye: 0x3a76b8, lip: 0x984438, lash: .0029, man: 0 }), ...crown,
         // plaited band, a stone, two small feathers each side
         part(torus(1, .075, TAU, 34), SUEDE_D, { p: [0, 2.205, -.016], r: [PI / 2 - .1, 0, 0], s: [.137, .162, .11], m: LEATHER }), part(new T.OctahedronGeometry(.019), c, { p: [0, 2.222, .15], s: [1, 1.3, .6], g: 1.5 }),
         ...both(s => [0, 1].map(i => part(sheet(5, 8, (u, v) => { const l = .15 - i * .035, w = .02 * sin(min(1, v * 1.1 + .15) * PI) + .003, r = .75 - i * .4; return [s * (.142 + v * .035), 2.2 + v * l * sin(r) + (u - .5) * w * 2 * cos(r), -.01 - v * l * cos(r) + (u - .5) * w * 2 * sin(r)]; }), i ? BLUE : 0xcfc9ba, { m: HAIR }))),
         ]),
      ], up);
      flow(locks, .045);
      for (const s of [-1, 1]) arm(s, [part(loft([[-.4, .046, .048], [-.3, .053, .057], [-.19, .064, .068], [-.05, .078, .083], [.03, .072, .077], [.075, .036, .04]], { n: 18, sub: 4 }), FAIR, { m: SKIN }), part(torus(1, .12, TAU, 18), SUEDE_D, { p: [0, -.17, 0], r: [PI / 2, 0, 0], s: [.068, .072, .075], m: LEATHER })],
         [foreArm(FAIR, SKIN, .98), part(loft([[-.33, .046, .048], [-.22, .058, .06], [-.12, .067, .069]], { n: 16, open: true }), SUEDE, { m: LEATHER }), ...[-.3, -.225, -.15].map((y, i) => part(torus(1, .1, TAU, 14), BUFF, { p: [0, y, 0], r: [PI / 2 + (i % 2 ? .25 : -.25), 0, 0], s: [.051 + i * .007, .053 + i * .007, .055], m: LEATHER })), ...fist(FAIR, SKIN, .95)], .228);
      add([ // partisan: broad gilded head with two lugs, tassel
         part(cyl(.017, .019, 2.3, 10), 0x5a3a22, { p: [0, 0, .5], r: [PI / 2, 0, 0], m: WOOD }), part(cyl(.022, .022, .28, 10), BLUE_D, { r: [PI / 2, 0, 0], m: LEATHER }), part(cone(.022, .1, 8), DARKS, { p: [0, 0, -.7], r: [-PI / 2, 0, 0], m: STEEL }), part(cyl(.021, .028, .16, 10), GOLD, { p: [0, 0, 1.62], r: [PI / 2, 0, 0], m: GILT }),
         part(plate([[-.03, 0], [-.075, .04], [-.15, .015], [-.12, .09], [-.06, .11], [-.062, .2], [0, .52], [.062, .2], [.06, .11], [.12, .09], [.15, .015], [.075, .04], [.03, 0]], .01, .016), 0x666c74, { p: [0, 0, 1.68], r: [PI / 2, 0, 0], m: STEEL }), part(plate([[-.012, 0], [0, .34], [.012, 0]], .034), GOLD, { p: [0, 0, 1.7], r: [PI / 2, 0, 0], m: GILT }),
         ...Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU; return part(tube([[cos(a) * .02, sin(a) * .02, 1.56], [cos(a) * .05, sin(a) * .05 - .02, 1.5], [cos(a) * .04, sin(a) * .04 - .09, 1.43]], .009, 5, 5), i % 2 ? BLUE : GOLD, { m: CLOTH }); }),
      ], weapon);
      const shield = new T.Group(); up.add(shield); R.shield = shield;
      add([ // rondache, faces +z
         part(lathe([[0, .085], [.08, .08], [.2, .06], [.32, .022], [.365, 0], [.37, -.015]], Math.round(36 * detail)), SUEDE_D, { r: [PI / 2, 0, 0], m: LEATHER }), part(torus(.367, .016, TAU, 40), BUFF, { m: LEATHER }), part(torus(.2, .008, TAU, 32), GOLD, { p: [0, 0, .062], m: GILT }), part(lathe([[0, .1], [.02, .09], [.05, .035], [.075, .02], [.085, 0]], 18), GOLD, { p: [0, 0, .07], r: [PI / 2, 0, 0], m: GILT }),
         ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * TAU; return part(sheet(5, 5, (u, v) => { const q = a + (u - .5) * .52, r = .22 + v * .115; return [cos(q) * r, sin(q) * r, .063 - (r - .2) * .31 + .004]; }), i % 2 ? BLUE : SUEDE, { m: LEATHER }); }), ...Array.from({ length: 16 }, (_, i) => part(orb(.011, 6), GOLD, { p: [cos(i / 16 * TAU + .1) * .345, sin(i / 16 * TAU + .1) * .345, .017], m: GILT })), part(torus(.1, .012, PI, 12), HIDE_D, { p: [0, 0, -.01], r: [PI / 2, 0, 0], m: LEATHER }),
      ], shield);
      pose = sw => { weapon.position.set(-.36, 1.3 + sw * .12, .12 + sw * .4); weapon.rotation.set(-.24 + sw * .2, -.04, 0); grip(0, 0, 0, .02, -.9, -.2, -.6); shield.position.set(.33, 1.36, .4); shield.rotation.set(-.32, .42, 0); reach(arms[1], .32, 1.36, .36, 1, -.6, -.1); };
   } else {
      // Wizard: a court alchemist. Velvet gown over a brocade robe, starched ruff, fur-trimmed shoulders, slouched
      // wide-brimmed hat, long beard, chain of office, books and vials on the belt, and a staff holding a caged crystal.
      const GOWN = 0x231c3a, GOWN_D = 0x130f20, ROBE = 0x4a1826, FUR = 0x4a3a2c, OLD = 0xd2a68a, GREY = 0x9a968c;
      for (const s of [-1, 1]) leg(s, [thigh(GOWN_D, CLOTH, .8)], [shin(GOWN_D, CLOTH, .85)], boot(HIDE_D, LEATHER, .95));
      add([
         part(loft([[.05, .36, .36], [.3, .31, .3], [.7, .235, .215], [1.0, .195, .168], [1.2, .175, .148]], { n: 44, open: true, f: (a, v) => 1 + (1 - v) * .06 * sin(a * 11) }), ROBE, { m: CLOTH }), part(loft([[.045, .362, .362], [.12, .347, .345]], { n: 44, sub: 1, open: true, f: a => 1 + .058 * sin(a * 11) }), GOLD, { m: GILT }),
         ...[.3, .5, .7, .9].flatMap(y => [part(new T.OctahedronGeometry(.026), GOLD, { p: [0, y, .325 - (y - .3) * .235], s: [1, 1.5, .35], m: GILT }), ...both(s => part(new T.OctahedronGeometry(.016), GOLD, { p: [s * .055, y + .09, .312 - (y - .3) * .235], s: [1, 1.5, .4], m: GILT }))]),
         part(loft([[1.1, .19, .163], [1.16, .185, .158]], { n: 22, sub: 1 }), HIDE_D, { m: LEATHER }), part(torus(.03, .008, TAU, 12), GOLD, { p: [0, 1.13, .166], m: GILT }),
         part(box(.12, .16, .045), 0x4a1c14, { p: [.17, .98, .19], r: [0, .55, .05], m: LEATHER }), part(box(.112, .148, .032), 0xd8caa4, { p: [.177, .98, .187], r: [0, .55, .05], m: CLOTH }), part(box(.03, .03, .05), GOLD, { p: [.13, .98, .214], r: [0, .55, .05], m: GILT }),
         ...[[-.1, 0x3fd0a0], [-.16, 0xffa030], [-.21, 0x9a60ff]].flatMap(([x, col], i) => [part(loft([[.95, .02, .02], [.99, .026, .026], [1.04, .012, .012], [1.07, .011, .011]], { n: 10, sub: 2 }), col, { p: [x, 0, .185 - i * .035], g: .7, m: [4, 0, .1] }), part(cyl(.011, .009, .025, 7), 0x8a6a42, { p: [x, 1.08, .185 - i * .035], m: WOOD })]),
      ], body);
      add([
         part(loft([[1.14, .172, .145], [1.3, .175, .15], [1.5, .2, .155], [1.68, .215, .142], [1.78, .15, .11], [1.86, .075, .075]], { n: 28 }), ROBE, { m: CLOTH }), part(sheet(30, 10, (u, v) => { const a = .5 + u * (TAU - 1), w = lerp(.1, .245, min(1, v * 1.7)) - max(0, v - .6) * .1; return [sin(a) * w * 1.08, 1.84 - v * .64 - .02 * v, cos(a) * w * .78]; }), GOWN, { m: CLOTH }),
         part(loft([[1.63, .27, .2], [1.69, .275, .205], [1.76, .225, .165], [1.8, .16, .12]], { n: 34, f: (a, v) => 1 + .03 * sin(a * 23) + .02 * sin(a * 41 + v * 9) }), FUR, { m: HAIR }),
         ...both(s => part(tube([[s * .085, 1.2, .15], [s * .09, 1.35, .162], [s * .11, 1.52, .165], [s * .13, 1.68, .15]], .03, 12, 7), FUR, { m: HAIR })),
         // starched figure-of-eight ruff
         part(sheet(200, 4, (u, v) => { const a = u * TAU, w = .075 + v * .115; return [sin(a) * w, 1.865 + sin(a * 24) * .026 * (.3 + v * .7) + v * .012, cos(a) * w]; }), 0xa8a08e, { m: CLOTH }), part(sheet(200, 4, (u, v) => { const a = u * TAU, w = .075 + v * .12; return [sin(a) * w, 1.835 + cos(a * 24) * .024 * (.3 + v * .7), cos(a) * w]; }), 0x8f8878, { m: CLOTH }),
         // chain of office
         ...Array.from({ length: 19 }, (_, i) => { const u = i / 18 - .5, x = u * .34, y = 1.42 + (u * 2) ** 2 * .22; return part(torus(.016, .005, TAU, 10), GOLD, { p: [x, y, .165 + .035 * (1 - abs(u) * 2) + (y > 1.6 ? .04 : 0)], r: [0, i % 2, u * 2], m: GILT }); }), part(cyl(.034, .034, .012, 16), GOLD, { p: [0, 1.375, .203], r: [PI / 2, 0, 0], m: GILT }), part(orb(.016, 8), c, { p: [0, 1.375, .212], g: 1.6 }),
         ...lower(.04, [
         ...head(OLD, { brow: 0xb8b4aa, eye: 0x6f8794, man: .7, age: .6, wide: 1.13 }),
         part(loft([[1.5, .02, .014, 0, .235], [1.61, .078, .036, 0, .215], [1.75, .124, .058, 0, .17], [1.88, .148, .086, 0, .1], [1.97, .147, .112, 0, .043], [2.04, .134, .1, 0, .02], [2.1, .126, .045, 0, -.004]], { n: 24, f: (a, v) => 1 + .05 * sin(a * 9 + v * 5) }), 0x8f8b82, { m: HAIR }), ...combed([[1.5, .02, .014, 0, .235], [1.61, .078, .036, 0, .215], [1.75, .124, .058, 0, .17], [1.88, .148, .086, 0, .1], [1.97, .147, .112, 0, .043], [2.04, .134, .1, 0, .02], [2.1, .126, .045, 0, -.004]], 39, 4.3, .0125, GREY, 0xa8a49a), ...both(s => [0, 1, 2].map(i => part(strand([[s * .005, 2.029 - i * .005, .143], [s * .042, 2.013 - i * .006, .14], [s * (.076 + i * .004), 1.95 - i * .005, .124], [s * (.09 - i * .006), 1.87 - i * .02, .13]], .0085, 12, 6), i % 2 ? 0xa8a49a : GREY, { m: HAIR }))),
         part(loft([[1.83, .158, .15, 0, -.045], [1.94, .154, .152, 0, -.035], [2.07, .14, .145, 0, -.022], [2.2, .122, .136, 0, -.014]], { n: 30, open: true, f: a => abs(a) < 1.1 ? .7 : 1 }), 0x8f8b82, { m: HAIR }), ...combed([[1.83, .158, .15, 0, -.045], [1.94, .154, .152, 0, -.035], [2.07, .14, .145, 0, -.022], [2.2, .122, .136, 0, -.014]], 30, 3.9, .0135, GREY, 0xa8a49a, PI), // long hair all round, running into the beard
         // slouched hat with a waved brim, gilt band and a pheasant feather
         part(sheet(44, 6, (u, v) => { const a = u * TAU, w = .115 + v * .235; return [sin(a) * w * 1.04, 2.2 + v * v * (.028 * sin(a * 2 + .7) + .022 * sin(a * 3) - .03 * cos(a)), cos(a) * w - .01]; }), GOWN_D, { m: CLOTH }),
         part(loft([[2.195, .127, .147, 0, -.01], [2.28, .124, .142, 0, -.015], [2.38, .102, .115, .005, -.035], [2.48, .078, .088, .012, -.065], [2.58, .056, .062, .03, -.11], [2.67, .034, .038, .055, -.165], [2.74, .012, .014, .085, -.22]], { n: 24, f: (a, v) => 1 + .05 * sin(v * 34 + a * 2) * (v > .25 ? 1 : 0) }), GOWN, { m: CLOTH }),
         part(loft([[2.205, .132, .152, 0, -.01], [2.245, .13, .15, 0, -.012]], { n: 24, sub: 1 }), GOLD, { m: GILT }), part(new T.OctahedronGeometry(.024), c, { p: [0, 2.225, .143], s: [1, 1.3, .5], g: 1.8 }), part(sheet(5, 14, (u, v) => [.13 + v * .06 + (u - .5) * .02, 2.24 + sin(v * 2.4) * .16 + (u - .5) * .065 * sin(min(1, v + .15) * PI), .02 - v * .42]), 0x9a6a34, { m: HAIR }),
         ]),
      ], up);
      for (const s of [-1, 1]) arm(s, [upperArm(GOWN, CLOTH, 1.25, (a, v) => 1 + .06 * sin(a * 5) * (1 - v))], [foreArm(ROBE, CLOTH, .95), part(loft([[-.25, .125, .165, 0, -.055], [-.12, .1, .12, 0, -.03], [.02, .078, .08]], { n: 24, open: true, f: (a, v) => 1 + (1 - v) * .05 * sin(a * 7) }), GOWN, { m: CLOTH }), part(tube(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * TAU; return [sin(a) * .125, -.25, -.055 + cos(a) * .165]; }), .013, 24, 6), FUR, { m: HAIR }), ...fist(OLD, SKIN, .92)], .23);
      add([ // staff
         part(tube([[0, -.95, 0], [.012, -.5, .008], [-.01, 0, -.006], [.012, .45, .01], [-.004, .82, 0]], .021, 30, 9), 0x3c2716, { m: WOOD }), ...[-.62, -.2, .3, .58].map((y, i) => part(orb(.03, 8), 0x33200f, { p: [i % 2 ? .012 : -.012, y, .004], s: [1, 1.3, 1], m: WOOD })), part(cone(.026, .1, 8), DARKS, { p: [0, -.99, 0], r: [PI, 0, 0], m: STEEL }), part(cyl(.034, .025, .09, 12), GOLD, { p: [0, .84, 0], m: GILT }),
         ...[0, 1, 2, 3].map(i => { const a = i / 4 * TAU + .4; return part(tube([[cos(a) * .025, .87, sin(a) * .025], [cos(a) * .105, .95, sin(a) * .105], [cos(a) * .1, 1.09, sin(a) * .1], [cos(a) * .025, 1.2, sin(a) * .025], [cos(a) * .045, 1.27, sin(a) * .045]], .0095, 16, 6), GOLD, { m: GILT }); }), part(torus(.108, .008, TAU, 24), GOLD, { p: [0, 1.02, 0], r: [PI / 2, 0, 0], m: GILT }),
         part(new T.OctahedronGeometry(.068), c, { p: [0, 1.03, 0], s: [.85, 1.7, .85], g: 2.6 }),
      ], weapon);
      // open gown: cloth from the waist round the back and sides, fur down both front edges
      drapes = cloth(g, mat, [body], { nx: 15, cols: 85, pins: u => { const a = .42 + u * (TAU - .84); return [sin(a) * .205, 1.2, cos(a) * .185]; }, spread: [1.06, 2.5], skirt: y => lerp(.385, .205, max(0, min(1, y / 1.2)) ** .8), len: 1.14, folds: 17, col: GOWN, hem: GOWN_D, edge: FUR, seed: 3, heavy: 1 });
      spin.position.set(.32, 1.52, .42); add([part(new T.IcosahedronGeometry(.035, 1), 0xfff0c0, { g: 3 }), ...[0, 1, 2, 3, 4].map(i => { const a = i / 5 * TAU; return part(new T.OctahedronGeometry(.02), c, { p: [cos(a) * .12, sin(i * 2) * .035, sin(a) * .12], s: [.7, 1.8, .7], g: 2.4 }); })], spin);
      pose = sw => { weapon.position.set(-.4, 1.32 + sw * .1, .3 + sw * .22); weapon.rotation.set(.32 + sw * .55, 0, .16); grip(0, 0, 0, 0, -.9, -.4, -.5); reach(arms[1], .31, 1.36 + sw * .1, .38 + sw * .12, .8, -.7, -.3); };
   }
   // Put a hand on a point of the weapon
   const at = new T.Vector3(); function grip(i, x, y, z, ...pole) { weapon.updateMatrix(); at.set(x, y, z).applyMatrix4(weapon.matrix); reach(arms[i], at.x, at.y, at.z, ...pole); }
   const ring = new T.Mesh(new T.RingGeometry(.9, .955, 48), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .8, depthWrite: false })); ring.rotation.x = -PI / 2; ring.position.y = .06;
   const tip = new T.Mesh(new T.CircleGeometry(.12, 3), ring.material); tip.rotation.set(-PI / 2, 0, -PI / 2); tip.position.set(0, .06, 1.08); g.add(ring, tip);
   const stride = slot === 3 ? .2 : .36; let walk = 0, swing = 0;
   // Turning, in world angles: the shoulders lead, the hips follow, and each foot stays planted until it has to step.
   let hip = null, chest = 0, back = false, busy = 0; const feet = legs.map(l => ({ l, x: 0, z: 0, yaw: 0, fx: 0, fz: 0, fyaw: 0, u: 1 }));
   function gait(h, sp, fast, dt) {
      const face = g.rotation.y, px = g.position.x, pz = g.position.z, sc = g.scale.x, first = hip === null; if (first) hip = chest = face;
      const was = chest; chest = face + wrap(chest - face) * exp(-22 * dt); const rate = wrap(chest - was) / max(dt, .001);
      // On the move the hips point where he is going. Going backwards he backpedals instead of turning round.
      const go = sp > .1 ? wrap(PI / 2 - Math.atan2(h.vy, h.vx) - face) : 0; back = sp > .1 && abs(go) > (back ? 1.4 : 1.75);
      const way = back ? wrap(go + PI) : go, off = wrap(hip - face), want = sp > .1 ? max(-1.15, min(1.15, way)) : 0;
      if (h.down) hip = face + off * (1 - fast);
      else if (sp > .1) hip = face + off + wrap(want - off) * (1 - exp(-12 * dt));
      else { if (abs(off) > 1) busy = 1; else if (abs(off) < .06) busy = 0; if (busy) hip = face + off * exp(-6.5 * dt); }
      hip = face + max(-1.35, min(1.35, wrap(hip - face)));
      const dir = way - wrap(hip - face), S = sin(hip), C = cos(hip); const to = busy && sp < .1 ? face + max(-.6, min(.6, rate * .14)) : hip, tS = sin(to), tC = cos(to); let sway = 0; // one long step to where he will face, not many small ones
      walk += dt * (5 + sp * 7) / (sc / 1.36) * (sp > .1 ? (back ? -1 : 1) : 0);
      for (const f of feet) {
         const l = f.l, other = feet[f === feet[0] ? 1 : 0], hx = l.s * .15, hz = l.s * .09, tx = px + (hx * tC + hz * tS) * sc, tz = pz + (hz * tC - hx * tS) * sc, tyaw = to + l.s * .2;
         const far = Math.hypot(f.x - tx, f.z - tz) / sc; if (first || far > 1 || h.down) { f.x = tx; f.z = tz; f.yaw = tyaw; f.u = 1; }
         if (f.u >= 1 && other.u > .75 && sp < .1 && (far > .32 || abs(wrap(f.yaw - tyaw)) > 1)) { f.u = 0; f.fx = f.x; f.fz = f.z; f.fyaw = f.yaw; }
         if (f.u < 1) { f.u = min(1, f.u + dt * (5.5 + min(6, abs(rate) * .6))); const k = f.u * f.u * (3 - 2 * f.u); f.x = lerp(f.fx, tx, k); f.z = lerp(f.fz, tz, k); f.yaw = f.fyaw + wrap(tyaw - f.fyaw) * k; }
         const lift = f.u < 1 ? sin(f.u * PI) : 0, wx = (f.x - px) / sc, wz = (f.z - pz) / sc, a = walk + (l.s > 0 ? PI : 0), st = sin(a) * stride;
         const x = lerp(wx * C - wz * S, l.s * .12 + sin(dir) * st, sp), z = lerp(wx * S + wz * C, cos(dir) * st, sp), yaw = lerp(wrap(f.yaw - hip), l.s * .2 + dir * .5, sp);
         const y = .105 + max(0, cos(a)) * .07 * sp + lift * .045 * (1 - sp) - body.position.y * (h.down ? 0 : 1);
         l.f.position.set(x, y, z); reach(l, x, y, z, l.s * .15 + sin(yaw * .4), 0, cos(yaw * .4)); l.f.rotation.set(sp * (sin(a) < 0 ? .4 : -.15) * abs(sin(a)) + lift * .12 * (1 - sp), yaw, 0); sway -= l.s * lift * (1 - sp);
         if (sp > .1) { f.x = px + (x * C + z * S) * sc; f.z = pz + (z * C - x * S) * sc; f.yaw = hip + yaw; f.u = 1; } // so he stops with his feet where they are
      }
      body.rotation.y = wrap(hip - face); body.rotation.z = lerp(body.rotation.z, sway * .045, min(1, dt * 14)); pivot.rotation.y = wrap(chest - hip) + sin(walk) * .1 * sp; pivot.rotation.z = -body.rotation.z * .6;
   }
   // Lean the upper body from the hips, not the feet
   const lean = x => { const z = up.rotation.z; up.rotation.x += x; const a = up.rotation.x; up.position.set(HIP * sin(z), -HIP + HIP * (1 - cos(z) * cos(a)), -HIP * cos(z) * sin(a)); };
   body.rotation.order = 'YXZ'; let act = 9, low = 0, ease = 0, dead = 0, facing = 0, loose = false; const own = POWER[slot], fall = FALL[slot], last = fall.hips.at(-1)[0], P = new T.Vector3(), q0 = new T.Quaternion(), q1 = new T.Quaternion(), p0 = new T.Vector3(), hand = [new T.Vector3(), new T.Vector3()], along = new T.Vector3(0, slot % 2, 1 - slot % 2), inv = new T.Matrix4();
   const foot = (l, x, y, z) => { P.set(x, y, z).applyMatrix4(inv); dA.copy(P).sub(l.S); const d = dA.length(); if (d > 1.01) P.copy(l.S).addScaledVector(dA, 1.01 / d); l.f.position.copy(P); };
   // Hit, buckle to the knees, let go of the weapon, topple. Run backwards it is getting up again.
   function collapse(t) {
      const [x, y, z, pitch, roll, turn, bend, twist] = track(fall.hips, t), S = sin(turn), C = cos(turn), floor = (a, k) => [a[0] * C * k + a[2] * S * k, a[1], a[2] * C * k - a[0] * S * k];
      body.rotation.set(pitch, turn, roll); P.set(0, HIP, 0).applyEuler(body.rotation); body.position.set(x * C + z * S - P.x, y - P.y, z * C - x * S - P.z); pivot.rotation.set(0, twist, 0); up.rotation.set(0, 0, 0); lean(bend);
      body.updateMatrix(); pivot.updateMatrix(); up.updateMatrix(); inv.copy(body.matrix).invert();
      const kneel = max(0, min(1, (t - .14) / .26)), over = max(0, min(1, (t - last * .6) / (last * .3))), E1 = over * over * (3 - 2 * over), F = fall.feet(), H = fall.hands();
      legs.forEach((l, i) => { const j = l.s > 0 ? 0 : 1, st = [l.s * .14, .105, 0], a = floor(st.map((v, n) => lerp(lerp(v, KNEEL[j][n], kneel), F[j][n] * (n ? 1 : fall.s), E1)), 1); foot(l, ...a); const k = inv.elements, px = S * .9, pz = C * .9, py = -.3 + E1 * .5; reach(l, l.f.position.x, l.f.position.y, l.f.position.z, k[0] * px + k[4] * py + k[8] * pz, k[1] * px + k[5] * py + k[9] * pz, k[2] * px + k[6] * py + k[10] * pz); l.f.rotation.set(kneel * 1.25, l.s * .2, 0); });
      if (t < DROP) return false;
      if (!loose) { loose = true; g.updateMatrixWorld(true); inv.copy(g.matrixWorld).invert(); arms.forEach((a, i) => hand[i].set(0, -a.b, 0).applyQuaternion(a.l.quaternion).add(a.l.position).applyMatrix4(up.matrixWorld).applyMatrix4(inv)); g.attach(weapon); p0.copy(weapon.position); q0.copy(weapon.quaternion); P.copy(along).applyQuaternion(q0); V.copy(P).setY(0); if (V.lengthSq() < .01) V.set(.5, 0, 1); q1.setFromUnitVectors(P, V.normalize()).multiply(q0); }
      const f = min(1, (t - DROP) / .34), n = f * f, hop = t > DROP + .34 ? max(0, sin(min(1, (t - DROP - .34) / .2) * PI)) * .07 : 0; weapon.position.set(p0.x * (1 + n * .5), lerp(p0.y, .08, n) + hop, p0.z + n * .15); weapon.quaternion.slerpQuaternions(q0, q1, n);
      up.updateMatrix(); inv.multiplyMatrices(body.matrix, pivot.matrix).multiply(up.matrix).invert(); const e = max(0, min(1, (t - DROP) / .28));
      arms.forEach((a, i) => { const s = i ? 1 : -1, hang = floor([s * .34, .34, .3], 1), h = H[i], end = floor([h[0] * fall.s, h[1], h[2]], 1), g3 = [0, 1, 2].map(n => lerp(lerp(hand[i].getComponent(n), hang[n], e), end[n], E1)); P.set(...g3).applyMatrix4(inv); reach(a, P.x, P.y, P.z, s * .8, -.5, -.6); });
      return true;
   }
   return {
      group: g, ring, swing(side) { swing = 1; return chop ? chop(side) : 1; }, power() { act = 0; },
      tick(h, t, dt) {
         const sp = h.down ? 0 : min(1, Math.hypot(h.vx || 0, h.vy || 0) / 6), fast = min(1, dt * 10), br = sin(t * 1.9 + slot); swing = max(0, swing - dt * (slot === 0 ? 3.2 : 6));
         if (h.down) { if (!dead) facing = g.rotation.y; dead = min(last, dead + dt); act = 9; } else if (dead) dead = max(0, dead - dt * 2.4);
         if (dead) g.rotation.y = h.down ? facing : g.rotation.y + wrap(facing - g.rotation.y) * dead / last; // the fallen do not turn with the mouse
         const on = act < own.len, [hop, crouch, turn, bend] = on ? track(own.move, act) : [0, 0, 0, 0], w = on ? min(1, act / .06) * min(1, (own.len - act) / .25) : 0; act += dt;
         low = lerp(low, -.03 * sp + abs(cos(walk)) * .03 * sp, .5); body.position.set(0, low + crouch, 0); body.rotation.x = 0;
         ease = lerp(ease, sp * (back ? -.04 : .17) + .03 + br * .008, fast); pivot.rotation.x = ease; up.rotation.set(0, 0, 0); up.position.set(0, -HIP + br * .006, 0);
         gait(h, sp, fast, dt);
         const fallen = dead > 0 && collapse(dead);
         if (loose && !fallen) { loose = false; up.add(weapon); weapon.scale.setScalar(1); }
         if (!fallen) {
            if (!dead || slot) { const x = up.rotation.x; pose(on && slot === 1 ? 1 - act * 7 % 1 : swing, 1 - swing, dt); if (dead && !slot) lean(x); } else { const x = up.rotation.x, tw = pivot.rotation.y; pose(0, 1, dt); pivot.rotation.y = tw; lean(x); }
            if (on) {
               body.position.y += hop; body.rotation.y += turn; lean(bend);
               if (own.hold) { const [x, y, z, a, b, c] = track(own.hold, act), r = weapon.rotation; weapon.position.lerp(P.set(x, y, z), w); r.set(r.x + wrap(a - r.x) * w, r.y + wrap(b - r.y) * w, r.z + wrap(c - r.z) * w); }
               if (slot === 0) { grip(0, 0, 0, 0, -1, -.35, -.5); grip(1, 0, 0, .28, .9, -.6, -.1); }
               else if (slot === 2) { grip(0, 0, 0, .02, -.9, -.2, -.6); R.shield.position.lerp(P.set(.66, 1.6, .16), w); R.shield.rotation.set(lerp(-.32, -.5, w), lerp(.42, 1.1, w), 0); reach(arms[1], lerp(.32, .62, w), lerp(1.36, 1.58, w), lerp(.36, .14, w), 1, -.6, -.1); }
               else if (slot === 3) { grip(0, 0, 0, 0, -.9, -.4, -.5); reach(arms[1], lerp(.31, .62, w), lerp(1.36, 2.12, w), lerp(.38, .3, w), .8, -.7, -.3); }
            }
         }
         const lying = dead > .3; drapes?.(lying, dt); sway?.(g.rotation.y + body.rotation.y + pivot.rotation.y, lying, t, dt, walk, sp);
         spin.rotation.y = -t * 2.2; spin.visible = !h.down;
      },
   };
}

// The Elf's arrow, pointing along +z: ash shaft, steel broadhead, three green feathers. Thicker than life so it reads from above.
export function arrowGeo() {
   const up = [PI / 2, 0, 0];
   return fuse([
      part(cyl(.028, .028, 1.3, 7), 0xc8a878, { r: up, m: WOOD, g: .12 }), part(cyl(.036, .036, .07, 7), LINEN, { p: [0, 0, .6], r: up, m: CLOTH }), part(cyl(.036, .03, .06, 7), DARKS, { p: [0, 0, -.66], r: up, m: WOOD }),
      part(plate([[0, .4], [.05, .24], [.135, -.04], [.04, .03], [-.04, .03], [-.135, -.04], [-.05, .24]], .03, .012), 0xc4ccd6, { p: [0, 0, .66], r: up, m: STEEL, g: .15 }),
      ...[0, 1, 2].map(j => part(plate([[.02, .36], [.13, .2], [.15, -.06], [.09, 0], [.02, 0]], .014), j ? HEROES[1].color : 0xe6dcc4, { p: [0, 0, -.62], r: [PI / 2, j * TAU / 3, 0], m: CLOTH, g: .25 })),
   ]);
}

// The Valkyrie's thrown weapon: a flat steel ring with six hooked blades, one unit in radius
export function discGeo() {
   const steps = n => Array.from({ length: n + 1 }, (_, i) => i / n), at = (r, a) => [cos(a) * r, sin(a) * r];
   const edge = steps(7).map(k => at(lerp(.6, 1, k ** .8), k * .62)), inner = steps(6).map(k => at(lerp(1, .56, k), .62 - k * .1 - sin(k * PI) * .2)); // long cutting curve, hollow behind the tip
   const blade = plate([...edge, ...inner], .03, .025), lip = tube(edge.map(([x, y]) => [x, y, 0]), .02, 12, 5);
   return fuse([
      part(lathe([[.44, 0], [.47, .045], [.6, .045], [.65, 0], [.6, -.045], [.47, -.045], [.44, 0]], 36), PLATE, { m: STEEL }), part(torus(.535, .02, TAU, 36), GOLD, { p: [0, .045, 0], r: [PI / 2, 0, 0], m: GILT }),
      ...[0, 1, 2].map(i => part(box(.95, .035, .06), DARKS, { r: [0, i * PI / 3, 0], m: STEEL })), part(orb(.12, 12), GOLD, { s: [1, .6, 1], m: GILT }), part(orb(.06, 8), HEROES[2].color, { p: [0, .06, 0], g: 2 }),
      ...[0, 1, 2, 3, 4, 5].flatMap(i => { const r = [-PI / 2, 0, i * PI / 3]; return [part(blade, 0xa4abb4, { r, m: STEEL }), part(lip, HEROES[2].color, { r, g: 1.5 })]; }),
   ]);
}

// ---------- monsters ----------
// Each is one mesh, drawn many times. Limbs marked with l swing in the shader.
export function foeGeos() {
   const G = FOE_GLOW, ragged = (n, k) => (a, v) => 1 + (1 - v) * k * sin(a * n) + (1 - v) * k * .5 * sin(a * n * 2.3 + 1);
   const skull = (y, z, k, eye, glow) => [
      part(loft([[.0, .045, .05, 0, .05], [.05, .062, .075, 0, .035], [.1, .085, .1, 0, .015], [.17, .105, .13], [.24, .1, .13, 0, -.012], [.3, .055, .08, 0, -.02], [.315, .01, .02, 0, -.02]].map(r => r.map(x => x * k)), { n: 18, sub: 2, f: (a, v) => 1 - .22 * bump(abs(a), .42, .2) * bump(v, .47, .1) - .1 * bump(a, 0, .12) * bump(v, .32, .07) }), 0x7d745f, { p: [0, y, z], m: SKIN }),
      ...both(s => [part(orb(.03 * k, 8), 0x080606, { p: [s * .04 * k, y + .15 * k, z + .098 * k], s: [1, 1, .6], m: STONE }), part(orb(.014 * k, 6), eye, { p: [s * .04 * k, y + .15 * k, z + .114 * k], g: glow })]), part(cone(.013 * k, .035 * k, 3), 0x080606, { p: [0, y + .1 * k, z + .11 * k], m: STONE }),
      ...[-2, -1, 0, 1, 2].map(i => part(box(.013 * k, .034 * k, .012 * k), 0x6e6550, { p: [i * .017 * k, y + .035 * k, z + (.103 - abs(i) * .006) * k], m: SKIN }))];
   return [
      // Ghost: a murdered courtier. Grave-torn gown and ruff, bare skull, long reaching hands
      fuse([
         part(loft([[.1, .5, .46, 0, -.12], [.3, .42, .38, 0, -.07], [.7, .29, .26, 0, -.02], [1.05, .185, .165], [1.3, .165, .14], [1.55, .225, .155], [1.7, .17, .12], [1.8, .07, .07]], { n: 32, sub: 2, f: ragged(8, .13) }), 0x5f7482, { g: .14, m: CLOTH }), part(loft([[.02, .4, .36, 0, -.2], [.4, .33, .3, 0, -.08], [.95, .2, .18]], { n: 24, sub: 2, open: true, f: ragged(11, .2) }), 0x4a5c6a, { g: .1, m: CLOTH }),
         part(sheet(90, 4, (u, v) => { const a = u * TAU, w = .07 + v * .15; return [sin(a) * w, 1.79 + sin(a * 16) * .026 * (.3 + v) - (sin(a * 3) > .6 ? v * .06 : 0), cos(a) * w]; }), 0x66737b, { g: .04, m: CLOTH }), ...skull(1.83, .01, 1.05, G[0], 2.6),
         part(sheet(20, 9, (u, v) => { const a = PI + (u - .5) * 3.8, w = .125 + v * .08; return [sin(a) * w, 2.13 - v * .75, cos(a) * (w + .015) - v * .1 + sin(u * 31) * .014 * v]; }), 0x46525b, { g: .02, m: HAIR }), part(dome(.122, 1.25, 14), 0x46525b, { p: [0, 2.045, -.01], s: [1, 1, 1.15], g: .02, m: HAIR }),
         ...both(s => [part(tube([[s * .19, 1.63, 0], [s * .33, 1.42, .1], [s * .27, 1.44, .42]], .055, 8, 8), 0x5f7482, { g: .14, m: CLOTH }), part(sheet(7, 6, (u, v) => [s * (.24 + (u - .5) * .1), 1.42 - v * (.36 + .07 * sin(u * 14)), .2 + u * .22 - v * .05]), 0x6c8292, { g: .1, m: CLOTH }), ...[0, 1, 2, 3].map(i => part(tube([[s * .27, 1.44, .42], [s * (.225 + i * .03), 1.47, .52], [s * (.215 + i * .034), 1.4, .6]], .0085, 5, 4), BONE, { g: .15, m: SKIN }))]),
      ]),
      // Grunt: a goblin looter in a stolen morion helmet and rusty breastplate, with a notched falchion
      fuse([
         ...both(s => [part(loft([[.1, .042, .048, s * .15, .01], [.3, .06, .07, s * .16, .02], [.42, .052, .06, s * .16, .055], [.62, .085, .095, s * .11]], { n: 11, sub: 2 }), 0x4d5230, { l: [s * .75, .6], m: SKIN }), part(loft([[-.07, .05, .04], [.05, .062, .045], [.17, .06, .024], [.2, .02, .012]], { n: 9, sub: 1 }), HIDE_D, { p: [s * .15, .05, .02], r: [PI / 2, 0, 0], l: [s * .75, .6], m: LEATHER }), part(loft([[.18, .058, .062, s * .155, .01], [.32, .072, .08, s * .16, .02]], { n: 11, sub: 1, open: true }), 0x5e4a32, { l: [s * .75, .6], m: CLOTH })]),
         part(loft([[.42, .23, .19], [.56, .2, .17], [.72, .17, .15]], { n: 22, sub: 2, open: true, f: ragged(7, .12) }), 0x4a3622, { m: LEATHER }), part(loft([[.6, .18, .155], [.74, .2, .19, 0, .015], [.9, .24, .2], [1.03, .23, .165, 0, -.01], [1.13, .12, .11, 0, .01]], { n: 20, sub: 2, f: a => 1 + .07 * bump(a, 0, .16) }), 0x5c4636, { m: RUST }), part(loft([[.68, .195, .175], [.735, .205, .19]], { n: 18, sub: 1 }), HIDE_D, { m: LEATHER }), part(box(.06, .05, .02), BRASS, { p: [0, .71, .195], m: RUST }),
         // hunched head: long nose, ragged ears, tusks
         part(loft([[1.05, .05, .06, 0, .13], [1.1, .095, .11, 0, .1], [1.18, .115, .13, 0, .08], [1.26, .12, .13, 0, .06], [1.33, .08, .1, 0, .05]], { n: 16, sub: 2 }), 0x4a5230, { m: SKIN }), part(cone(.03, .17, 7), 0x525a36, { p: [0, 1.165, .25], r: [1.95, 0, 0], m: SKIN }),
         ...both(s => [part(plate([[0, -.035], [.1, -.03], [.27, .07], [.16, .055], [.12, .075], [0, .04]].map(([x, y]) => [s * x, y]), .012, .004), 0x4a5230, { p: [s * .1, 1.2, .05], r: [0, s * .4, s * -.1], m: SKIN }), part(orb(.02, 7), G[1], { p: [s * .048, 1.215, .185], g: 3.2 }), part(cone(.011, .05, 5), BONE, { p: [s * .035, 1.115, .205], r: [.2, 0, 0], m: SKIN })]),
         part(loft([[1.25, .132, .15, 0, .05], [1.33, .115, .14, 0, .045], [1.41, .06, .09, 0, .04], [1.44, .01, .02, 0, .04]], { n: 16, sub: 2 }), 0x6a5648, { m: RUST }), part(sheet(26, 4, (u, v) => { const a = u * TAU, w = .13 + v * .075; return [sin(a) * w * .92, 1.255 + v * (.02 + .085 * cos(a) ** 2 - .03), cos(a) * (w + .05 * v) + .05]; }), 0x74604f, { m: RUST }), part(new T.TorusGeometry(.13, .013, 5, 14, PI), 0x806a55, { p: [0, 1.32, .045], r: [0, PI / 2, 0], m: RUST }),
         part(orb(.095, 10), 0x6a5648, { p: [-.25, 1.0, 0], s: [1, .8, 1.1], m: RUST }), part(orb(.085, 10), HIDE, { p: [.25, 1.0, 0], s: [1, .8, 1.1], m: LEATHER }),
         part(tube([[-.25, .98, 0], [-.35, .8, .06], [-.3, .74, .3]], .045, 8, 8), 0x4a5230, { m: SKIN }), part(orb(.055, 8), HIDE_D, { p: [-.3, .74, .32], m: LEATHER }), part(tube([[.25, .98, 0], [.35, .76, .02], [.33, .62, .17]], .045, 8, 8), 0x4a5230, { l: [.5, .95], m: SKIN }), part(orb(.055, 8), 0x4a5230, { p: [.33, .6, .19], l: [.5, .95], m: SKIN }),
         part(cyl(.018, .018, .18, 7), HIDE_D, { p: [-.3, .76, .32], r: [PI / 2 - .3, 0, 0], m: LEATHER }), part(box(.14, .02, .025), 0x5a5048, { p: [-.3, .79, .41], r: [-.3, 0, 0], m: RUST }), part(plate([[-.025, 0], [-.03, .3], [-.045, .52], [.02, .62], [.075, .5], [.06, .38], [.045, .36], [.045, .2], [.03, .18], [.03, 0]], .012, .012), 0x9a9088, { p: [-.3, .795, .42], r: [PI / 2 - .3, 0, 0], m: RUST }),
      ]),
      // Demon: a muscled fiend. Ram horns, goat legs, chained collar, tail, and fire in its raised hand
      fuse([
         ...both(s => [part(loft([[.1, .045, .05, s * .17, -.03], [.34, .05, .06, s * .175, -.12], [.5, .065, .08, s * .175, -.05], [.66, .1, .12, s * .165, .05], [.92, .13, .15, s * .12]], { n: 13, sub: 2 }), 0x35120e, { l: [s * .45, .88], m: SKIN }), part(loft([[.42, .088, .11, s * .175, -.03], [.66, .125, .15, s * .165, .04], [.86, .145, .165, s * .125]], { n: 18, sub: 2, f: (a, v) => 1 + .07 * sin(a * 9 + v * 6) }), 0x24100c, { l: [s * .45, .88], m: HAIR }), part(loft([[0, .075, .09, s * .17, .02], [.09, .055, .065, s * .17, -.01], [.14, .045, .05, s * .17, -.025]], { n: 10, sub: 1 }), 0x120c0a, { l: [s * .45, .88], m: LEATHER })]),
         part(loft([[.86, .185, .155], [1.0, .165, .135], [1.16, .2, .155], [1.34, .285, .205, 0, .015], [1.5, .335, .2], [1.63, .24, .165, 0, -.02], [1.7, .09, .09, 0, .02]], { n: 26, f: (a, v) => 1 + .13 * bump(abs(a), .45, .28) * bump(v, .64, .1) - .1 * bump(a, 0, .09) * bump(v, .45, .4) + .05 * sin(v * 44) * bump(abs(a), .2, .25) * bump(v, .3, .15) }), 0x48170f, { m: SKIN }),
         part(sheet(9, 7, (u, v) => [(u - .5) * (.2 + v * .04), .96 - v * (.44 + .05 * sin(u * 17)), .165 + v * .05 + sin(u * 9) * .012]), 0x2e2018, { m: LEATHER }), part(torus(1, .1, TAU, 22), HIDE_D, { p: [0, .95, 0], r: [PI / 2, 0, 0], s: [.18, .155, .2], m: LEATHER }), part(torus(.105, .021, TAU, 18), 0x5a5048, { p: [0, 1.66, .02], r: [PI / 2 + .25, 0, 0], m: RUST }), ...[0, 1, 2, 3].map(i => part(torus(.024, .008, TAU, 8), 0x5a5048, { p: [i * .008, 1.6 - i * .036, .15 + i * .017], r: [0, i % 2 * 1.5, 0], m: RUST })),
         part(loft([[1.66, .045, .05, 0, .13], [1.72, .075, .09, 0, .1], [1.8, .1, .12, 0, .06], [1.88, .1, .12, 0, .04], [1.95, .05, .07, 0, .03]], { n: 16, sub: 2, f: (a, v) => 1 + .08 * bump(a, 0, .7) * bump(v, .68, .1) }), 0x431510, { m: SKIN }), ...both(s => [part(orb(.02, 7), G[2], { p: [s * .045, 1.808, .167], s: [1.3, .7, .8], g: 6 }), part(cone(.01, .045, 5), BONE, { p: [s * .03, 1.71, .185], r: [PI, 0, 0], m: SKIN }),
            ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * .55, q = .12; return part(cyl(.043 - i * .0065, .05 - i * .0065, .085, 9), i % 2 ? 0x3a2c22 : 0x2a1e17, { p: [s * (.1 + i * .032), 1.93 + sin(a) * q, .03 - (1 - cos(a)) * q], r: [-a, 0, s * -.55], m: WOOD }); })]),
         // left arm hangs with claws, right hand holds fire
         ...both(s => [part(orb(.125, 12), 0x48170f, { p: [s * .33, 1.5, 0], s: [1, 1.05, 1.1], m: SKIN }), ...[0, 1, 2].map(i => part(cone(.028, .15 - i * .02, 5), 0x1d1410, { p: [s * (.27 + i * .075), 1.63 - i * .045, -.02], r: [-.2, 0, s * (-.2 - i * .4)], m: WOOD }))]), ...[0, 1, 2, 3, 4].map(i => part(cone(.026, .11, 4), 0x1d1410, { p: [0, 1.6 - i * .13, -.17 - sin(i) * .02], r: [-1.2, 0, 0], m: WOOD })),
         part(tube([[-.36, 1.38, .22], [-.355, 1.44, .34]], .078, 2, 10), HIDE_D, { m: LEATHER }), part(tube([[.405, 1.12, .05], [.39, 1.0, .14]], .073, 2, 10), HIDE_D, { l: [.4, 1.5], m: LEATHER }), part(tube([[.27, 1.6, .06], [.12, 1.42, .235], [-.08, 1.2, .185], [-.17, 1.02, .1]], .02, 12, 5), HIDE_D, { m: LEATHER }), part(tube([[.34, 1.5, 0], [.44, 1.24, -.02], [.39, .98, .16]], .07, 10, 9), 0x48170f, { l: [.4, 1.5], m: SKIN }), ...[0, 1, 2, 3].map(i => part(cone(.013, .15, 5), 0x1a100c, { p: [.35 + i * .027, .88, .2], r: [PI - .4, 0, 0], l: [.4, 1.5], m: LEATHER })), part(tube([[-.34, 1.5, 0], [-.47, 1.28, .1], [-.36, 1.45, .36]], .07, 10, 9), 0x48170f, { m: SKIN }), ...[0, 1, 2, 3].map(i => { const a = i / 4 * TAU; return part(cone(.013, .13, 5), 0x1a100c, { p: [-.35 + cos(a) * .06, 1.55, .4 + sin(a) * .06], m: LEATHER }); }),
         part(orb(.075, 10), 0xff7a28, { p: [-.35, 1.6, .4], g: 3.4 }), ...[0, 1, 2].map(i => part(cone(.045 - i * .008, .2 + i * .03, 6), 0xffa040, { p: [-.35 + cos(i * 2.1) * .03, 1.71 + i * .02, .4 + sin(i * 2.1) * .03], g: 3 })), part(tube([[0, .95, -.14], [.05, .7, -.38], [-.04, .48, -.56], [.03, .55, -.78]], .026, 14, 7), 0x35120e, { m: SKIN }), part(cone(.05, .13, 4), 0x24100c, { p: [.04, .6, -.83], r: [-1.1, 0, 0], m: SKIN }),
      ]),
      // Golem: a castle statue come loose. Carved knight's shape in weathered blocks, iron straps, a lit ward in the chest
      (() => {
         const slab = (x, y, z, b = .05) => { const g = new T.ExtrudeGeometry(new T.Shape([[-x / 2 + b, -y / 2], [x / 2 - b, -y / 2], [x / 2, -y / 2 + b], [x / 2, y / 2 - b], [x / 2 - b, y / 2], [-x / 2 + b, y / 2], [-x / 2, y / 2 - b], [-x / 2, -y / 2 + b]].map(p => new T.Vector2(...p))), { depth: z - b * 2, bevelSize: b * .6, bevelOffset: -b * .6, bevelThickness: b, bevelSegments: 1 }); g.translate(0, 0, -z / 2 + b); return g; }, A = 0x64635d, B = 0x504f4a, D = 0x3b3b38, S = (geo, col, o) => part(geo, col, { ...o, m: STONE });
         return fuse([
            ...both(s => { const l = [s * .4, 1.0]; return [S(slab(.46, .26, .62), D, { p: [s * .3, .13, .06], l }), S(slab(.36, .4, .4), B, { p: [s * .3, .45, 0], r: [0, s * .06, 0], l }), S(slab(.42, .36, .46), A, { p: [s * .28, .82, .01], l }), part(torus(1, .07, 6.28, 4), IRON, { p: [s * .3, .46, 0], r: [PI / 2, 0, PI / 4], s: [.262, .288, .3], l, m: RUST })]; }),
            S(slab(.78, .3, .52), B, { p: [0, 1.08, 0] }), S(slab(.98, .44, .62), A, { p: [0, 1.42, 0], r: [.03, 0, .02] }), S(slab(1.2, .42, .7), B, { p: [0, 1.82, .02], r: [.05, 0, -.02] }), S(slab(.8, .18, .5), A, { p: [0, 2.08, 0] }),
            ...[[-.3, 1.42, .31], [.22, 1.47, .315], [-.38, 1.83, .37], [.4, 1.78, .37]].map(([x, y, z], i) => S(slab(.26 + i % 2 * .1, .17, .06, .02), i % 2 ? A : D, { p: [x, y, z], r: [0, 0, (i - 1.5) * .05] })),
            part(torus(.17, .024, TAU, 8), IRON, { p: [0, 1.66, .39], m: RUST }), part(new T.OctahedronGeometry(.1), G[3], { p: [0, 1.66, .37], s: [1, 1.2, .5], g: 3 }), ...[0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * TAU + .5; return part(box(.013, .15, .013), G[3], { p: [cos(a) * .27, 1.66 + sin(a) * .25, .385], r: [0, 0, a + PI / 2 + (i % 2 ? .5 : -.4)], g: 2.2 }); }),
            // helm-shaped head with a slit
            S(slab(.42, .46, .44, .08), A, { p: [0, 2.36, .06] }), S(slab(.48, .09, .5, .02), B, { p: [0, 2.44, .07] }), S(slab(.08, .4, .08, .02), B, { p: [0, 2.3, .29] }), ...both(s => part(box(.13, .035, .03), G[3], { p: [s * .1, 2.375, .28], g: 4 })), S(slab(.09, .16, .5, .03), D, { p: [0, 2.63, .04] }),
            ...both(s => { const l = [s * -.35, 1.9]; return [S(slab(.46, .36, .54, .08), A, { p: [s * .76, 1.96, 0], r: [0, 0, s * -.16], l }), S(slab(.32, .44, .36), B, { p: [s * .84, 1.56, .03], l }), S(slab(.4, .46, .44), A, { p: [s * .86, 1.12, .1], r: [-.12, 0, 0], l }), part(torus(1, .07, TAU, 4), IRON, { p: [s * .86, 1.17, .1], r: [PI / 2 - .12, 0, PI / 4], s: [.29, .318, .3], l, m: RUST }), S(slab(.36, .24, .42, .06), D, { p: [s * .86, .8, .16], l }), S(slab(.14, .12, .3, .03), 0x4d5a36, { p: [s * .72, 2.15, -.05], r: [0, s * .4, s * -.2], l })]; }),
         ]);
      })(),
   ];
}
export function deathBoss(mat) {
   // Death: a crowned skeleton in rotted burial velvet with bare ribs, a torn cloak and a war scythe.
   const g = new T.Group(), body = new T.Group(), c = FOE_GLOW[4], add = (geos, to) => { const m = new T.Mesh(fuse(geos), mat); m.castShadow = m.receiveShadow = true; to.add(m); return m; }, K = 0x1c1518, K2 = 0x35141c, B = 0xc9b993; g.add(body);
   const torn = (n, k) => (a, v) => 1 + (1 - v) * k * (sin(a * n) + .5 * sin(a * n * 2.3 + 1)), hang = (x, y, z) => new T.Vector3(x, y, z);
   add([
      part(loft([[-.1, .8, .72, 0, -.3], [.3, .66, .58, 0, -.18], [.85, .44, .38, 0, -.06], [1.25, .27, .23], [1.45, .22, .18]], { n: 48, open: true, f: torn(9, .12) }), K, { m: CLOTH }), part(loft([[-.35, .6, .55, 0, -.42], [.3, .5, .44, 0, -.2], [1.0, .3, .26, 0, -.03]], { n: 40, open: true, f: torn(13, .2) }), K2, { m: CLOTH }),
      part(torus(1, .1, TAU, 28), HIDE_D, { p: [0, 1.42, 0], r: [PI / 2, 0, 0], s: [.235, .195, .25], m: LEATHER }), ...[-.13, 0, .14].map((x, i) => part(orb(.045, 10), B, { p: [x, 1.33 - (i % 2) * .05, .2], s: [.9, 1.1, .9], m: SKIN })),
      // spine, ribs, collarbones
      ...Array.from({ length: 9 }, (_, i) => part(orb(.045, 8), B, { p: [0, 1.48 + i * .085, -.05 - sin(i / 8 * PI) * .04], s: [1, .75, 1], m: SKIN })), ...both(s => [0, 1, 2, 3, 4, 5].map(i => { const w = .2 + sin((i + 1.4) / 7 * PI) * .1, y = 1.6 + i * .078; return part(tube([[s * .02, y + .04, -.09], [s * w * .8, y + .03, -.09], [s * w, y - .01, .06], [s * w * .55, y - .05, .19], [s * .035, y - .035, .215]], .0165, 12, 6), B, { m: SKIN }); })), part(box(.05, .4, .025), B, { p: [0, 1.75, .215], m: SKIN }), part(new T.IcosahedronGeometry(.1, 1), c, { p: [0, 1.76, .04], g: 2.6 }),
      ...both(s => [part(tube([[s * .03, 2.08, .14], [s * .2, 2.13, .1], [s * .4, 2.1, 0]], .024, 8, 6), B, { m: SKIN }), part(loft([[1.86, .19, .21, s * .43], [1.98, .2, .225, s * .41], [2.1, .165, .185, s * .37], [2.17, .07, .09, s * .3]], { n: 20, sub: 2, f: torn(7, .08) }), K, { m: CLOTH }), ...[0, 1, 2].map(i => part(cone(.035, .2 - i * .03, 5), 0x4a4e55, { p: [s * (.36 + i * .08), 2.2 - i * .06, 0], r: [0, 0, s * (-.35 - i * .3)], m: STEEL }))]),
      // skull with jaw, deep hood, iron crown
      part(loft([[2.27, .06, .08, 0, .13], [2.33, .1, .12, 0, .09], [2.42, .13, .16, 0, .05], [2.52, .165, .205, 0, .02], [2.64, .16, .205, 0, .0], [2.73, .09, .13, 0, -.01], [2.75, .02, .03, 0, -.01]], { n: 28, f: (a, v) => 1 - .24 * bump(abs(a), .42, .2) * bump(v, .48, .09) - .12 * bump(a, 0, .11) * bump(v, .34, .06) - .1 * bump(abs(a), 1, .25) * bump(v, .25, .1) }), B, { m: SKIN }), part(tube([[-.115, 2.36, .02], [-.09, 2.22, .1], [0, 2.18, .18], [.09, 2.22, .1], [.115, 2.36, .02]], .027, 16, 7), B, { m: SKIN }),
      ...[-3, -2, -1, 0, 1, 2, 3].flatMap(i => [0, 1].map(j => part(box(.02, .042, .018), 0xb5a37a, { p: [i * .024, j ? 2.315 : 2.235, .205 - abs(i) * .011 - (j ? 0 : .012)], m: SKIN }))), ...both(s => [part(orb(.05, 10), 0x050304, { p: [s * .066, 2.51, .17], s: [1, 1, .6], m: STONE }), part(orb(.024, 8), c, { p: [s * .066, 2.51, .2], g: 7 })]), part(cone(.02, .06, 3), 0x050304, { p: [0, 2.425, .195], m: STONE }),
      part(sheet(26, 14, (u, v) => { const a = (u - .5) * 4.1 + PI, q = v * 1.9, w = v < .5 ? sin(v * PI) * .25 : .25 + (v - .5) * .2; return [sin(a) * w * 1.02, 2.84 - (1 - cos(min(q, PI / 2))) * .32 - max(0, v - .6) * 1.0, cos(a) * w * 1.15 - .03 - max(0, v - .6) * .08]; }), K, { m: CLOTH }),
      part(torus(.185, .018, TAU, 28), 0x6a6258, { p: [0, 2.68, .0], r: [PI / 2 + .08, 0, 0], s: [1, 1.2, 1.4], m: RUST }), ...Array.from({ length: 9 }, (_, i) => { const a = i / 9 * TAU, h = i % 2 ? .13 : .22; return part(cone(.03, h, 4), 0x6a6258, { p: [sin(a) * .19, 2.69 + h / 2, cos(a) * .225], r: [cos(a) * .18, 0, sin(a) * -.18], m: RUST }); }),
      // skeletal arms reaching to the scythe haft
      ...both(s => { const hx = s < 0 ? -.52 : .18, hy = s < 0 ? 1.52 : 1.66, hz = s < 0 ? .4 : .55, ex = s < 0 ? -.66 : .62; return [part(tube([[s * .4, 2.05, 0], [ex, 1.72, .08]], .03, 4, 7), B, { m: SKIN }), part(orb(.045, 8), B, { p: [ex, 1.72, .08], m: SKIN }), ...[-.018, .018].map(d => part(tube([[ex, 1.72 + d, .08], [hx, hy + d, hz]], .016, 4, 6), B, { m: SKIN })), ...[0, 1, 2, 3].map(i => part(tube([[hx, hy, hz], [hx - .05 + i * .03, hy + .055, hz + .04], [hx - .04 + i * .03, hy - .01, hz + .085]], .0125, 6, 5), B, { m: SKIN })), part(sheet(9, 8, (u, v) => [lerp(s * .42, hx, u * .8), lerp(2.1, hy, u * .8) - v * (.25 + u * .5 + .08 * sin(u * 19)), lerp(0, hz, u * .8) + sin(u * 7) * .03 * v]), K, { m: CLOTH })]; }),
   ], body);
   const scythe = new T.Group(); scythe.position.set(-.52, 1.52, .4); body.add(scythe);
   add([
      part(tube([[-.5, -.2, -.35], [-.1, -.02, -.02], [.35, .1, .1], [.72, .14, .16], [1.3, .24, .3]], .034, 26, 9), 0x3a281a, { m: WOOD }), part(cyl(.05, .05, .2, 10), 0x4a4e55, { p: [1.22, .225, .28], r: [0, 0, PI / 2], m: STEEL }),
      part(sheet(6, 26, (u, v) => { const a = -.15 + v * 1.75, r = 1.15 + (u - .5) * .27 * (1 - v ** 1.7); return [1.3 - (1 - cos(a)) * r * .75, .25 - v * .1 + sin(u * PI) * .012, .3 + sin(a) * r]; }), 0xb4bac2, { m: STEEL }), part(tube(Array.from({ length: 10 }, (_, i) => { const v = i / 9, a = -.15 + v * 1.75, r = 1.15 + .13 * (1 - v ** 1.7); return [1.3 - (1 - cos(a)) * r * .75, .25 - v * .1, .3 + sin(a) * r]; }), .012, 26, 5), c, { g: 1.6 }),
   ], scythe);
   const cloak = [-1, 1].map(s => { const a = new T.Group(); a.position.set(s * .2, 1.95, -.18); body.add(a);
      add([part(sheet(20, 14, (u, v) => { const w = u * 1.55, l = 1.15 + u * .5 + .16 * abs(sin(u * 13)); return [s * w, .12 * sin(u * PI) - v * .45 * u - v * .3 + .05 * sin(u * 16) * v, -.05 - v * l * (1 - u * .25) - u * .1]; }), K, { m: CLOTH }), ...[0, 1, 2].map(i => part(tube([[0, 0, -.02], [s * (.4 + i * .1), .14, -.15 - i * .25], [s * (1.1 - i * .15), .02 - i * .12, -.35 - i * .5]], .018, 10, 5), B, { m: SKIN }))], a);
      return { a, s };
   });
   return { group: g, tick(f, t, T1) {
      // T1 is the time since it changed what it is doing. It thins to nothing, comes back with the scythe drawn, and cuts right round.
      const m = f.mode, gone = m === 1 ? min(1, T1 / .28) : m === 2 ? max(0, 1 - T1 / .16) : 0, cut = m === 2 ? max(0, min(1, (T1 - .42) / .24)) : 0, fl = sin(t * 4), draw = m === 2 ? min(1, T1 / .3) * (1 - max(0, min(1, (T1 - .75) / .2))) : 0;
      g.visible = gone < 1; g.scale.set(1.2 * (1 - gone), 1.2 * (1 + gone * .8), 1.2 * (1 - gone)); cloak.forEach(w => { w.a.rotation.z = w.s * (fl * .28 + .08 + draw * .3); w.a.rotation.y = w.s * (fl * .12 - draw * .3); });
      body.rotation.y = draw * .9 - cut * cut * (3 - 2 * cut) * TAU * (m === 2 ? 1 : 0); body.rotation.x = m === 3 ? -.18 : .06; scythe.rotation.x = m === 3 ? -.75 : -.15 + sin(t * 2) * .08 + draw * .35; g.position.y = (m === 3 ? 1.6 : .75) + fl * .12;
   } };
}
export { loft, sheet, tube, orb, dome, fuse, both, bump, tuft, CLOTH, LEATHER, STEEL, SKIN, STONE, GILT, RUST, HAIR };
export const setDetail = k => { detail = k; };
