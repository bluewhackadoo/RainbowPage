// Lawn Darts '88: the guests. Jointed bodies built from simple shapes, posed by code.
import * as T from 'three';
import { mergeGeometries } from '../lib/three/utils/BufferGeometryUtils.js';
const C = new T.Color(), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), A = new T.Vector3(), B = new T.Vector3(), DOWN = new T.Vector3(0, -1, 0);
// One coloured piece. g brightens it past white, so it glows.
export function part(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], g = 1 } = {}) {
   const o = geo.index ? geo.toNonIndexed() : geo.clone(); o.applyMatrix4(M.compose(A.set(...p), Q.setFromEuler(E.set(...r)), B.set(...s)));
   C.set(color).multiplyScalar(g); const n = o.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set([C.r, C.g, C.b], i * 3);
   o.setAttribute('color', new T.BufferAttribute(c, 3)); for (const k of Object.keys(o.attributes)) if (!['position', 'normal', 'color'].includes(k)) o.deleteAttribute(k); return o;
}
export const merge = l => mergeGeometries(l);
export const ball = (r = 1, d = 16) => new T.SphereGeometry(r, d, Math.ceil(d * .7)), cap = (r, l) => new T.CapsuleGeometry(r, l, 5, 12), cyl = (a, b, h, n = 14) => new T.CylinderGeometry(a, b, h, n), box = (x, y, z) => new T.BoxGeometry(x, y, z), tor = (r, t, a = 6.283) => new T.TorusGeometry(r, t, 8, 24, a);
const lathe = pts => new T.LatheGeometry(new T.SplineCurve(pts.slice(1, -1).map(p => new T.Vector2(...p))).getPoints(18).map(v => new T.Vector2(Math.max(0, v.x), v.y)).concat(new T.Vector2(0, pts.at(-1)[1])), 24);

const SKIN = [0xe8a987, 0xf2bd9c, 0xd99a74, 0xb9764f, 0xf0c0a8, 0xe9b193, 0xd9a07c];
const LOOKS = [
   { top: 0xf3efe2, legs: 0x4a74b8, short: 1, shoes: 0xe9e4d8, sock: 0xffffff, belly: 1.12, tank: 1, stache: 0x6b3f22, hair: 'mullet', hc: 0x6b3f22, band: 0xc8281e, shades: 1 },
   { top: 0xff5fa8, legs: 0x26263a, shoes: 0xff5fa8, pads: 1.25, hair: 'perm', hc: 0xf2cf6a, lips: 0xe0245e, hoops: 1, lady: 1, sleeves: 1, belt: 0xffe14a },
   { top: 0x7fe3d4, legs: 0xf6f2e6, short: 1, shoes: 0x9a6a3c, sock: 0, hair: 'swoop', hc: 0xe8c060, collar: 0xff8fc0, jumper: 0xfff3b8 },
   { top: 0x9a3cff, legs: 0xff4fb0, shoes: 0xffffff, hair: 'pony', hc: 0x3a2018, band: 0x36f0d0, lady: 1, warm: 0x36f0d0, leo: 1, lips: 0xd83a6a },
   { top: 0xe8622a, legs: 0xcdb98a, short: 1, shoes: 0x7a5230, sock: 0xf8f8f8, high: 1, hair: 'bald', hc: 0xe8e8e8, stache: 0xe8e8e8, floral: 1, belly: 1.15, specs: 1 },
   { top: 0xe9eef2, legs: 0x8a7350, shoes: 0x3a2a1c, hair: 'comb', hc: 0x4a3a2a, tie: 0x8a1f2a, belt: 0x3a2a1c, specs: 1, board: 1, pocket: 1 },
   { top: 0x1c2029, legs: 0x1c2029, shoes: 0x0c0c10, hair: 'flat', hc: 0x2a211b, tie: 0x0c0c10, shades: 1, sleeves: 1, suit: 1, ear: 1 },
];
const cache = new Map(), WHITE = 0xffffff;

function geos(w) {
   if (cache.has(w)) return cache.get(w);
   const L = LOOKS[w], sk = SKIN[w], b = L.belly || (L.lady ? .9 : 1), t = [], h = [], hip = [], sh = L.pads || 1, D = {};
   // torso, origin at the waist
   const prof = L.lady ? [[0, -.02], [.145, -.02], [.125, .1], [.13, .2], [.165, .32], [.165, .42], [.1, .5], [.05, .52], [0, .52]] : [[0, -.02], [.155, -.02], [.165, .1], [.165, .2], [.185, .34], [.18, .43], [.1, .51], [.055, .53], [0, .53]];
   const tg = lathe(prof.map(([r, y]) => [r * (y < .3 ? b : 1), y])); if (b > 1.1) { const q = tg.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), z = q.getZ(i); if (z > 0) q.setZ(i, z * (1 + .55 * Math.max(0, 1 - Math.abs(y - .12) / .2))); } tg.computeVertexNormals(); } // a proper summer belly
   t.push(part(tg, L.tank ? L.top : L.top, { s: [1.18 * sh, 1, .82] }));
   if (L.lady) for (const x of [-.07, .07]) t.push(part(ball(.072), L.top, { p: [x, .33, .09] }));
   if (L.pads) for (const x of [-.215, .215]) t.push(part(box(.16, .07, .2), L.top, { p: [x, .46, 0], r: [0, 0, x > 0 ? -.15 : .15] }));
   if (L.tank) { for (const x of [-.14, .14]) t.push(part(ball(.075), sk, { p: [x * 1.15, .44, 0] })); t.push(part(ball(.1), sk, { p: [0, .47, .05], s: [1, .6, .8] })); t.push(part(box(.16, .05, .01), 0xe8402a, { p: [0, .3, .158], r: [-.1, 0, 0] }), part(box(.11, .03, .01), 0x3a6ad0, { p: [0, .24, .165] })); }
   if (L.floral) for (let i = 0; i < 26; i++) { const g = i * 2.4, y = .03 + (i * .073) % .4; t.push(part(ball(.026, 7), [0xffe06a, 0xfff6e0, 0x2aa37a][i % 3], { p: [Math.sin(g) * .2, y, Math.cos(g) * (y < .24 && Math.cos(g) > 0 ? .175 : .145)], s: [1, 1, .4], r: [0, g, 0] })); }
   if (L.collar) for (const x of [-1, 1]) t.push(part(box(.1, .11, .02), L.collar, { p: [x * .075, .55, -.01], r: [-.2, x * 1.1, x * .15] }));
   if (L.jumper) { t.push(part(tor(.16, .045, 3.6), L.jumper, { p: [0, .46, -.01], r: [1.35, 0, -.25], s: [1.15, .95, 1] })); for (const x of [-.06, .05]) t.push(part(cap(.04, .16), L.jumper, { p: [x, .33, .17], r: [.15, 0, x * 4] })); }
   if (L.suit || L.tie) { if (L.suit) t.push(part(box(.1, .2, .01), 0xf2f4f6, { p: [0, .4, .142], r: [-.22, 0, 0] })); t.push(part(box(.045, .3, .012), L.tie, { p: [0, .32, .162], r: [-.08, 0, 0] }), part(box(.055, .045, .03), L.tie, { p: [0, .48, .125] })); }
   if (L.pocket) { t.push(part(box(.08, .08, .01), 0xffffff, { p: [.1, .34, .15], r: [0, .35, 0] })); for (const i of [0, 1, 2]) t.push(part(cyl(.006, .006, .07, 6), [0xd02020, 0x2040c0, 0x101010][i], { p: [.08 + i * .016, .39, .15] })); }
   if (L.leo) t.push(part(tor(.15, .02), 0x36f0d0, { p: [0, .03, 0], r: [1.57, 0, 0], s: [1.15, .85, 1] }));
   if (L.belt) t.push(part(cyl(.17, .17, .05), L.belt, { p: [0, 0, 0], s: [1.13 * b, 1, .85 * b] }));
   t.push(part(cyl(.052, .06, .12), sk, { p: [0, .55, 0] }));
   // head, origin at the neck. A little too big, as it should be.
   h.push(part(ball(.15, 22), sk, { p: [0, .17, 0], s: [.95, 1.14, 1] }), part(ball(.1), sk, { p: [0, .08, .03], s: [1.02, .8, 1.05] }), part(ball(.03, 10), sk, { p: [0, .155, .155], s: [.9, 1.1, 1.2] }));
   for (const x of [-1, 1]) h.push(part(ball(.034, 10), sk, { p: [x * .145, .16, 0], s: [.5, 1, .8] }));
   const hc = L.hc, H = (r, p, s = [1, 1, 1], c = hc) => h.push(part(ball(r, 14), c, { p, s }));
   if (L.hair === 'mullet') { H(.158, [0, .215, -.02], [1, .95, 1]); H(.1, [0, .3, .05], [1.3, .6, .9]); for (const x of [-.09, -.03, .03, .09]) H(.06, [x, .02 - Math.abs(x) * .3, -.13], [.9, 2.4, .8]); for (const x of [-1, 1]) H(.05, [x * .14, .16, -.04], [.5, 1.6, 1]); }
   if (L.hair === 'perm') { for (let i = 0; i < 46; i++) { const y = 1 - i / 46 * 1.5, r = Math.sqrt(1 - Math.min(1, y * y)), g = i * 2.4, x = Math.cos(g) * r, z = Math.sin(g) * r; if (z > .35 && y < .62) continue; H(.072, [x * .2, .2 + y * .2, z * .19 - .03]); } H(.17, [0, .22, -.04], [1.05, 1.05, .95]); }
   if (L.hair === 'swoop') { H(.158, [0, .21, -.022], [1, 1, 1]); for (let i = 0; i < 5; i++) H(.065, [-.1 + i * .05, .31 + i * .012, .09 - i * .008], [1.1, .8, 1.3]); H(.07, [.08, .36, .05], [1.5, .8, 1.3]); }
   if (L.hair === 'pony') { H(.157, [0, .205, -.02], [1, 1, 1]); for (let i = 0; i < 6; i++) H(.06, [.1 + i * .022, .36 - i * .05 * (i > 1 ? 1 : .2), -.06 - i * .012], [1, 1.2, 1]); H(.07, [0, .32, .07], [1.5, .7, .9]); h.push(part(tor(.04, .018), 0xffe14a, { p: [.09, .34, -.05], r: [0, 1, .6] })); }
   if (L.hair === 'bald') { for (const x of [-1, 1]) H(.055, [x * .135, .17, -.05], [.6, 1.1, 1.3]); H(.1, [0, .13, -.11], [1.2, .7, .6]); }
   if (L.hair === 'comb') { H(.154, [0, .195, -.03], [1.02, .95, 1]); for (let i = 0; i < 6; i++) h.push(part(cap(.011, .2), hc, { p: [0, .335 - Math.abs(i - 2.5) * .004, -.05 + i * .028], r: [0, 0, 1.5] })); }
   if (L.hair === 'flat') { H(.155, [0, .205, -.02], [1, .9, 1]); h.push(part(box(.24, .06, .24), hc, { p: [0, .325, -.01] })); }
   if (L.band) h.push(part(tor(.15, .018), L.band, { p: [0, .255, 0], r: [1.5, 0, 0], s: [1, 1.05, 1.6] }));
   if (L.stache) { h.push(part(cap(.021, .07), L.stache, { p: [0, .112, .147], r: [0, 0, 1.57] })); for (const x of [-1, 1]) h.push(part(cap(.017, .05), L.stache, { p: [x * .056, .09, .135], r: [0, 0, x * .45] })); }
   if (L.hoops) for (const x of [-1, 1]) h.push(part(tor(.042, .008), 0xffd84a, { p: [x * .155, .09, 0], r: [0, 1.57, 0], g: 1.3 }));
   if (L.ear) h.push(part(tor(.02, .006), 0xffffff, { p: [.15, .12, -.03] }));
   for (const x of [-1, 1]) {
      if (!L.shades) h.push(part(ball(.033, 12), WHITE, { p: [x * .056, .195, .123], s: [1, 1.15, .7] }), part(ball(.016, 10), 0x1a1210, { p: [x * .053, .194, .145], s: [1, 1.1, .5] }));
      else { h.push(part(ball(.045, 14), 0x0e0d14, { p: [x * .056, .188, .13], s: [1.05, .95, .45] }), part(ball(.03, 10), 0xff8a4a, { p: [x * .056, .197, .141], s: [1, .35, .4], g: .8 })); }
      if (L.specs) h.push(part(tor(.042, .007), 0x2a2018, { p: [x * .056, .194, .143] }));
      h.push(part(cap(.0085, .045), L.hair === 'perm' ? 0x8a6a2a : L.stache || hc, { p: [x * .058, .252, .135], r: [0, 0, 1.57 + x * -.16] }));
   }
   if (L.shades || L.specs) h.push(part(box(.03, .008, .008), 0x2a2018, { p: [0, .2, .155] }));
   const jaw = merge([part(ball(.04, 12), 0x4a0f14, { p: [0, 0, 0], s: [1, .5, .5] }), part(tor(.037, .008), L.lips || 0xa85a4c, { s: [1, .5, 1], p: [0, 0, .01] }), part(box(.045, .01, .012), 0xffffff, { p: [0, .012, .014] })]);
   // hips, legs, arms
   const lc = L.legs, bare = L.short ? sk : lc; hip.push(part(ball(.165), lc, { s: [1.1 * Math.min(b, 1.06), .68, .88], p: [0, -.02, 0] }));
   const leg = [part(cap(.082, .28), lc, { p: [0, -.18, 0], s: [1, 1, 1] })]; if (L.short) { leg.length = 0; leg.push(part(cyl(.1, .108, .26), lc, { p: [0, -.14, 0] }), part(cap(.07, .28), sk, { p: [0, -.24, 0] })); if (w === 0) leg.push(part(cyl(.11, .112, .025), 0xbfd4f0, { p: [0, -.27, 0] })); }
   const shin = [part(cap(.062, .3), bare, { p: [0, -.2, 0] }), part(ball(.075), L.shoes, { p: [0, -.415, .045], s: [.9, .6, 1.65] }), part(box(.115, .03, .25), 0xf0ece0, { p: [0, -.45, .045] })];
   if (L.sock) shin.push(part(cyl(.07, .066, L.high ? .25 : .2), L.sock, { p: [0, -.28, 0] })); if (w === 0) for (const y of [-.2, -.235]) shin.push(part(cyl(.073, .073, .017), 0xc8281e, { p: [0, y, 0] }));
   if (L.warm) for (let i = 0; i < 5; i++) shin.push(part(tor(.066, .022), i % 2 ? 0xffe14a : L.warm, { p: [0, -.17 - i * .04, 0], r: [1.57, 0, 0] }));
   const sl = L.tank || L.leo ? sk : L.top, arm = [part(ball(.075), sl, {}), part(cap(.05, .2), L.tank || L.leo ? sk : L.sleeves ? sl : sk, { p: [0, -.13, 0] })]; if (!L.tank && !L.leo) arm.push(part(cyl(.07, .078, .17), sl, { p: [0, -.07, 0] }));
   const fore = [part(cap(.043, .2), L.sleeves ? sl : sk, { p: [0, -.12, 0] }), part(ball(.05), sk, { p: [0, -.27, 0], s: [.8, 1.15, 1] }), part(cap(.014, .04), sk, { p: [.03, -.255, .035], r: [.5, 0, 0] })]; if (L.warm) fore.push(part(cyl(.05, .05, .05), 0xffe14a, { p: [0, -.2, 0] }));
   if (L.suit) fore.push(part(cyl(.046, .046, .03), 0xffffff, { p: [0, -.225, 0] }));
   Object.assign(D, { torso: merge(t), head: merge(h), jaw, hip: merge(hip), leg: merge(leg), shin: merge(shin), arm: merge(arm), fore: merge(fore), stump: merge([part(ball(.07), 0x8a0a10, {}), part(cyl(.02, .02, .07), 0xf2e8d8, { p: [0, -.05, 0] })]), tape: merge([part(cyl(.088, .084, .09), 0xb9bec6, { p: [0, -.05, 0] }), part(cyl(.066, .064, .05), 0xa4aab2, { p: [0, -.17, 0] })]), wrap: merge([part(tor(.15, .032), 0xf8f4ea, { p: [0, .25, 0], r: [1.45, 0, .1], s: [1.04, 1.1, 1.5] }), part(ball(.03), 0xc01018, { p: [.07, .27, .135], s: [1.2, 1, .5] })]) });
   if (L.board) D.board = merge([part(box(.2, .28, .015), 0x8a5a30, {}), part(box(.17, .23, .01), 0xfbf8ec, { p: [0, -.01, .012] }), part(box(.06, .025, .02), 0xc0c6cc, { p: [0, .13, .014] })]);
   cache.set(w, D); return D;
}

export const DART = [0xff3b2a, 0x2f7bff, 0xffd21f, 0x38d66b];
const dartCache = [];
// The real thing: a steel spike, a fat plastic body, three fins. Points down -Y from its middle.
export function dartGeo(c) {
   return dartCache[c] ||= (() => { const k = DART[c], l = [part(cyl(.011, .002, .12, 8), 0xe6ebf0, { p: [0, -.24, 0] }), part(cyl(.027, .016, .07, 12), 0xaab2bc, { p: [0, -.155, 0] }), part(cyl(.02, .027, .1, 12), 0x9aa2ac, { p: [0, -.075, 0] }), part(cyl(.011, .014, .24, 8), k, { p: [0, .08, 0] }), part(tor(.085, .009), k, { p: [0, .215, 0], r: [1.57, 0, 0] })]; for (let i = 0; i < 3; i++) { const s = new T.Shape(); s.moveTo(.008, 0); s.lineTo(.085, .09); s.lineTo(.085, .17); s.lineTo(.008, .13); l.push(part(new T.ExtrudeGeometry(s, { depth: .007, bevelEnabled: false }), k, { p: [0, .06, 0], r: [0, i * 2.094, 0] })); } return merge(l); })();
}

export function makePerson(w, mat) {
   const D = geos(w), group = new T.Group(), fall = new T.Group(), body = new T.Group(), J = {}; group.add(fall); fall.add(body);
   const mesh = (g, to, x = 0, y = 0, z = 0) => { const j = new T.Group(); j.position.set(x, y, z); const m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; j.add(m); j.m = m; to.add(j); return j; };
   J.hip = mesh(D.hip, body, 0, .93); J.torso = mesh(D.torso, J.hip, 0, .02); J.head = mesh(D.head, J.torso, 0, .56); J.jaw = mesh(D.jaw, J.head, 0, .07, .138);
   const sw = LOOKS[w].lady ? .2 : .225; for (const [s, x] of [['L', 1], ['R', -1]]) { J['arm' + s] = mesh(D.arm, J.torso, x * sw * (LOOKS[w].pads ? 1.1 : 1), .43); J['fore' + s] = mesh(D.fore, J['arm' + s], 0, -.27); J['leg' + s] = mesh(D.leg, J.hip, x * .09, -.03); J['shin' + s] = mesh(D.shin, J['leg' + s], 0, -.42); }
   J.stump = mesh(D.stump, J.torso, sw, .42); J.tape = mesh(D.tape, J.armL); J.wrap = mesh(D.wrap, J.head); J.stump.visible = J.tape.visible = J.wrap.visible = false;
   if (D.board) { J.board = mesh(D.board, J.foreL, 0, -.28, .06); J.board.rotation.set(-1.2, 0, 0); }
   J.hand = new T.Group(); J.hand.position.set(0, -.29, .03); J.foreR.add(J.hand);
   return { group, fall, body, J, w, cur: {}, stuck: [], armGeo: merge([D.arm.clone(), D.fore.clone().translate(0, -.27, 0)]), walk: 0, lx: 0, lz: 0 };
}

// a: the person in the game state. power: how far the arm is drawn back (-1 when not aiming).
const P = {};
export function pose(m, a, t, dt, { power = -1, mat = null } = {}) {
   const J = m.J, s = a.seed || 0, k = Math.min(1, dt * 14), put = (n, x = 0, y = 0, z = 0) => { P[n] = [x, y, z]; };
   const sp = Math.hypot(a.x - m.lx, a.z - m.lz) / Math.max(dt, .004); m.lx = a.x; m.lz = a.z; if (sp < 9) m.walk += Math.min(sp, 4) * dt * 3.4;
   const br = Math.sin(t * 1.7 + s); let hy = .93, tip = 0, fx = 0, fy = 0, jaw = .25, fz = 0, yaw = a.f;
   put('hip'); put('torso', .02 + br * .012); put('head', -.02 + br * .01, Math.sin(t * .6 + s * 3) * .25); put('armL', .05, 0, .13); put('armR', .05, 0, -.13); put('foreL', -.25); put('foreR', -.25); put('legL', 0, 0, .04); put('legR', 0, 0, -.04); put('shinL', .03); put('shinR', .03);
   const at = a.at;
   if (a.an === 'walk' || a.an === 'run') { const r = a.an === 'run' ? 1 : .6, w = m.walk * (r > .9 ? .95 : 1.5), c = Math.sin(w), d = Math.cos(w); put('legL', -c * .75 * r); put('legR', c * .75 * r); put('shinL', Math.max(0, d) * 1.2 * r); put('shinR', Math.max(0, -d) * 1.2 * r); put('armL', c * .8 * r, 0, .15); put('armR', -c * .8 * r, 0, -.15); put('foreL', -.5 - r * .6); put('foreR', -.5 - r * .6); put('torso', .08 * r * 2, c * .12); hy += Math.abs(d) * .04 * r - .02; if (a.k === 'n' && a.an === 'run') { put('armL', -2.9 + c * .3, 0, .4); put('armR', -2.9 - c * .3, 0, -.4); put('foreL', -.3); put('foreR', -.3); jaw = 1.5; } }
   else if (a.an === 'dance') { const b = t * 7.2, c = Math.sin(b), q = Math.sin(b / 2); put('legL', q > 0 ? -1.1 * q : 0, 0, .12); put('legR', q < 0 ? 1.1 * q : 0, 0, -.12); put('shinL', q > 0 ? 1.3 * q : 0); put('shinR', q < 0 ? -1.3 * q : 0); put('armL', -1.5 - c * 1.3, 0, .35); put('armR', -1.5 + c * 1.3, 0, -.35); put('torso', 0, q * .25, q * .12); hy += Math.abs(c) * .05; jaw = .9; }
   else if (a.an === 'taunt') { const c = Math.sin(at * 16); put('armL', -2.5, 0, .75 + c * .2); put('armR', -2.5, 0, -.75 + c * .2); put('foreL', -.7); put('foreR', -.7); put('torso', -.18, c * .15); put('head', -.2, 0, c * .15); put('legL', 0, 0, .2); put('legR', 0, 0, -.2); jaw = 1.3; }
   else if (a.an === 'dive') { const u = Math.min(1, at / .22), up = at > .7 ? (at - .7) / .25 : 0; fx = 1.5 * u * (1 - up); fy = Math.sin(Math.min(1, at / .42) * Math.PI) * .35 - .06 * u * (1 - up); put('armL', -2.9 * u, 0, .2); put('armR', -2.9 * u, 0, -.2); put('foreL', -.1); put('foreR', -.1); put('head', -.6 * u); put('legL', .1, 0, .1); put('legR', -.1, 0, -.1); jaw = 1.4; }
   else if (a.an === 'throw') { const u = Math.min(1, at / .16), d = at > .5 ? 1 - (at - .5) / .3 : 1; put('armR', .9 - 3.3 * u * d, 0, -.1); put('foreR', -.15); put('torso', .1 - .1 * u, -.3 * u * d); put('legL', -.35 * d); put('shinL', .2); put('legR', .3 * d); }
   else if (a.an === 'down') {
      // over he goes: the blow, a bounce, some twitching, and then either a thumbs up or the long way back to his feet
      const face = Math.cos(yaw), back = face >= 0 ? -1 : 1, side = Math.abs(face) < .6 ? Math.sign(Math.sin(yaw)) : 0, u = Math.min(1, at / .5), e = u * u * (1 + .12 * Math.sin(Math.max(0, at - .5) * 18) * Math.exp(-Math.max(0, at - .5) * 6)), tw = Math.exp(-at * .9) * Math.sin(at * 34 + s) * .35;
      const up = a.k === 'p' ? Math.max(0, Math.min(1, (at - 2.3) / .7)) : 0; tip = 1.5 * e * (1 - up); fy = -.02 * e + Math.sin(Math.min(1, at / .5) * 3.14) * .18 + .1 * e * (1 - up); hy = .93 - .05 * up * (1 - up) * 4;
      put('armL', -1.5 * u + tw, 0, 1.25 + tw); put('armR', -1.2 * u - tw, 0, -1.3 + tw); put('foreL', -.5 + tw); put('foreR', -.6 - tw); put('legL', -.35 * u + tw, 0, .3); put('legR', .1 - tw, 0, -.25); put('shinL', .7 * u); put('shinR', .25); put('head', .35 * back + tw * .5, tw); jaw = at < 2 ? 1.9 : .5;
      if (a.k === 'n' && at > 2.1) { if (side) { put(side > 0 ? 'armR' : 'armL', 0, 0, -1.57 * side); put(side > 0 ? 'foreR' : 'foreL', 0); } else put('armR', back < 0 ? -1.62 : -4.6, 0, -.1); if (!side) put('foreR', 0); }
   }
   if (power >= 0) { put('armR', .25 + power * 1.25 + Math.sin(t * 5) * .03, 0, -.12); put('foreR', -.1); put('torso', .1 + power * .1, .25 * power); put('legL', -.3); put('legR', .25); put('shinL', .25); hy -= .03; put('head', .05); }
   for (const n in P) { const c = m.cur[n] ||= [0, 0, 0], f = a.an === 'throw' || a.an === 'down' ? Math.min(1, k * 2) : k; for (let i = 0; i < 3; i++) c[i] += (P[n][i] - c[i]) * f; J[n].rotation.set(c[0], c[1], c[2]); }
   J.hip.position.y += (hy - J.hip.position.y) * k; J.jaw.scale.set(1, .5 + jaw, 1);
   let dy = yaw - (m.yaw ?? yaw); dy = Math.atan2(Math.sin(dy), Math.cos(dy)); m.yaw = (m.yaw ?? yaw) + dy * Math.min(1, dt * 10); m.body.rotation.y = 0; m.group.rotation.y = m.yaw; if (tip) m.fall.quaternion.setFromAxisAngle(A.set(Math.cos(m.yaw), 0, Math.sin(m.yaw)), -tip); else m.fall.rotation.set(fx, 0, 0); m.fall.position.y = fy; m.group.position.set(a.x, 0, a.z);
   J.armL.m.visible = J.foreL.m.visible = !a.lost; if (J.board) J.board.visible = !a.lost && a.an !== 'down'; J.stump.visible = !!a.lost; J.tape.visible = !!a.tape && !a.lost; J.wrap.visible = a.k === 'p' && a.ouch > 0 && a.an !== 'down';
   // darts stay where they went in, for the rest of the match
   while (m.stuck.length > a.stuck.length) { const d = m.stuck.pop(); d.parent.remove(d); }
   a.stuck.forEach((q, i) => { let d = m.stuck[i]; if (d && d.q === q.id + q.p + a.id) return; if (d) d.parent.remove(d); d = new T.Mesh(dartGeo(q.c), mat || J.hip.m.material); d.castShadow = true; d.q = q.id + q.p + a.id; const at = q.at || [0, 1.3, .2], dir = B.set(...(q.v || [0, -1, -1])).normalize(), [J0, y0, lo, hi, r] = { head: [J.head, 1.51, .1, .34, .11], leg: [J[at[0] > 0 ? 'legL' : 'legR'], .9, -.5, -.1, .05], arm: [J[at[0] > 0 ? 'armL' : 'armR'], 1.38, -.2, -.02, .03] }[q.p] || [J.torso, .95, .06, .44, .11], h = Math.hypot(at[0], at[2]) || 1, limb = q.p === 'leg' || q.p === 'arm';
      d.position.set(at[0] / h * r, Math.max(lo, Math.min(hi, at[1] - y0)), at[2] / h * r); if (limb) d.position.x *= .3; d.scale.setScalar(1.25); d.position.addScaledVector(dir, -.31); d.quaternion.setFromUnitVectors(DOWN, dir); J0.add(d); m.stuck[i] = d; });
}

export function makeDog(mat) {
   const f = 0xc98a4a, w = 0xfbf3e4, d = 0x6a3e1e, g = new T.Group(), body = new T.Mesh(merge([part(cap(.13, .34), f, { p: [0, .38, 0], r: [1.57, 0, 0] }), part(ball(.11), w, { p: [0, .35, .17], s: [1, 1, .9] }), part(tor(.1, .018), 0xe8302a, { p: [0, .47, .26], r: [.7, 0, 0] })]), mat), head = new T.Group(), hm = new T.Mesh(merge([part(ball(.12), f, { s: [1, .95, 1] }), part(ball(.065), w, { p: [0, -.035, .11], s: [.95, .8, 1.3] }), part(ball(.025, 10), 0x15100e, { p: [0, -.01, .19] }), ...[-1, 1].flatMap(x => [part(ball(.055), d, { p: [x * .11, .02, -.01], s: [.5, 1.5, 1] }), part(ball(.02, 10), 0x15100e, { p: [x * .05, .035, .105] })]), part(ball(.028), 0xff7a8a, { p: [.01, -.1, .14], s: [.8, 1.4, .4] })]), mat), legs = [], tail = new T.Mesh(part(cap(.025, .18), f, { p: [0, .1, 0] }), mat);
   head.position.set(0, .56, .32); head.add(hm); tail.position.set(0, .46, -.28); g.add(body, head, tail); const lg = part(cap(.035, .2), f, { p: [0, -.13, 0] }); for (const [x, z] of [[-.08, .2], [.08, .2], [-.08, -.2], [.08, -.2]]) { const l = new T.Mesh(lg, mat); l.position.set(x, .3, z); legs.push(l); g.add(l); }
   g.traverse(o => o.castShadow = true); const mouth = new T.Group(); mouth.position.set(0, -.08, .17); mouth.rotation.z = 1.57; head.add(mouth);
   return { group: g, head, legs, tail, mouth, dart: null, walk: 0, lx: 0, lz: 0 };
}
export function poseDog(m, a, t, dt, mat) {
   const sp = Math.hypot(a.x - m.lx, a.z - m.lz) / Math.max(dt, .004); m.lx = a.x; m.lz = a.z; if (sp < 9) m.walk += sp * dt * 6; const r = Math.min(1, sp / 2); m.legs.forEach((l, i) => l.rotation.x = Math.sin(m.walk + (i % 3 ? 3.14 : 0)) * .8 * r);
   m.tail.rotation.set(-.7, 0, Math.sin(t * 16) * .6); m.head.rotation.set(Math.sin(t * 2) * .06, Math.sin(t * .9) * .3 * (1 - r), 0); m.group.position.set(a.x, a.an === 'catch' ? Math.sin(Math.min(1, a.at / .45) * 3.14) * .6 : Math.abs(Math.sin(m.walk)) * .05 * r, a.z);
   let dy = a.f - m.group.rotation.y; m.group.rotation.y += Math.atan2(Math.sin(dy), Math.cos(dy)) * Math.min(1, dt * 8);
   if (!!a.has !== !!m.dart) { if (m.dart) { m.mouth.remove(m.dart); m.dart = null; } else { m.dart = new T.Mesh(dartGeo(a.has - 1), mat); m.mouth.add(m.dart); } }
}
