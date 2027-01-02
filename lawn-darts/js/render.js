// Lawn Darts '88: all drawing. Reads the game state, never changes it.
import * as T from 'three';
import { EffectComposer } from '../lib/three/postprocessing/EffectComposer.js';
import { RenderPass } from '../lib/three/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../lib/three/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../lib/three/postprocessing/OutputPass.js';
import { ShaderPass } from '../lib/three/postprocessing/ShaderPass.js';
import { createWorld } from './world.js';
import { makePerson, pose, makeDog, poseDog, dartGeo, part, merge, ball, cyl, tor } from './people.js';
import { G, LINE, SPREAD, launch } from './sim.js';
const R = (a, b) => a + Math.random() * (b - a), V = new T.Vector3(), W = new T.Vector3(), M = new T.Matrix4(), Q = new T.Quaternion(), S3 = new T.Vector3(), C = new T.Color(), UP = new T.Vector3(0, 1, 0), DOWN = new T.Vector3(0, -1, 0);

// Solid drops, shards and confetti. They fall, they land, they stain.
class Bits {
   constructor(scene, n, geo, mat, onLand) { this.n = n; this.i = 0; this.a = Array.from({ length: n }, () => ({ l: 0 })); this.m = new T.InstancedMesh(geo, mat, n); this.m.frustumCulled = false; this.m.castShadow = false; this.m.setColorAt(0, C.set(0xffffff)); for (let i = 0; i < n; i++) this.m.setMatrixAt(i, M.makeScale(0, 0, 0)); scene.add(this.m); this.onLand = onLand; }
   add(x, y, z, vx, vy, vz, s, l, col, o = {}) { const k = this.i = (this.i + 1) % this.n; Object.assign(this.a[k], { x, y, z, vx, vy, vz, s, l, L: l, g: 9.8, st: 0, long: 0, spin: R(-9, 9), r: R(0, 6), rest: 0, stain: 0, drag: 0 }, o); this.m.setColorAt(k, C.set(col)); this.m.instanceColor.needsUpdate = true; }
   tick(dt) { for (let i = 0; i < this.n; i++) { const p = this.a[i]; if (p.l <= 0) { if (p.on) { p.on = 0; this.m.setMatrixAt(i, M.makeScale(0, 0, 0)); } continue; } p.on = 1; p.l -= dt; if (!p.rest) { const d = 1 - p.drag * dt; p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.spin * dt; if (p.y < .03) { p.y = .03; if (p.stain) this.onLand?.(p); if (p.die) p.l = Math.min(p.l, .04); else if (Math.abs(p.vy) > 1.6) { p.vy *= -.35; p.vx *= .6; p.vz *= .6; } else p.rest = 1; } }
      const s = p.s * Math.min(1, p.l / .25); if (p.long) { V.set(p.vx, p.vy, p.vz); const v = V.length(); Q.setFromUnitVectors(UP, V.divideScalar(v || 1)); S3.set(s, s * (1 + v * p.long), s); } else { Q.setFromAxisAngle(W.set(.6, .5, .62), p.r); S3.setScalar(s); } this.m.setMatrixAt(i, M.compose(V.set(p.x, p.y, p.z), Q, S3)); } this.m.instanceMatrix.needsUpdate = true; }
   clear() { for (const p of this.a) p.l = 0; }
}
class Glow { // fire, smoke and sparks
   constructor(scene, n, add) { this.n = n; this.i = 0; this.q = Array.from({ length: n }, () => ({ l: 0 })); this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('aC', new T.BufferAttribute(this.c, 4)); g.setAttribute('aS', new T.BufferAttribute(this.s, 1)); this.h = { value: 800 };
      const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending, uniforms: { h: this.h }, vertexShader: 'attribute float aS; attribute vec4 aC; varying vec4 v; uniform float h; void main(){ v=aC; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=aS*h/max(.1,-q.z); }', fragmentShader: 'varying vec4 v; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.1,d); gl_FragColor=vec4(v.rgb,v.a*a); }' })); m.frustumCulled = false; scene.add(m); }
   add(x, y, z, vx, vy, vz, s, l, col, o = {}) { const k = this.i = (this.i + 1) % this.n; C.set(col).multiplyScalar(o.b || 1); Object.assign(this.q[k], { x, y, z, vx, vy, vz, s, l, L: l, g: 0, grow: 0, drag: 1, a: 1 }, o, { r: C.r, gg: C.g, bb: C.b }); }
   tick(dt) { for (let i = 0; i < this.n; i++) { const p = this.q[i], j = i * 3; if (p.l <= 0) { this.s[i] = 0; continue; } p.l -= dt; const d = Math.max(0, 1 - p.drag * dt), u = Math.max(0, p.l / p.L); p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; this.p[j] = p.x; this.p[j + 1] = p.y; this.p[j + 2] = p.z; this.s[i] = p.s * (1 + p.grow * (1 - u)); this.c.set([p.r, p.gg, p.bb, p.a * Math.min(1, u * 1.6)], i * 4); } for (const k of ['position', 'aC', 'aS']) this.g.attributes[k].needsUpdate = true; }
}

export function createRenderer(canvas, { low = false, touch = false } = {}) {
   const gl = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.toneMapping = T.ACESFilmicToneMapping;
   const scene = new T.Scene(), cam = new T.PerspectiveCamera(46, 1, .1, 200), world = createWorld(scene, gl, { low, touch }), mat = world.mat; cam.position.set(4, 2, 2);
   let gore = true, lastStain = 0; const stainAt = p => { const n = performance.now(); if (n - lastStain < 12 && Math.random() < .6) return; lastStain = n; world.splat(p.x, p.z, p.stain * R(.7, 1.5), .75); };
   const blood = new Bits(scene, touch ? 420 : 900, ball(1, 7), new T.MeshStandardMaterial({ roughness: .18, metalness: .05, emissive: 0x300004 }), stainAt), chips = new Bits(scene, 320, new T.TetrahedronGeometry(1), new T.MeshStandardMaterial({ roughness: .5 })), paper = new Bits(scene, 300, new T.BoxGeometry(1, 1.6, .08), new T.MeshStandardMaterial({ roughness: .7 }));
   const fire = new Glow(scene, 700, true), smoke = new Glow(scene, 260, false), flash = new T.PointLight(0xff9a40, 0, 22, 1.4); scene.add(flash);
   const people = new Map(), props = new Map(), hoops = [], darts = new Map(), limbs = []; let yardKey = '', shake = 0, clock = 0;
   // the shadow that tells you where it is coming down
   const mark = new T.Group(), ringM = new T.MeshBasicMaterial({ color: 0xff2a3a, transparent: true, depthWrite: false }), ring = new T.Mesh(new T.RingGeometry(.9, 1, 40).rotateX(-1.5708), ringM), dot = new T.Mesh(new T.CircleGeometry(.14, 20).rotateX(-1.5708), ringM); mark.add(ring, dot); mark.position.y = .17; mark.visible = false; scene.add(mark);
   const you = new T.Mesh(new T.RingGeometry(.36, .42, 36).rotateX(-1.5708), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8, depthWrite: false })); you.position.y = .16; you.visible = false; scene.add(you);
   const arcN = 26, arc = new T.InstancedMesh(ball(.035, 8), new T.MeshBasicMaterial({ transparent: true, color: 0xffffff }), arcN); arc.frustumCulled = false; arc.visible = false; scene.add(arc);
   // the spot on the lawn: as wide as the throw could stray, tightest when the ring is gold
   const aimM = new T.MeshBasicMaterial({ transparent: true, opacity: .95, depthWrite: false }), discM = new T.MeshBasicMaterial({ transparent: true, opacity: .2, depthWrite: false }), aimG = new T.Group(), aimRing = new T.Mesh(new T.RingGeometry(.84, 1, 48).rotateX(-1.5708), aimM), aimDisc = new T.Mesh(new T.CircleGeometry(.84, 40).rotateX(-1.5708), discM), aimDot = new T.Mesh(new T.CircleGeometry(.07, 16).rotateX(-1.5708), aimM); aimG.add(aimRing, aimDisc, aimDot); aimG.visible = false; scene.add(aimG);
   const line = new T.Mesh(new T.PlaneGeometry(2.2, .09).rotateX(-1.5708), new T.MeshBasicMaterial({ color: 0xf8f4e8 })); line.position.set(0, .125, LINE - .45); scene.add(line);
   const held = new T.Mesh(dartGeo(0), mat); held.castShadow = true; held.rotation.set(-1.3, 0, 0);
   const trails = new Map();

   const comp = new EffectComposer(gl, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: low ? 0 : 4 })), bloom = new UnrealBloomPass(new T.Vector2(4, 4), .42, .55, 1); comp.addPass(new RenderPass(scene, cam)); comp.addPass(bloom); comp.addPass(new OutputPass());
   const vhs = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, k: { value: 0 }, hurt: { value: 0 }, as: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `
      varying vec2 u; uniform sampler2D tDiffuse; uniform float t,k,hurt,as; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); }
      void main(){ vec2 p=u; float y=floor(p.y*240.)/240.; float j=h(vec2(y,floor(t*24.)))-.5; float tear=smoothstep(.03,0.,abs(p.y-fract(t*.23)))+smoothstep(.05,0.,p.y); p.x+=k*(j*.0022+tear*(.012+j*.03)); float c=k*.0035;
         vec3 o=vec3(texture2D(tDiffuse,p+vec2(c,0.)).r,texture2D(tDiffuse,p).g,texture2D(tDiffuse,p-vec2(c*1.4,0.)).b); float l=dot(o,vec3(.3,.6,.1)); o=mix(o,mix(vec3(l),o,.86)*vec3(1.05,.98,1.04),k); o*=1.-k*.13*step(.5,fract(u.y*240.)); o+=k*(h(u*vec2(300.,240.)+t)-.5)*.1; o+=k*tear*h(vec2(floor(u.x*90.),t))*.4;
         vec2 q=(u-.5)*vec2(1.,1.); float v=dot(q,q); o*=1.-v*.5; o=mix(o,vec3(.5,0.,.02),hurt*smoothstep(.1,.5,v)*.85); gl_FragColor=vec4(o,1.); }` }); comp.addPass(vhs);
   let pr = Math.min(devicePixelRatio || 1, low ? 1 : touch ? 1.5 : 1.75), slow = 0, frames = 0;
   function size() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; gl.setPixelRatio(pr); gl.setSize(w, h, false); comp.setPixelRatio(pr); comp.setSize(w, h); cam.aspect = w / h; fire.h.value = smoke.h.value = h * pr * 1.1; } addEventListener('resize', size); size();

   // ---------- what happens when things happen ----------
   const DROP = [0xb8040e, 0x8e0009, 0xd40a14], CONF = [0xff4fa0, 0xffe14a, 0x36f0d0, 0x6a8aff, 0xff7a2a];
   function spray(x, y, z, n, v, dir = 0) { for (let i = 0; i < n; i++) { const g = R(0, 6.28), s = v * R(.2, 1); if (gore) blood.add(x, y, z, Math.cos(g) * s * .7, R(.25, 1.25) * v * .8, Math.sin(g) * s * .7 - dir * v * .5, R(.012, .042), R(1.2, 2.2), DROP[i % 3], { long: .15, stain: R(.05, .13), die: 1 }); else paper.add(x, y, z, Math.cos(g) * s * .6, R(.4, 1.3) * v * .8, Math.sin(g) * s * .6, R(.03, .05), R(2, 3.4), CONF[i % 5], { g: 3, drag: 1.6 }); } }
   const shards = (x, y, z, n, cols, v = 3) => { for (let i = 0; i < n; i++) chips.add(x + R(-.1, .1), y + R(-.15, .15), z + R(-.1, .1), R(-v, v), R(1, v * 1.5), R(-v, v), R(.025, .075), R(3, 7), cols[i % cols.length]); };
   function fx(e) {
      if (e.k === 'hit') {
         const big = e.part === 'head' ? 1.5 : 1; spray(e.x, e.y, e.z, 70 * big | 0, 4.2 * big, 1); if (gore) for (let i = 0; i < 5; i++) world.splat(e.x + R(-.35, .35), e.z - R(0, .9), R(.1, .26), .85); shake = Math.max(shake, .35);
         if (e.sever) { const P = people.get(e.v); if (P) { const m = new T.Mesh(P.armGeo, mat); m.castShadow = true; m.position.set(e.x + .25, 1.35, e.z); scene.add(m); const l = { m, id: e.v, v: new T.Vector3(R(.8, 2.2), R(4, 5.5), R(-1.5, 1)), w: new T.Vector3(R(-9, 9), R(-5, 5), R(-9, 9)), t: 0 }; l.p0 = m.position.clone(); l.v0 = l.v.clone(); l.w0 = l.w.clone(); limbs.push(l); } }
         const p = people.get(e.v); if (p) p.bleed = e.part === 'head' ? 3 : 2.4;
      }
      if (e.k === 'boom') { shake = 1; flash.position.set(e.x, 1.6, e.z); flash.intensity = 260; for (let i = 0; i < 90; i++) { const g = R(0, 6.28), s = R(.5, 6.5); fire.add(e.x, .8, e.z, Math.cos(g) * s, R(0, 7), Math.sin(g) * s, R(.5, 1.5), R(.3, .95), [0xff7a1e, 0xffb43a, 0xff3a10][i % 3], { b: 1.6, drag: 3, grow: .8, a: .5 }); } for (let i = 0; i < 60; i++) fire.add(e.x, 1, e.z, R(-9, 9), R(2, 11), R(-9, 9), .1, R(.5, 1.5), 0xffc860, { b: 4, g: 9, drag: .6 }); for (let i = 0; i < 24; i++) smoke.add(e.x + R(-.9, .9), R(.6, 1.6), e.z + R(-.6, .6), R(-1.2, 1.2), R(1.4, 4.4), R(-1, 1), R(.5, 1), R(1.6, 3.6), 0x3a3038, { grow: 2.2, a: .26 }); shards(e.x, 1, e.z, 40, [0xe2352a, 0xb0b6bc, 0x1a1414], 7); world.splat(e.x, e.z, 1, .8, '0,255,0'); world.splat(e.x, e.z, .6, .6, '0,255,0'); }
      if (e.k === 'prop') { const c = { gnome: [0xe8302a, 0x2f5fd0, 0xfbfbf4, 0xf0b090], flamingo: [0xff5fa2, 0xff86bb], melon: [0xff3a4a, 0x2f8a3a, 0xff5a60, 0x1a1a14], cooler: [0xfaf8f0, 0xe0342a, 0xffd23a], boombox: [0x23242c, 0xc4c9d0, 0xff3fa0], pool: [0xff5fa8, 0xffe14a, 0x3fc8ff] }[e.type]; if (c) shards(e.x, e.type === 'melon' ? .9 : .4, e.z, 34, c); if (e.type === 'melon') for (let i = 0; i < 40; i++) blood.add(e.x, .9, e.z, R(-3, 3), R(1, 5), R(-3, 3), R(.02, .045), 1.6, 0xff4a5a, { long: .15, die: 1 }); if (e.type === 'cooler' || e.type === 'pool') for (let i = 0; i < 60; i++) blood.add(e.x + R(-.3, .3), .4, e.z + R(-.3, .3), R(-1.3, 1.3), R(3, 7), R(-1.3, 1.3), R(.015, .035), 1.8, e.type === 'pool' ? 0x7fe6ff : 0xffdf8a, { long: .15, die: 1 }); if (e.type === 'boombox') for (let i = 0; i < 24; i++) fire.add(e.x, .4, e.z, R(-3, 3), R(1, 5), R(-3, 3), .09, R(.3, .8), 0x7fe0ff, { b: 4, g: 8 }); }
      if (e.k === 'ring' || e.k === 'bull') { const n = e.k === 'bull' ? 70 : 34; for (let i = 0; i < n; i++) { const g = i / n * 6.28; fire.add(e.x, .15, e.z, Math.cos(g) * R(1, 2.6), R(1, e.k === 'bull' ? 6 : 3.5), Math.sin(g) * R(1, 2.6), .1, R(.4, 1), e.k === 'bull' && i % 2 ? 0xff4f8a : 0xffe04a, { b: 3, g: 6 }); } shake = Math.max(shake, .12); }
      if (e.k === 'dirt' || e.k === 'ring' || e.k === 'bull') for (let i = 0; i < 14; i++) chips.add(e.x, .05, e.z, R(-1, 1), R(1, 2.6), R(-1, 1), R(.012, .03), R(.6, 1.4), world.snowing() ? 0xffffff : i % 2 ? 0x5a3a1e : 0x4a7a2a, { die: 1 });
   }
   // Replay: put the yard back to just before the hit, and afterwards to how it ended up
   let reel = null;
   function rewind(e) { world.keep('after'); world.back('before'); blood.clear(); chips.clear(); paper.clear(); reel = e.sever ? limbs.findLast(l => l.id === e.v) : null; if (reel) reel.m.visible = false; for (const p of people.values()) p.bleed = 0; shake = 0; }
   function rehit(e, bang) { if (bang) fx(bang); fx({ ...e, sever: 0 }); if (reel) { const l = reel; l.m.visible = true; l.m.position.copy(l.p0); l.m.rotation.set(0, 0, 0); l.v.copy(l.v0); l.w.copy(l.w0); l.t = 0; } }
   function unwind() { world.back('after'); if (reel) reel.m.visible = true; reel = null; }
   const cheer = () => { for (let i = 0; i < 160; i++) paper.add(R(-5, 5), R(4, 7), R(-9, 2), R(-1, 1), R(-1, 1), R(-1, 1), R(.03, .055), R(3, 6), CONF[i % 5], { g: 2, drag: 1.5 }); };
   let rocket = 1; const rockets = [];
   function works(dt) { rocket -= dt; if (rocket < 0) { rocket = R(.5, 1.5); rockets.push({ x: R(-22, 22), y: 2, z: R(-42, -30), h: R(14, 24), c: CONF[Math.random() * 5 | 0] }); } for (let i = rockets.length; i--;) { const r = rockets[i]; r.y += 22 * dt; fire.add(r.x, r.y, r.z, 0, -1, 0, .35, .4, 0xffc890, { b: 2 }); if (r.y > r.h) { rockets.splice(i, 1); for (let k = 0; k < 70; k++) { const a = R(0, 6.28), b = Math.acos(R(-1, 1)), v = R(6, 8); fire.add(r.x, r.y, r.z, Math.cos(a) * Math.sin(b) * v, Math.cos(b) * v, Math.sin(a) * Math.sin(b) * v, .42, R(.9, 1.7), r.c, { b: 2.4, g: 2.4, drag: .9 }); } } } }

   // ---------- drawing one moment ----------
   const aimQ = (o, v) => { V.copy(v).normalize(); o.quaternion.setFromUnitVectors(DOWN, V); };
   function sync(S, dt, o) {
      const key = S.mode + S.yard + '|' + S.round + '|' + S.props.length; if (key !== yardKey) { yardKey = key; for (const m of props.values()) scene.remove(m); props.clear(); for (const h of hoops) scene.remove(h); hoops.length = 0; for (const q of S.props) { const m = world.propMesh(q.type); m.position.set(q.x, 0, q.z); scene.add(m); props.set(q.id, m); } for (const h of S.hoops) { const m = world.hoopMesh(h); hoops.push(m); scene.add(m); } for (const l of limbs) scene.remove(l.m); limbs.length = 0; }
      world.set(S.sky, S.wind); for (const q of S.props) { const m = props.get(q.id); if (m) m.visible = !!q.ok; } S.hoops.forEach((h, i) => hoops[i]?.position.set(h.x, .07, h.z));
      const seen = new Set(); for (const a of S.actors) { seen.add(a.id); let p = people.get(a.id), key = a.k + a.who; if (p && p.key !== key) { scene.remove(p.group); p = null; } if (!p) { p = a.k === 'd' ? makeDog(mat) : makePerson(a.who, mat); p.key = key; scene.add(p.group); people.set(a.id, p); } const mine = a.id === S.turn && S.ph === 'aim';
         if (a.k === 'd') poseDog(p, a, clock, dt, mat); else { pose(p, a, clock + a.seed, o.snap ? 1 : dt, { power: mine ? Math.max(0, o.power ?? 0) : -1, mat }); if (p.bleed > 0 && dt) { p.bleed -= dt; if (gore && Math.sin(clock * 11) > -.2) { p.J[a.lost ? 'stump' : a.at > 0 && p.bleed > 2.4 ? 'head' : 'torso'].getWorldPosition(V); const n = a.lost ? 3 : 1; for (let i = 0; i < n; i++) blood.add(V.x, V.y + .1, V.z, R(-.5, .5) + (a.lost ? 1 : 0), R(1.5, 3.6), R(-.5, .5), R(.012, .03), 1.5, DROP[i % 3], { long: .2, stain: R(.05, .11), die: 1 }); } } } }
      for (const [id, p] of people) if (!seen.has(id)) { scene.remove(p.group); people.delete(id); }
      const th = people.get(S.turn); if (th?.J) { if (held.parent !== th.J.hand) th.J.hand.add(held); const A = S.actors.find(a => a.id === S.turn); held.geometry = dartGeo(A.slot || 0); held.visible = (S.ph === 'aim' || S.ph === 'intro' || (S.ph === 'settle' && A.an !== 'throw')) && S.left > 0; }
      const ds = new Set(); for (const d of S.darts) { if (d.st === 'gone') continue; ds.add(d.id); let m = darts.get(d.id); if (!m) { m = new T.Mesh(dartGeo(d.c), mat); m.castShadow = true; m.scale.setScalar(1.25); scene.add(m); darts.set(d.id, m); } aimQ(m, W.set(d.vx, d.vy, d.vz)); m.position.set(d.x, d.y, d.z).addScaledVector(V, d.st === 'in' ? -.28 : -.375); if (d.st === 'in') { m.rotateX(Math.sin(clock * 40) * .25 * Math.max(0, 1 - ((m.in = (m.in || 0) + dt) * 2))); } else { m.rotateY(clock * 9); if (dt) { const c = d.q ? 0xffe66a : 0xffffff; fire.add(m.position.x, m.position.y, m.position.z, 0, 0, 0, d.q ? .16 : .09, d.q ? .5 : .25, c, { b: d.q ? 2 : .8, a: .5 }); } } }
      for (const [id, m] of darts) if (!ds.has(id)) { scene.remove(m); darts.delete(id); }
   }
   function drawArc(S, o) {
      arc.visible = aimG.visible = o.power > .001 && S.ph === 'aim' && o.mine; if (!arc.visible) return; const d = launch(0, LINE, o.yaw, o.power), T1 = (d.vy + Math.sqrt(d.vy * d.vy + 2 * G * d.y)) / G, far = 1, wind = o.eye ? S.wind : 0, land = { x: d.x + d.vx * T1 + .5 * wind * T1 * T1, z: d.z + d.vz * T1 };
      for (let i = 0; i < arcN; i++) { const u = (i + 1 + (clock * 2 % 1)) / arcN * far, t = T1 * u, s = .55 + u * .75; arc.setMatrixAt(i, M.compose(V.set(d.x + d.vx * t + .5 * wind * t * t, d.y + d.vy * t - .5 * G * t * t, d.z + d.vz * t), Q.identity(), S3.setScalar(s))); } arc.instanceMatrix.needsUpdate = true; arc.material.color.set(o.good ? 0xffe14a : 0xffffff); if (o.good) arc.material.color.multiplyScalar(1.8);
      aimG.position.set(land.x, .17, land.z); const r = .3 + o.off * SPREAD * 11; discM.opacity = o.good ? .6 : .22; aimRing.scale.set(r, 1, r); aimDisc.scale.set(r, 1, r); aimM.color.set(o.good ? 0xffe14a : 0xffffff); if (o.good) aimM.color.multiplyScalar(1.6); discM.color.copy(aimM.color); 
   }
   const want = new T.Vector3(), look = new T.Vector3(), curL = new T.Vector3(0, 1, -5); let fov = 46, camKey = '';
   function camera(S, dt, o) {
      const tall = cam.aspect < .8, h = S.hoops[0], f = S.darts.find(d => d.st === 'fly'); let F = tall ? 62 : 44, sm = 5, key = o.view;
      if (o.view === 'menu') { const a = Math.sin(clock * .13) * .22; want.set((tall ? 0 : -.95) + Math.sin(a) * 4, 1.5, -1.1 + Math.cos(a) * 4); look.set(tall ? 0 : -.95, tall ? .62 : 1.02, -1.4); F = tall ? 52 : 38; }
      else if (o.view === 'throw') { want.set(tall ? .55 : 1, tall ? 2.35 : 2.05, LINE + (tall ? 3.1 : 2.9) - (o.power > 0 ? o.power * .35 : 0)); look.set(h.cx * .4 + (o.yaw || 0) * 3, .55 + Math.max(0, o.power) * 1.5, h.z + 1); if (f && !o.calm) { want.set(f.x * .45 + .4, 1.9 + f.y * .28, Math.max(h.z + 4.8, f.z + 4.6)); look.set(h.cx * .3 + f.x * .6, .6, h.z); sm = 3.4; } else if (S.ph === 'settle' || S.ph === 'done') { const q = o.focus || { x: h.cx * .7, z: h.z }; want.set(q.x * .75 + .5, 2.2, q.z + 4.8); look.set(q.x, .6, q.z); } }
      else if (o.view === 'catch') { const m = o.me; want.set(m.x * .8, tall ? 3.5 : 2.9, m.z - (tall ? 5.2 : 4.3)); look.set(m.x * .5, 1.1, m.z + 4); F = tall ? 64 : 52; }
      else if (o.view === 'replay') { const r = o.rp; want.set(r.x, r.y, r.z); look.set(r.lx, r.ly, r.lz); F = 46; sm = 30; }
      const k = key !== camKey || o.cut ? 1 : 1 - Math.exp(-dt * sm); camKey = key; cam.position.lerp(want, k); curL.lerp(look, k); fov += (F - fov) * (k === 1 ? 1 : k); if (o.mx && o.view === 'menu') curL.x += 0;
      cam.fov = fov; cam.lookAt(curL); if (shake > .003) { const s = shake * .09; cam.position.x += R(-s, s); cam.position.y += R(-s, s); cam.rotation.z += R(-s, s) * .25; } cam.updateProjectionMatrix();
   }
   function draw(S, dt, o) { // dt is 0 when the picture is frozen
      clock += dt; shake *= Math.exp(-(o.real ?? dt) * 5); flash.intensity *= Math.exp(-dt * 6); world.tick(clock); sync(S, dt, o); drawArc(S, o); camera(S, o.real ?? dt, o);
      blood.tick(dt); chips.tick(dt); paper.tick(dt); fire.tick(dt); smoke.tick(dt); if (S.works) works(dt);
      for (const q of S.props) if (q.ok && q.type === 'grill' && Math.random() < dt * 7) smoke.add(q.x + R(-.1, .1), 1.15, q.z, R(-.1, .1) + S.wind * .5, R(.5, .9), 0, .28, R(1.4, 2.6), 0xb8b0b8, { grow: 2.4, a: .16, drag: .1 });
      if (world.snowing() && dt) for (let i = 0; i < 3; i++) smoke.add(R(-9, 9), R(4, 6), R(-12, 7), S.wind * .6 + R(-.3, .3), -1.3, R(-.2, .2), .06, 4, 0xffffff, { drag: 0, a: .9 }); else if (Math.abs(S.wind) > .2 && Math.random() < dt * Math.abs(S.wind) * 9) smoke.add(S.wind > 0 ? -9 : 9, R(.5, 3), R(-11, 3), S.wind * 4, R(-.2, .3), R(-.3, .3), .07, 4.5, 0xffe6b0, { drag: 0, a: .9 });
      for (const l of limbs) { if (l.t > 3 || !l.m.visible) continue; l.t += dt; l.v.y -= 9.8 * dt; l.m.position.addScaledVector(l.v, dt); l.m.rotation.x += l.w.x * dt; l.m.rotation.z += l.w.z * dt; if (gore && dt && Math.random() < .6) blood.add(l.m.position.x, l.m.position.y, l.m.position.z, R(-.4, .4), R(0, 1), R(-.4, .4), .022, 1, DROP[0], { stain: .06, long: .1, die: 1 }); if (l.m.position.y < .09) { l.m.position.y = .09; l.v.y *= -.35; l.v.x *= .55; l.v.z *= .55; l.w.multiplyScalar(.5); if (Math.abs(l.v.y) < .5) { l.t = 9; l.m.rotation.x = 1.57; } } }
      const L = o.land; mark.visible = !!L; if (L) { mark.position.x = L.x; mark.position.z = L.z; const u = Math.max(0, L.left / L.T); ring.scale.setScalar(.34 + u * 1.5); ringM.opacity = .45 + (1 - u) * .5; }
      you.visible = !!o.me && o.view === 'catch' && o.me.an !== 'down'; if (o.me) { you.position.x = o.me.x; you.position.z = o.me.z; }
      vhs.uniforms.t.value = performance.now() / 1000 % 100; vhs.uniforms.k.value += ((o.view === 'replay' ? 1 : 0) - vhs.uniforms.k.value) * .4; vhs.uniforms.hurt.value = o.hurt || 0; comp.render();
      // drop the resolution on machines that can't keep up
      if (o.real && document.visibilityState === 'visible') { frames++; slow += o.real > .024 ? 1 : 0; if (frames > 150) { if (slow > 90 && pr > .7) { pr = Math.max(.7, pr * .8); size(); } frames = slow = 0; } }
   }
   // the little pictures on the menu
   function portraits() {
      const s = new T.Scene(), c = new T.PerspectiveCamera(24, 1, .1, 10), k = new T.DirectionalLight(0xffe6c8, 2.6), out = []; k.position.set(1.5, 2, 3); s.add(k, new T.HemisphereLight(0xffffff, 0x7a5a90, 1.7)); c.position.set(.25, 1.74, 1.5); c.lookAt(.01, 1.71, 0); gl.setPixelRatio(1); gl.setSize(160, 160, false); gl.toneMappingExposure = 1;
      for (let i = 0; i < 6; i++) { const m = makePerson(i, mat); s.add(m.group); s.background = new T.Color([0xe8402a, 0xff5fa8, 0x35c4b5, 0x9a5cff, 0xffb52e, 0x4f8cff][i]); pose(m, { x: 0, z: 0, f: .25, an: 'idle', at: 0, stuck: [], seed: 0 }, 0, 1); gl.render(s, c); out.push(canvas.toDataURL('image/jpeg', .85)); s.remove(m.group); } size(); return out;
   }
   const project = (x, y, z) => { V.set(x, y, z).project(cam); return { x: (V.x + 1) / 2 * (canvas.clientWidth || innerWidth), y: (1 - V.y) / 2 * (canvas.clientHeight || innerHeight), on: V.z < 1 }; };
   return { draw, portraits, fx, rewind, rehit, unwind, keep: () => world.keep('before'), cheer, project, size, wash() { world.wash(); blood.clear(); paper.clear(); chips.clear(); }, setGore(v) { gore = v; }, get info() { return { calls: gl.info.render.calls, tris: gl.info.render.triangles, pr }; }, cam, scene };
}
