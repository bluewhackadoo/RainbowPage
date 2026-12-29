// pGAUNTLET: heroes and monsters, in 1600s castle dress. All built in code, no model files.
import * as T from 'three';
import { mergeGeometries } from '../lib/three/utils/BufferGeometryUtils.js';
import { HEROES } from './sim.js';

export const FOE_GLOW = [0xb8e8ff, 0xc8a060, 0xff4a28, 0x8ad0ff, 0xff3355], BONE = 0xd9ccb0;
export const TAU = Math.PI * 2, lerp = (a, b, k) => a + (b - a) * k;
const V = new T.Vector3(), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), SC = new T.Vector3(), PI = Math.PI, { sin, cos, max, min, abs, exp } = Math;

// ---------- surfaces: [kind, metalness, roughness]. The kind picks the fine detail in charMat. ----------
const PLAIN = [0, .15, .55], CLOTH = [1, 0, .92], LEATHER = [2, 0, .58], STEEL = [3, .9, .45], SKIN = [4, 0, .55], HAIR = [5, 0, .5], WOOD = [6, 0, .68], STONE = [7, 0, .93], MAIL = [8, .8, .42], GILT = [3, .95, .36], RUST = [3, .55, .68];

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
      s.vertexShader = 'attribute vec4 aSurf; attribute vec3 aLimb; attribute float aStep; varying vec4 vSurf; varying vec3 vAt; varying float vOpen;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
         vSurf = aSurf; vAt = position; vOpen = aLimb.z;
         if (aLimb.x != 0.) { float w = aLimb.x * sin(aStep), y = transformed.y - aLimb.y, z = transformed.z; transformed.y = aLimb.y + y * cos(w) - z * sin(w); transformed.z = y * sin(w) + z * cos(w); }`);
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
function head(skin, { brow = 0x4a3524, lip = 0x9a5a4a, eye = 0x4a6a78, ears = 0 } = {}) {
   return [
      part(loft([[1.8, .075, .075, 0, -.02], [1.9, .062, .068, 0, -.012], [2.02, .066, .07, 0, -.01]], { n: 14 }), skin, { m: SKIN }),
      part(loft([[1.945, .03, .035, 0, .075], [1.962, .058, .066, 0, .052], [2.01, .083, .1, 0, .022], [2.07, .098, .117, 0, .006], [2.13, .103, .125, 0, 0], [2.19, .106, .132, 0, -.008], [2.25, .094, .118, 0, -.014], [2.3, .058, .075, 0, -.02], [2.315, .012, .016, 0, -.02]], { n: 24, f: (a, v) => 1 - .1 * bump(abs(a), .42, .22) * bump(v, .5, .07) + .045 * bump(abs(a), .75, .25) * bump(v, .4, .08) + .03 * bump(a, 0, .6) * bump(v, .59, .05) - .05 * bump(abs(a), .95, .3) * bump(v, .24, .1) }), skin, { m: SKIN }),
      part(loft([[2.035, .02, .022, 0, .128], [2.05, .021, .034, 0, .128], [2.09, .012, .024, 0, .124], [2.135, .01, .014, 0, .118]], { n: 10 }), skin, { m: SKIN }),
      part(orb(.02, 8), lip, { p: [0, 2.003, .112], s: [1.5, .4, .6], m: SKIN }),
      ...both(s => [part(orb(.0165, 8), 0xe8e2d8, { p: [s * .04, 2.107, .1], m: [4, 0, .2] }), part(orb(.009, 6), eye, { p: [s * .04, 2.107, .112], m: [4, 0, .15] }), part(orb(.026, 8), brow, { p: [s * .043, 2.137, .112], s: [1.15, .22, .5], r: [0, s * .35, s * .12], m: HAIR }),
         ears ? part(plate([[0, -.03], [.03, -.02], [ears, .1], [.02, .035], [0, .03]].map(([x, y]) => [s * x, y]), .012, .004), skin, { p: [s * .098, 2.09, -.01], r: [0, s * .55, 0], m: SKIN }) : part(orb(.028, 8), skin, { p: [s * .104, 2.085, -.01], s: [.35, 1, .7], m: SKIN })]),
   ];
}
const lower = (d, list) => list.map(g => g.translate(0, -d, 0));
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
function reach(L, x, y, z, px, py, pz) {
   dA.set(x, y, z).sub(L.S); const d = max(.05, min(L.a + L.b - .002, dA.length())), k = max(-1, min(1, (L.a * L.a + d * d - L.b * L.b) / (2 * L.a * d))); dA.normalize();
   dB.set(px, py, pz); dB.addScaledVector(dA, -dB.dot(dA)).normalize(); el.copy(dA).multiplyScalar(k).addScaledVector(dB, Math.sqrt(1 - k * k));
   L.u.quaternion.setFromUnitVectors(DOWN, el); el.multiplyScalar(L.a).add(L.S); L.l.position.copy(el); dB.set(x, y, z).sub(el).normalize(); L.l.quaternion.setFromUnitVectors(DOWN, dB);
}
// Heavy cloth hanging from the shoulders, with folds that deepen toward the hem
const drape = (top, bottom, len, folds, { back = .16, flare = .22, seed = 0, tatter = 0 } = {}) => sheet(34, 14, (u, v) => { const a = (u - .5) * PI * lerp(1.05, .8, v), w = lerp(top, bottom, v ** .8), k = sin(u * PI * folds + seed) * .5 + sin(u * PI * folds * 1.9 + seed * 2) * .25; return [sin(a) * w, -v * len - (tatter ? v * v * tatter * abs(sin(u * 23 + seed) * cos(u * 41)) : 0), -(cos(a) * back + v * flare) - k * .075 * v ** .7]; });

const IRON = 0x565b62, PLATE = 0x868b92, DARKS = 0x4a4e55, GOLD = 0xb98e48, BRASS = 0x967238, HIDE = 0x4a3120, HIDE_D = 0x2f1e13, BUFF = 0x8a6c44, ASH = 0x7d5a37, LINEN = 0x9a907c;

// Heroes face +z, right hand on the -x side. Returns { group, ring, swing(), tick(h, t, dt) }.
export function heroModel(slot, mat) {
   const R = rig(mat), { g, body, pivot, up, arms, legs, add, arm, leg } = R, c = HEROES[slot].color, weapon = new T.Group(), spin = new T.Group(), cape = new T.Group(); up.add(weapon, spin, cape);
   let pose, chop = null, whip = 0;
   if (slot === 0) {
      // Warrior: a cuirassier in three-quarter plate. Close helmet with a horsehair plume, laminated shoulders and
      // tassets over a buff coat, crimson sash and half cape, and a poleaxe.
      const RED = 0x5e1113, RED_D = 0x36090b, k = 1.18;
      for (const s of [-1, 1]) leg(s,
         [thigh(HIDE_D, LEATHER, k), ...[0, 1, 2, 3].map(i => part(loft([[-.15 - i * .085, .125 - i * .01, .135 - i * .01, 0, .012], [-.05 - i * .085, .132 - i * .01, .142 - i * .01, 0, .012]], { n: 16, sub: 2, open: true }), i % 2 ? PLATE : 0x6b7077, { m: STEEL })), part(orb(.09, 14), PLATE, { p: [0, -.52, .035], s: [1, 1.05, .95], m: STEEL }), part(plate([[0, .09], [.1, .02], [.07, -.07], [0, -.03]].map(([x, y]) => [s * x, y]), .02, .006), PLATE, { p: [s * .06, -.52, .03], r: [0, s * .9, 0], m: STEEL }), trim(GOLD, GILT, -.41, .1, .108, .008, 0, .014)],
         [part(loft([[-.47, .066, .078, 0, .005], [-.34, .072, .082], [-.18, .092, .1, 0, -.015], [-.06, .085, .092], [0, .092, .1]], { n: 18, f: a => 1 + .09 * bump(a, 0, .22) }), PLATE, { m: STEEL }), trim(GOLD, GILT, -.46, .068, .08, .008, 0, .005), trim(GOLD, GILT, -.005, .092, .1, .008), ...[-.12, -.36].map(y => part(box(.025, .035, .02), GOLD, { p: [s * .085, y, 0], m: GILT }))],
         [...boot(DARKS, STEEL, 1.12), ...[.02, .07, .12, .17].map(z => part(new T.TorusGeometry(.07 - z * .06, .007, 5, 14, PI), PLATE, { p: [0, -.045, z], s: [1, 1 - z * 1.6, 1], m: STEEL }))]);
      add([ // buff coat skirts, tassets and sash
         part(loft([[.72, .31, .28], [.86, .28, .25], [1.02, .235, .2], [1.2, .2, .165]], { n: 40, open: true, f: (a, v) => 1 + (1 - v) * .07 * sin(a * 9) }), BUFF, { m: LEATHER }), trim(HIDE, LEATHER, .725, .31, .28, .012),
         ...both(s => [0, 1, 2, 3].flatMap(i => [part(sheet(9, 4, (u, v) => { const a = s * (.12 + u * 1.15), w = .262 + i * .02 + v * .022; return [sin(a) * w, 1.1 - i * .085 - v * .105, cos(a) * w * .9]; }), i % 2 ? 0x6b7077 : PLATE, { m: STEEL }), part(orb(.011, 6), GOLD, { p: [sin(s * .25) * (.275 + i * .02), 1.075 - i * .085, cos(s * .25) * (.25 + i * .018)], m: GILT }), part(orb(.011, 6), GOLD, { p: [sin(s * 1.12) * (.275 + i * .02), 1.075 - i * .085, cos(s * 1.12) * (.25 + i * .018)], m: GILT })])),
         part(loft([[1.09, .235, .195], [1.14, .245, .205], [1.2, .23, .19]], { n: 30, f: (a, v) => 1 + .02 * sin(a * 3 + v * 14) }), RED, { m: CLOTH }),
         part(orb(.06, 10), RED, { p: [.2, 1.13, .1], m: CLOTH }), ...[0, 1].map(i => part(sheet(8, 9, (u, v) => [.2 + i * .05 + (u - .5) * (.09 + v * .08), 1.12 - v * (.42 - i * .08), .13 + v * .13 + sin(u * 9) * .015 * v]), i ? RED_D : RED, { m: CLOTH })),
         part(cyl(.012, .012, .5, 6), HIDE_D, { p: [.27, .98, -.12], r: [.5, 0, 0], m: LEATHER }),
      ], body);
      add([ // peascod breastplate, gorget, cross belt, laminated pauldrons
         part(loft([[1.16, .195, .17], [1.24, .205, .2, 0, .012], [1.36, .235, .225, 0, .015], [1.52, .272, .222, 0, .008], [1.66, .275, .19, 0, 0], [1.77, .2, .15], [1.84, .1, .1]], { n: 32, f: (a, v) => 1 + .08 * bump(a, 0, .14) * bump(v, .3, .45) }), PLATE, { m: STEEL }),
         ...[[1.17, .2, .178, .012], [1.77, .19, .15, .011]].map(a => trim(GOLD, GILT, a[0], a[1], a[2], a[3])),
         ...both(s => [part(tube([[s * .05, 1.27, .222], [s * .1, 1.42, .222], [s * .17, 1.56, .185], [s * .2, 1.68, .13]], .006), GOLD, { m: GILT }), part(tube([[s * .025, 1.27, .23], [s * .05, 1.42, .243], [s * .07, 1.57, .222], [s * .06, 1.7, .165]], .005), GOLD, { m: GILT })]),
         ...rivets(16, .212, .188, 1.2, GOLD),
         part(sheet(4, 26, (u, v) => { const a = -.9 + v * 5.3, y = 1.72 - .5 * (.5 - .5 * cos(v * TAU)); return [sin(a) * (.29 + (y - 1.2) * .02), y + u * .05, cos(a) * .238]; }), HIDE, { m: LEATHER }),
         part(loft([[1.76, .16, .135], [1.82, .115, .115], [1.9, .1, .108], [1.95, .108, .118]], { n: 20, open: true }), 0x6b7077, { m: STEEL }), trim(GOLD, GILT, 1.95, .108, .118, .008),
         ...both(s => [0, 1, 2, 3].flatMap(i => { const o = { p: [s * (.265 + i * .034), 1.8 - i * .062, 0], r: [0, 0, s * (-.3 - i * .14)] }; return [part(dome(.155 - i * .008, 1.25), i % 2 ? 0x6b7077 : PLATE, { ...o, s: [1.08, .74, 1.16], m: STEEL }), part(torus(.147 - i * .008, .006, TAU, 22), GOLD, { p: [o.p[0] + s * .034 * sin(.3 + i * .14), o.p[1] + .034 * cos(.3 + i * .14), 0], r: [PI / 2, -s * (.3 + i * .14), 0], s: [1.08, 1.16, 1], m: GILT })]; })),
         part(orb(.028, 10), GOLD, { p: [.17, 1.76, .17], m: GILT }), part(orb(.028, 10), GOLD, { p: [-.17, 1.76, .17], m: GILT }),
         // close helmet
         ...lower(.05, [
         part(loft([[1.93, .1, .118, 0, .008], [1.99, .118, .142, 0, .012], [2.08, .13, .16, 0, .008], [2.18, .136, .168, 0, -.004], [2.27, .118, .15, 0, -.014], [2.335, .07, .1, 0, -.02], [2.355, .012, .03, 0, -.02]], { n: 28, f: (a, v) => 1 + .13 * bump(a, 0, .3) * bump(v, .34, .26) }), PLATE, { m: STEEL }),
         part(sheet(18, 5, (u, v) => { const a = (u - .5) * 2.5; return [sin(a) * .147, 2.195 - v * .055, cos(a) * .19 + .004 + (1 - abs(u - .5) * 2) * .022]; }), 0x6b7077, { m: STEEL }),
         ...both(s => [part(box(.074, .013, .02), 0x050505, { p: [s * .05, 2.128, .188], r: [0, s * .33, 0], m: LEATHER }), ...[0, 1, 2, 3, 4, 5].map(i => part(box(.01, .026, .012), 0x050505, { p: [s * (.026 + (i % 3) * .021), 2.03 - (i > 2 ? .042 : 0), .192 - (i % 3) * .01 - (i > 2 ? .012 : 0)], r: [0, s * .3, 0], m: LEATHER })), part(cyl(.022, .022, .02, 12), GOLD, { p: [s * .136, 2.14, .0], r: [0, 0, PI / 2], m: GILT })]),
         part(new T.TorusGeometry(.165, .011, 6, 28, PI), GOLD, { p: [0, 2.19, -.01], r: [0, PI / 2, 0], m: GILT }), part(cyl(.016, .022, .07, 8), GOLD, { p: [0, 2.33, -.15], r: [-.7, 0, 0], m: GILT }),
         ...Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, q = (i % 5) / 5, w = .03 + q * .1; return part(tube([[0, 2.35, -.17], [cos(a) * w * .5, 2.5 - q * .03, -.23 + sin(a) * w * .5], [cos(a) * w, 2.46 - q * .05, -.4 + sin(a) * w], [cos(a) * w * 1.2, 2.2 - q * .16, -.5 + sin(a) * w * .8]], .017, 7, 5), i % 3 ? 0x7c1517 : 0x4c0b0d, { m: HAIR }); }),
         ]),
      ], up);
      for (const s of [-1, 1]) arm(s, [upperArm(HIDE_D, LEATHER, k), part(loft([[-.34, .078, .082], [-.2, .09, .096], [-.06, .092, .098]], { n: 16 }), 0x6b7077, { m: STEEL }), part(orb(.078, 14), PLATE, { p: [0, -.38, 0], m: STEEL }), trim(GOLD, GILT, -.33, .08, .084, .007)],
         [part(loft([[-.33, .054, .056], [-.2, .072, .074], [-.05, .08, .082], [0, .072, .074]], { n: 16 }), PLATE, { m: STEEL }), part(loft([[-.36, .05, .054], [-.27, .076, .08], [-.2, .092, .098]], { n: 18, open: true }), 0x6b7077, { m: STEEL }), trim(GOLD, GILT, -.2, .092, .098, .008), ...fist(DARKS, STEEL, 1.2)], .285);
      add([ // poleaxe: langets, bearded blade, back fluke, top spike
         part(cyl(.021, .023, 2.05, 10), ASH, { p: [0, 0, .42], r: [PI / 2, 0, 0], m: WOOD }), part(cyl(.026, .026, .3, 10), HIDE_D, { p: [0, 0, 0], r: [PI / 2, 0, 0], m: LEATHER }), part(cyl(.026, .026, .26, 10), HIDE_D, { p: [0, 0, .52], r: [PI / 2, 0, 0], m: LEATHER }),
         part(cone(.03, .14, 8), DARKS, { p: [0, 0, -.66], r: [-PI / 2, 0, 0], m: STEEL }), ...both(s => part(box(.008, .02, .46), DARKS, { p: [s * .024, 0, 1.1], m: STEEL })), part(cyl(.036, .034, .22, 10), DARKS, { p: [0, 0, 1.36], r: [PI / 2, 0, 0], m: STEEL }), ...[1.25, 1.47].map(z => part(torus(.037, .008, TAU, 14), GOLD, { p: [0, 0, z], m: GILT })),
         part(plate([[.02, -.07], [.16, -.07], [.24, -.2], [.36, -.33], [.44, -.2], [.475, 0], [.45, .18], [.38, .31], [.25, .17], [.16, .08], [.02, .08]], .014, .035), 0x666c74, { p: [0, 0, 1.36], r: [PI / 2, 0, 0], m: STEEL }), part(plate([[.17, -.02], [.24, -.1], [.33, -.14], [.36, 0], [.33, .13], [.24, .1], [.17, .03]], .034), DARKS, { p: [0, 0, 1.36], r: [PI / 2, 0, 0], m: STEEL }),
         part(cone(.04, .27, 4), PLATE, { p: [-.16, 0, 1.36], r: [0, 0, PI / 2], m: STEEL }), part(cone(.033, .36, 4), 0x666c74, { p: [0, 0, 1.64], r: [PI / 2, 0, 0], m: STEEL }),
      ], weapon);
      cape.position.set(0, 1.8, -.1); add([part(drape(.29, .44, 1.05, 7, { flare: .24 }), RED, { m: CLOTH }), part(tube(Array.from({ length: 9 }, (_, i) => { const a = (i / 8 - .5) * PI * 1.05; return [sin(a) * .29, .005, -cos(a) * .16]; }), .022, 20), RED_D, { m: CLOTH })], cape);
      weapon.rotation.order = 'YXZ';
      // Two unlike blows in turn: a crash down from over the shoulder, then a low backhand ripped up the other way.
      // The head is heavy: it hangs back, gathers speed all the way through the cut, and drags him past the end of it.
      // Each key is [yaw, pitch, x, y, z]. The axe rolls half a turn between blows so the cutting edge leads.
      const REST = [.42, -.42, -.16, 1.32, .28], BLOWS = { 1: [[1.45, -1.2, .16, 1.6, .06], [-1.05, .5, -.12, 1.14, .36]], [-1]: [[-1.75, .34, -.16, 1.1, .2], [1.6, -.5, .12, 1.44, .24]] };
      let st = 9, side = -1, now = REST, from = REST, roll0 = PI;
      chop = s => { side = s || -side; st = 0; from = now; roll0 = side > 0 ? 0 : PI; return side; };
      pose = (sw, e, dt) => {
         st += dt; const [A, B] = BLOWS[side], mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
         const wind = min(1, st / .08), p = (st - .08) / .15, k = p < 1 ? max(0, p) ** 2.8 : 1 + .16 * (1 - exp(-(p - 1) * 7)), back = max(0, min(1, (st - .62) / .45)), b = back * back * (3 - 2 * back);
         now = p > 0 ? mix(mix(A, B, k), REST, b) : mix(from, A, 1 - (1 - wind) ** 2);
         const live = st < .62 ? 1 : 1 - b, turn = now[0] * .42 * live, heave = max(0, min(1, k)) * live;
         pivot.rotation.y += turn; whip = turn; up.rotation.x = live * (side > 0 ? lerp(-.16, .3, heave) : lerp(.24, -.08, heave)); up.rotation.z = -now[0] * .07 * live;
         weapon.position.set(now[2], now[3], now[4]); weapon.rotation.set(now[1], now[0] - turn, roll0 + PI * wind);
         grip(0, 0, 0, 0, -1, -.35, -.5); grip(1, 0, 0, lerp(.52, .2, max(0, min(1, -now[0] / 1.75))), .9, -.6, -.1);
      };
   } else if (slot === 1) {
      // Elf: a royal forester. Slashed doublet under a laced jerkin, falling collar, breeches and bucket-top boots,
      // hood thrown back over long braided hair, baldric and quiver, and a horn-tipped longbow.
      const GREEN = 0x2c3b26, GREEN_D = 0x1a2719, MOSS = 0x4a5232, FAIR = 0xd9b394, HAIRC = 0x8a6234, k = .9;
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
         ...head(FAIR, { brow: 0x7a5a34, eye: 0x3f7a4a, ears: .1 }),
         part(loft([[2.07, .108, .1, 0, -.045], [2.15, .117, .125, 0, -.03], [2.23, .113, .135, 0, -.018], [2.3, .08, .1, 0, -.02], [2.332, .015, .02, 0, -.02]], { n: 26, f: (a, v) => (1 - .3 * bump(a, 0, .75) * bump(v, 0, .5)) * (1 + .012 * sin(a * 17)) }), HAIRC, { m: HAIR }),
         part(sheet(26, 14, (u, v) => { const a = PI + (u - .5) * lerp(4.3, 3.7, v), w = .114 + .07 * v; return [sin(a) * w, 2.25 - v * (.7 - .16 * abs(u - .5)), cos(a) * (.128 + .05 * v) - .02 - v * .03 + sin(u * 38) * .007]; }), HAIRC, { m: HAIR }),
         ...both(s => Array.from({ length: 9 }, (_, i) => part(orb(.0165 - i * .0007, 8), i % 2 ? HAIRC : 0x74502a, { p: [s * (.112 + i * .004 + (i % 2) * .007), 2.08 - i * .03, .062 + i * .008], s: [1, 1.5, .9], r: [0, 0, s * (i % 2 ? .5 : -.5)], m: HAIR }))),
         part(torus(1, .05, TAU, 30), GOLD, { p: [0, 2.195, -.016], r: [PI / 2 - .12, 0, 0], s: [.118, .145, .12], m: GILT }), part(new T.OctahedronGeometry(.016), c, { p: [0, 2.208, .133], s: [1, 1.4, .6], g: 1.6 }),
         ]),
      ], up);
      for (const s of [-1, 1]) arm(s, [upperArm(GREEN, CLOTH, 1.16, (a, v) => 1 + .07 * sin(a * 6) * sin(v * PI)), ...[0, 1, 2, 3, 4].map(i => { const a = i / 5 * TAU; return part(orb(.04, 8), LINEN, { p: [sin(a) * .062, -.17, cos(a) * .066], s: [.3, 1.7, .3], r: [0, a, 0], m: CLOTH }); })],
         [foreArm(GREEN, CLOTH, .98), part(loft([[-.33, .044, .046], [-.2, .056, .058], [-.1, .063, .065]], { n: 16, open: true }), HIDE_D, { m: LEATHER }), ...[-.29, -.21, -.13].map(y => part(torus(.047 + (y + .29) * .09, .005, TAU, 14), BUFF, { p: [0, y, 0], r: [PI / 2, 0, 0], m: LEATHER })), ...fist(s < 0 ? FAIR : HIDE_D, s < 0 ? SKIN : LEATHER, .88)], .222);
      const half = s => [part(tube([[0, 0, 0], [0, s * .25, .035], [0, s * .52, .0], [0, s * .74, -.1], [0, s * .85, -.13]], .0155, 16, 8), 0x6b4322, { m: WOOD }), part(cone(.016, .09, 7), BONE, { p: [0, s * .88, -.133], r: [s > 0 ? .1 : PI - .1, 0, 0], m: SKIN }), part(torus(.018, .005, TAU, 10), GOLD, { p: [0, s * .5, .003], r: [PI / 2, 0, 0], m: GILT })];
      add([...half(1), ...half(-1), part(cyl(.022, .022, .16, 10), HIDE_D, { m: LEATHER }), part(cyl(.0032, .0032, 1.7, 4), LINEN, { p: [0, 0, -.13], m: CLOTH }), part(cyl(.006, .006, .72, 6), 0xc8a878, { p: [.02, .02, .13], r: [PI / 2, 0, 0], m: WOOD }), part(cone(.017, .075, 4), 0x666c74, { p: [.02, .02, .52], r: [PI / 2, 0, 0], m: STEEL }), ...[0, 1, 2].map(j => part(box(.002, .03, .08), j ? 0xe6dcc4 : 0x8c2a20, { p: [.02 + sin(j * 2.1) * .015, .02 + cos(j * 2.1) * .015, -.18], r: [0, 0, -j * 2.1], m: CLOTH }))], weapon);
      cape.position.set(0, 1.77, -.1); add([part(drape(.22, .38, 1.16, 6, { flare: .26, seed: 1 }), GREEN_D, { m: CLOTH }), part(sheet(30, 3, (u, v) => { const a = (u - .5) * PI * .8, w = .375; return [sin(a) * w, -1.12 - v * .03, -(cos(a) * .16 + .262) - (sin(u * PI * 6 + 1) * .5 + sin(u * PI * 11.4 + 2) * .25) * .075]; }), MOSS, { m: CLOTH })], cape);
      pose = sw => { weapon.position.set(.1, 1.56, .6); weapon.rotation.set(-.08, -.1, -.75); grip(1, 0, 0, 0, .8, -.6, -.2); const z = -.15 - (sw > .5 ? (1 - sw) * .4 : sw * .4); reach(arms[0], .1 - sw * .06, 1.58, .6 + z, -1, .1, -.5); };
   } else if (slot === 2) {
      // Valkyrie: captain of the castle guard. Winged burgonet with a lobster tail, fluted cuirass over a blue officer's
      // coat, falling lace collar, a steel rondache and a gilded partisan.
      const BLUE = 0x1f3358, BLUE_D = 0x111d38, FAIR = 0xe0b89c, BLOND = 0x9c7638, k = 1.0;
      for (const s of [-1, 1]) leg(s,
         [thigh(0x3a3f4a, CLOTH, 1.05), ...[0, 1, 2].map(i => part(loft([[-.32 - i * .075, .104 - i * .008, .112 - i * .008, 0, .008], [-.23 - i * .075, .11 - i * .008, .118 - i * .008, 0, .008]], { n: 16, sub: 2, open: true }), PLATE, { m: STEEL })), part(orb(.078, 14), PLATE, { p: [0, -.52, .03], m: STEEL }), part(orb(.016, 8), GOLD, { p: [0, -.52, .108], m: GILT })],
         [part(loft([[-.47, .056, .066], [-.34, .062, .072], [-.18, .082, .09, 0, -.015], [-.04, .076, .082], [0, .084, .09]], { n: 18, f: a => 1 + .08 * bump(a, 0, .22) }), PLATE, { m: STEEL }), trim(GOLD, GILT, -.005, .084, .09, .007), trim(GOLD, GILT, -.46, .058, .068, .007)], boot(DARKS, STEEL, 1));
      add([
         part(loft([[.66, .3, .27], [.82, .265, .235], [.98, .215, .185], [1.1, .185, .155], [1.2, .165, .14]], { n: 44, open: true, f: (a, v) => (1 + (1 - v) * .075 * sin(a * 9 + 1)) * (1 - .3 * bump(a, 0, .2) * (1 - v)) }), BLUE, { m: CLOTH }), part(loft([[.655, .302, .272], [.685, .297, .267]], { n: 44, sub: 1, open: true, f: a => (1 + .073 * sin(a * 9 + 1)) * (1 - .3 * bump(a, 0, .2)) }), GOLD, { m: GILT }),
         part(loft([[.78, .22, .195], [.98, .2, .17], [1.12, .178, .15]], { n: 30, open: true }), 0x767c84, { m: MAIL }),
         ...both(s => [0, 1, 2].map(i => part(sheet(8, 4, (u, v) => { const a = s * (.35 + u * .95), w = .222 + i * .02 + v * .02; return [sin(a) * w, 1.12 - i * .08 - v * .098, cos(a) * w * .88]; }), i % 2 ? 0x6e737a : PLATE, { m: STEEL }))),
         part(loft([[1.12, .19, .162], [1.18, .182, .156]], { n: 22, sub: 1 }), HIDE_D, { m: LEATHER }), part(box(.06, .05, .014), GOLD, { p: [0, 1.15, .165], m: GILT }),
      ], body);
      add([
         part(loft([[1.15, .165, .14], [1.24, .163, .148, 0, .006], [1.38, .19, .172, 0, .012], [1.5, .216, .188, 0, .014], [1.62, .222, .168, 0, .004], [1.73, .18, .13], [1.82, .09, .088]], { n: 40, f: (a, v) => 1 + .05 * bump(a, 0, .1) * bump(v, .4, .4) + .012 * cos(a * 14) * bump(v, .45, .3) * (abs(a) < 1.3 ? 1 : 0) }), PLATE, { m: STEEL }),
         trim(GOLD, GILT, 1.16, .17, .146, .01), ...both(s => [part(tube([[s * .012, 1.3, .178], [s * .07, 1.4, .188], [s * .14, 1.52, .172], [s * .15, 1.66, .13]], .005), GOLD, { m: GILT }), part(torus(.024, .005, PI * 1.6, 14), GOLD, { p: [s * .055, 1.55, .194], r: [-.1, s * .3, s], m: GILT })]),
         part(new T.OctahedronGeometry(.026), c, { p: [0, 1.6, .195], s: [1, 1.35, .6], g: 1.5 }), part(torus(.03, .006, TAU, 14), GOLD, { p: [0, 1.6, .19], s: [1, 1.3, 1], m: GILT }),
         part(loft([[1.75, .165, .13], [1.8, .14, .115], [1.87, .085, .088]], { n: 40, open: true, f: (a, v) => 1 + (1 - v) * .035 * sin(a * 16) }), LINEN, { m: CLOTH }),
         ...both(s => [0, 1, 2].flatMap(i => { const x = s * (.215 + i * .034), y = 1.785 - i * .056; return [part(dome(.125 - i * .007, 1.25), i % 2 ? 0x6e737a : PLATE, { p: [x, y, 0], r: [0, 0, s * (-.32 - i * .15)], s: [1.05, .74, 1.14], m: STEEL }), part(torus(.119 - i * .007, .005, TAU, 20), GOLD, { p: [x + s * .028 * sin(.32 + i * .15), y + .028 * cos(.32 + i * .15), 0], r: [PI / 2, -s * (.32 + i * .15), 0], s: [1.05, 1.14, 1], m: GILT })]; })),
         ...lower(.045, [
         ...head(FAIR, { brow: 0x8a6a3a, eye: 0x3a66a8 }),
         // burgonet: skull with comb, peak, cheek guards, lames down the neck
         part(loft([[2.14, .128, .152, 0, -.014], [2.2, .13, .155, 0, -.014], [2.27, .11, .135, 0, -.018], [2.33, .066, .09, 0, -.022], [2.352, .012, .02, 0, -.022]], { n: 26 }), PLATE, { m: STEEL }), part(sheet(16, 4, (u, v) => { const a = (u - .5) * 2.3; return [sin(a) * (.128 + v * .02), 2.17 - v * .012, cos(a) * (.138 + v * .075) - .012]; }), PLATE, { m: STEEL }),
         trim(GOLD, GILT, 2.15, .131, .156, .008, 0, -.014), part(new T.TorusGeometry(.145, .012, 6, 26, PI), GOLD, { p: [0, 2.21, -.02], r: [0, PI / 2, 0], m: GILT }), ...both(s => part(plate([[-.05, .07], [.045, .07], [.05, -.02], [.02, -.09], [-.03, -.07]], .01, .004), PLATE, { p: [s * .114, 2.075, .022], r: [0, s * 1.35, 0], m: STEEL })),
         ...[0, 1, 2, 3].map(i => part(sheet(12, 3, (u, v) => { const a = PI + (u - .5) * 2.3, w = .132 + i * .007 + v * .009; return [sin(a) * w, 2.15 - i * .047 - v * .058, cos(a) * (w + .03) - .015 - i * .01]; }), i % 2 ? 0x6e737a : PLATE, { m: STEEL })),
         // swept steel wings
         ...both(s => [part(orb(.026, 10), GOLD, { p: [s * .134, 2.2, .01], m: GILT }), ...[0, 1, 2, 3, 4].map(i => part(sheet(5, 9, (u, v) => { const l = .4 - i * .055, w = .036 * sin(min(1, v * 1.15 + .12) * PI) + .004, up = .95 - i * .26; return [s * (.14 + v * .2 + i * .008), 2.21 + v * l * sin(up) + (u - .5) * w * 2 * cos(up) - i * .012, -.0 - v * l * cos(up) + (u - .5) * w * 2 * sin(up)]; }), i % 2 ? 0xc2c4c4 : 0xdad9d4, { m: [3, .3, .42] }))]),
         // long braid down the back
         ...Array.from({ length: 13 }, (_, i) => part(orb(.036 - i * .0013, 8), i % 2 ? BLOND : 0x80602c, { p: [(i % 2 - .5) * .026, 1.97 - i * .05, -.2 - sin(i / 12 * 2) * .09], s: [1, 1.15, .85], r: [0, 0, i % 2 ? .55 : -.55], m: HAIR })), part(cyl(.026, .026, .03, 10), GOLD, { p: [0, 1.33, -.27], m: GILT }),
         ]),
      ], up);
      for (const s of [-1, 1]) arm(s, [upperArm(BLUE, CLOTH, 1.12, (a, v) => 1 + .05 * sin(a * 6) * sin(v * PI)), part(orb(.062, 12), PLATE, { p: [0, -.38, 0], m: STEEL })],
         [part(loft([[-.33, .045, .047], [-.2, .06, .062], [-.05, .068, .07], [0, .06, .062]], { n: 16 }), PLATE, { m: STEEL }), part(loft([[-.35, .046, .05], [-.27, .068, .072], [-.2, .084, .088]], { n: 18, open: true }), 0x6e737a, { m: STEEL }), trim(GOLD, GILT, -.2, .084, .088, .007), ...fist(HIDE_D, LEATHER, 1)], .242);
      add([ // partisan: broad gilded head with two lugs, tassel
         part(cyl(.017, .019, 2.3, 10), 0x5a3a22, { p: [0, 0, .5], r: [PI / 2, 0, 0], m: WOOD }), part(cyl(.022, .022, .28, 10), BLUE_D, { r: [PI / 2, 0, 0], m: LEATHER }), part(cone(.022, .1, 8), DARKS, { p: [0, 0, -.7], r: [-PI / 2, 0, 0], m: STEEL }), part(cyl(.021, .028, .16, 10), GOLD, { p: [0, 0, 1.62], r: [PI / 2, 0, 0], m: GILT }),
         part(plate([[-.03, 0], [-.075, .04], [-.15, .015], [-.12, .09], [-.06, .11], [-.062, .2], [0, .52], [.062, .2], [.06, .11], [.12, .09], [.15, .015], [.075, .04], [.03, 0]], .01, .016), 0x666c74, { p: [0, 0, 1.68], r: [PI / 2, 0, 0], m: STEEL }), part(plate([[-.012, 0], [0, .34], [.012, 0]], .034), GOLD, { p: [0, 0, 1.7], r: [PI / 2, 0, 0], m: GILT }),
         ...Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU; return part(tube([[cos(a) * .02, sin(a) * .02, 1.56], [cos(a) * .05, sin(a) * .05 - .02, 1.5], [cos(a) * .04, sin(a) * .04 - .09, 1.43]], .009, 5, 5), i % 2 ? BLUE : GOLD, { m: CLOTH }); }),
      ], weapon);
      const shield = new T.Group(); up.add(shield); R.shield = shield;
      add([ // rondache, faces +z
         part(lathe([[0, .085], [.08, .08], [.2, .06], [.32, .022], [.365, 0], [.37, -.015]], Math.round(36 * detail)), 0x7f868f, { r: [PI / 2, 0, 0], m: STEEL }), part(torus(.367, .014, TAU, 40), GOLD, { m: GILT }), part(torus(.2, .008, TAU, 32), GOLD, { p: [0, 0, .062], m: GILT }), part(lathe([[0, .1], [.02, .09], [.05, .035], [.075, .02], [.085, 0]], 18), GOLD, { p: [0, 0, .07], r: [PI / 2, 0, 0], m: GILT }),
         ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * TAU; return part(sheet(5, 5, (u, v) => { const q = a + (u - .5) * .52, r = .22 + v * .115; return [cos(q) * r, sin(q) * r, .063 - (r - .2) * .31 + .004]; }), i % 2 ? BLUE : 0x868b92, { m: i % 2 ? [3, .5, .36] : STEEL }); }), ...Array.from({ length: 16 }, (_, i) => part(orb(.011, 6), GOLD, { p: [cos(i / 16 * TAU + .1) * .345, sin(i / 16 * TAU + .1) * .345, .017], m: GILT })), part(torus(.1, .012, PI, 12), HIDE_D, { p: [0, 0, -.01], r: [PI / 2, 0, 0], m: LEATHER }),
      ], shield);
      cape.position.set(0, 1.79, -.1); add([part(drape(.25, .42, 1.28, 7, { flare: .28, seed: 2 }), BLUE, { m: CLOTH }), part(sheet(34, 3, (u, v) => { const a = (u - .5) * PI * .8; return [sin(a) * .418, -1.235 - v * .045, -(cos(a) * .16 + .284) - (sin(u * PI * 7 + 2) * .5 + sin(u * PI * 13.3 + 4) * .25) * .075]; }), GOLD, { m: GILT })], cape);
      pose = sw => { weapon.position.set(-.36, 1.3 + sw * .12, .12 + sw * .4); weapon.rotation.set(-.24 + sw * .2, -.04, 0); grip(0, 0, 0, .02, -.9, -.2, -.6); shield.position.set(.33, 1.36, .4); shield.rotation.set(-.32, .42, 0); reach(arms[1], .32, 1.36, .36, 1, -.6, -.1); };
   } else {
      // Wizard: a court alchemist. Velvet gown over a brocade robe, starched ruff, fur-trimmed shoulders, slouched
      // wide-brimmed hat, long beard, chain of office, books and vials on the belt, and a staff holding a caged crystal.
      const GOWN = 0x231c3a, GOWN_D = 0x130f20, ROBE = 0x4a1826, FUR = 0x4a3a2c, OLD = 0xd2a68a, GREY = 0x9a968c;
      for (const s of [-1, 1]) leg(s, [thigh(GOWN_D, CLOTH, .8)], [shin(GOWN_D, CLOTH, .85)], boot(HIDE_D, LEATHER, .95));
      add([
         part(loft([[.05, .36, .36], [.3, .31, .3], [.7, .235, .215], [1.0, .195, .168], [1.2, .175, .148]], { n: 44, open: true, f: (a, v) => 1 + (1 - v) * .06 * sin(a * 11) }), ROBE, { m: CLOTH }), part(loft([[.045, .362, .362], [.12, .347, .345]], { n: 44, sub: 1, open: true, f: a => 1 + .058 * sin(a * 11) }), GOLD, { m: GILT }),
         ...[.3, .5, .7, .9].flatMap(y => [part(new T.OctahedronGeometry(.026), GOLD, { p: [0, y, .325 - (y - .3) * .235], s: [1, 1.5, .35], m: GILT }), ...both(s => part(new T.OctahedronGeometry(.016), GOLD, { p: [s * .055, y + .09, .312 - (y - .3) * .235], s: [1, 1.5, .4], m: GILT }))]),
         // open gown: wraps the back and sides, fur down both front edges
         part(sheet(46, 14, (u, v) => { const a = .42 + u * (TAU - .84), w = lerp(.2, .44, v ** 1.1) * (1 + v * .08 * sin(a * 9)); return [sin(a) * w, 1.22 - v * 1.17, cos(a) * w * .95]; }), GOWN, { m: CLOTH }),
         ...both(s => part(tube(Array.from({ length: 9 }, (_, i) => { const v = i / 8, a = s * .42, w = lerp(.2, .44, v ** 1.1) * (1 + v * .08 * sin((s > 0 ? a : TAU + a) * 9)); return [sin(a) * w, 1.22 - v * 1.17, cos(a) * w * .95 + .005]; }), .032, 22, 7), FUR, { m: HAIR })),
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
         ...head(OLD, { brow: 0xb8b4aa, eye: 0x6f8794 }),
         part(loft([[1.53, .012, .012, 0, .235], [1.64, .04, .032, 0, .22], [1.78, .066, .045, 0, .185], [1.9, .08, .056, 0, .132], [1.98, .084, .07, 0, .072], [2.03, .09, .07, 0, .042]], { n: 24, f: (a, v) => 1 + .07 * sin(a * 9 + v * 5) }), GREY, { m: HAIR }), ...both(s => part(tube([[s * .008, 2.028, .138], [s * .045, 2.012, .135], [s * .08, 1.95, .12], [s * .085, 1.88, .125]], .013, 8, 6), 0xa8a49a, { m: HAIR })),
         part(sheet(22, 8, (u, v) => { const a = PI + (u - .5) * 3.3, w = .112 + v * .02; return [sin(a) * w, 2.18 - v * .27, cos(a) * (w + .02) + sin(u * 40) * .005]; }), GREY, { m: HAIR }),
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
      spin.position.set(.32, 1.52, .42); add([part(new T.IcosahedronGeometry(.035, 1), 0xfff0c0, { g: 3 }), ...[0, 1, 2, 3, 4].map(i => { const a = i / 5 * TAU; return part(new T.OctahedronGeometry(.02), c, { p: [cos(a) * .12, sin(i * 2) * .035, sin(a) * .12], s: [.7, 1.8, .7], g: 2.4 }); })], spin);
      pose = sw => { weapon.position.set(-.4, 1.32 + sw * .1, .3 + sw * .22); weapon.rotation.set(.32 + sw * .55, 0, .16); grip(0, 0, 0, 0, -.9, -.4, -.5); reach(arms[1], .31, 1.36 + sw * .1, .38 + sw * .12, .8, -.7, -.3); };
   }
   // Put a hand on a point of the weapon
   const at = new T.Vector3(); function grip(i, x, y, z, ...pole) { weapon.updateMatrix(); at.set(x, y, z).applyMatrix4(weapon.matrix); reach(arms[i], at.x, at.y, at.z, ...pole); }
   const ring = new T.Mesh(new T.RingGeometry(.9, .955, 48), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .8, depthWrite: false })); ring.rotation.x = -PI / 2; ring.position.y = .06;
   const tip = new T.Mesh(new T.CircleGeometry(.12, 3), ring.material); tip.rotation.set(-PI / 2, 0, -PI / 2); tip.position.set(0, .06, 1.08); g.add(ring, tip);
   const stride = slot === 3 ? .2 : .36; let walk = 0, swing = 0;
   return {
      group: g, ring, swing(side) { swing = 1; return chop ? chop(side) : 1; },
      tick(h, t, dt) {
         const sp = min(1, Math.hypot(h.vx || 0, h.vy || 0) / 6), fast = min(1, dt * 10), br = sin(t * 1.9 + slot); walk += dt * (5 + sp * 7) * (sp > .1 ? 1 : 0); swing = max(0, swing - dt * (slot === 0 ? 3.2 : 6));
         body.rotation.x = lerp(body.rotation.x, h.down ? -1.45 : 0, fast); body.position.y = lerp(body.position.y, h.down ? .2 : -.035 * sp + abs(sin(walk)) * .05 * sp, .5);
         pivot.rotation.x = lerp(pivot.rotation.x, h.down ? 0 : sp * .17 + .03 + br * .008, fast); pivot.rotation.y = sin(walk) * .1 * sp; up.position.y = -HIP + br * .006;
         for (const l of legs) { const a = walk + (l.s > 0 ? PI : 0), z = lerp(l.s * .09, sin(a) * stride, sp), y = .105 + max(0, cos(a)) * .17 * sp - body.position.y * (h.down ? 0 : 1); l.f.position.set(l.s * (.15 - .03 * sp), y, z); reach(l, l.f.position.x, y, z, l.s * .22, 0, 1); l.f.rotation.set(sp * (sin(a) < 0 ? .5 : -.2) * abs(sin(a)), l.s * .2, 0); }
         pose(swing, 1 - swing, dt);
         cape.rotation.x = .02 + sp * .26 + sin(t * 2.2 + slot) * .02 + sin(walk * 2) * .04 * sp; cape.rotation.z = sin(walk) * .05 * sp - whip * .5; cape.rotation.y = -whip * .5;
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
   g.scale.setScalar(1.2);
   return { group: g, tick(f, t) { const dive = f.mode === 2, fl = sin(t * (f.mode === 1 ? 11 : 4)); cloak.forEach(w => { w.a.rotation.z = w.s * (dive ? -.15 : fl * .28 + .08); w.a.rotation.y = w.s * (dive ? .4 : fl * .12); }); scythe.rotation.x = f.mode === 3 || f.mode === 1 ? -.55 : -.15 + sin(t * 2) * .08; g.position.y = (dive ? 1.2 : 2.2) + fl * .12; body.rotation.x = dive ? .18 : 0; } };
}
export const setDetail = k => { detail = k; };
