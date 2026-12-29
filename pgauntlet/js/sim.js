// pGAUNTLET: the game rules. No drawing, no DOM, no network, so it also runs in Node.
// Distances are world units. One map cell is CELL units. Angles are radians, 0 = +x, on the x/y ground plane.

export const CELL = 2;
export const HEROES = [
   { name: 'Warrior', role: 'Tank, sword fighter', blurb: 'Slow and tough. Swings a huge greatsword.', special: 'Cleave', color: '#ff4a3a', hp: 150, speed: 7.2, rate: .46, dmg: 34 },
   { name: 'Elf', role: 'Scout, bow hunter', blurb: 'Fastest feet. Looses paired arrows.', special: 'Volley', color: '#3dcc5a', hp: 90, speed: 9.4, rate: .2, dmg: 11 },
   { name: 'Valkyrie', role: 'Guard, shield bearer', blurb: 'Holy discs pass through crowds. Heals.', special: 'Rally', color: '#4aa8ff', hp: 100, speed: 7.8, rate: .5, dmg: 21 },
   { name: 'Wizard', role: 'Caster, staff mage', blurb: 'Fire and lightning that hunt. Can freeze the hall.', special: 'Freeze', color: '#ffd24a', hp: 95, speed: 8.2, rate: .32, dmg: 17 },
];
export const FOES = [
   { name: 'Ghost', hp: 22, speed: 3.5, r: .6, dmg: 8, score: 10 },
   { name: 'Grunt', hp: 10, speed: 6.2, r: .45, dmg: 5, score: 15 },
   { name: 'Demon', hp: 40, speed: 2.7, r: .6, dmg: 8, score: 30 },
   { name: 'Golem', hp: 130, speed: 2.1, r: .95, dmg: 20, score: 60 },
   { name: 'Death', hp: 2200, speed: 7, r: 2.3, dmg: 24, score: 2000 },
];
export const WINGS = ['The Stone Keep', 'The Torch Halls', 'The Castle Crypt', 'The High Sanctum'];
export const RELICS = ['Volley', 'Speed', 'Shield'];
export const LOOT = { OIL: 0, SHARD: 1, ECHO: 2, HASTE: 3, WARD: 4 };
export const isBossFloor = f => f % 4 === 0;
export const wingOf = f => Math.floor((f - 1) / 4) % 4;
// The lord of each wing. Which one it is follows from the floor, so it never has to be sent to other players.
export const BOSSES = [
   { name: 'The Gatekeeper', line: 'The keep itself stands up.', falls: 'The Gatekeeper crumbles' },
   { name: 'The Burning King', line: 'He never left his pyre.', falls: 'The King is ash' },
   { name: 'Death', line: 'The P is silent. Death is not.', falls: 'Death falls' },
   { name: 'The Fallen Seraph', line: 'Judgement comes on six wings.', falls: 'The Seraph falls' },
];
export const levelOf = xp => 1 + Math.floor(Math.sqrt(xp / 260));
const MAX_FOES = 160, HERO_R = .6;

export function rngFrom(seed) {
   let a = seed >>> 0;
   return () => {
      a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
   };
}
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mid = c => (c + .5) * CELL;
export const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

// ---------- map ----------
// tiles: 0 rock, 1 floor, 2 pillar
export function makeMap(seed, floor) {
   const R = rngFrom(seed * 31 + floor * 7919), boss = isBossFloor(floor);
   const G = boss ? 0 : floor < 3 ? 3 : 4, n = boss ? 34 : G * 12 + 4, t = new Uint8Array(n * n);
   const put = (x, y, v) => { if (x > 0 && y > 0 && x < n - 1 && y < n - 1) t[y * n + x] = v; };
   const int = (a, b) => a + Math.floor(R() * (b - a + 1));
   const map = { n, t, floor, seed, boss, rooms: [], braziers: [], cracks: [], loot: [] };

   if (boss) {
      const c = n / 2 - .5;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (((x - c) / 13.5) ** 2 + ((y - c) / 11.5) ** 2 < 1) put(x, y, 1);
      for (let i = 0; i < 8; i++) {
         const a = i / 8 * Math.PI * 2 + Math.PI / 8;
         put(Math.round(c + Math.cos(a) * 8), Math.round(c + Math.sin(a) * 6.5), 2);
      }
      map.start = { x: n / 2 * CELL, y: (n / 2 + 8.5) * CELL };
      map.exit = { x: n / 2 * CELL, y: n / 2 * CELL };
      for (const s of [-1, 1]) for (const k of [-1, 1]) map.loot.push([k > 0 ? LOOT.OIL : LOOT.SHARD, (n / 2 + s * 10) * CELL, (n / 2 + k * 3) * CELL]);
      return map;
   }

   for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) {
      const w = int(6, 10) | 1, h = int(6, 9) | 1, cx = gx * 12 + 8 + int(-1, 1), cy = gy * 12 + 8 + int(-1, 1);
      const round = R() < .3, hw = w >> 1, hh = h >> 1;
      for (let y = -hh; y <= hh; y++) for (let x = -hw; x <= hw; x++)
         if (!round || (x / (hw + .4)) ** 2 + (y / (hh + .4)) ** 2 <= 1.05) put(cx + x, cy + y, 1);
      map.rooms.push({ cx, cy, hw, hh, round, links: [] });
   }
   const rooms = map.rooms, seen = new Set(), done = new Set();
   const link = (a, b) => {
      const key = Math.min(a, b) + '-' + Math.max(a, b);
      if (done.has(key)) return;
      done.add(key); rooms[a].links.push(b); rooms[b].links.push(a);
      const A = rooms[a], B = rooms[b], half = R() < .3 ? 1 : 0;
      const dig = (x, y) => { for (let j = -half; j <= 1; j++) for (let i = -half; i <= 1; i++) put(x + i, y + j, 1); };
      let x = A.cx, y = A.cy, sx = Math.sign(B.cx - x), sy = Math.sign(B.cy - y);
      const xFirst = Math.abs(B.cx - x) > Math.abs(B.cy - y);
      const bend = xFirst ? Math.round((A.cx + B.cx) / 2) : Math.round((A.cy + B.cy) / 2);
      if (xFirst) { while (x !== bend) dig(x += sx, y); while (y !== B.cy) dig(x, y += sy); while (x !== B.cx) dig(x += sx, y); }
      else { while (y !== bend) dig(x, y += sy); while (x !== B.cx) dig(x += sx, y); while (y !== B.cy) dig(x, y += sy); }
   };
   const near = i => {
      const gx = i % G, gy = i / G | 0, o = [];
      if (gx) o.push(i - 1); if (gx < G - 1) o.push(i + 1); if (gy) o.push(i - G); if (gy < G - 1) o.push(i + G);
      return o;
   };
   const walk = i => { seen.add(i); const o = near(i).sort(() => R() - .5); for (const j of o) if (!seen.has(j)) { link(i, j); walk(j); } };
   walk(int(0, G * G - 1));
   for (let i = 0; i < G * G; i++) for (const j of near(i)) if (j > i && R() < .3) link(i, j);

   for (const r of rooms) if (!r.round && r.hw >= 3 && r.hh >= 3) {
      const ox = r.hw >= 4 && R() < .5 ? 3 : 2;
      for (const s of [-1, 1]) for (const k of [-1, 1]) if (t[(r.cy + k * 2) * n + r.cx + s * ox]) put(r.cx + s * ox, r.cy + k * 2, 2);
   }

   const start = [0, G - 1, G * (G - 1), G * G - 1][int(0, 3)];
   const hops = i => { const d = Array(G * G).fill(-1), q = [i]; d[i] = 0; for (const c of q) for (const j of rooms[c].links) if (d[j] < 0) { d[j] = d[c] + 1; q.push(j); } return d; };
   const dist = hops(start), order = rooms.map((_, i) => i).filter(i => i !== start).sort((a, b) => dist[b] - dist[a]);
   const exit = order.shift();
   const at = i => ({ x: mid(rooms[i].cx), y: mid(rooms[i].cy) });
   map.start = at(start); map.exit = at(exit);
   // Spread the braziers: take turns from the far, middle and near rooms.
   const want = floor < 3 ? 3 : 4, step = order.length / want, bz = [];
   for (let i = 0; i < want; i++) bz.push(order[Math.floor(i * step)]);
   map.braziers = bz.map(at);

   const spot = r => {
      for (let k = 0; k < 40; k++) {
         const x = r.cx + int(-r.hw, r.hw), y = r.cy + int(-r.hh, r.hh);
         if (t[y * n + x] === 1 && Math.max(Math.abs(x - r.cx), Math.abs(y - r.cy)) >= 2) return { x: mid(x), y: mid(y) };
      }
      return { x: mid(r.cx + 1), y: mid(r.cy + 1) };
   };
   rooms.forEach((r, i) => {
      if (i !== start) {
         const c = 1 + (R() < Math.min(.9, .45 + floor * .07) ? 1 : 0) + (R() < floor * .06 ? 1 : 0);
         for (let k = 0; k < c; k++) { const p = spot(r); if (!map.cracks.some(q => Math.hypot(q.x - p.x, q.y - p.y) < 3)) map.cracks.push({ ...p, type: pickFoe(R, floor) }); }
      }
      if (R() < .55) { const p = spot(r); map.loot.push([LOOT.OIL, p.x, p.y]); }
      if (R() < .6) { const p = spot(r); map.loot.push([LOOT.SHARD, p.x, p.y]); }
      if (i !== start && R() < .28) { const p = spot(r); map.loot.push([LOOT.ECHO + int(0, 2), p.x, p.y]); }
   });
   return map;
}
function pickFoe(R, floor) {
   const w = [10, floor > 1 ? 6 : 2, floor > 1 ? 3 + floor * .4 : 0, floor > 2 ? 1 + floor * .3 : 0];
   let k = R() * w.reduce((a, b) => a + b);
   for (let i = 0; i < 4; i++) if ((k -= w[i]) < 0) return i;
   return 0;
}
export const solid = (m, x, y) => {
   const i = Math.floor(x / CELL), j = Math.floor(y / CELL);
   return i < 0 || j < 0 || i >= m.n || j >= m.n || m.t[j * m.n + i] !== 1;
};
const hits = (m, x, y, r) => solid(m, x - r, y - r) || solid(m, x + r, y - r) || solid(m, x - r, y + r) || solid(m, x + r, y + r);
export function slide(m, e, dx, dy, r) {
   const k = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / .5) || 1;
   let free = true;
   for (let i = 0; i < k; i++) {
      if (!hits(m, e.x + dx / k, e.y, r)) e.x += dx / k; else free = false;
      if (!hits(m, e.x, e.y + dy / k, r)) e.y += dy / k; else free = false;
   }
   return free;
}
export function sees(m, ax, ay, bx, by) {
   const d = Math.hypot(bx - ax, by - ay), k = Math.ceil(d / .7);
   for (let i = 1; i < k; i++) if (solid(m, ax + (bx - ax) * i / k, ay + (by - ay) * i / k)) return false;
   return true;
}

// ---------- state ----------
export function newGame(seed) {
   const S = { seed, floor: 0, heroes: [null, null, null, null], xp: 0, embers: 2, score: 0, nextId: 1, ev: [], time: 0 };
   setFloor(S, 1);
   return S;
}
export function setFloor(S, floor) {
   S.floor = floor; S.map = makeMap(S.seed, floor);
   S.foes = []; S.shots = []; S.zones = []; S.phase = 'play'; S.phaseT = 0; S.freeze = 0; S.exitT = 0; S.flow = null; S.flowT = 0; S.stVer = (S.stVer || 0) + 1;
   const m = S.map, hard = 1 + floor * .13;
   S.cracks = m.cracks.map((c, i) => ({ id: i, x: c.x, y: c.y, type: c.type, hp: 90 * hard, max: 90 * hard, t: 1 + i % 4 * .7 }));
   S.loot = m.loot.map(([k, x, y]) => ({ id: S.nextId++, k, x, y }));
   S.braziers = m.braziers.map(b => ({ x: b.x, y: b.y, p: 0, lit: false }));
   S.exit = { x: m.exit.x, y: m.exit.y, open: false };
   for (const h of S.heroes) if (h) {
      placeHero(S, h);
      if (h.down) { h.down = false; h.hp = h.max * .5; }
      h.hp = Math.min(h.max, h.hp + h.max * .3);
   }
   if (m.boss) spawnFoe(S, 4, m.exit.x, m.exit.y - 8);
   // Each crack starts with a sleeping pack around it.
   else for (const c of S.cracks) pack(S, c.x, c.y, c.type, [6, 6, 3, 1][c.type] + Math.min(4, floor >> 1), 3.4);
   S.ev.push(['n', 0, 0, floor]);
}
function placeHero(S, h) {
   const a = h.slot * Math.PI / 2 + Math.PI / 4, m = S.map.start;
   h.x = m.x + Math.cos(a) * 1.6; h.y = m.y + Math.sin(a) * 1.6; h.inv = 2; h.tx = h.ty = undefined;
}
export function addHero(S, slot, name) {
   const d = HEROES[slot], lvl = levelOf(S.xp), max = d.hp + (lvl - 1) * 7;
   const h = { slot, name, x: 0, y: 0, a: -Math.PI / 2, hp: max, max, charge: 30, down: false, rev: 0, kills: 0, score: 0, cd: 0, inv: 2, dashT: 0, dashCD: 0, dx: 0, dy: 0, relic: -1, relicT: 0, fire: false, mx: 0, my: 0, vx: 0, vy: 0, specSeq: 0 };
   placeHero(S, h);
   const pal = S.heroes.find(o => o && !o.down);
   if (pal) { h.x = pal.x; h.y = pal.y; }
   S.heroes[slot] = h; S.stVer++;
   S.ev.push(['j', h.x, h.y, slot]);
   return h;
}
export function dropHero(S, slot) {
   const h = S.heroes[slot]; if (!h) return;
   S.ev.push(['q', h.x, h.y, slot]);
   S.heroes[slot] = null; S.stVer++;
}

// Shared by the host and by each player's own browser, so your own hero never lags.
export function moveHero(S, h, inp, dt) {
   h.dashCD = Math.max(0, h.dashCD - dt);
   if (h.down) { h.vx = h.vy = 0; h.dashT = 0; return; }
   let { mx, my } = inp; const l = Math.hypot(mx, my);
   if (l > 1) { mx /= l; my /= l; }
   if (inp.dash && !h.dashCD && !h.dashT) {
      h.dashT = .18; h.dashCD = 1.1;
      const a = l > .1 ? Math.atan2(my, mx) : h.a; h.dx = Math.cos(a); h.dy = Math.sin(a);
   }
   let sp = HEROES[h.slot].speed * (h.relic === 1 ? 1.3 : 1);
   if (h.dashT > 0) { h.dashT = Math.max(0, h.dashT - dt); mx = h.dx; my = h.dy; sp = 27; }
   const k = h.dashT > 0 ? 1 : 1 - Math.exp(-dt * 16);
   h.vx += (mx * sp - h.vx) * k; h.vy += (my * sp - h.vy) * k;
   slide(S.map, h, h.vx * dt, h.vy * dt, HERO_R);
}

export function spawnFoe(S, type, x, y) {
   if (S.foes.length >= MAX_FOES) return null;
   const d = FOES[type], n = S.heroes.filter(Boolean).length || 1;
   const hp = d.hp * (1 + (S.floor - 1) * .12) * (type === 4 ? .2 + n * .54 : .85 + n * .15);
   const f = { id: S.nextId++, type, x, y, a: 0, hp, max: hp, cd: 1 + Math.random(), hit: 0, kx: 0, ky: 0, mode: 0, mt: 2, stun: 0, w: Math.random() * 7 };
   S.foes.push(f); return f;
}
function pack(S, x, y, type, n, spread) {
   for (let i = 0; i < n; i++) {
      const a = i * 2.4, d = spread * Math.sqrt((i + 1) / n), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
      if (!hits(S.map, px, py, .8) && sees(S.map, x, y, px, py) && Math.hypot(px - S.map.start.x, py - S.map.start.y) > 9) spawnFoe(S, type, px, py);
   }
}
const power = S => 1 + (levelOf(S.xp) - 1) * .09;
function shoot(S, o) { if (S.shots.length < 220) S.shots.push({ id: S.nextId++, life: 1.4, r: .35, pierce: 0, slot: -1, hits: null, ...o }); }

// (kx, ky) only gives the direction of a blow. How far it throws them is damage over weight, the same for every weapon.
const WEIGHT = [.8, .9, 1.3, 3.5, Infinity];
export function hurtFoe(S, f, dmg, slot, kx = 0, ky = 0) {
   if (f.hp <= 0 || gone(S, f)) return;
   f.hp -= dmg; f.hit = .12;
   const l = Math.hypot(kx, ky), v = l ? Math.min(40, dmg * .7) / WEIGHT[f.type] : 0;
   if (f.type < 3) { f.stun = Math.max(f.stun, .1 + v / 80); f.cd = Math.max(f.cd, .25); } // a hit breaks its stride and its swing
   if (v) { f.kx += kx / l * v; f.ky += ky / l * v; }
   const from = Math.round(Math.atan2(ky, kx) * 100) / 100, force = Math.round(v);
   S.ev.push(['h', f.x, f.y, Math.round(dmg), slot, from, force]);
   if (f.hp > 0) return;
   const h = S.heroes[slot], sc = FOES[f.type].score;
   S.score += sc; S.xp += sc;
   if (h) { h.kills++; h.score += sc; h.charge = Math.min(100, h.charge + 1.8 + f.type); }
   S.ev.push(['k', f.x, f.y, f.type, from, force]);
   if (f.type === 4) {
      for (const o of S.foes) if (o !== f && o.hp > 0) { o.hp = 0; S.ev.push(['k', o.x, o.y, o.type]); }
      S.shots = S.shots.filter(s => s.slot >= 0); S.zones = [];
      S.embers++; openExit(S);
      for (let i = 0; i < 4; i++) dropLoot(S, i % 2 ? LOOT.OIL : LOOT.ECHO + i / 2, f.x + Math.cos(i * 1.57) * 2.5, f.y + Math.sin(i * 1.57) * 2.5);
   } else if (Math.random() < .035 + f.type * .02) dropLoot(S, Math.random() < .45 ? LOOT.OIL : LOOT.SHARD, f.x, f.y);
}
function dropLoot(S, k, x, y) { if (!solid(S.map, x, y)) { S.loot.push({ id: S.nextId++, k, x, y }); S.stVer++; } }
function hurtCrack(S, c, dmg, slot) {
   if (c.hp <= 0) return;
   c.hp -= dmg; c.hit = .1; S.ev.push(['h', c.x, c.y, Math.round(dmg), slot]);
   if (c.hp > 0) return;
   S.score += 100; S.xp += 60; if (S.heroes[slot]) { S.heroes[slot].score += 100; S.heroes[slot].charge = Math.min(100, S.heroes[slot].charge + 8); }
   S.stVer++; S.ev.push(['c', c.x, c.y]);
   if (Math.random() < .3) dropLoot(S, LOOT.SHARD, c.x, c.y);
}
function hurtHero(S, h, dmg) {
   if (h.down || h.inv > 0 || h.dashT > 0 || S.phase !== 'play') return;
   if (h.relic === 2) dmg *= .35;
   h.hp -= dmg * (1 + (S.floor - 1) * .06); h.inv = .32;
   S.ev.push(['u', h.x, h.y, h.slot]);
   if (h.hp <= 0) { h.hp = 0; h.down = true; h.rev = 0; h.fire = false; S.ev.push(['d', h.x, h.y, h.slot]); }
}
function blast(S, x, y, r, dmg, slot, push) {
   for (const f of S.foes) { const d = Math.hypot(f.x - x, f.y - y); if (d < r + FOES[f.type].r) hurtFoe(S, f, dmg, slot, (f.x - x) / (d || 1) * push, (f.y - y) / (d || 1) * push); }
   for (const c of S.cracks) if (c.hp > 0 && Math.hypot(c.x - x, c.y - y) < r + 1) hurtCrack(S, c, dmg, slot);
}
function openExit(S) { if (!S.exit.open) { S.exit.open = true; S.stVer++; S.ev.push(['o', S.exit.x, S.exit.y]); } }

// The sword lands a moment after the swing starts. The overhead blow drives them back, the backhand sweeps them aside.
function chop(S, h) {
   const dmg = HEROES[0].dmg * power(S), echo = h.relic === 0, out = h.side > 0 ? 10 : 5, across = h.side > 0 ? 6 : -12;
   const reach = echo ? 5.6 : 4.1;
   const inArc = (o, r) => { const ox = o.x - h.x, oy = o.y - h.y, q = Math.hypot(ox, oy); return q < reach + r && (q < 1.4 || Math.abs(angDiff(Math.atan2(oy, ox), h.a)) < 1.05) && sees(S.map, h.x, h.y, o.x, o.y); };
   for (const f of S.foes) if (inArc(f, FOES[f.type].r)) { const q = Math.atan2(f.y - h.y, f.x - h.x), c = Math.cos(q), s = Math.sin(q); hurtFoe(S, f, dmg, 0, c * out - s * across, s * out + c * across); }
   for (const k of S.cracks) if (k.hp > 0 && inArc(k, 1)) hurtCrack(S, k, dmg, 0);
   S.shots = S.shots.filter(o => { if (o.slot >= 0 || !inArc(o, .3)) return true; S.ev.push(['p', o.x, o.y]); return false; });
}
function attack(S, h) {
   const d = HEROES[h.slot], c = Math.cos(h.a), s = Math.sin(h.a), dmg = d.dmg * power(S), echo = h.relic === 0;
   h.cd = d.rate * (h.relic === 1 ? .75 : 1);
   if (h.slot === 0) h.side = -(h.side || -1);
   S.ev.push(['f', h.x, h.y, h.slot, h.a, h.side]);
   if (h.slot === 0) { h.strike = .19; return; }
   const x = h.x + c * .9, y = h.y + s * .9;
   if (h.slot === 1) {
      for (const o of echo ? [-.3, -.09, .09, .3] : [-.08, .08]) shoot(S, { k: 1, x: x - s * o * 3, y: y + c * o * 3, vx: Math.cos(h.a + o * .5) * 27, vy: Math.sin(h.a + o * .5) * 27, dmg, slot: 1, life: .75, pierce: 1 });
   } else if (h.slot === 2) {
      for (const o of echo ? [-.35, 0, .35] : [0]) shoot(S, { k: 2, x, y, vx: Math.cos(h.a + o) * 14, vy: Math.sin(h.a + o) * 14, dmg, slot: 2, life: 1, pierce: 99, r: .6 });
   } else {
      // Fireballs, with a lightning ball after every 2 to 5 of them. Same damage, different look and sound.
      const roll = () => 2 + Math.floor(Math.random() * 4); h.casts ??= roll(); const bolt = h.casts === 0; h.casts = bolt ? roll() : h.casts - 1;
      if (bolt) S.ev.push(['x', x, y, 6]);
      for (const o of echo ? [-.5, -.17, .17, .5] : [-.2, .2]) shoot(S, { k: bolt ? 6 : 3, x, y, vx: Math.cos(h.a + o) * 17, vy: Math.sin(h.a + o) * 17, dmg, slot: 3, life: 1.5 });
   }
}
function special(S, h) {
   if (h.down || h.charge < 100 || S.phase !== 'play') return;
   h.charge = 0; h.inv = 1; const p = power(S);
   S.ev.push(['s', h.x, h.y, h.slot]);
   if (h.slot === 0) { blast(S, h.x, h.y, 11, 90 * p, 0, 24); for (const f of S.foes) if (f.type !== 4 && Math.hypot(f.x - h.x, f.y - h.y) < 14) f.stun = 2.5; }
   if (h.slot === 1) for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, v = 16 + i % 3 * 6; shoot(S, { k: 1, x: h.x, y: h.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, dmg: 30 * p, slot: 1, life: 1.1, pierce: 5 }); }
   if (h.slot === 2) {
      blast(S, h.x, h.y, 9, 55 * p, 2, 14);
      for (const o of S.heroes) if (o) { if (o.down) revive(S, o, .6); else o.hp = Math.min(o.max, o.hp + 60); }
   }
   if (h.slot === 3) { S.freeze = 4.5; blast(S, h.x, h.y, 14, 35 * p, 3, 0); S.shots = S.shots.filter(o => o.slot >= 0); }
}
function revive(S, h, part) { h.down = false; h.hp = h.max * part; h.inv = 2; h.rev = 0; S.ev.push(['r', h.x, h.y, h.slot]); }

function buildFlow(S) {
   const { n, t } = S.map, d = S.flow || (S.flow = new Uint16Array(n * n)); d.fill(65535);
   const q = [];
   for (const h of S.heroes) if (h && !h.down) { const i = Math.floor(h.y / CELL) * n + Math.floor(h.x / CELL); if (d[i]) { d[i] = 0; q.push(i); } }
   for (let k = 0; k < q.length; k++) { const i = q[k], v = d[i] + 1; for (const j of [i - 1, i + 1, i - n, i + n]) if (t[j] === 1 && d[j] > v) { d[j] = v; q.push(j); } }
}
// Direction to walk along a distance grid, without cutting wall corners.
function downhill(m, d, x, y) {
   const n = m.n, cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
   let best = d[cy * n + cx], bx = cx, by = cy;
   for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const k = (cy + j) * n + cx + i;
      if (m.t[k] !== 1 || i && j && (m.t[cy * n + cx + i] !== 1 || m.t[(cy + j) * n + cx] !== 1)) continue;
      if (d[k] < best) { best = d[k]; bx = cx + i; by = cy + j; }
   }
   const dx = mid(bx) - x, dy = mid(by) - y, l = Math.hypot(dx, dy) || 1;
   return [dx / l, dy / l];
}

// ---------- one step ----------
// inputs[slot] is set for heroes simulated here. Remote heroes move in their own browser (see net/main).
export function step(S, inputs, dt) {
   S.time += dt; S.phaseT += dt;
   const up = S.heroes.filter(h => h && !h.down), lvl = levelOf(S.xp), m = S.map;
   for (const h of S.heroes) {
      if (!h) continue;
      const max = HEROES[h.slot].hp + (lvl - 1) * 7; if (max > h.max) { h.hp += max - h.max; h.max = max; S.ev.push(['v', h.x, h.y, h.slot, lvl]); }
      const inp = inputs[h.slot];
      if (inp) { h.a = inp.a; h.fire = inp.fire; if (S.phase === 'play') moveHero(S, h, inp, dt); if (inp.spec !== h.specSeq) { h.specSeq = inp.spec; special(S, h); } }
      h.inv = Math.max(0, h.inv - dt); h.cd -= dt;
      if (h.relicT > 0 && (h.relicT -= dt) <= 0) { h.relic = -1; h.relicT = 0; }
      if (h.strike > 0 && (h.strike -= dt) <= 0 && !h.down && S.phase === 'play') chop(S, h);
      if (h.fire && h.cd <= 0 && !h.down && S.phase === 'play') attack(S, h);
      if (h.down && S.phase === 'play') {
         const helpers = up.filter(o => Math.hypot(o.x - h.x, o.y - h.y) < 2.6).length;
         h.rev = clamp(h.rev + (helpers ? helpers * dt / 2.2 : -dt * .4), 0, 1);
         if (h.rev >= 1) revive(S, h, .45);
      }
   }
   if (S.phase === 'down') { if (S.phaseT > 1.6) setFloor(S, S.floor + 1); return; }
   if (S.phase === 'over') { if (S.phaseT > 7) restart(S); return; }
   const team = S.heroes.filter(Boolean);
   if (team.length && !up.length) {
      if ((S.wipeT = (S.wipeT || 0) + dt) > 1.6) {
         S.wipeT = 0;
         if (S.embers > 0) { S.embers--; for (const h of team) revive(S, h, .6); for (const h of team) blast(S, h.x, h.y, 8, 60, h.slot, 22); S.ev.push(['e', team[0].x, team[0].y, S.embers]); }
         else { S.phase = 'over'; S.phaseT = 0; S.ev.push(['g', 0, 0, S.floor, S.score]); }
      }
   } else S.wipeT = 0;
   if ((S.flowT -= dt) <= 0) { S.flowT = .2; buildFlow(S); }
   S.freeze = Math.max(0, S.freeze - dt);
   stepShots(S, dt); stepFoes(S, up, dt); stepZones(S, up, S.freeze > 0 ? dt * .35 : dt); stepCracks(S, up, dt);

   for (const b of S.braziers) if (!b.lit) {
      const k = up.filter(h => Math.hypot(h.x - b.x, h.y - b.y) < 3.4).length;
      b.p = clamp(b.p + (k ? dt * (.3 + k * .12) : -dt * .12), 0, 1);
      if (b.p >= 1) {
         b.lit = true; S.stVer++; S.score += 250; S.xp += 120; S.ev.push(['b', b.x, b.y]);
         blast(S, b.x, b.y, 7, 40, -1, 20);
         // The light wakes something: a ring of foes closes in.
         const wave = 8 + S.floor + up.length * 3;
         for (let i = 0; i < wave; i++) { const a = i / wave * 6.283, x = b.x + Math.cos(a) * 8.5, y = b.y + Math.sin(a) * 8.5; if (!hits(m, x, y, .8)) { const f = spawnFoe(S, i % 3 === 2 ? 1 : 0, x, y); if (f) { f.awake = true; f.stun = .8; S.ev.push(['a', x, y]); } } }
         for (const h of up) if (Math.hypot(h.x - b.x, h.y - b.y) < 8) h.hp = Math.min(h.max, h.hp + 25);
         if (S.braziers.every(o => o.lit)) openExit(S);
      }
   }
   for (let i = S.loot.length - 1; i >= 0; i--) {
      const l = S.loot[i], h = up.find(h => Math.hypot(h.x - l.x, h.y - l.y) < 1.4 && (l.k !== LOOT.OIL || h.hp < h.max));
      if (!h) continue;
      if (l.k === LOOT.OIL) h.hp = Math.min(h.max, h.hp + 45);
      else if (l.k === LOOT.SHARD) h.charge = Math.min(100, h.charge + 35);
      else { h.relic = l.k - 2; h.relicT = 16; }
      S.loot.splice(i, 1); S.stVer++; S.ev.push(['l', l.x, l.y, l.k, h.slot]);
   }
   if (S.exit.open && up.length) {
      const on = up.filter(h => Math.hypot(h.x - S.exit.x, h.y - S.exit.y) < 3).length;
      S.exitT = on ? S.exitT + dt * (on === up.length ? 1 : .12) : Math.max(0, S.exitT - dt);
      if (S.exitT >= 1) { S.phase = 'down'; S.phaseT = 0; S.exitT = 0; S.ev.push(['z', S.exit.x, S.exit.y]); }
   }
}
function restart(S) {
   S.seed = Math.floor(Math.random() * 1e6); S.xp = 0; S.score = 0; S.embers = 2;
   for (const h of S.heroes) if (h) { h.max = HEROES[h.slot].hp; h.hp = h.max; h.down = false; h.charge = 30; h.score = h.kills = 0; h.relic = -1; h.relicT = 0; }
   setFloor(S, 1);
}

function stepShots(S, dt) {
   const m = S.map, keep = [];
   for (const s of S.shots) {
      if ((s.life -= dt) <= 0) continue;
      if (s.k === 3 || s.k === 6) {
         let t = null, bd = 9;
         for (const f of S.foes) { const d = Math.hypot(f.x - s.x, f.y - s.y); if (d < bd && f.hp > 0) { bd = d; t = f; } }
         for (const c of S.cracks) if (c.hp > 0) { const d = Math.hypot(c.x - s.x, c.y - s.y) + 2; if (d < bd) { bd = d; t = c; } }
         if (t) { const a = Math.atan2(s.vy, s.vx), b = a + clamp(angDiff(Math.atan2(t.y - s.y, t.x - s.x), a), -8 * dt, 8 * dt); s.vx = Math.cos(b) * 17; s.vy = Math.sin(b) * 17; }
      }
      if (s.k === 2) s.r += dt * 1.5;
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (solid(m, s.x, s.y)) { S.ev.push(s.slot === 3 ? ['x', s.x, s.y, s.k] : ['p', s.x, s.y, s.slot]); continue; }
      let spent = false;
      if (s.slot >= 0) {
         const strike = (o, r, fn) => {
            if (spent || o.hp <= 0 || Math.hypot(o.x - s.x, o.y - s.y) > r + s.r) return;
            if (s.hits && s.hits.includes(o)) return;
            fn(); if (s.slot === 3) S.ev.push(['x', s.x, s.y, s.k]); (s.hits || (s.hits = [])).push(o); if (s.pierce-- <= 0) spent = true;
         };
         for (const f of S.foes) strike(f, FOES[f.type].r, () => { // arrows punch, the disc also throws things off its rim, fire shoves hard, lightning locks them up
            const push = { 1: .2, 2: .25, 3: .5 }[s.k] || .06, q = Math.atan2(f.y - s.y, f.x - s.x), rim = s.k === 2 ? 6 : 0; if (s.k === 6 && f.type < 3) f.stun = Math.max(f.stun, .35);
            hurtFoe(S, f, s.dmg, s.slot, s.vx * push + Math.cos(q) * rim, s.vy * push + Math.sin(q) * rim);
         });
         for (const c of S.cracks) strike(c, .9, () => hurtCrack(S, c, s.dmg, s.slot));
      } else for (const h of S.heroes) if (h && !h.down && !spent && Math.hypot(h.x - s.x, h.y - s.y) < s.r + HERO_R && h.dashT <= 0) { hurtHero(S, h, s.dmg); spent = true; }
      if (!spent) keep.push(s);
   }
   // A boss kill inside the loop clears enemy shots, so apply that here too.
   S.shots = S.exit.open && m.boss ? keep.filter(s => s.slot >= 0) : keep;
}

function stepFoes(S, up, dt) {
   const m = S.map, L = S.foes, frozen = S.freeze > 0;
   for (let i = L.length - 1; i >= 0; i--) if (L[i].hp <= 0) L.splice(i, 1);
   for (let i = 0; i < L.length; i++) {
      const f = L[i], d = FOES[f.type];
      f.hit = Math.max(0, f.hit - dt); f.stun = Math.max(0, f.stun - dt); f.w += dt;
      if (f.kx || f.ky) { slide(m, f, f.kx * dt, f.ky * dt, d.r * .8); const k = Math.exp(-dt * 7); f.kx *= k; f.ky *= k; }
      if (f.type === 4) { stepBoss(S, f, up, frozen ? dt * .35 : dt); continue; }
      if (frozen || f.stun > 0) continue;
      for (let j = i + 1; j < L.length; j++) {
         const o = L[j]; if (o.type === 4) continue;
         const x = f.x - o.x, y = f.y - o.y, r = (d.r + FOES[o.type].r) * .95, q = x * x + y * y;
         if (q < r * r && q > 1e-6) { const l = Math.sqrt(q), k = (r - l) / l * .3; slide(m, f, x * k, y * k, d.r * .8); slide(m, o, -x * k, -y * k, FOES[o.type].r * .8); }
      }
      let t = null, td = 1e9;
      for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y); if (q < td) { td = q; t = h; } }
      if (!t || td > (f.awake ? 44 : 17)) continue;
      const view = td < 17 && sees(m, f.x, f.y, t.x, t.y);
      if (view || f.hp < f.max) f.awake = true;
      if (!f.awake) continue;
      let [dx, dy] = view ? [(t.x - f.x) / (td || 1), (t.y - f.y) / (td || 1)] : downhill(m, S.flow, f.x, f.y), sp = d.speed * (1 + Math.min(.4, S.floor * .02));
      f.cd -= dt;
      if (f.type === 1) { const w = Math.sin(f.w * 5) * .8; [dx, dy] = [dx - dy * w, dy + dx * w]; }
      if (f.type === 2 && view) {
         if (td < 7) sp *= -.8; else if (td < 10) sp = 0;
         if (f.cd <= 0) { f.cd = 2.3; const a = Math.atan2(t.y - f.y, t.x - f.x); shoot(S, { k: 4, x: f.x, y: f.y, vx: Math.cos(a) * 9, vy: Math.sin(a) * 9, dmg: 11, life: 2.2, r: .4 }); S.ev.push(['w', f.x, f.y]); }
      }
      if (f.type === 3) {
         // mode 0 walk, 1 wind up, 2 charge
         f.mt -= dt;
         if (f.mode === 0 && view && td < 10 && f.mt <= 0) { f.mode = 1; f.mt = .7; f.a = Math.atan2(dy, dx); }
         else if (f.mode === 1) { sp = 0; if (f.mt <= 0) { f.mode = 2; f.mt = .75; } }
         else if (f.mode === 2) { dx = Math.cos(f.a); dy = Math.sin(f.a); sp = 14; if (f.mt <= 0) { f.mode = 0; f.mt = 2.4; } }
      }
      // After a strike: one short step back and aside, a pause in the open, then in again from there. Always within reach of a blade.
      const gap = d.r + HERO_R + .1, circling = f.back > 0 && view && f.mode === 0 && f.type !== 2;
      if (f.back > 0) f.back -= dt;
      if (circling) { if (f.back < .35 || td > gap + .8) sp = 0; else { const x = dx, y = dy; sp *= .7; dx = -x * .8 - y * f.side * .6; dy = -y * .8 + x * f.side * .6; } }
      else if (td < gap && f.mode === 0 && f.type !== 2) sp = 0;
      if (td < gap && f.mode !== 2) { const k = Math.min(gap - td, 7 * dt) / (td || 1); slide(m, f, (f.x - t.x) * k, (f.y - t.y) * k, d.r * .8); }
      if (sp) { const free = slide(m, f, dx * sp * dt, dy * sp * dt, d.r * .8); if (!free && circling) f.side = -f.side; if (!free && f.mode === 2) { f.mode = 0; f.mt = 2.4; f.stun = .8; S.ev.push(['m', f.x, f.y]); } }
      if (f.type !== 3 || f.mode === 0) f.a += clamp(angDiff(Math.atan2(t.y - f.y, t.x - f.x), f.a), -9 * dt, 9 * dt);
      if (td < gap + .15 && (f.cd <= 0 || f.type === 2 || f.mode === 2)) {
         const hit = !t.inv; if (hit) hurtHero(S, t, d.dmg);
         if (f.type !== 2 && (hit || f.mode === 0)) { if (f.mode === 2) { f.mode = 0; f.mt = 2.4; } f.cd = f.type === 3 ? 1.5 : .8; f.back = .6 + Math.random() * .25; f.side = Math.random() < .5 ? -1 : 1; }
      }
   }
}
// Death steps out of the world between two swings, and nothing can touch it there
const gone = (S, f) => f.type === 4 && f.mode === 1 && wingOf(S.floor) === 2;
// A marked patch of floor that strikes after t seconds. kind picks the look: 0 stone, 1 fire, 2 the scythe, 3 light.
function zone(S, x, y, r, t, dmg, kind) { if (!solid(S.map, x, y)) { S.zones.push({ x, y, r, t, dmg }); S.ev.push(['W', x, y, kind, r, t]); } }
function stepZones(S, up, dt) {
   const due = []; S.zones = S.zones.filter(z => (z.t -= dt) > 0 || !due.push(z));
   for (const z of due) for (const h of up) if (Math.hypot(h.x - z.x, h.y - z.y) < z.r + .3) hurtHero(S, h, z.dmg);
}
// Every boss roams in mode 0, then takes its two big attacks in turn: one through modes 1 and 2, the other in mode 3
function stepBoss(S, f, up, dt) {
   const c = S.map.exit, kind = wingOf(S.floor), rage = f.hp < f.max * .45, was = f.mt; f.mt -= dt; f.cd -= dt;
   let t = up[0], td = 1e9; for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y); if (q < td) { td = q; t = h; } }
   if (!t) return;
   const aim = Math.atan2(t.y - f.y, t.x - f.x), over = f.mt <= 0, past = v => was > v && f.mt <= v;
   const say = act => S.ev.push(['y', f.x, f.y, kind * 10 + act]), go = (m, t) => { f.mode = m; f.mt = t; }, turn = (to, v) => { f.a += clamp(angDiff(to, f.a), -v * dt, v * dt); };
   const move = (x, y, v) => { const q = Math.hypot(x - f.x, y - f.y) || 1, k = Math.min(1, v * dt / q); f.x = clamp(f.x + (x - f.x) * k, c.x - 21, c.x + 21); f.y = clamp(f.y + (y - f.y) * k, c.y - 17, c.y + 17); f.step = (f.step || 0) + Math.min(q, v * dt); };
   const stride = len => { if (f.step > len) { f.step = 0; say(2); } };
   const volley = (k, n, gap, v, o, at = aim) => { for (let i = 0; i < n; i++) { const a = at + (i - (n - 1) / 2) * gap; shoot(S, { k, x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 3.2, ...o }); } S.ev.push(['w', f.x, f.y, kind + 1]); };
   const call = (type, n) => { for (let i = 0; i < n; i++) { const o = spawnFoe(S, type, f.x + Math.cos(i * 2.4) * 3, f.y + Math.sin(i * 2.4) * 3); if (o) { o.awake = true; S.ev.push(['a', o.x, o.y]); } } };
   const next = first => { f.next = !f.next; if (f.next) go(1, first); else go(3, 2.8); say(0); };

   if (kind === 0) { // The Gatekeeper trudges, hurls boulders, leaps to crush, and splits the floor towards everyone
      if (f.mode === 0) { turn(aim, 2); if (td > 2.6) { move(t.x, t.y, rage ? 3.9 : 2.9); stride(1.9); } if (f.cd <= 0) { f.cd = rage ? 1.9 : 2.7; volley(7, rage ? 5 : 3, .3, 9, { dmg: 15, r: .65 }); } if (over) next(.65); }
      else if (f.mode === 1) { turn(aim, 6); if (over) { go(2, .8); f.lx = clamp(t.x, c.x - 21, c.x + 21); f.ly = clamp(t.y, c.y - 17, c.y + 17); zone(S, f.lx, f.ly, 4.3, .8, 26, 0); } }
      else if (f.mode === 2) { const k = Math.min(1, dt / Math.max(dt, was)); f.x += (f.lx - f.x) * k; f.y += (f.ly - f.y) * k; if (over) { say(1); volley(7, 9, 6.283 / 9, 8, { dmg: 12, r: .5, life: 1.3 }); f.hops = (f.hops || 0) + 1; if (f.hops < (rage ? 3 : 1)) go(1, .45); else { f.hops = 0; go(0, 3.6); } } }
      else { turn(aim, 3); if (past(2.1) || rage && past(1)) { say(1); for (const h of up) { const a = Math.atan2(h.y - f.y, h.x - f.x); for (let i = 1; i < 9; i++) zone(S, f.x + Math.cos(a) * (1 + i * 2.1), f.y + Math.sin(a) * (1 + i * 2.1), 1.5, .3 + i * .12, 18, 0); } } if (over) { call(1, 3 + up.length); if (rage) call(3, 1); go(0, 3.6); } }
   } else if (kind === 1) { // The Burning King stalks round the hall, sweeps it with breath, and lights pyres underfoot
      if (f.mode === 0) { const a = f.w * .3; turn(aim, 3); move(c.x + Math.cos(a) * 8, c.y + Math.sin(a) * 6, 4.2); stride(2.4); if (f.cd <= 0) { f.cd = rage ? 1.1 : 1.6; volley(8, rage ? 5 : 3, .22, 10.5, { dmg: 11, r: .45 }); } if (over) { f.sweep = Math.random() < .5 ? -1 : 1; next(.8); } }
      else if (f.mode === 1) { turn(aim - f.sweep * 1.1, 5); if (over) { go(2, 2.4); say(1); } }
      else if (f.mode === 2) { f.a += f.sweep * (rage ? 1.2 : .95) * dt; for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y); if (q < 10.5 && Math.abs(angDiff(Math.atan2(h.y - f.y, h.x - f.x), f.a)) < .36) hurtHero(S, h, 16); } if (over) go(0, 3.8); }
      else { turn(aim, 3); if (past(2.3)) call(2, 1 + (up.length > 1)); for (const v of rage ? [2.2, 1.75, 1.3, .85, .4] : [2.2, 1.5, .8]) if (past(v)) for (const h of up) { zone(S, h.x, h.y, 2, .85, 20, 1); const a = Math.random() * 6.283; zone(S, h.x + Math.cos(a) * 4.5, h.y + Math.sin(a) * 4.5, 2, 1, 20, 1); } if (over) go(0, 3.8); }
   } else if (kind === 2) { // Death drifts, vanishes and reaps from behind, and raises the dead
      if (f.mode === 0) { turn(aim, 3); if (td > 5) { move(t.x, t.y, 3.6); stride(4); } if (f.cd <= 0) { f.cd = rage ? .95 : 1.4; volley(5, rage ? 9 : 7, .2, 9.5, { dmg: 11, r: .42 }); } if (over) next(1); }
      else if (f.mode === 1) { if (past(.55)) { const h = up[Math.floor(Math.random() * up.length)]; f.x = clamp(h.x - Math.cos(h.a) * 2.6, c.x - 21, c.x + 21); f.y = clamp(h.y - Math.sin(h.a) * 2.6, c.y - 17, c.y + 17); f.a = Math.atan2(h.y - f.y, h.x - f.x); zone(S, f.x, f.y, 4.6, 1.1, 28, 2); } if (over) go(2, .95); }
      else if (f.mode === 2) { if (past(.45)) say(1); if (over) { f.hops = (f.hops || 0) + 1; if (f.hops < (rage ? 4 : 2)) { go(1, .9); say(0); } else { f.hops = 0; go(0, 3.8); } } }
      else { turn(aim, 3); if (past(1.9)) { say(3); call(1, 4 + up.length * 2); if (rage) call(0, 3); } if (past(1)) volley(5, 20, 6.283 / 20, 7, { dmg: 11, r: .42 }, 0); if (over) go(0, 3.8); }
   } else { // The Seraph wheels overhead shedding feathers, turns a cross of light, and calls down judgement
      if (f.mode === 0) { const a = f.w * .5; turn(aim, 3); move(c.x + Math.cos(a) * 13, c.y + Math.sin(a) * 9, 9); stride(6); if (f.cd <= 0) { f.cd = rage ? .8 : 1.15; f.ring = (f.ring || 0) + .21; volley(9, 11, 6.283 / 11, 7.5, { dmg: 10, r: .35 }, f.ring); } if (over) { f.sweep = Math.random() < .5 ? -1 : 1; next(1.5); } }
      else if (f.mode === 1) { move(c.x, c.y, 13); if (over) { go(2, rage ? 4.6 : 3.6); say(1); } }
      else if (f.mode === 2) { f.a += f.sweep * (rage ? .62 : .46) * dt; for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y), a = angDiff(Math.atan2(h.y - f.y, h.x - f.x), f.a), off = a - Math.round(a / 1.5708) * 1.5708; if (q < 24 && q * Math.abs(Math.sin(off)) < .8) hurtHero(S, h, 18); } if (over) go(0, 4.2); }
      else { turn(aim, 3); if (past(2.4)) call(0, 3 + up.length); for (const v of rage ? [2.3, 1.8, 1.3, .8, .3] : [2.2, 1.5, .8]) if (past(v)) { for (const h of up) zone(S, h.x, h.y, 1.9, .95, 20, 3); const o = Math.random() * 6; for (let i = 0; i < 7; i++) zone(S, c.x + Math.cos(o + i * .9) * (4 + v * 4), c.y + Math.sin(o + i * .9) * (4 + v * 3), 1.9, 1.15, 20, 3); } if (over) go(0, 4.2); }
   }
   if (!gone(S, f) && !(kind === 0 && f.mode === 2)) for (const h of up) if (Math.hypot(h.x - f.x, h.y - f.y) < 1.9) hurtHero(S, h, FOES[4].dmg);
}
function stepCracks(S, up, dt) {
   if (S.freeze > 0) return;
   const n = S.heroes.filter(Boolean).length;
   for (const c of S.cracks) {
      c.hit = Math.max(0, (c.hit || 0) - dt);
      if (c.hp <= 0 || !up.some(h => Math.hypot(h.x - c.x, h.y - c.y) < 21)) continue;
      if ((c.t -= dt) > 0) continue;
      c.t = [1.25, 1, 3, 6][c.type] * (1.15 - n * .13) * Math.max(.55, 1 - S.floor * .03);
      if (S.foes.filter(f => Math.hypot(f.x - c.x, f.y - c.y) < 9).length > 15) continue;
      const a = Math.random() * 6.283; let x = c.x + Math.cos(a), y = c.y + Math.sin(a);
      if (hits(S.map, x, y, .8)) { x = c.x; y = c.y; }
      const f = spawnFoe(S, c.type, x, y); if (f) { f.awake = true; S.ev.push(['a', x, y]); }
   }
}

// ---------- wire format: small integer arrays ----------
const q = v => Math.round(v * 50), uq = v => v / 50, qa = v => Math.round(v * 100);
export function packFast(S) {
   const H = S.heroes.map(h => h ? [q(h.x), q(h.y), qa(h.a), Math.ceil(h.hp), h.max, Math.round(h.charge), (h.down ? 1 : 0) | (h.fire ? 2 : 0) | (h.inv > .4 ? 4 : 0) | (h.dashT > 0 ? 8 : 0), Math.round(h.rev * 100), h.relic, Math.ceil(h.relicT), h.kills, h.score] : 0);
   const F = [], B = [];
   for (const f of S.foes) if (f.hp > 0) F.push(f.id, f.type, q(f.x), q(f.y), qa(f.a), Math.ceil(f.hp / f.max * 100), (f.hit > 0 ? 1 : 0) | f.mode << 1 | (f.stun > 0 ? 8 : 0), Math.round(f.max));
   for (const s of S.shots) B.push(s.id, s.k, q(s.x), q(s.y), q(s.vx), q(s.vy), s.slot, Math.round(s.r * 100));
   return { fl: S.floor, sd: S.seed, H, F, B, z: S.braziers.map(b => Math.round(b.p * 100)), c: S.cracks.map(c => Math.max(0, Math.round(c.hp / c.max * 100))), g: [S.xp, S.score, S.embers, qa(S.freeze), qa(S.exitT), ['play', 'down', 'over'].indexOf(S.phase), qa(S.phaseT)] };
}
export function packSlow(S) {
   return { names: S.heroes.map(h => h ? h.name : 0), loot: S.loot.flatMap(l => [l.id, l.k, q(l.x), q(l.y)]), lit: S.braziers.map(b => b.lit ? 1 : 0), open: S.exit.open ? 1 : 0 };
}
export function blankState(seed, floor) {
   const S = newGame(seed); S.floor = 0; setFloor(S, floor); S.foes = []; S.ev = []; return S;
}
// Fold a host snapshot into the local copy. `me` keeps its own position. Others glide to tx, ty.
export function applyFast(S, p, me) {
   const fresh = p.fl !== S.floor || p.sd !== S.seed;
   if (fresh) { S.seed = p.sd; setFloor(S, p.fl); S.foes = []; S.ev = []; }
   p.H.forEach((a, i) => {
      if (!a) { S.heroes[i] = null; return; }
      let h = S.heroes[i], born = false;
      if (!h) { h = addHero(S, i, HEROES[i].name); S.ev = []; born = true; }
      h.tx = uq(a[0]); h.ty = uq(a[1]);
      if (born || fresh || Math.hypot(h.tx - h.x, h.ty - h.y) > (i === me ? 7 : 9)) { h.x = h.tx; h.y = h.ty; }
      if (i !== me) { h.ta = a[2] / 100; h.fire = !!(a[6] & 2); h.dashT = a[6] & 8 ? .1 : 0; }
      h.hp = a[3]; h.max = a[4]; h.charge = a[5]; h.down = !!(a[6] & 1); h.inv = a[6] & 4 ? .5 : 0; h.rev = a[7] / 100; h.relic = a[8]; h.relicT = a[9]; h.kills = a[10]; h.score = a[11];
   });
   const old = new Map(S.foes.map(f => [f.id, f])); S.foes = [];
   for (let i = 0; i < p.F.length; i += 8) {
      const id = p.F[i], x = uq(p.F[i + 2]), y = uq(p.F[i + 3]); let f = old.get(id);
      if (!f) f = { id, type: p.F[i + 1], x, y, a: p.F[i + 4] / 100, max: p.F[i + 7], sweep: 1, cd: 1, hit: 0, kx: 0, ky: 0, mt: 2, stun: 0, w: id % 7 };
      f.tx = f.lx = x; f.ty = f.ly = y; f.ta = p.F[i + 4] / 100; f.hp = f.max * p.F[i + 5] / 100; f.hit = p.F[i + 6] & 1 ? .1 : 0; f.mode = p.F[i + 6] >> 1 & 3; f.stun = p.F[i + 6] & 8 ? .3 : 0;
      S.foes.push(f); S.nextId = Math.max(S.nextId, id + 1);
   }
   const sh = new Map(S.shots.map(s => [s.id, s])); S.shots = [];
   for (let i = 0; i < p.B.length; i += 8) {
      const b = p.B, id = b[i], s = sh.get(id) || { id, k: b[i + 1], x: uq(b[i + 2]), y: uq(b[i + 3]), slot: b[i + 6], life: .5, pierce: 0, dmg: 10, hits: null };
      s.x += (uq(b[i + 2]) - s.x) * .5; s.y += (uq(b[i + 3]) - s.y) * .5; s.vx = uq(b[i + 4]); s.vy = uq(b[i + 5]); s.r = b[i + 7] / 100;
      S.shots.push(s); S.nextId = Math.max(S.nextId, id + 1);
   }
   p.z.forEach((v, i) => { if (S.braziers[i]) S.braziers[i].p = v / 100; });
   p.c.forEach((v, i) => { const c = S.cracks[i]; if (c) { const hp = c.max * v / 100; if (hp < c.hp) c.hit = .1; c.hp = hp; } });
   [S.xp, S.score, S.embers] = p.g; S.freeze = p.g[3] / 100; S.exitT = p.g[4] / 100; S.phase = ['play', 'down', 'over'][p.g[5]]; S.phaseT = p.g[6] / 100;
}
export function applySlow(S, p) {
   p.names.forEach((n, i) => { if (n && S.heroes[i]) S.heroes[i].name = n; });
   S.loot = []; for (let i = 0; i < p.loot.length; i += 4) { S.loot.push({ id: p.loot[i], k: p.loot[i + 1], x: uq(p.loot[i + 2]), y: uq(p.loot[i + 3]) }); S.nextId = Math.max(S.nextId, p.loot[i] + 1); }
   p.lit.forEach((v, i) => { if (S.braziers[i]) { S.braziers[i].lit = !!v; if (v) S.braziers[i].p = 1; } });
   S.exit.open = !!p.open;
}
export function glide(S, me, dt) {
   const k = 1 - Math.exp(-dt * 15);
   for (const h of S.heroes) if (h && h.slot !== me && h.tx !== undefined) { const x = h.x, y = h.y; h.x += (h.tx - x) * k; h.y += (h.ty - y) * k; h.vx = (h.x - x) / dt; h.vy = (h.y - y) / dt; h.a += angDiff(h.ta, h.a) * k; }
   for (const f of S.foes) if (f.tx !== undefined) { f.x += (f.tx - f.x) * k; f.y += (f.ty - f.y) * k; f.a += angDiff(f.ta, f.a) * k; f.hit = Math.max(0, f.hit - dt); f.w += dt; }
   for (const s of S.shots) { s.x += s.vx * dt; s.y += s.vy * dt; }
   for (const c of S.cracks) c.hit = Math.max(0, (c.hit || 0) - dt);
   S.phaseT += dt; S.time += dt;
}

// On the host, remote heroes glide to the position their player last sent.
export function glideHero(h, dt) {
   if (h.tx === undefined) { h.vx = h.vy = 0; return; }
   const k = 1 - Math.exp(-dt * 20), x = h.x, y = h.y; h.x += (h.tx - x) * k; h.y += (h.ty - y) * k; h.vx = (h.x - x) / dt; h.vy = (h.y - y) / dt;
}

// ---------- autopilot: title screen demo and tests ----------
export function nearestTarget(S, h, range) {
   let t = null, bd = range;
   for (const f of S.foes) if (f.hp > 0 && !gone(S, f)) { const d = Math.hypot(f.x - h.x, f.y - h.y); if (d < bd && sees(S.map, h.x, h.y, f.x, f.y)) { bd = d; t = f; } }
   for (const c of S.cracks) if (c.hp > 0) { const d = Math.hypot(c.x - h.x, c.y - h.y) + 2; if (d < bd && sees(S.map, h.x, h.y, c.x, c.y)) { bd = d; t = c; } }
   return t;
}
export function autopilot(S, h, mem) {
   const m = S.map, n = m.n, t = nearestTarget(S, h, 13), inp = mem.inp || (mem.inp = { mx: 0, my: 0, a: 0, fire: false, dash: false, spec: 0 });
   const fallen = S.heroes.find(o => o && o.down);
   const goal = fallen && !h.down ? fallen : S.exit.open || m.boss ? S.exit : S.braziers.filter(b => !b.lit).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0];
   if (goal && (mem.goal !== goal || mem.floor !== S.floor)) {
      mem.goal = goal; mem.floor = S.floor; const d = mem.d = new Uint16Array(n * n).fill(65535), qd = [Math.floor(goal.y / CELL) * n + Math.floor(goal.x / CELL)]; d[qd[0]] = 0;
      for (let k = 0; k < qd.length; k++) for (const j of [qd[k] - 1, qd[k] + 1, qd[k] - n, qd[k] + n]) if (m.t[j] === 1 && d[j] === 65535) { d[j] = d[qd[k]] + 1; qd.push(j); }
   }
   if (goal) { const far = Math.hypot(goal.x - h.x, goal.y - h.y); const v = far < 2 ? [0, 0] : downhill(m, mem.d, h.x, h.y); inp.mx = v[0]; inp.my = v[1]; }
   if (t) {
      const d = Math.hypot(t.x - h.x, t.y - h.y), keep = h.slot === 0 ? 2.5 : 6;
      inp.a = Math.atan2(t.y - h.y, t.x - h.x); inp.fire = true;
      if (d < keep) { inp.mx -= (t.x - h.x) / d * 1.3; inp.my -= (t.y - h.y) / d * 1.3; } else if (t.max && d < 11) { inp.mx *= .35; inp.my *= .35; if (h.slot === 0) { inp.mx += (t.x - h.x) / d; inp.my += (t.y - h.y) / d; } }
      inp.dash = d < 1.6 && Math.random() < .08;
      if (h.charge >= 100 && S.foes.length > 7) inp.spec++;
   } else { inp.fire = false; inp.dash = false; if (inp.mx || inp.my) inp.a = Math.atan2(inp.my, inp.mx); }
   return inp;
}
