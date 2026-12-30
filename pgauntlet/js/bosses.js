// pGAUNTLET: the three bosses besides Death (who is in characters.js), and everything the four of them throw at you.
import * as T from 'three';
import { TAU, lerp, part, box, ball, cyl, cone, torus, plate, loft, sheet, tube, orb, fuse, both, bump, tuft, CLOTH, LEATHER, STEEL, SKIN, STONE, GILT, RUST } from './characters.js';

export const BOSS_GLOW = [0xffa040, 0xff5a14, 0xff3355, 0xffe2a0];
const PI = Math.PI, { sin, cos, max, min, abs } = Math, ease = (a, b, x) => { x = max(0, min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const facet = g => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; };
const kit = mat => { const g = new T.Group(), body = new T.Group(); g.add(body); return { g, body, joint(to, x, y, z) { const a = new T.Group(); a.position.set(x, y, z); to.add(a); return a; }, add(geos, to) { const m = new T.Mesh(fuse(geos), mat); m.castShadow = m.receiveShadow = true; to.add(m); return m; } }; };

// The Gatekeeper: the castle gate on legs. Blocks of masonry, a barred gate in its chest with a furnace behind, battlements for shoulders.
export function gatekeeper(mat) {
   const { g, body, joint, add } = kit(mat), A = 0x6d6558, B = 0x585146, D = 0x37322b, GLOW = BOSS_GLOW[0], rock = (x, y, z, sx, sy, sz, col = A, r = [0, 0, 0]) => part(facet(box(1, 1, 1)), col, { p: [x, y, z], s: [sx, sy, sz], r, m: STONE });
   const chest = joint(body, 0, 1.75, 0); let seed = 1; const j = k => ((seed = seed * 16807 % 2147483647) / 2147483647 - .5) * k;
   // Courses of stone round a hollow chest
   const wall = []; for (let row = 0; row < 5; row++) { const y = .1 + row * .34, w = .74 + sin(row / 4 * 2.2) * .3, d = .5 + sin(row / 4 * 2.4) * .16; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + row % 2 * .26; if (row < 4 && cos(a) > .72) continue; wall.push(rock(sin(a) * w, y + j(.03), cos(a) * d, .44 + j(.06), .32, .34 + j(.08), [A, B, 0x776e60][(i * 5 + row) % 3], [j(.08), a, j(.08)])); } }
   add([...wall, part(box(1.3, 1.3, .7), 0x15100c, { p: [0, .75, -.05], m: STONE }), part(box(.62, 1.02, .05), GLOW, { p: [0, .7, .36], g: 2.4 }),
      ...[-.24, -.08, .08, .24].map(x => part(cyl(.032, .032, 1.12, 7), 0x2c2a2a, { p: [x, .72, .6], m: STEEL })), ...[.35, .72, 1.09].map(y => part(box(.66, .055, .05), 0x2c2a2a, { p: [0, y, .61], m: STEEL })), ...[-.24, -.08, .08, .24].map(x => part(cone(.045, .14, 4), 0x2c2a2a, { p: [x, .12, .6], r: [PI, 0, 0], m: STEEL })),
      ...[-2, -1, 0, 1, 2].map(i => rock(i * .19, 1.32 - abs(i) * .06, .62, .21, .3, .24, i ? B : 0x857b6b, [0, 0, -i * .16])), // the arch over the gate
      ...both(s => [rock(s * 1.02, 1.6, -.02, .86, .34, .86, B, [0, 0, -s * .1]), ...[[-.28, .3], [.28, .3], [-.28, -.32], [.28, -.32]].map(([x, z]) => rock(s * 1.02 + x, 1.86 - s * x * .1, z, .26, .3, .24, A)), part(new T.CircleGeometry(.24, 9), 0x3f5a30, { p: [s * .95, 1.79, 0], r: [-PI / 2, 0, 0], m: CLOTH })]),
      ...[[.7, .35, -.45], [-.65, .9, -.5], [.2, 1.3, -.62], [-.35, .3, -.62]].map(([x, y, z], i) => part(box(.03, .34, .02), GLOW, { p: [x, y, z - .1], r: [0, 0, i * .8], g: 1.6 }))], chest);
   // Head: a squat tower with a slit visor
   const head = joint(chest, 0, 1.72, .1); add([part(facet(cyl(.3, .36, .5, 8)), A, { p: [0, .28, 0], m: STONE }), part(facet(cyl(.38, .32, .13, 8)), B, { p: [0, .56, 0], m: STONE }), ...Array.from({ length: 6 }, (_, i) => { const a = i / 6 * TAU + .5; return rock(sin(a) * .3, .69, cos(a) * .3, .17, .17, .13, A, [0, a, 0]); }), part(box(.42, .07, .06), GLOW, { p: [0, .32, .32], g: 4 }), rock(0, .12, .3, .3, .18, .12, D)], head);
   const arms = [-1, 1].map(s => { const a = joint(chest, s * 1.2, 1.4, 0), f = joint(a, s * .08, -.86, .05);
      add([part(facet(ball(.36, 0)), B, { m: STONE }), rock(0, -.42, 0, .46, .62, .46, A, [0, .2, s * .06]), rock(s * .02, -.4, .22, .3, .3, .12, 0x776e60)], a); add([part(facet(ball(.25, 0)), D, { m: STONE }), part(torus(.2, .025, TAU, 14), GLOW, { r: [PI / 2, 0, 0], g: 2 }), rock(0, -.42, .02, .56, .62, .54, A, [0, -.15, 0]), ...[-.2, 0, .2].map(x => rock(x, -.82, .08, .18, .32, .46, B)), part(torus(.35, .045, TAU, 18), 0x2c2a2a, { p: [0, -.24, .02], r: [PI / 2, 0, .3], m: STEEL })], f); return { a, f, s }; });
   const legs = [-1, 1].map(s => { const a = joint(body, s * .46, 1.75, 0); add([rock(0, -.42, 0, .56, .8, .56, B, [0, .1, 0]), part(facet(ball(.3, 0)), D, { p: [0, -.86, .06], m: STONE }), rock(0, -1.22, .02, .62, .6, .64, A), rock(0, -1.6, .14, .72, .28, .92, B)], a); return { a, s }; });
   let x = null, z = 0, walk = 0;
   return { group: g, tick(f, t, T1, dt) {
      const go = x === null ? 0 : Math.hypot(f.x - x, f.y - z); x = f.x; z = f.y; const m = f.mode, sp = m === 0 ? min(1, go / max(dt, .001) / 2.5) : 0; walk += min(go, .5) * 1.55;
      const air = m === 2 ? min(1, T1 / .8) : 0, up = m === 2 ? sin(air * PI) : 0, squat = m === 1 ? ease(0, .4, T1) : 0, land = m !== 2 ? max(0, 1 - T1 / .3) * (m < 2 ? .5 : 0) : 0, pound = m === 3 ? ((T1 % 1.1) < .7 ? ease(0, .6, T1 % 1.1) : 1 - ease(.7, .8, T1 % 1.1)) : 0;
      body.position.y = up * 5.2 - squat * .5 - land * .4 + abs(sin(walk)) * .1 * sp; body.rotation.x = squat * .22 - up * .15 + (m === 2 && air > .5 ? .3 : 0); body.rotation.z = sin(walk) * .06 * sp; chest.rotation.y = sin(walk) * .16 * sp; chest.rotation.x = m === 3 ? .45 - pound * .75 : 0; head.rotation.y = sin(t * .7) * .2;
      const lift = max(squat * -.7, 0) + (m === 2 ? 2.7 * (1 - ease(.72, 1, air)) : 0) + pound * 2.75;
      for (const o of arms) { o.a.rotation.set(-lift - .12 + sin(walk) * o.s * .55 * sp + squat * .7, 0, o.s * (.14 + up * .1)); o.f.rotation.x = -.35 - lift * .12 - sp * .1; }
      for (const o of legs) o.a.rotation.x = -sin(walk) * o.s * .5 * sp - squat * .45 + up * .5 * o.s;
   } };
}

// The Burning King: a tall charred corpse in a robe of flame, molten crown, coals for a heart.
export function burningKing(mat) {
   const { g, body, joint, add } = kit(mat), CHAR = 0x1b1412, ASH = 0x3a302b, HOT = 0xff6a18, EMB = 0xffa030, torn = (n, k) => (a, v) => 1 + (1 - v) * k * (sin(a * n) + .5 * sin(a * n * 2.3 + 1));
   add([part(loft([[.05, 1.0, .95, 0, -.2], [.5, .78, .72, 0, -.1], [1.1, .5, .45], [1.6, .32, .28], [1.85, .28, .23]], { n: 48, open: true, f: torn(10, .09) }), 0x4a1008, { m: CLOTH, g: .1 }), part(loft([[-.02, 1.06, 1.0, 0, -.22], [.14, 1.0, .95, 0, -.2], [.32, .9, .85, 0, -.16]], { n: 60, open: true, f: torn(15, .12) }), HOT, { g: 1.5 }),
      ...Array.from({ length: 13 }, (_, i) => { const a = i / 13 * TAU; return part(tube([[sin(a) * .34, 1.5, cos(a) * .3], [sin(a + .1) * .6, .95, cos(a + .1) * .54], [sin(a) * .95, .15, cos(a) * .9 - .18]], .017, 10, 5), EMB, { g: 1.5 }); })], body);
   const top = joint(body, 0, 1.8, 0);
   add([part(loft([[0, .27, .22], [.25, .3, .23], [.55, .42, .27], [.8, .44, .26], [.95, .3, .2], [1.05, .13, .13]], { n: 30, f: (a, v) => 1 - .1 * bump(a, 0, .15) - .05 * abs(sin(v * 24)) * bump(abs(a), .7, .6) }), CHAR, { m: SKIN }), part(ball(.13, 1), EMB, { p: [0, .62, .2], g: 5 }), ...Array.from({ length: 9 }, (_, i) => { const a = i / 9 * TAU + .3; return part(tube([[sin(a) * .05, .62 + cos(a) * .05, .27], [sin(a) * .17, .62 + cos(a) * .2, .275], [sin(a + .3) * .3, .62 + cos(a + .3) * .33, .2]], .012, 6, 4), HOT, { g: 2.4 }); }),
      // a high collar of flame, ribs of iron in it
      ...[1.35, 1, .7].map((k, i) => part(sheet(44, 6, (u, v) => { const a = PI + (u - .5) * 4.3, w = .3 + v * .5 * k, tip = abs(sin(u * 44 + i * 2)) * .22 * v; return [sin(a) * w, .78 + v * (.72 + tip) * k * (1 - abs(u - .5) * .9), cos(a) * w * .9 - .05]; }), [0x8a1804, HOT, 0xffb84a][i], { g: [.5, 1.3, 1.9][i] })),
      ...both(s => [part(loft([[.7, .2, .22, s * .46], [.86, .25, .25, s * .46], [1.0, .17, .17, s * .42], [1.06, .05, .05, s * .4]], { n: 14 }), 0x4a3a2e, { m: RUST }), ...[0, 1, 2].map(i => part(cone(.05, .34 - i * .06, 5), 0x4a3a2e, { p: [s * (.42 + i * .12), 1.12 - i * .1, 0], r: [0, 0, -s * (.25 + i * .35)], m: RUST }))])], top);
   const head = joint(top, 0, 1.05, .04);
   add([part(loft([[0, .09, .1, 0, .03], [.08, .12, .15, 0, .05], [.2, .17, .19, 0, .02], [.34, .17, .2], [.45, .1, .13], [.48, .02, .03]], { n: 24, f: (a, v) => 1 - .24 * bump(abs(a), .42, .2) * bump(v, .5, .1) - .2 * bump(a, 0, .3) * bump(v, .16, .08) }), CHAR, { m: SKIN }), ...both(s => part(orb(.04, 8), EMB, { p: [s * .07, .25, .17], g: 7 })), part(orb(.05, 8), HOT, { p: [0, .1, .165], s: [1.3, .7, .5], g: 4 }),
      part(torus(.2, .035, TAU, 24), 0xc8882a, { p: [0, .4, 0], r: [PI / 2, 0, 0], g: .9, m: GILT }), ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * TAU, h = i % 2 ? .2 : .36; return part(cone(.045, h, 5), i % 2 ? 0xc8882a : HOT, { p: [sin(a) * .22, .4 + h / 2, cos(a) * .22], r: [cos(a) * .2, 0, -sin(a) * .2], g: i % 2 ? .9 : 2 }); })], head);
   const arms = [-1, 1].map(s => { const a = joint(top, s * .48, .82, 0); add([part(tube([[0, 0, 0], [s * .1, -.3, .02], [s * .08, -.56, .1]], .085, 8, 9), CHAR, { m: SKIN }), part(tube([[s * .08, -.56, .1], [s * .04, -.75, .3], [0, -.86, .5]], .065, 8, 8), ASH, { m: SKIN }), part(sheet(9, 8, (u, v) => [s * (.02 + u * .08), -u * .75 - v * (.3 + .1 * abs(sin(u * 17))), u * .42]), HOT, { g: 1.1 }), ...[0, 1, 2, 3].map(i => part(tube([[0, -.86, .5], [-.07 + i * .045, -.86, .62], [-.09 + i * .06, -.95, .72]], .02, 6, 5), CHAR, { m: SKIN })), part(ball(.12, 1), EMB, { p: [0, -.92, .68], g: 4 })], a); return { a, s }; });
   g.scale.setScalar(1.35);
   return { group: g, tick(f, t, T1) {
      const m = f.mode, breath = m === 1 ? ease(0, .6, T1) : 0, out = m === 2 ? 1 : 0, rise = m === 3 ? ease(0, .4, T1) * (1 - ease(2.4, 2.8, T1)) : 0;
      body.position.y = .12 + sin(t * 2.2) * .06 + rise * .5; top.rotation.x = -breath * .4 + out * .32 - rise * .15; top.rotation.y = sin(t * 1.1) * .08; head.rotation.x = -breath * .3 + out * .1; const flare = 1 + breath * .14 + rise * .1 + sin(t * 9) * .012; body.scale.set(flare, 1, flare);
      for (const o of arms) o.a.rotation.set(-.35 + sin(t * 1.7 + o.s) * .12 + breath * .9 - out * .5 - rise * 2.1, o.s * out * .3, o.s * (.25 + breath * .7 + out * .5 + rise * .35));
   } };
}

// The Fallen Seraph: six wings, a blank gilded mask, turning wheels of eyes. She never touches the floor.
export function seraph(mat) {
   const { g, body, joint, add } = kit(mat), WHITE = 0xd8d0c0, SHADE = 0x8d8578, GOLD = 0xc09040, LIT = BOSS_GLOW[3], STAIN = 0x3a2c34;
   add([part(loft([[-.5, .1, .1, 0, -.3], [-.1, .28, .26, 0, -.2], [.5, .3, .27, 0, -.06], [1.0, .25, .21], [1.3, .2, .16]], { n: 40, open: true, f: (a, v) => 1 + (1 - v) * .1 * sin(a * 11) }), WHITE, { m: CLOTH }), part(loft([[-.7, .05, .05, 0, -.42], [-.2, .2, .2, 0, -.26], [.6, .33, .3, 0, -.09]], { n: 34, open: true, f: (a, v) => 1 + (1 - v) * .2 * sin(a * 7) }), STAIN, { m: CLOTH }),
      part(loft([[1.2, .19, .155], [1.35, .2, .16], [1.55, .27, .2], [1.7, .26, .17], [1.8, .13, .11], [1.9, .075, .075]], { n: 28, f: (a, v) => 1 + .1 * bump(abs(a), .45, .3) * bump(v, .55, .16) }), GOLD, { m: GILT }), ...[0, 1, 2].map(i => part(torus(1, .07, TAU, 26), GOLD, { p: [0, 1.28 - i * .13, 0], r: [PI / 2, 0, 0], s: [.215 + i * .012, .17 + i * .012, .2], m: GILT })), part(plate([[0, .12], [.08, 0], [0, -.16], [-.08, 0]], .03, .01), LIT, { p: [0, 1.55, .21], g: 3 }),
      ...both(s => part(loft([[1.62, .1, .12, s * .31], [1.74, .13, .14, s * .29], [1.84, .07, .08, s * .24]], { n: 14 }), GOLD, { m: GILT }))], body);
   const head = joint(body, 0, 1.92, 0);
   add([part(loft([[0, .06, .07, 0, .02], [.08, .1, .12, 0, .03], [.22, .13, .15, 0, .01], [.36, .1, .12], [.41, .02, .02]], { n: 24, f: (a, v) => 1 + .05 * bump(a, 0, .16) * bump(v, .42, .16) - .07 * bump(abs(a), .5, .2) * bump(v, .52, .07) }), 0xd0a050, { m: GILT }), ...both(s => [part(box(.05, .014, .02), 0x080604, { p: [s * .05, .2, .148], r: [0, s * .3, -s * .12], m: STONE }), part(box(.008, .14, .01), LIT, { p: [s * .055, .11, .146], g: 2.2 })]), part(sheet(20, 9, (u, v) => { const a = PI + (u - .5) * 4, w = .14 + v * .1; return [sin(a) * w, .42 - v * .55, cos(a) * w - v * .08]; }), WHITE, { m: CLOTH })], head);
   const wheel = [[.62, 20], [.92, 28]].map(([r, n], k) => { const a = joint(body, 0, 1.75, -.12); add([part(torus(r, .028, TAU, 44), GOLD, { m: GILT }), part(torus(r + .055, .01, TAU, 44), LIT, { g: 2.4 }), ...Array.from({ length: n / 2 }, (_, i) => { const q = i / n * 2 * TAU; return [part(orb(.05, 9), WHITE, { p: [cos(q) * r, sin(q) * r, 0], m: SKIN }), part(orb(.026, 7), k ? 0x4a90ff : LIT, { p: [cos(q) * r, sin(q) * r, .036], g: 3 })]; }).flat()], a); return a; });
   // A wing is an arched bone with three rows of long feathers, lying near flat so it fills the view from above
   const feather = plate([[0, 0], [.07, .16], [.085, .6], [.05, .92], [0, 1], [-.05, .92], [-.085, .6], [-.07, .16]], .012);
   const wing = (s, L, tint) => [part(tube([[0, 0, 0], [s * L * .35, .1, .2 * L], [s * L * .75, .08, .1 * L], [s * L, 0, -.15 * L]], .045, 16, 7), tint, { m: CLOTH }), ...[0, 1, 2].flatMap(row => Array.from({ length: 11 - row }, (_, i) => { const u = (i + .6) / (11 - row), len = L * (.4 + u * .62) * (1 - row * .3), px = s * L * u * .98, pz = L * (.2 * sin(u * 2.6) - .15 * u * u); return part(feather, row === 2 ? WHITE : row ? 0xb8b0a2 : i % 4 === 3 ? STAIN : tint, { p: [px, .02 + row * .028, pz], r: [-PI / 2 - .06 * row, 0, s * (-u * 1.15 + .12)], s: [1.7, len, 1], m: CLOTH, g: row ? .02 : .05 }); }))];
   const wings = [[1.9, 1.72, .12], [2.6, 1.58, 0], [1.5, 1.25, -.1]].flatMap(([L, y, z], k) => [-1, 1].map(s => { const a = joint(body, s * .12, y, -.16 + z); add(wing(s, L, k === 1 ? 0xa89f90 : SHADE), a); return { a, s, k }; }));
   g.scale.setScalar(1.35);
   return { group: g, tick(f, t, T1) {
      const m = f.mode, open = m === 1 ? ease(0, .9, T1) : m === 2 ? 1 : 0, call = m === 3 ? ease(0, .5, T1) * (1 - ease(2.4, 2.8, T1)) : 0, still = max(open, call), beat = t * 5;
      body.position.y = 1.35 + sin(beat + 1) * .14 * (1 - still) + still * .5; body.rotation.x = .16 * (1 - still) - call * .2; head.rotation.x = -still * .3;
      for (const w of wings) { const row = [.35, 0, -.4][w.k]; w.a.rotation.set(0, w.s * (row * (1 - open * .1) + (w.k - 1) * .28), w.s * (sin(beat - w.k * .6) * .34 * (1 - still) + .1 + still * (.28 - w.k * .12) + sin(t * 14) * .02 * open)); }
      wheel[0].rotation.set(1.2 + sin(t * .7) * .2, t * .9, t * (1 + open * 6)); wheel[1].rotation.set(-1.25 + cos(t * .6) * .18, -t * .6, -t * (.7 + open * 5));
   } };
}

// ---------- marked floor, pyres, shafts of light, beams ----------
const VERT = 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const WARN = [0xff8a30, 0xff4a10, 0xff2050, 0xffe08a];
export function createHazards(scene, { sparks, wave, flash, chip }) {
   const mat = (frag, u = {}) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, t: { value: 0 }, c: { value: new T.Color() }, ...u }, vertexShader: VERT, fragmentShader: `varying vec2 u; uniform float k,t; uniform vec3 c; ${frag}` });
   const add = m => { m.visible = false; m.frustumCulled = false; m.renderOrder = 3; scene.add(m); return m; }, list = []; // live marks
   const markGeo = new T.PlaneGeometry(2, 2).rotateX(-PI / 2), tallGeo = new T.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, .5, 0);
   const pool = Array.from({ length: 240 }, () => ({ mark: add(new T.Mesh(markGeo, mat('void main(){ vec2 p=(u-.5)*2.; float r=length(p), a=atan(p.y,p.x); float rim=smoothstep(.07,0.,abs(r-.94)), fill=step(r,k)*(.1+.2*k)*step(r,.94), notch=smoothstep(.1,0.,abs(r-.8))*step(.55,fract(a*1.9099+t*.4)); gl_FragColor=vec4(c*(rim*(.7+.6*k)+fill+notch*.45),1.); }'))), tall: add(new T.Mesh(tallGeo, mat('uniform float m; void main(){ float s=m>.5?.6+.4*sin(u.x*44.+t*3.)*sin(u.x*19.-t*2.):.45+.55*sin(u.x*31.4+sin(u.y*9.-t*17.)*1.6)*sin(u.y*7.-t*21.+u.x*12.6); float top=m>.5?.34*pow(max(0.,1.-u.y),1.4):.75*pow(max(0.,1.-u.y),1.5); gl_FragColor=vec4(mix(c,vec3(1.,.9,.6),max(0.,s-.55)*.9)*max(0.,s)*top*(1.-k)*1.3,1.); }', { m: { value: 0 } }))), on: false }));
   const beams = Array.from({ length: 4 }, () => { const b = add(new T.Mesh(new T.PlaneGeometry(24, 1).rotateX(-PI / 2).translate(12, 0, 0), mat('void main(){ float y=abs(u.y-.5)*2.; float core=smoothstep(.3*k,0.,y), halo=pow(max(0.,1.-y),2.2)*(.7+.3*sin(u.x*70.-t*30.)); gl_FragColor=vec4((c*halo*.9+vec3(1.,.95,.8)*core*1.1)*smoothstep(1.,.85,u.x)*max(.12,k),1.); }'))); b.position.y = 1.2; return b; });
   const reap = add(new T.Mesh(new T.RingGeometry(1.2, 4.7, 60, 1), mat('void main(){ vec2 p=u-.5; float a=atan(p.y,p.x)/6.28318+.5, r=length(p)*2.; float tail=fract(a-k*1.1); float on=smoothstep(.55,1.,tail); gl_FragColor=vec4(mix(c,vec3(1.,.85,.9),smoothstep(.85,1.,r)*.7)*on*smoothstep(.26,.95,r)*(1.-smoothstep(.75,1.,k))*.8,1.); }'))); reap.rotation.x = -PI / 2; reap.position.y = 1.1; let cut = 9;
   const strike = (z, near) => {
      z.hot = 0; if (!near) return;
      if (z.kind === 0) { chip(z.x, z.y, z.r > 3 ? 40 : 7, z.r > 3 ? 9 : 5.5, z.r > 3 ? .9 : .7); sparks.burst(z.x, .3, z.y, z.r > 3 ? 60 : 12, z.r > 3 ? 11 : 6, .55, .7, 0x9a8468, .8, 5); if (z.r > 3) { flash(z.x, z.y, 0xffa040, 150, .4); wave(z.x, z.y, 7, 0xb09878, .5); } }
      else if (z.kind === 1) { sparks.burst(z.x, .3, z.y, 26, 4, .5, .9, 0xff6a18, 3, -1); flash(z.x, z.y, 0xff6a20, 45, .5); }
      else if (z.kind === 2) { cut = 0; reap.position.x = z.x; reap.position.z = z.y; reap.scale.setScalar(z.r / 4.6); sparks.burst(z.x, 1.1, z.y, 40, 12, .3, .4, 0xff3355, .3, 2); flash(z.x, z.y, 0xff3355, 130, .4); }
      else { sparks.burst(z.x, .3, z.y, 24, 3, .34, 1, 0xfff0c0, 4, 0); flash(z.x, z.y, 0xffe8b0, 35, .4); }
   };
   return {
      mark(x, y, kind, r, t) { const o = pool.find(o => !o.on); if (!o) return; o.on = true; list.push({ o, x, y, kind, r, t, max: t, hot: -1 }); o.mark.position.set(x, .08, y); o.mark.scale.set(r, 1, r); o.mark.material.uniforms.c.value.set(WARN[kind]); o.tall.position.set(x, 0, y); o.tall.material.uniforms.c.value.set(kind === 3 ? 0xffe2a0 : 0xff5210); o.tall.material.uniforms.m.value = +(kind === 3); },
      clear() { for (const z of list) { z.o.on = z.o.mark.visible = z.o.tall.visible = false; } list.length = 0; },
      tick(dt, t, slow, cur, f, kind, T1) {
         for (let i = list.length; i--;) { const z = list[i], { mark, tall } = z.o; if (z.hot < 0) { z.t -= dt * slow; mark.visible = true; mark.material.uniforms.k.value = min(1, 1 - z.t / z.max); mark.material.uniforms.t.value = t; if (z.t <= 0) { strike(z, Math.hypot(z.x - cur.x, z.y - cur.z) < 26); mark.visible = false; } continue; }
            z.hot += dt; const k = z.hot / .75; if (k >= 1 || z.kind === 0 || z.kind === 2) { z.o.on = tall.visible = false; list.splice(i, 1); continue; }
            tall.visible = true; const w = z.r * (z.kind === 3 ? 1 - k * .45 : .75 + k * .2) * ease(-.3, .12, k); tall.scale.set(w, z.kind === 3 ? 15 : 5.5 * ease(-.1, .3, k), w); tall.material.uniforms.k.value = ease(.35, 1, k); tall.material.uniforms.t.value = t; }
         cut += dt; reap.visible = cut < .38; reap.material.uniforms.k.value = cut / .38;
         // The Seraph's cross: thin lines while she gathers, then the full blaze
         const lit = f && kind === 3 && (f.mode === 1 || f.mode === 2); beams.forEach((b, i) => { b.visible = !!lit; if (!lit) return; const full = f.mode === 2 ? min(1, .15 + T1 * 4) : ease(.4, 1.5, T1) * .14; b.position.x = f.x; b.position.z = f.y; b.rotation.y = -f.a - i * PI / 2; b.scale.z = .5 + full * 2.1; b.material.uniforms.k.value = full; b.material.uniforms.t.value = t; b.material.uniforms.c.value.set(0xffd070); });
         // The King's breath is drawn as flames by the renderer, this throws its embers
         if (f && kind === 1 && f.mode === 2) for (let i = 0; i < dt * 150; i++) { const a = f.a + (Math.random() - .5) * .62, v = 12 + Math.random() * 7; COL.set(Math.random() < .3 ? 0xffd070 : 0xff5a14); sparks.add(f.x + cos(a) * 1.4, 2, f.y + sin(a) * 1.4, cos(a) * v, -1 + Math.random() * 2, sin(a) * v, .4, .75, COL, -1); }
      },
   };
}
const COL = new T.Color();
// What they throw: a hewn boulder and a burning feather
export const boulderGeo = () => part(facet(ball(1, 1)), 0x82786a, { s: [1, .86, .94], m: STONE, g: .06 });
export const featherGeo = () => part(plate([[0, .75], [.1, .4], [.12, -.1], [.05, -.5], [0, -.8], [-.05, -.5], [-.12, -.1], [-.1, .4]], .03, .012), 0xffedc4, { r: [PI / 2, 0, 0], g: 1.5 });
