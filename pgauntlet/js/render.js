// pGAUNTLET: all drawing. Reads the game state, never changes it.
import * as T from 'three';
import { EffectComposer } from '../lib/three/postprocessing/EffectComposer.js';
import { RenderPass } from '../lib/three/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../lib/three/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../lib/three/postprocessing/OutputPass.js';
import { ShaderPass } from '../lib/three/postprocessing/ShaderPass.js';
import { mergeGeometries } from '../lib/three/utils/BufferGeometryUtils.js';
import { heroModel, SIZE, foeGeos, deathBoss, discGeo, arrowGeo, charMat, glowMat, hallLight, setDetail, part, plate, lathe, ball, cyl, cone, torus, FOE_GLOW, BONE, TAU, lerp } from './characters.js';
import { CELL, HEROES, wingOf, rngFrom, solid, CHAMPIONS, tierOf, bladeAt } from './sim.js';
import { createSpecials } from './specials.js';
import { BOSS_GLOW, gatekeeper, burningKing, seraph, createHazards, boulderGeo, featherGeo } from './bosses.js';

// One look per wing: floor tint, wall tint, glow, sky light, fog
const WINGS = [
   { floor: 0x8a8474, wall: 0x5a5648, glow: 0xffb04a, sky: 0xffc878, fog: 0x0a0806 },
   { floor: 0x8a6a52, wall: 0x6a4030, glow: 0xff6a22, sky: 0xffa060, fog: 0x0c0503 },
   { floor: 0x6a6278, wall: 0x3e3850, glow: 0x8a70ff, sky: 0x9aa0d8, fog: 0x06050c },
   { floor: 0x8a7a4a, wall: 0x5a4a28, glow: 0xffd24a, sky: 0xf0d080, fog: 0x0a0804 },
];
const WALL = 2.4; // wall height
const LOOT_GLOW = [0xffb04a, 0xffe08a, 0xffe14d, 0x4dffb0, 0x6ab0ff, 0xffd040, 0xc86bff];
const V = new T.Vector3(), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), SC = new T.Vector3(), COL = new T.Color(), WHITE = new T.Color(1, 1, 1);
const IRON = 0x39434a;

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
   const lamps = HEROES.map(h => { const l = new T.PointLight(new T.Color(h.color).lerp(WHITE, .5), 0, 20, 1.35); scene.add(l); return l; }); // hung high in draw() so they never bleach the top of a tall head
   if (!touch && !low) for (const l of lamps.slice(0, 1)) { l.castShadow = true; l.shadow.mapSize.setScalar(512); l.shadow.bias = -.004; l.shadow.normalBias = .06; }
   const flashes = Array.from({ length: touch || low ? 2 : 6 }, () => { const l = new T.PointLight(0xffffff, 0, 16, 1.6); l.life = 0; scene.add(l); return l; });

   const texF = stone(low ? 128 : 512, 5, 11), texW = stone(low ? 64 : 256, 2, 29);
   const matF = new T.MeshStandardMaterial({ ...texF, vertexColors: true, metalness: .1, emissiveIntensity: .8, normalScale: new T.Vector2(1.1, 1.1) }), matW = new T.MeshStandardMaterial({ map: texW.map, normalMap: texW.normalMap, roughnessMap: texW.roughnessMap, metalness: .12, normalScale: new T.Vector2(1.3, 1.3) }), matShade = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), matTop = new T.MeshStandardMaterial({ map: texF.map, normalMap: texF.normalMap, roughnessMap: texF.roughnessMap, metalness: .1 }), matTrim = new T.MeshBasicMaterial(), matBody = glowMat(), matFoe = glowMat(), matChar = charMat(hallLight(gl), .9);
   const level = new T.Group(); scene.add(level);
   const heroes = HEROES.map((_, i) => { const m = heroModel(i, matChar); m.group.visible = false; m.group.scale.setScalar(1.36 * SIZE[i]); scene.add(m.group); return m; });
   const lords = [gatekeeper, burningKing, deathBoss, seraph].map(make => { const o = make(matChar); o.group.visible = false; scene.add(o.group); return o; }), doing = { mode: -1, T: 0 };

   const inst = (geo, mat, n, shadow = true) => { const m = new T.InstancedMesh(geo, mat, n); m.count = 0; m.frustumCulled = false; m.castShadow = shadow; m.setColorAt(0, WHITE); scene.add(m); return m; };
   if (touch || low) setDetail(.6);
   const foeMesh = foeGeos().map(g => { const m = inst(g, matChar, 170); m.step = new T.InstancedBufferAttribute(new Float32Array(340), 2); g.setAttribute('aStep', m.step); return m; }); // aStep: where each monster is in its stride, and how far its hips trail its shoulders
   const wingGeo = s => mergeGeometries([part(plate([[0, .25], [.75, .5], [.95, .2], [.6, -.05], [.7, -.45], [.35, -.5], [0, -.15]], .03), 0xb8ab98, { r: [Math.PI / 2, 0, 0], s: [s, 1, 1] }), part(new T.CircleGeometry(.12, 10), FOE_GLOW[1], { p: [s * .62, .04, .22], r: [-Math.PI / 2, 0, 0], g: 2.5 })]);
   const wingMesh = [-1, 1].map(s => inst(wingGeo(s), matFoe, 170)); matFoe.side = T.DoubleSide;
   const glowBasic = (o = {}) => new T.MeshBasicMaterial({ color: 0xffffff, ...o });
   // Fireball: a churning ball with its flames streaming out behind. Red carries each one's own phase.
   const matFlame = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { t: { value: 0 } },
      vertexShader: `uniform float t; varying vec3 vP; varying vec3 vN; varying vec3 vE; varying float vS;
         void main(){ vec3 p=position; vS=instanceColor.x*40.; float b=smoothstep(.12,-.42,p.z); vP=p/.42; float q=t*13.+vS;
         p.xy*=1.-b*.55; p.z-=b*(.75+.3*sin(q*1.3)); p.x+=b*sin(p.z*7.+q)*.13; p.y+=b*cos(p.z*6.+q*1.2)*.1;
         p+=normal*(sin(vP.x*6.+q)*sin(vP.y*7.-q*.8)*sin(vP.z*5.+q*1.4))*.09;
         vec4 m=modelViewMatrix*instanceMatrix*vec4(p,1.); vE=-m.xyz; vN=mat3(modelViewMatrix)*mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform float t; varying vec3 vP; varying vec3 vN; varying vec3 vE; varying float vS;
         void main(){ float q=t*9.+vS, f=abs(dot(normalize(vN),normalize(vE)));
         float n=.5+.25*sin(vP.x*7.+vP.z*4.+q)+.25*sin(vP.y*8.-vP.x*5.+vP.z*6.+q*1.7), tail=smoothstep(.25,-1.,vP.z), h=clamp(f*1.15+n*.35-tail*.75,0.,1.);
         vec3 c=mix(vec3(.5,.03,.0),vec3(1.05,.17,.01),smoothstep(.05,.45,h)); c=mix(c,vec3(1.35,.5,.06),smoothstep(.5,.85,h)); c=mix(c,vec3(1.6,.95,.3),smoothstep(.88,1.,h));
         float a=smoothstep(.02,.3,h)*(1.-tail*.45); if(a<.02) discard; gl_FragColor=vec4(c,a); }` });
   // Lightning: a few forked bolts leaping off the ball, thrown to a new angle every frame
   const arcGeo = mergeGeometries([0, 1, 2].flatMap(i => { let a = new T.Vector3(), dir = new T.Vector3(Math.cos(i * 2.1), Math.sin(i * 3.7) * .7, Math.sin(i * 2.1)).normalize(); return [1, 2, 3, 4].map(j => { const b = dir.clone().multiplyScalar(j * .2).add(V.set(Math.sin(j * 9 + i * 5), Math.sin(j * 7 + i), Math.cos(j * 11 + i * 3)).multiplyScalar(j < 4 ? .1 : .03)), g = cyl(.007 + (4 - j) * .005, .012 + (4 - j) * .005, a.distanceTo(b), 4); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); a = b; return part(g, 0xffffff); }); }));
   const shotMesh = { 1: inst(arrowGeo(), matChar, 160), 2: inst(discGeo(), matChar, 40), blur: inst(mergeGeometries([0, 1, 2].map(i => part(new T.RingGeometry(.9, .98, 20, 1, i * TAU / 3, 1.2), 0xffffff, { r: [-Math.PI / 2, 0, 0] }))), glowBasic({ transparent: true, opacity: .45, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }), 40, false), 3: inst(ball(.42, low ? 2 : 3), matFlame, 160, false), 6: inst(ball(.2, 2), glowBasic(), 160, false), arc: inst(arcGeo, glowBasic(), 480, false), 4: inst(ball(1), glowBasic(), 220, false), 7: inst(boulderGeo(), matChar, 60), 9: inst(featherGeo(), matChar, 200, false),
      10: inst(mergeGeometries([part(new T.RingGeometry(.72, 1.05, 24, 1, -1.25, 2.5), 0xffffff, { r: [-Math.PI / 2, 0, 0] }), part(new T.RingGeometry(.4, .52, 18, 1, -.9, 1.8), 0xffffff, { r: [-Math.PI / 2, 0, 0], p: [-.1, 0, 0] })]), glowBasic({ transparent: true, opacity: .85, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }), 60, false),
      blade: inst(mergeGeometries([part(cone(.13, 1.5, 4), 0xdfe8f0, { r: [Math.PI / 2, 0, 0], s: [1, .4, 1], g: .5 }), part(cyl(.05, .05, .5, 6), 0x7a5528, { p: [0, 0, -.95], r: [Math.PI / 2, 0, 0] }), part(cyl(.05, .05, .5, 6), 0xd8a838, { p: [0, 0, -.7], r: [0, 0, Math.PI / 2] })]), matChar, 12),
      zap: inst(new T.BoxGeometry(.07, .07, 1), glowBasic(), 200, false), aura: inst(new T.RingGeometry(1.15, 1.35, 28).rotateX(-Math.PI / 2), glowBasic({ transparent: true, opacity: .8, depthWrite: false, blending: T.AdditiveBlending }), 40, false), star: inst(ball(.75, 1), matFlame, 8, false) };
   const bolts = [], stars = []; // lightning between foes, and meteors on their way down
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
   lootGeo.push(mergeGeometries([part(new T.BoxGeometry(.8, .42, .52), 0x5a3418, { p: [0, .24, 0] }), part(new T.CylinderGeometry(.27, .27, .8, 10, 1, false, 0, Math.PI), 0x6a4020, { p: [0, .45, 0], r: [0, 0, Math.PI / 2] }), part(new T.BoxGeometry(.1, .5, .56), 0xe0b040, { p: [0, .28, 0], g: .8 }), ...[-.2, .05, .25].map((x, i) => part(ball(.1, 1), 0xffd040, { p: [x, .62 + i % 2 * .06, .1], g: 1.6 }))])); // a chest of gold
   lootGeo.push(mergeGeometries([part(new T.BoxGeometry(1.2, .6, .8), 0x1c1020, { p: [0, .32, 0] }), part(new T.CylinderGeometry(.41, .41, 1.2, 12, 1, false, 0, Math.PI), 0x2a1434, { p: [0, .62, 0], r: [0, 0, Math.PI / 2] }), ...[-.42, 0, .42].map(x => part(new T.BoxGeometry(.1, .74, .86), LOOT_GLOW[6], { p: [x, .4, 0], g: 1.5 }))])); // the cursed one
   const lootMesh = lootGeo.map(g => inst(g, matFoe, 60));

   const sparks = new Sparks(low ? 700 : touch ? 1600 : 3600); scene.add(sparks.mesh);
  
   const waves = Array.from({ length: 14 }, () => { const m = new T.Mesh(new T.RingGeometry(.9, 1, 64), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); m.rotation.x = -Math.PI / 2; m.visible = false; m.life = 0; scene.add(m); return m; });
   const arcs = Array.from({ length: 8 }, () => { const m = new T.Mesh(new T.RingGeometry(1.5, 4.1, 28, 1, -1.05, 2.1), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, c: { value: new T.Color(HEROES[0].color) } }, vertexShader: 'varying vec2 p; void main(){p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 p; uniform float k; uniform vec3 c; void main(){ float a=atan(p.y,p.x), r=length(p), s=mix(1.2,-1.2,k); float t=smoothstep(1.3,0.,a-s)*step(s,a+.05); gl_FragColor=vec4(c*.9*t*(1.-k*.6)*smoothstep(1.5,3.9,r),1.); }' })); m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
   const nextOf = (L, st) => L[st.i = ((st.i || 0) + 1) % L.length], wi = {}, ai = {}, fi = {};
   const wave = (x, z, r, hex, life = .5, y = .15) => { const m = nextOf(waves, wi); m.position.set(x, y, z); m.r = r; m.life = m.max = life; m.material.color.set(hex).multiplyScalar(1.8); m.visible = true; };
   const flash = (x, z, hex, power, life = .3) => { const l = nextOf(flashes, fi); l.position.set(x, 2.2, z); l.color.set(hex); l.pw = power; l.life = l.max = life; };

   const specials = createSpecials(scene, { low, sparks }), hazards = createHazards(scene, { sparks, wave, flash, chip: specials.chip }), late = []; let ready = false; const after = (s, fn) => late.push({ s, fn });
   // Post: bloom, then tone map, then a light grade with vignette
   const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: low || touch ? 0 : 4 }), comp = new EffectComposer(gl, rt); comp.addPass(new RenderPass(scene, cam));
   const bloom = new UnrealBloomPass(new T.Vector2(4, 4), .5, .5, 1); // Never let one invalid pixel spread through the blur as a black square
   const hp = bloom.materialHighPassFilter, before = hp.fragmentShader; hp.fragmentShader = before.replace(/vec4 texel = (texture2D\([^;]*\));/, 'vec4 texel = $1; if (any(isnan(texel)) || any(isinf(texel))) texel = vec4(0.); texel = clamp(texel, 0., 200.);'); if (hp.fragmentShader === before) console.warn('bloom guard not applied');
   if (!low) comp.addPass(bloom); comp.addPass(new OutputPass());
   const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, hurt: { value: 0 }, dark: { value: 0 }, cold: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform sampler2D tDiffuse; uniform float hurt,dark,cold,t; void main(){ vec2 d=u-.5; float r=dot(d,d); vec2 o=d*r*(.006+hurt*.012+cold*.012); vec3 c=vec3(texture2D(tDiffuse,u-o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+o).b); float l=dot(c,vec3(.3,.6,.1)); c=mix(c,vec3(l)*vec3(.85,1.02,.95),cold*.7); c=mix(c,c*vec3(1.08,1.02,.92)+vec3(.012,.006,.0),.82); c*=1.-r*1.15; c+=vec3(.6,.02,.06)*hurt*r*r*2.6; c+=(fract(sin(dot(u+t,vec2(12.9,78.2)))*43758.5)-.5)*.018; gl_FragColor=vec4(c*(1.-dark),1.); }' }); comp.addPass(grade);

   let wide = 0, S0 = null, floor0 = -1, seed0 = -1, W = WINGS[0], shake = 0, hurt = 0, scale = 1, time = 0, slow = 0, frames = 0, fsum = 0, trial = null, cap = 0;
   const look = new T.Vector3(), cur = new T.Vector3(); let bz = [], exitG = null, snap = true;
   const size = () => { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio, low ? .5 : touch ? 1.5 : 2) * scale * (touch || low ? 1 : Math.max(1, 1.5 / devicePixelRatio)); // small figures need the extra pixels on ordinary screens
      gl.setPixelRatio(pr); gl.setSize(w, h, false); comp.setPixelRatio(pr); comp.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); sparks.mat.uniforms.h.value = h * pr * 1.5; };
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
      exitG.beam = new T.Mesh(new T.CylinderGeometry(2.1, 2.7, 14, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { c: { value: new T.Color(W.glow) }, t: { value: 0 }, k: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform vec3 c; uniform float t,k; void main(){ float s=.55+.45*sin(u.x*62.8+t*2.)*sin(u.x*25.1-t); gl_FragColor=vec4(c*pow(clamp(1.-u.y,0.,1.),2.4)*s*k*.75,1.); }' })); exitG.beam.position.y = 7; exitG.add(exitG.beam);
      exitG.swirl = new T.Mesh(new T.PlaneGeometry(6.4, 6.4).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: exitG.beam.material.uniforms.t, k: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; uniform float t,k; void main(){ vec2 p=(u-.5)*2.; float r=length(p), s=.5+.5*sin(atan(p.y,p.x)*3.+9.*sqrt(r)+t*4.); float arm=smoothstep(.45,.95,s)+smoothstep(.22,0.,r); gl_FragColor=vec4(vec3(1.)*(.12+arm*1.15),k*smoothstep(1.,.86,r)*(.35+.65*min(arm,1.))); }' })); exitG.swirl.position.y = .14; exitG.add(exitG.swirl); level.add(exitG);
   }
   const put = (m, x, y, z, ry, s, col, rx = 0, rz = 0, sy = s, step = 0, hips = 0) => { const long = m === shotMesh.zap ? step : s; if (m.count >= m.instanceMatrix.count) return; if (m.step) { m.step.setXY(m.count, step, hips); m.step.needsUpdate = true; } m.setMatrixAt(m.count, M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), SC.set(s, sy, long))); m.setColorAt(m.count, col); m.count++; };

   const ICE = new T.Color(.5, .85, 1.7), HOT = new T.Color(2.4, .7, .35), AUR = new T.Color();
   const gaits = new WeakMap(), flinch = new WeakMap(), fallen = []; // struck monsters, and dead ones still toppling
   const api = {
      canvas, cam, get shake() { return shake; },
      // World position under a screen point, for mouse aim
      pick(px, py) { V.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, .5).unproject(cam).sub(cam.position); const k = (.9 - cam.position.y) / V.y; return { x: cam.position.x + V.x * k, y: cam.position.z + V.z * k }; },
      project(x, y, h) { V.set(x, h, y).project(cam); return { x: (V.x + 1) / 2 * innerWidth, y: (1 - V.y) / 2 * innerHeight, on: Math.abs(V.x) < 1.1 && Math.abs(V.y) < 1.1 }; },
      snap() { snap = true; },
      // Turn one-off game events into effects
      event(e, S, me) {
         const [k, x, y, a, b, dir = 0, force = 0] = e, near = Math.hypot(x - cur.x, y - cur.z) < 26;
         if (k === 'n') return; if (!near && !'bozY'.includes(k)) return;
         const hc = HEROES[a]?.color;
         if (k === 'h' && e.length > 5) { let hit = null, bd = 1.5; for (const f of S.foes) { const d = Math.hypot(f.x - x, f.y - y); if (d < bd) { bd = d; hit = f; } } if (hit) flinch.set(hit, { dir, force, t: 0 }); if (b === 0 && me === 0) shake = Math.max(shake, Math.min(.3, a / 150)); }
         if (k === 'k' && a < 4 && fallen.length < (low ? 12 : 40)) { const v = Math.min(34, dir * 1.1), q = b || 0; fallen.push({ hop: .15 + v * .045, type: a, x, y, dir: q, vx: Math.cos(q) * v, vy: Math.sin(q) * v, t: 0 }); }
         if (k === 'h') { sparks.burst(x, 1.2, y, low ? 1 : 2 + Math.min(10, a / 5), 5, .2, .3, HEROES[b]?.color || 0xffc070); if (!low) sparks.burst(x, 1.3, y, 5, 9, .11, .26, 0xffe2b0, 1, 14); }
         else if (k === 'k') { const c = FOE_GLOW[a]; if (a === 4) { const c = BOSS_GLOW[wingOf(S.floor)]; hazards.clear(); if (wingOf(S.floor) === 0) specials.chip(x, y, 90, 11, 1.2); sparks.burst(x, 2.5, y, 260, 17, .7, 1.8, c); sparks.burst(x, 2.5, y, 160, 9, .5, 2.4, 0xffe0a0); for (let i = 0; i < 4; i++) wave(x, y, 9 + i * 6, c, .8 + i * .3); flash(x, y, c, 900, 1.4); shake = 1.4; } else { sparks.burst(x, .9, y, low ? 4 : a === 3 ? 26 : 11, 6.5, .34, .65, c); sparks.burst(x, .6, y, 4, 4, .5, .4, W.glow, .6, 2); if (a === 3) { wave(x, y, 3.4, c); shake = Math.max(shake, .25); } } }
         else if (k === 'c') { sparks.burst(x, .8, y, 70, 11, .55, 1, W.glow); wave(x, y, 6.5, W.glow, .6); wave(x, y, 3.5, 0xffffff, .35); flash(x, y, W.glow, 300, .55); shake = Math.max(shake, .5); }
         else if (k === 'f') { const side = heroes[a].swing(e[5]); if (a === 0) { const m = nextOf(arcs, ai); m.position.set(x, 1.1, y); m.rotation.y = -b; m.rotation.x = .2 - Math.PI / 2; m.scale.y = side; m.life = .18; m.wait = .1; } else sparks.burst(x + Math.cos(b), 1.1, y + Math.sin(b), 2, 3, a === 1 ? .12 : .28, .18, a === 3 ? 0xff7a28 : hc, .5, 0); }
         else if (k === 's') { heroes[a].power(); after([.15, .1, .12, .16][a], () => { flash(x, y, [0xff7a30, hc, 0xbfe0ff, 0x8ac8ff][a], 130, .7); shake = Math.max(shake, a === 0 ? 1 : .45); specials.go(a, x, y, S); }); } // the blow lands a moment after he moves
         else if (k === 'u') { sparks.burst(x, 1.1, y, 8, 5, .3, .35, 0xff3050); if (a === me) { hurt = .8; shake = Math.max(shake, .3); } }
         else if (k === 'd') { sparks.burst(x, 1.4, y, 34, 5, .34, .6, 0xc01830, 1, 12); flash(x, y, 0xff3050, 200, .6); after([1.1, .92, 1, 1.15][a], () => sparks.burst(x, .15, y, 22, 3.5, .5, .6, 0x9a8a78, .4, 1)); }
         else if (k === 'r' || k === 'j') { wave(x, y, 4, hc, .7); sparks.burst(x, .3, y, 60, 3, .5, 1.2, hc, 3, 1); flash(x, y, hc, 260, .7); }
         else if (k === 'q') sparks.burst(x, 1, y, 50, 3, .5, 1.4, hc, 2, -2);
         else if (k === 'v') { wave(x, y, 2.6, 0xffe08a, .7); sparks.burst(x, .4, y, 26, 2, .4, 1, 0xffe08a, 4, 0); }
         else if (k === 'b') { wave(x, y, 8.5, 0xffb04a, .8); wave(x, y, 5, 0xffffff, .5); flash(x, y, 0xffa040, 700, 1); sparks.burst(x, 1.6, y, 140, 11, .6, 1.4, 0xffa040, 1.5); shake = Math.max(shake, .6); }
         else if (k === 'o') { wave(x, y, 12, W.glow, 1.2); flash(x, y, W.glow, 600, 1.2); shake = Math.max(shake, .5); }
         else if (k === 'l') { sparks.burst(x, .8, y, 18, 4, .35, .6, LOOT_GLOW[a], 1.6, 3); wave(x, y, 1.8, LOOT_GLOW[a], .35); if (a === 6) { wave(x, y, 9, LOOT_GLOW[6], .8); flash(x, y, LOOT_GLOW[6], 500, .8); shake = Math.max(shake, .6); } }
         else if (k === 'x') { const z = a === 6, n = low ? 5 : 12; sparks.burst(x, 1.1, y, n, z ? 10 : 5, z ? .14 : .36, z ? .25 : .45, z ? 0x9ad0ff : 0xff6a1c, 1, z ? 5 : -1); sparks.burst(x, 1.1, y, n >> 1, 4, .22, .25, z ? 0xffffff : 0xffc860); flash(x, y, z ? 0x7ab8ff : 0xff7a28, z ? 150 : 90, .2); }
         else if (k === 'p') sparks.burst(x, 1, y, 4, 4, .22, .25, hc || FOE_GLOW[2]);
         else if (k === 'a') sparks.burst(x, .2, y, 5, 3, .35, .5, W.glow, 1.4, 2);
         else if (k === 'w') sparks.burst(x, 1.6, y, 5, 3, .3, .25, FOE_GLOW[2], .5, 0);
         else if (k === 'W') hazards.mark(x, y, a, b, dir);
         else if (k === 'y') { const kind = Math.floor(a / 10), act = a % 10; shake = Math.max(shake, [[.25, 1, .22], [.3, .5, 0], [.2, .45, 0, .5], [.2, .5, 0]][kind][act] || 0);
            if (kind === 0) sparks.burst(x, .15, y, act === 2 ? 5 : 16, act === 1 ? 9 : 4, .5, .6, 0x9a8468, .6, 4); else if (kind === 2 && act < 1) sparks.burst(x, 1.6, y, 60, 4, .5, .9, 0x4a1020, 1.4, -1); else if (act === 0) sparks.burst(x, 2.2, y, 40, 5, .45, .8, BOSS_GLOW[kind], 1.6, 0); }
         else if (k === 'L') { bolts.push({ a: [x, y], b: [a, b], t: .22 }); flash((x + a) / 2, (y + b) / 2, 0x7ab8ff, 120, .2); sparks.burst(a, 1.1, b, 6, 7, .14, .25, 0x9ad0ff); }
         else if (k === 'X') { wave(x, y, a * 1.1, 0xff8a30, .4); flash(x, y, 0xff7a28, 90 + a * 40, .3); sparks.burst(x, .8, y, low ? 8 : Math.min(60, a * 14), 4 + a * 2, .5, .6, 0xff6a1c, 1.2, 2); sparks.burst(x, .8, y, 6, 5, .3, .35, 0xffe0a0); if (a > 3) shake = Math.max(shake, .35); }
         else if (k === 'M') { stars.push({ x, y, t: 0 }); wave(x, y, a, 0xff8a30, .55); }
         else if (k === '*') { sparks.burst(x, 1.4, y, 16, 9, .2, .35, 0xfff0b0, 1, 9); wave(x, y, 1.8, 0xffe08a, .25); }
         else if (k === 'i') { sparks.burst(x, 1, y, 24, 3, .35, .8, 0x48acff, 2.4, 0); wave(x, y, 2, 0x48acff, .5); }
         else if (k === '+') { sparks.burst(x, .5, y, 60, 5, .5, 1.2, hc, 3, 0); wave(x, y, 5, hc, .8); }
         else if (k === 'Y') { const c = BOSS_GLOW[a]; for (let i = 0; i < 3; i++) wave(x, y, 6 + i * 5, c, .6 + i * .25); sparks.burst(x, 2, y, 140, 14, .6, 1.2, c); flash(x, y, c, 600, .9); shake = 1; }
         else if (k === 'Z') { wave(x, y, 5, 0xfff0a0, .8); sparks.burst(x, 3.4, y, 30, 4, .3, .9, 0xfff0a0, 1, 2); }
         else if (k === 'H') { wave(x, y, 6, 0xffe04a, .9); sparks.burst(x, 1, y, 40, 5, .5, 1, 0xffb040); }
         else if (k === 'm') { shake = Math.max(shake, .3); sparks.burst(x, .5, y, 16, 6, .4, .5, 0xb0b8bc); }
         else if (k === 'e') { wave(x, y, 9, 0xffb04a, 1); flash(x, y, 0xffa040, 700, 1); shake = .7; }
      },
      draw(S, me, dt, { orbit = false, dark = 0, aim = null } = {}) {
         time += dt; const t = time;
         if (S.floor !== floor0 || S.seed !== seed0 || S.map !== S0) { S0 = S.map; build(S); hazards.clear(); late.length = 0; if (!ready) { ready = true; gl.setRenderTarget(rt); gl.compile(scene, cam); gl.setRenderTarget(null); } } // so no power or boss stutters the first time it shows
         // camera
         const mine = S.heroes[me], live = S.heroes.filter(Boolean), tgt = mine || live[0], portrait = innerHeight > innerWidth;
         if (orbit && live.length) { look.set(0, 0, 0); for (const h of live) look.add(V.set(h.x / live.length, 0, h.y / live.length)); } else if (tgt) { look.set(tgt.x, 0, tgt.y); if (aim) look.add(V.set(Math.max(-3.5, Math.min(3.5, (aim.x - tgt.x) * .13)), 0, Math.max(-3, Math.min(3, (aim.y - tgt.y) * .13)))); if (mine?.down && !portrait) { const o = live.find(h => !h.down); if (o) look.lerp(V.set(o.x, 0, o.y), .5); } }
         const foe4 = !orbit && tgt && S.phase === 'play' ? S.foes.find(f => f.type === 4 && f.hp > 0) : null; let back = 0; if (foe4) { const x = foe4.x - tgt.x, y = foe4.y - tgt.y; look.x += x * .42; look.z += y * .42; back = Math.min(16, Math.max(0, Math.max(Math.abs(x) * .62 * Math.max(1, 1.5 * innerHeight / innerWidth), Math.abs(y) * (innerHeight > innerWidth && y < 0 ? 2 : 1.15)) - 3.5) * 1.25); } wide = lerp(wide, back, Math.min(1, dt * 2.5));
         if (snap) { cur.copy(look); snap = false; } else cur.lerp(look, 1 - Math.exp(-dt * (orbit ? 1.5 : 7)));
         const diving = S.phase === 'down' ? Math.min(1, S.phaseT / 1.5) : S.phase === 'pick' ? 1 : 0, D = wide + (orbit ? 27 : Math.max(27, Math.min(44, 30 * innerHeight / innerWidth))) * /* further back in tall windows, so shooters at the sides stay in view */ (1 - diving * diving * .7), an = orbit ? Math.sin(t * .07) * .7 : 0, tilt = orbit ? .82 : 1.08;
         shake = Math.max(0, shake - dt * 2.2); hurt = Math.max(0, hurt - dt * 1.8); const q = shake * shake * .9;
         cam.position.set(cur.x + Math.sin(an) * Math.cos(tilt) * D + Math.sin(t * 61) * q, Math.sin(tilt) * D + Math.sin(t * 53) * q, cur.z + Math.cos(an) * Math.cos(tilt) * D + Math.cos(t * 47) * q);
         cam.lookAt(cur.x, .5, cur.z + (orbit ? 0 : .4)); cam.updateMatrixWorld();
         moon.position.set(cur.x - 13, 27, cur.z - 11); moon.target.position.copy(cur);
         const lit = S.braziers.filter(b => b.lit).length, part01 = S.exit.open ? 1 : S.braziers.length ? lit / S.braziers.length * .8 : .5, pulse = .85 + Math.sin(t * 1.7) * .15;
         matF.emissiveIntensity = (.35 + part01 * 2.4) * pulse; matTrim.color.set(W.glow).multiplyScalar((.16 + part01 * .8) * pulse);
         // heroes
         for (const m of [...foeMesh, ...wingMesh, crackMesh, wreckMesh, orbitMesh, ...lootMesh, ...Object.values(shotMesh)]) m.count = 0;
         heroes.forEach((m, i) => { const h = S.heroes[i], l = lamps[i], g = m.group; g.visible = !!h; l.intensity = 0; if (!h) return;
            g.position.set(h.x, diving ? -diving * diving * 4 : 0, h.y); g.rotation.y = Math.PI / 2 - h.a; m.tick(h, t, dt); m.ring.material.opacity = h.inv > .4 ? .35 + Math.sin(t * 26) * .35 : h.down ? .25 : .8;
            // Lanterns share their light when heroes stand together, so a full party never washes out the scene
            let crowd = 1; for (const o of live) if (o !== h) crowd += .85 * Math.max(0, 1 - Math.hypot(o.x - h.x, o.y - h.y) / 12);
            l.position.set(h.x, 7, h.y + .8); l.intensity = (h.down ? 10 : 56 + Math.sin(t * 9 + i) * 3) / crowd;
            if (h.dashT > 0) sparks.burst(h.x, .8, h.y, 3, 1.2, .55, .35, HEROES[i].color, .4, 0);
            if (h.relic >= 0 && Math.random() < dt * 30) { const a = Math.random() * TAU; COL.set(LOOT_GLOW[h.relic + 2]); sparks.add(h.x + Math.cos(a), .2, h.y + Math.sin(a), 0, 2.4, 0, .32, .8, COL, 0); }
            const tier = tierOf(S); if (tier && !h.down && S.phase === 'play') { const wx = h.x + Math.cos(h.a + .5) * 1.1, wy = h.y + Math.sin(h.a + .5) * 1.1; if (Math.random() < dt * (8 + tier * 14)) { COL.set(tier > 2 ? 0xffe08a : HEROES[i].color); sparks.add(wx + (Math.random() - .5) * .8, .9 + Math.random() * 1.3, wy + (Math.random() - .5) * .8, 0, 1.6, 0, .2 + tier * .07, .5, COL, -1); } } // an awakened weapon smoulders
            for (let b = 0; b < (h.down ? 0 : h.boons[6]); b++) { const p = bladeAt(S, h, b); put(shotMesh.blade, p.x, 1.1, p.y, -p.a, 1, WHITE); }
            if (h.potions && !h.down && Math.random() < dt * 14) { const a = t * 6 + Math.random(); COL.set(HEROES[i].color); sparks.add(h.x + Math.cos(a) * 1.05, .15, h.y + Math.sin(a) * 1.05, 0, 1, 0, .34, .6, COL, 0); } });
         // foes
         matFlame.uniforms.t.value = t; for (const o of lords) o.group.visible = false; const frozen = S.freeze > 0, kind = wingOf(S.floor); let lord = null;
         for (const f of S.foes) { if (f.hp <= 0) continue;
            // Struck: a light flash, then a damped spring tips it the way the blow went, twists it, and rocks it back upright
            const fl = flinch.get(f); let lean = 0, tip = 0, twist = 0;
            if (fl && (fl.t += dt) < .8) { const rel = fl.dir - f.a, u = fl.t, e = .8 * Math.min(1.1, .12 + fl.force / 22) * Math.exp(-6 * u) * (u < .04 ? u / .04 : Math.cos((u - .04) * 10)); lean = e * Math.cos(rel); tip = e * Math.sin(rel); twist = e * Math.sin(rel) * .7; if (fl.force < 2) { const z = Math.exp(-5 * u) * .3; lean = (Math.random() - .5) * z; tip = (Math.random() - .5) * z; } }
            const v = f.hit > 0 ? 1.7 : frozen ? .45 : 1; COL.setRGB(v, v, v * (frozen ? .7 : 1)); if (f.slow > 0) COL.multiply(ICE); if (f.mode === 1 && f.type < 4) COL.lerp(HOT, .35 + Math.sin(t * 40) * .3); // about to rush: it glows
            const big = f.elite ? 1.35 : 1, wind = f.mode === 1 ? -.3 : f.mode === 2 ? .4 : 0; if (f.elite) { const e = CHAMPIONS[f.elite].color; AUR.set(e).multiplyScalar(1.3 + Math.sin(t * 5) * .4); put(shotMesh.aura, f.x, .07, f.y, t, f.elite === 3 ? 4.4 : 1.1, AUR); if (Math.random() < dt * 16) sparks.burst(f.x, 1.6, f.y, 1, 1.5, .35, .7, e, 1.6, -1); }
            if (f.weak > 0) for (let i = 0; i < 4; i++) { const a = t * 4 + i * 1.571; AUR.setRGB(2, 1.7, .5); put(shotMesh[6], f.x + Math.cos(a) * 1.5, 5.2, f.y + Math.sin(a) * 1.5, a, .8, AUR); }
            const ry = Math.PI / 2 - f.a + twist, w = frozen || f.stun > 0 ? 0 : t;
            // Legs move with the ground covered and the angle turned. Hips catch up with the shoulders, and it leans into the turn.
            let gt = gaits.get(f); if (!gt) gaits.set(f, gt = { x: f.x, y: f.y, a: f.a, hip: f.a, ph: f.id, bank: 0 });
            const da = f.a - gt.a - TAU * Math.round((f.a - gt.a) / TAU), was = f.a - gt.hip, trail = Math.max(-1.1, Math.min(1.1, was - TAU * Math.round(was / TAU))) * Math.exp(-4.5 * dt);
            gt.ph += Math.min(.6, Math.hypot(f.x - gt.x, f.y - gt.y) * 1.9 + Math.abs(da) * .5); gt.x = f.x; gt.y = f.y; gt.a = f.a; gt.hip = f.a - trail; gt.bank = lerp(gt.bank, Math.max(-.16, Math.min(.16, da / Math.max(dt, .001) * .03)), Math.min(1, dt * 8)); tip += gt.bank;
            if (f.type === 4) { const o = lords[kind], pace = frozen ? .35 : 1; lord = f; if (doing.id !== f.id || doing.seed !== S.seed || doing.mode !== f.mode) { doing.id = f.id; doing.seed = S.seed; doing.mode = f.mode; doing.T = 0; } doing.T += dt * pace; doing.t = (doing.t || 0) + dt * pace;
               o.group.visible = true; o.group.position.set(f.x, 0, f.y); o.group.rotation.y = ry; o.tick(f, doing.t, doing.T, dt * pace); if (kind && !(kind === 2 && f.mode === 1) && Math.random() < dt * 34) sparks.burst(f.x, kind === 1 ? 3 : 2.4, f.y, 1, 2, kind === 1 ? .55 : .35, .8, BOSS_GLOW[kind], 1.2, -1);
               if (kind === 1 && f.mode === 2) for (let i = 0; i < 26; i++) { const u = (t * 1.7 + i * .618) % 1, a = f.a + Math.sin(i * 7.3) * .3 * (.5 + u * .5), d = 1.6 + u * 8.6; COL.setRGB(i * .37 % 1, 1, 1); put(shotMesh[3], f.x + Math.cos(a) * d, 2.6 - u * 1.6 + Math.sin(i * 3) * .3, f.y + Math.sin(a) * d, Math.PI / 2 - a, 1.2 + u * 3 * (1 - u * .35), COL); } }
            else if (f.type === 0) { const b = w * 9 + f.id; put(foeMesh[0], f.x, .14 + Math.sin(b * .3) * .1, f.y, ry, 1.3 * big, COL, .12 + lean + wind, Math.sin(b * .22) * .06 + tip, 1.3 * big, 0, trail); }
            else if (f.type === 1) { const b = gt.ph; put(foeMesh[1], f.x, Math.abs(Math.sin(b)) * .08, f.y, ry, 1.45 * big, COL, .08 + lean + wind, Math.sin(b) * .04 + tip, 1.45 * big, b, trail); }
            else if (f.type === 2) put(foeMesh[2], f.x, 0, f.y, ry, 1.36 * big, COL, .06 + lean * .8 + wind, tip, 1.36 * big, gt.ph, trail);
            else { const b = gt.ph, up = f.mode === 1; if (up && Math.random() < dt * 25) sparks.burst(f.x, .2, f.y, 2, 3, .3, .4, FOE_GLOW[3]); put(foeMesh[3], f.x, 0, f.y, ry, big, COL, (up ? -.28 : f.mode === 2 ? .35 : 0) + lean * .25, Math.sin(b) * .035 + tip * .3, big, b, trail); } }
         // The dead go over backwards along the killing blow, slide, and sink away
         for (let i = fallen.length; i--;) {
            const d = fallen[i]; if ((d.t += dt) > .8) { fallen.splice(i, 1); continue; }
            const nx = d.x + d.vx * dt, ny = d.y + d.vy * dt, k = Math.exp(-dt * 5), over = Math.min(1, d.t / .34) ** 1.5, gone = Math.max(0, (d.t - .5) / .3), z = [1.3, 1.45, 1.36, 1][d.type] * (1 - gone * .5);
            if (solid(S.map, nx, ny)) d.vx = d.vy = 0; else { d.x = nx; d.y = ny; } d.vx *= k; d.vy *= k;
            put(foeMesh[d.type], d.x, .12 + Math.sin(Math.min(1, d.t / .34) * Math.PI) * d.hop - gone * .9, d.y, -Math.PI / 2 - d.dir, z, COL.setScalar(1 - gone * .8), -1.45 * over);
         }
         for (const c of S.cracks) {
            // A smashed generator leaves its dead rubble behind
            if (c.hp <= 0) { put(wreckMesh, c.x, -.02, c.y, c.id * 2.4, .95, COL.setRGB(.012, .013, .015)); continue; }
            const left = c.hp / c.max, hit = c.hit > 0, near = Math.hypot(c.x - cur.x, c.y - cur.z) < 24, beat = frozen ? .6 : .85 + Math.sin(t * (3 + (1 - left) * 9) + c.id) * .2, jig = hit ? .07 : 0, x = c.x + (Math.random() - .5) * jig, z = c.y + (Math.random() - .5) * jig;
            COL.set(W.glow).lerp(WHITE, .04).multiplyScalar(hit ? 1.8 : beat); put(wreckMesh, c.x, 0, c.y, c.id * 2.4, 1, COL);
            COL.set(W.glow).lerp(WHITE, .2).multiplyScalar(hit ? 1.8 : beat * .9); const k = .8 + left * .2; put(crackMesh, x, 0, z, c.id * 2.4, k, COL, 0, 0, .5 + left * .55);
            put(orbitMesh, c.x, .9 + left * .7 + Math.sin(t * 1.6 + c.id) * .14, c.y, frozen ? c.id : t * (.9 + (1 - left) * 2) + c.id, 1, COL);
            if (near && Math.random() < dt * (4 + (1 - left) * 14)) { COL.set(W.glow); const a = Math.random() * TAU; sparks.add(c.x + Math.cos(a) * .9, .2, c.y + Math.sin(a) * .9, Math.cos(a) * .3, 1.9, Math.sin(a) * .3, .3, 1, COL, 0); }
         }
         for (const l of S.loot) if (l.k === 6) { put(lootMesh[6], l.x, .02, l.y, l.id, 1.25, WHITE); AUR.set(LOOT_GLOW[6]).multiplyScalar(.9 + Math.sin(t * 3) * .4); put(shotMesh.aura, l.x, .07, l.y, t * .5, 1.5, AUR); if (Math.random() < dt * 14) sparks.burst(l.x, .5, l.y, 1, 1.2, .3, 1.1, LOOT_GLOW[6], 2, -1); } else put(lootMesh[l.k], l.x, .15 + Math.sin(t * 2.5 + l.id) * .12, l.y, t * 1.5 + l.id, 1.15, WHITE);
         for (const s of S.shots) { const a = Math.atan2(s.vy, s.vx);
            if (s.k === 1) { put(shotMesh[1], s.x, 1.1, s.y, Math.PI / 2 - a, 1, WHITE); continue; }
            else if (s.k === 2) { // spins flat, with streaks behind the blade tips and sparks thrown off the edge
               const spin = t * 26 + s.id; put(shotMesh[2], s.x, 1.1, s.y, spin, Math.min(s.r, 1.3), WHITE); COL.set(HEROES[2].color); put(shotMesh.blur, s.x, 1.1, s.y, t * 17 + s.id, s.r, COL);
               if (Math.random() < dt * 45) { const q = Math.random() * TAU, x = Math.cos(q), z = Math.sin(q); COL.set(0xd8ecff); sparks.add(s.x + x * s.r, 1.1, s.y + z * s.r, z * 7 + s.vx * .3, 1.5, -x * 7 + s.vy * .3, .12, .22, COL, 9); }
               continue;
            }
            else if (s.k === 3) {
               COL.setRGB(s.id * .37 % 1, 1, 1); put(shotMesh[3], s.x, 1.1, s.y, Math.PI / 2 - a, 1, COL);
               if (Math.random() < dt * 60) { COL.set(Math.random() < .35 ? 0xffc050 : 0xff5a14); sparks.add(s.x - Math.cos(a) * .6, 1.1, s.y - Math.sin(a) * .6, s.vx * .15 + Math.random() - .5, 1 + Math.random(), s.vy * .15 + Math.random() - .5, .26, .4, COL, -2); }
               continue;
            }
            else if (s.k === 6) {
               COL.setRGB(1.5, 1.9, 2.6); put(shotMesh[6], s.x, 1.1, s.y, 0, .9 + Math.random() * .35, COL); COL.setRGB(.55, 1, 2.6);
               for (let i = 0; i < 2; i++) put(shotMesh.arc, s.x, 1.1, s.y, Math.random() * TAU, .8 + Math.random() * .6, COL, Math.random() * TAU, Math.random() * TAU);
               if (Math.random() < dt * 50) { COL.set(0x8ac4ff); sparks.add(s.x, 1.1, s.y, (Math.random() - .5) * 9, Math.random() * 4, (Math.random() - .5) * 9, .13, .2, COL, 6); }
               continue;
            }
            else if (s.k === 10) { COL.set(0xff9a50).multiplyScalar(1.5); put(shotMesh[10], s.x, 1, s.y, -a, s.r * 1.7, COL); if (Math.random() < dt * 50) sparks.burst(s.x, .9, s.y, 1, 2, .3, .35, 0xff8a40, .6, 0); continue; }
            else if (s.k === 7) put(shotMesh[7], s.x, 1.1, s.y, s.id, s.r * 1.15, WHITE, t * 7 + s.id);
            else if (s.k === 8) { COL.setRGB(s.id * .37 % 1, 1, 1); put(shotMesh[3], s.x, 1.1, s.y, Math.PI / 2 - a, 1.35, COL); }
            else if (s.k === 9) { put(shotMesh[9], s.x, 1.1, s.y, Math.PI / 2 - a, 1.1, WHITE, 0, Math.sin(t * 8 + s.id) * .6); continue; }
            else { COL.set(s.k === 5 ? FOE_GLOW[4] : FOE_GLOW[2]).multiplyScalar(1.35 + Math.sin(t * 20) * .25); put(shotMesh[4], s.x, 1.1, s.y, 0, s.r * .85, COL); }
            if (Math.random() < dt * 28) { COL.set(s.slot >= 0 ? HEROES[s.slot].color : s.k === 5 ? FOE_GLOW[4] : s.k === 7 ? 0x6a5c4c : FOE_GLOW[2]); sparks.add(s.x, 1.1, s.y, 0, .3, 0, .3, .32, COL, 0); } }
         for (let i = bolts.length; i--;) { const b = bolts[i]; if ((b.t -= dt) <= 0) { bolts.splice(i, 1); continue; } let [x, y] = b.a; COL.setRGB(1.2, 2, 3.2); for (let j = 1; j <= 5; j++) { const w = j < 5 ? .8 : 0, X = lerp(b.a[0], b.b[0], j / 5) + (Math.random() - .5) * w, Y = lerp(b.a[1], b.b[1], j / 5) + (Math.random() - .5) * w; put(shotMesh.zap, (x + X) / 2, 1.2, (y + Y) / 2, Math.atan2(X - x, Y - y), 1, COL, 0, 0, 1, Math.hypot(X - x, Y - y)); x = X; y = Y; } }
         for (let i = stars.length; i--;) { const m = stars[i]; if ((m.t += dt) > .55) { stars.splice(i, 1); continue; } const u = 1 - m.t / .55; COL.setRGB(m.x % 1, 1, 1); put(shotMesh.star, m.x - u * 7, 1 + u * 17, m.y - u * 3, Math.PI / 2 - .4, 1.5, COL, 1.15); sparks.burst(m.x - u * 7, 1 + u * 17, m.y - u * 3, 2, 2, .6, .4, 0xff7a20, .5, 0); }
         for (const m of [...foeMesh, ...wingMesh, crackMesh, wreckMesh, orbitMesh, ...lootMesh, ...Object.values(shotMesh)]) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
         // braziers, exit
         S.braziers.forEach((b, i) => { const o = bz[i]; if (!o) return; o.fill.scale.setScalar(Math.max(.01, b.lit ? .01 : b.p)); o.zone.material.opacity = b.lit ? 0 : .3 + Math.sin(t * 3) * .15; if (b.lit || b.p > .02) { const k = b.lit ? 1 : b.p; if (Math.hypot(b.x - cur.x, b.y - cur.z) < 26 && Math.random() < dt * 75 * k) { COL.set(Math.random() < .3 ? 0xffe08a : 0xff7a20); sparks.add(b.x + (Math.random() - .5) * .9, 1.6, b.y + (Math.random() - .5) * .9, (Math.random() - .5) * .8, 2.6 + Math.random() * 2, (Math.random() - .5) * .8, .95 * k, .75, COL, -1); } } });
         exitG.rings.forEach((r, i) => { r.position.y = lerp(r.position.y, S.exit.open ? .02 - i * .32 : .02 + i * .035, Math.min(1, dt * 2)); r.rotation.y = S.exit.open ? t * .3 * (i % 2 ? 1 : -1) : 0; });
         exitG.beam.material.uniforms.t.value = t; const bk = exitG.beam.material.uniforms.k; bk.value = lerp(bk.value, S.exit.open ? 1 + S.exitT * 2 + diving * 3 : 0, Math.min(1, dt * 2)); exitG.swirl.material.uniforms.k.value = Math.min(1, bk.value); if (S.exit.open) exitG.beam.material.uniforms.c.value.lerp(WHITE, Math.min(1, dt * 2));
         // effects
         for (let i = late.length; i--;) if ((late[i].s -= dt) <= 0) late.splice(i, 1)[0].fn();
         specials.tick(dt, t, S); hazards.tick(dt, t, frozen ? .35 : 1, cur, lord, kind, doing.T);
         for (const m of waves) if (m.life > 0) { m.life -= dt; const k = 1 - Math.max(0, m.life / m.max), e = 1 - (1 - k) ** 3; m.scale.setScalar(.3 + m.r * e); m.material.opacity = (1 - k) * .9; if (m.life <= 0) m.visible = false; }
         for (const m of arcs) if (m.life > 0 && (m.wait -= dt) <= 0) { m.life -= dt; m.material.uniforms.k.value = (1 - Math.max(0, m.life / .18)) ** 1.8; m.visible = m.life > 0; } // waits for the sword to come round
         for (const l of flashes) { l.life = Math.max(0, l.life - dt); l.intensity = l.life > 0 ? l.pw * (l.life / l.max) ** 2 : 0; }
         // Idle lights visit the nearest lit braziers
         const fires = S.braziers.filter(b => b.lit && Math.hypot(b.x - cur.x, b.y - cur.z) < 28); let fk = 0; for (const l of flashes) if (l.life <= 0 && fk < fires.length) { const b = fires[fk++]; l.position.set(b.x, 3, b.y); l.color.set(0xff9a3c); l.intensity = 95 + Math.sin(t * 13 + fk) * 12 + Math.sin(t * 7.7) * 10; }
         sparks.tick(dt);
         const u = grade.uniforms; u.hurt.value = hurt + (mine && !mine.down && mine.hp / mine.max < .3 ? .22 + Math.sin(t * 5) * .1 : 0); u.dark.value = Math.max(dark, S.phase === 'pick' ? .85 : S.phase === 'down' ? Math.max(0, S.phaseT - .9) / .6 : 0, S.phase === 'play' && S.phaseT < .6 ? 1 - S.phaseT / .6 : 0); u.cold.value = lerp(u.cold.value, frozen ? 1 : 0, Math.min(1, dt * 6)); u.t.value = t % 1;
         comp.render(dt);
         // Drop resolution if the device can't keep up, raise it again when it can
         if (!low && document.visibilityState === 'visible') { fsum += dt; if (++frames >= 60) { const ms = fsum / frames * 1000; 
            // Too slow: try fewer pixels, and keep them only if that really helps. A capped display is slow at any size.
            if (trial) { if (ms > trial.ms * .88) { scale = trial.scale; cap = ms; size(); } trial = null; slow = 8; }
            else if (ms > Math.max(21, cap * 1.25) && scale > .5) { trial = { ms, scale }; scale = Math.max(.5, scale * .76); size(); }
            else if (ms < 17.2 && scale < 1 && slow-- < 0) { scale = Math.min(1, scale + .1); size(); slow = 14; }
            frames = fsum = 0; } }
      },
      // Little hero pictures for the menu, drawn with the real models
      portraits(px = 320) {
         const s = new T.Scene(), c = new T.PerspectiveCamera(26, .85, .1, 30), r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(px * .85, px); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
         const k = new T.DirectionalLight(0xfff0dc, 2.6), b = new T.DirectionalLight(0xffc080, 1.8); k.position.set(3, 5, 5); b.position.set(-4, 3, -4); s.add(k, b, new T.HemisphereLight(0xffe8c8, 0x302018, .9)); c.position.set(0, 2.1, 6.2); c.lookAt(0, 1.2, 0);
         const mat = charMat(hallLight(r), 1), out = HEROES.map((h, i) => { const m = heroModel(i, mat); m.group.rotation.y = i === 0 ? -.45 : .3; m.tick({ vx: 0, vy: 0, down: false, dashT: 0 }, .4, .5); m.group.scale.setScalar(SIZE[i] * (i === 3 ? .92 : 1)); s.add(m.group); r.render(s, c); const u = r.domElement.toDataURL(); s.remove(m.group); return u; });
         r.dispose(); r.forceContextLoss(); return out;
      },
   };
   return api;
}
