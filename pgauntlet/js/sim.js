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
   { name: 'Ghost', hp: 40, speed: 3.9, r: .6, dmg: 11, score: 24, gold: 1 },
   { name: 'Grunt', hp: 26, speed: 6.4, r: .45, dmg: 9, score: 34, gold: 1 },
   { name: 'Demon', hp: 64, speed: 3.6, r: .6, dmg: 11, score: 60, gold: 2 },
   { name: 'Golem', hp: 230, speed: 2.4, r: .95, dmg: 22, score: 120, gold: 5 },
   { name: 'Death', hp: 4200, speed: 7, r: 2.3, dmg: 22, score: 2000, gold: 60 },
];
// Champions: a rare, bigger foe with one trick. The number is sent to other players, so only add at the end.
export const CHAMPIONS = [null, { name: 'Swift', color: 0xffe04a }, { name: 'Volatile', color: 0xff5a1c }, { name: 'Warder', color: 0x5ab8ff }, { name: 'Broodmother', color: 0x9dff5a }];
// Powers picked between floors. Each has three levels. Only add at the end: saves and other players use the number.
export const BOONS = [
   { name: 'Split Strike', line: 'More arrows, discs and spells. A wider sword swing.' },
   { name: 'Fury', line: 'Attack 15% faster.' },
   { name: 'Might', line: 'Hit 22% harder.' },
   { name: 'Hellfire', line: 'What you kill explodes.' },
   { name: 'Storm', line: 'Every few hits, lightning leaps between foes.' },
   { name: 'Winter', line: 'Your hits chill foes and slow them.' },
   { name: 'Warding Blades', line: 'A blade circles you and cuts what comes near.' },
   { name: 'Blood Oath', line: 'Every kill heals you.' },
   { name: 'Comet Dash', line: 'Dash through foes to smash them.' },
   { name: 'Iron Skin', line: '18 more health, and every blow hurts less.' },
   { name: 'Deep Satchel', line: 'Carry one more potion, and brew them faster.' },
   { name: 'Deadeye', line: 'One hit in ten strikes for triple. More often each level.' },
];
// Two powers that make each other stronger: the numbers of both, a name, and what the pair does.
export const UNIONS = [
   [4, 5, 'Shatter', 'lightning strikes chilled foes three times as hard'],
   [5, 6, 'Rime Blades', 'your blades chill what they cut'],
   [3, 8, 'Comet Trail', 'every foe you dash through explodes'],
   [2, 11, 'Executioner', 'lucky hits strike for five times, not three'],
];
const SHATTER = 0, RIME = 1, COMET = 2, EXECUTE = 3, paired = (b, u) => b[UNIONS[u][0]] > 0 && b[UNIONS[u][1]] > 0;
// Every hero's weapon wakes up one step with each wing reached, so it follows from the floor and is never sent.
export const WEAPONS = [
   [['Greatsword', ''], ['Crescent Blade', 'Every swing throws a cutting wave.'], ['Earthsplitter', 'The wave bursts where it ends.'], ['Dawnbreaker', 'Three waves with every swing.']],
   [['Hunting Bow', ''], ['Trident Bow', 'Three arrows at once.'], ['Seeker Bow', 'Five arrows that bend towards their prey.'], ['Starfall Bow', 'Every arrow bursts into light.']],
   [['Holy Disc', ''], ['Returning Disc', 'It comes back, and cuts both ways.'], ['Twin Discs', 'Two discs, there and back.'], ['Halo', 'Three great discs, there and back.']],
   [['Ember Staff', ''], ['Triple Flame', 'Three hunting flames.'], ['Meteor Staff', 'Every fourth cast calls down a meteor.'], ['Sunstaff', 'Five flames, and bigger meteors.']],
];
export const tierOf = S => Math.min(3, Math.floor((S.floor - 1) / 4));
// Lasting upgrades, bought with gold on the home screen. Each player brings their own.
export const RELIQUARY = [
   { name: 'Vitality', line: '+12 health', cost: [40, 90, 170, 280, 420] },
   { name: 'Strength', line: '+7% damage', cost: [50, 110, 200, 320, 480] },
   { name: 'Flask Belt', line: 'Start with one more potion', cost: [80, 260] },
   { name: 'Second Wind', line: 'The party starts with one more ember', cost: [150, 450] },
   { name: 'Heirloom', line: 'Start with a random power', cost: [120, 380] },
   { name: 'Foresight', line: 'Choose from four powers, not three', cost: [600] },
];
export const cleanMeta = m => RELIQUARY.map((r, i) => Math.max(0, Math.min(r.cost.length, Array.isArray(m) ? m[i] | 0 : 0)));
// Some floors have a twist. It follows from the seed, so it is never sent.
export const OMENS = [null, { name: 'The Hunt', line: 'A champion has your scent.' }, { name: 'The Hoard', line: 'Double gold, and champions to guard it.' }, { name: 'Famine', line: 'No food here. More potions.' }, { name: 'Frenzy', line: 'They are faster, and weaker.' }];
export const omenOf = (seed, floor) => { if (floor < 3 || isBossFloor(floor)) return 0; const r = rngFrom(seed * 17 + floor * 101)(); return r < .4 ? 0 : 1 + Math.floor((r - .4) / .6 * 4); };
export const WINGS = ['The Stone Keep', 'The Torch Halls', 'The Castle Crypt', 'The High Sanctum'];
export const RELICS = ['Volley', 'Speed', 'Shield'];
export const LOOT = { OIL: 0, SHARD: 1, ECHO: 2, HASTE: 3, WARD: 4, GOLD: 5, CURSE: 6 };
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
const MAX_FOES = 70, HERO_R = .6;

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
         const c = 1 + (R() < Math.min(.4, .1 + floor * .03) ? 1 : 0);
         for (let k = 0; k < c; k++) { const p = spot(r); if (!map.cracks.some(q => Math.hypot(q.x - p.x, q.y - p.y) < 3)) map.cracks.push({ ...p, type: pickFoe(R, floor) }); }
      }
      if (R() < .55) { const p = spot(r); map.loot.push([LOOT.OIL, p.x, p.y]); }
      if (R() < .22) { const p = spot(r); map.loot.push([LOOT.SHARD, p.x, p.y]); }
      if (i !== start && R() < .4) { const p = spot(r); map.loot.push([LOOT.GOLD, p.x, p.y]); }
      if (i !== start && R() < .28) { const p = spot(r); map.loot.push([LOOT.ECHO + int(0, 2), p.x, p.y]); }
   });
   // A cursed chest waits off the path on some floors: triple treasure, and a champion's pack for whoever stops to open it.
   const side = order.filter(i => rooms[i].links.length === 1 && !bz.includes(i)), nook = side.length ? side : order.filter(i => !bz.includes(i));
   if (floor > 1 && nook.length && R() < .65) { const p = spot(rooms[nook[int(0, nook.length - 1)]]); map.loot.push([LOOT.CURSE, p.x, p.y]); }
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
export function newGame(seed, from = 1) {
   const S = { seed, from, floor: 0, heroes: [null, null, null, null], xp: xpAt(from), gold: 0, embers: 2, score: 0, nextId: 1, ev: [], time: 0 };
   setFloor(S, from);
   return S;
}
// Starting further in gives the levels and powers a party would have earned on the way.
const EARNED = [1, 5, 9, 12], xpAt = from => 260 * (EARNED[wingOf(from)] - 1) ** 2;
export function setFloor(S, floor) {
   S.floor = floor; S.map = makeMap(S.seed, floor); S.omen = omenOf(S.seed, floor);
   S.foes = []; S.shots = []; S.zones = []; S.falls = []; S.phase = 'play'; S.phaseT = 0; S.freeze = 0; S.exitT = 0; S.flow = null; S.flowT = 0; S.huntT = S.omen === 1 ? 14 : 0; S.stVer = (S.stVer || 0) + 1;
   const m = S.map, hard = 1 + floor * .2;
   S.cracks = m.cracks.map((c, i) => ({ id: i, x: c.x, y: c.y, type: c.type, hp: 90 * hard, max: 90 * hard, t: 3 + i % 4 }));
   S.loot = m.loot.filter(([k]) => S.omen !== 3 || k !== LOOT.OIL).map(([k, x, y]) => ({ id: S.nextId++, k, x, y }));
   S.braziers = m.braziers.map(b => ({ x: b.x, y: b.y, p: 0, lit: false }));
   S.exit = { x: m.exit.x, y: m.exit.y, open: false };
   for (const h of S.heroes) if (h) {
      placeHero(S, h); h.offer = []; h.pick = -1;
      if (h.down) { h.down = false; h.hp = h.max * .5; }
      h.hp = Math.min(h.max, h.hp + h.max * .3);
   }
   if (m.boss) spawnFoe(S, 4, m.exit.x, m.exit.y - 8);
   // Each crack starts with a small sleeping pack around it. Now and then its leader is a champion.
   else S.cracks.forEach((c, i) => {
      pack(S, c.x, c.y, c.type, [2, 3, 1, 1][c.type] + (floor > 5 && c.type < 2 ? 1 : 0), 3.2);
      if (floor > 2 && (Math.random() < .06 + floor * .008 || S.omen === 2 && i < 3)) crown(S, S.foes[S.foes.length - 1]);
   });
   S.ev.push(['n', 0, 0, floor]);
}
function crown(S, f) { if (!f || f.elite || f.type === 4) return; f.elite = 1 + Math.floor(Math.random() * 4); f.hp = f.max *= 3.2; }
function placeHero(S, h) {
   const a = h.slot * Math.PI / 2 + Math.PI / 4, m = S.map.start;
   h.x = m.x + Math.cos(a) * 1.6; h.y = m.y + Math.sin(a) * 1.6; h.inv = 2; h.tx = h.ty = undefined;
}
export const maxHp = (S, h) => HEROES[h.slot].hp + (levelOf(S.xp) - 1) * 7 + h.meta[0] * 12 + h.boons[9] * 18;
export const potionCap = h => 3 + h.boons[10] + h.meta[2];
export const rateOf = h => HEROES[h.slot].rate * (h.relic === 1 ? .75 : 1) * .85 ** h.boons[1];
function outfit(S, h) { // what a hero starts a run with
   h.boons = BOONS.map(() => 0); h.potions = 1 + h.meta[2]; h.charge = 0;
   for (let i = h.meta[4] + S.from - 1; i > 0; i--) { const o = roll(S, h); if (o.length) h.boons[o[0]]++; }
   h.hp = h.max = maxHp(S, h);
}
// Three different powers to choose from. One he already has, or that pairs with one, is a little more likely, so builds come together.
function roll(S, h) {
   const L = BOONS.map((_, i) => i).filter(i => h.boons[i] < 3), out = [];
   while (L.length && out.length < 3 + h.meta[5]) { const w = L.map(i => h.boons[i] || UNIONS.some(([a, b]) => a === i && h.boons[b] || b === i && h.boons[a]) ? 1.6 : 1); let k = Math.random() * w.reduce((a, b) => a + b), j = 0; while (j < L.length - 1 && (k -= w[j]) > 0) j++; out.push(L.splice(j, 1)[0]); }
   return out;
}
export function addHero(S, slot, name, meta) {
   const h = { slot, name: name || HEROES[slot].name, meta: cleanMeta(meta), offer: [], pick: -1, x: 0, y: 0, a: -Math.PI / 2, hp: 1, max: 1, down: false, rev: 0, kills: 0, score: 0, cd: 0, inv: 2, dashT: 0, dashCD: 0, dx: 0, dy: 0, relic: -1, relicT: 0, fire: false, mx: 0, my: 0, vx: 0, vy: 0, specSeq: 0 };
   outfit(S, h); placeHero(S, h);
   const pal = S.heroes.find(o => o && !o.down); if (!S.heroes.some(Boolean)) S.embers += h.meta[3];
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
   const deep = S.floor - 1, hp = d.hp * (1 + deep * .16 + deep * deep * .008) * (type === 4 ? (.2 + n * .54) * (.85 + tierOf(S) * .55) : .8 + n * .2 + tierOf(S) * .25) * (S.omen === 4 ? .7 : 1);
   const f = { id: S.nextId++, type, x, y, a: 0, hp, max: hp, cd: 1 + Math.random(), hit: 0, kx: 0, ky: 0, mode: 0, mt: Math.random() * 1.5, stun: 0, slow: 0, weak: 0, elite: 0, w: Math.random() * 7, side: Math.random() < .5 ? -1 : 1, nerve: Math.random(), think: 0, wary: 0 };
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
const near = (S, f, r) => S.foes.filter(o => o !== f && o.hp > 0 && Math.hypot(o.x - f.x, o.y - f.y) < r);
// proc: false for damage that came from a power, so powers never set each other off without end
export function hurtFoe(S, f, dmg, slot, kx = 0, ky = 0, proc = true) {
   if (f.hp <= 0 || gone(S, f)) return;
   const h = S.heroes[slot], b = h ? h.boons : null;
   if (b && proc && b[11] && Math.random() < b[11] * .1) { dmg *= paired(b, EXECUTE) ? 5 : 3; S.ev.push(['*', f.x, f.y, slot]); }
   if (f.weak > 0) dmg *= 1.6;
   if (f.type < 4 && f.elite !== 3 && S.foes.some(o => o.elite === 3 && o.hp > 0 && Math.hypot(o.x - f.x, o.y - f.y) < 6)) dmg *= .45; // a Warder shields its pack
   f.hp -= dmg; f.hit = .12; f.awake = true;
   const l = Math.hypot(kx, ky), v = l ? Math.min(40, dmg * .7) / WEIGHT[f.type] / (f.elite ? 2.5 : 1) : 0;
   if (f.type < 3 && !f.elite) { f.stun = Math.max(f.stun, .08 + v / 90); f.cd = Math.max(f.cd, .25); if (f.mode && v > 9) { f.mode = 0; f.mt = 1; } } // a solid hit breaks its stride and its swing
   if (v) { f.kx += kx / l * v; f.ky += ky / l * v; }
   const from = Math.round(Math.atan2(ky, kx) * 100) / 100, force = Math.round(v);
   S.ev.push(['h', f.x, f.y, Math.round(dmg), slot, from, force]);
   if (b && proc) {
      if (b[5]) f.slow = Math.max(f.slow, 1 + b[5] * .5);
      if (b[4] && (h.zap = (h.zap || 0) + 1) >= 7 - b[4]) { h.zap = 0; let o = f; const done = [f]; for (let i = 0; i < 1 + b[4] * 2; i++) { const t = near(S, o, 6.5).filter(q => !done.includes(q)).sort((p, q) => Math.hypot(p.x - o.x, p.y - o.y) - Math.hypot(q.x - o.x, q.y - o.y))[0]; if (!t) break; done.push(t); S.ev.push(['L', o.x, o.y, t.x, t.y]); hurtFoe(S, t, 20 * power(S) * (paired(b, SHATTER) && t.slow > 0 ? 3 : 1), slot, 0, 0, false); o = t; } }
   }
   if (f.hp > 0) return;
   const big = f.elite ? 4 : 1, sc = FOES[f.type].score * big;
   S.score += sc; S.xp += sc; S.gold += FOES[f.type].gold * big * (S.omen === 2 ? 2 : 1);
   if (h) { h.kills++; h.score += sc; brew(S, h, (4 + f.type * 2) * big); if (b[7] && !h.down) h.hp = Math.min(h.max, h.hp + b[7] * 1.5 * big); }
   S.ev.push(['k', f.x, f.y, f.type, from, force]);
   if (f.type === 4) {
      for (const o of S.foes) if (o !== f && o.hp > 0) { o.hp = 0; S.ev.push(['k', o.x, o.y, o.type]); }
      S.shots = S.shots.filter(s => s.slot >= 0); S.zones = [];
      S.embers++; openExit(S);
      for (let i = 0; i < 6; i++) dropLoot(S, [LOOT.OIL, LOOT.GOLD, LOOT.SHARD][i % 3], f.x + Math.cos(i * 1.05) * 3, f.y + Math.sin(i * 1.05) * 3);
      return;
   }
   if (b && b[3] && proc) { S.ev.push(['X', f.x, f.y, 2 + b[3] * .6]); blast(S, f.x, f.y, 2 + b[3] * .6, (16 + 14 * b[3]) * power(S), slot, 10, false); }
   if (f.elite === 2) zone(S, f.x, f.y, 3.4, .9, 20, 1);
   if (f.elite === 4) for (let i = 0; i < 3; i++) { const o = spawnFoe(S, 1, f.x + Math.cos(i * 2.1) * .8, f.y + Math.sin(i * 2.1) * .8); if (o) o.awake = true; }
   if (f.elite) { dropLoot(S, LOOT.GOLD, f.x, f.y); dropLoot(S, Math.random() < .5 && S.omen !== 3 ? LOOT.OIL : LOOT.SHARD, f.x + 1, f.y); }
   else if (Math.random() < .05 + f.type * .03) dropLoot(S, S.omen !== 3 && Math.random() < .6 ? LOOT.OIL : Math.random() < .5 ? LOOT.GOLD : LOOT.SHARD, f.x, f.y);
}
// Kills fill the flask. A full one becomes a potion in the belt.
function brew(S, h, v) { h.charge += v * (1 + h.boons[10] * .25); if (h.charge < 100) return; if (h.potions < potionCap(h)) { h.charge -= 100; h.potions++; S.ev.push(['i', h.x, h.y, h.slot]); } else h.charge = 100; }
function dropLoot(S, k, x, y) { if (!solid(S.map, x, y)) { S.loot.push({ id: S.nextId++, k, x, y }); S.stVer++; } }
function hurtCrack(S, c, dmg, slot) {
   if (c.hp <= 0) return;
   c.hp -= dmg; c.hit = .1; S.ev.push(['h', c.x, c.y, Math.round(dmg), slot]);
   if (c.hp > 0) return;
   S.score += 100; S.xp += 60; S.gold += 3; if (S.heroes[slot]) { S.heroes[slot].score += 100; brew(S, S.heroes[slot], 10); }
   S.stVer++; S.ev.push(['c', c.x, c.y]);
   if (Math.random() < .35) dropLoot(S, LOOT.GOLD, c.x, c.y);
}
function hurtHero(S, h, dmg) {
   if (h.down || h.inv > 0 || h.dashT > 0 || S.phase !== 'play') return;
   if (h.relic === 2) dmg *= .35; dmg *= 1 - h.boons[9] * .09;
   const lord = S.map.boss && S.foes.find(f => f.type === 4); if (lord?.good) lord.good[lord.mv] = Math.min(3, (lord.good[lord.mv] || 0) + .5); // a boss remembers what works on you
   h.hp -= dmg * (1 + (S.floor - 1) * .06); h.inv = .32;
   S.ev.push(['u', h.x, h.y, h.slot]);
   if (h.hp <= 0) { h.hp = 0; h.down = true; h.rev = 0; h.fire = false; S.ev.push(['d', h.x, h.y, h.slot]); }
}
function blast(S, x, y, r, dmg, slot, push, proc = true) {
   for (const f of S.foes) { const d = Math.hypot(f.x - x, f.y - y); if (d < r + FOES[f.type].r) hurtFoe(S, f, dmg, slot, (f.x - x) / (d || 1) * push, (f.y - y) / (d || 1) * push, proc); }
   for (const c of S.cracks) if (c.hp > 0 && Math.hypot(c.x - x, c.y - y) < r + 1) hurtCrack(S, c, dmg, slot);
}
function openExit(S) { if (!S.exit.open) { S.exit.open = true; S.stVer++; S.ev.push(['o', S.exit.x, S.exit.y]); } }

const might = (S, h) => HEROES[h.slot].dmg * power(S) * (1 + h.boons[2] * .22) * (1 + h.meta[1] * .07);
// The sword lands a moment after the swing starts. The overhead blow drives them back, the backhand sweeps them aside.
function chop(S, h) {
   const dmg = might(S, h), more = h.boons[0] + (h.relic === 0 ? 2 : 0), tier = tierOf(S), out = h.side > 0 ? 10 : 5, across = h.side > 0 ? 6 : -12;
   const reach = 4.1 + more * .45, wide = 1.05 + more * .22;
   const inArc = (o, r) => { const ox = o.x - h.x, oy = o.y - h.y, q = Math.hypot(ox, oy); return q < reach + r && (q < 1.4 || Math.abs(angDiff(Math.atan2(oy, ox), h.a)) < wide) && sees(S.map, h.x, h.y, o.x, o.y); };
   for (const f of [...S.foes]) if (inArc(f, FOES[f.type].r)) { const q = Math.atan2(f.y - h.y, f.x - h.x), c = Math.cos(q), s = Math.sin(q); hurtFoe(S, f, dmg, 0, c * out - s * across, s * out + c * across); }
   for (const k of S.cracks) if (k.hp > 0 && inArc(k, 1)) hurtCrack(S, k, dmg, 0);
   S.shots = S.shots.filter(o => { if (o.slot >= 0 || !inArc(o, .3)) return true; S.ev.push(['p', o.x, o.y]); return false; });
   if (tier) for (const o of tier > 2 ? [-.45, 0, .45] : [0]) shoot(S, { k: 10, x: h.x + Math.cos(h.a + o) * 1.5, y: h.y + Math.sin(h.a + o) * 1.5, vx: Math.cos(h.a + o) * 19, vy: Math.sin(h.a + o) * 19, dmg: dmg * .5, slot: 0, life: .42 + tier * .06, pierce: 99, r: .9 + more * .12, boom: tier > 1 ? 2.4 : 0 });
}
const fan = (n, gap) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * gap);
function attack(S, h) {
   const c = Math.cos(h.a), s = Math.sin(h.a), dmg = might(S, h), more = h.boons[0] + (h.relic === 0 ? 2 : 0), tier = tierOf(S);
   h.cd = rateOf(h);
   if (h.slot === 0) h.side = -(h.side || -1);
   S.ev.push(['f', h.x, h.y, h.slot, h.a, h.side]);
   if (h.slot === 0) { h.strike = Math.min(.19, h.cd * .5); return; }
   const x = h.x + c * .9, y = h.y + s * .9;
   if (h.slot === 1) {
      for (const o of fan([2, 3, 5, 5][tier] + more, .15)) shoot(S, { k: 1, x: x - s * o, y: y + c * o, vx: Math.cos(h.a + o * .6) * 27, vy: Math.sin(h.a + o * .6) * 27, dmg: dmg * [1, .85, .65, .7][tier], slot: 1, life: .75, pierce: 1, seek: tier > 1 ? 5 : 0, boom: tier > 2 ? 1.6 : 0 });
   } else if (h.slot === 2) {
      for (const o of fan([1, 1, 2, 3][tier] + more, .3)) shoot(S, { k: 2, x, y, vx: Math.cos(h.a + o) * 14, vy: Math.sin(h.a + o) * 14, dmg: dmg * [1, .8, .7, .65][tier], slot: 2, life: tier ? 1.5 : 1, back: tier ? .75 : 0, pierce: 99, r: tier > 2 ? .85 : .6 });
   } else {
      // Fireballs, with a lightning ball after every 2 to 5 of them. Same damage, different look and sound.
      const next = () => 2 + Math.floor(Math.random() * 4); h.casts ??= next(); const bolt = h.casts === 0; h.casts = bolt ? next() : h.casts - 1;
      if (bolt) S.ev.push(['x', x, y, 6]);
      for (const o of fan([2, 3, 3, 5][tier] + more, tier > 2 ? .24 : .34)) shoot(S, { k: bolt ? 6 : 3, x, y, vx: Math.cos(h.a + o) * 17, vy: Math.sin(h.a + o) * 17, dmg: dmg * [1, .8, .8, .6][tier], slot: 3, life: 1.5, seek: 8 });
      if (tier > 1 && (h.star = (h.star || 0) + 1) >= 4) { h.star = 0; const t = nearestTarget(S, h, 14); if (t) { S.falls.push({ x: t.x, y: t.y, t: .55, r: 2.6 + tier * .5, dmg: dmg * 2.4 }); S.ev.push(['M', t.x, t.y, 2.6 + tier * .5]); } }
   }
}
function special(S, h) {
   if (h.down || h.potions < 1 || S.phase !== 'play') return;
   h.potions--; h.inv = 1; const p = power(S);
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
      const max = maxHp(S, h); if (max > h.max) { h.hp += max - h.max; h.max = max; if (lvl !== h.lvl) S.ev.push(['v', h.x, h.y, h.slot, lvl]); } h.lvl = lvl;
      const inp = inputs[h.slot];
      if (inp) { h.a = inp.a; h.fire = inp.fire; if (S.phase === 'play') moveHero(S, h, inp, dt); if (inp.spec !== h.specSeq) { h.specSeq = inp.spec; special(S, h); } }
      h.inv = Math.max(0, h.inv - dt); h.cd -= dt;
      if (h.relicT > 0 && (h.relicT -= dt) <= 0) { h.relic = -1; h.relicT = 0; }
      if (h.strike > 0 && (h.strike -= dt) <= 0 && !h.down && S.phase === 'play') chop(S, h);
      if (h.fire && h.cd <= 0 && !h.down && S.phase === 'play') attack(S, h);
      if (!h.down && S.phase === 'play') powers(S, h);
      if (h.down && S.phase === 'play') {
         const helpers = up.filter(o => Math.hypot(o.x - h.x, o.y - h.y) < 2.6).length;
         h.rev = clamp(h.rev + (helpers ? helpers * dt / 2.2 : -dt * .4), 0, 1);
         if (h.rev >= 1) revive(S, h, .45);
      }
   }
   if (S.phase === 'down') { if (S.phaseT > 1.6) { S.phase = 'pick'; S.phaseT = 0; S.stVer++; for (const h of S.heroes) if (h) { h.offer = roll(S, h); h.pick = h.offer.length ? -1 : 0; } } return; }
   if (S.phase === 'pick') { choose(S, inputs); return; }
   if (S.phase === 'over') { // up again as soon as everyone is ready, or after a while without them
      let all = true; for (const h of S.heroes) if (h) { if ((inputs[h.slot]?.pick ?? h.wantPick) === AGAIN) h.again = true; h.wantPick = undefined; all &&= h.again; }
      if (all || S.phaseT > RETRY_TIME) restart(S); return;
   }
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
   if (S.huntT > 0 && (S.huntT -= dt) <= 0) hunt(S, up);
   stepShots(S, dt); stepFalls(S, dt); stepFoes(S, up, dt); stepZones(S, up, S.freeze > 0 ? dt * .35 : dt); stepCracks(S, up, dt);

   for (const b of S.braziers) if (!b.lit) {
      const k = up.filter(h => Math.hypot(h.x - b.x, h.y - b.y) < 3.4).length;
      b.p = clamp(b.p + (k ? dt * (.3 + k * .12) : -dt * .12), 0, 1);
      if (b.p >= 1) {
         b.lit = true; S.stVer++; S.score += 250; S.xp += 120; S.ev.push(['b', b.x, b.y]);
         blast(S, b.x, b.y, 7, 40, -1, 20);
         // The light wakes something: a ring of foes closes in.
         const wave = Math.round(3 + S.floor * .25 + up.length * 1.5);
         for (let i = 0; i < wave; i++) { const a = i / wave * 6.283, x = b.x + Math.cos(a) * 8.5, y = b.y + Math.sin(a) * 8.5; if (!hits(m, x, y, .8)) { const f = spawnFoe(S, i === 1 && S.floor > 2 ? 2 : i % 2, x, y); if (f) { if (!i && S.floor > 4 && Math.random() < .5) crown(S, f); f.awake = true; f.stun = .8; S.ev.push(['a', x, y]); } } }
         for (const h of up) if (Math.hypot(h.x - b.x, h.y - b.y) < 8) h.hp = Math.min(h.max, h.hp + 25);
         if (S.braziers.every(o => o.lit)) openExit(S);
      }
   }
   for (let i = S.loot.length - 1; i >= 0; i--) {
      const l = S.loot[i], h = up.find(h => Math.hypot(h.x - l.x, h.y - l.y) < 1.4 && (l.k !== LOOT.OIL || h.hp < h.max) && (l.k !== LOOT.CURSE || Math.hypot(h.vx, h.vy) < 1)); // you must stop to open a cursed one
      if (!h) continue;
      if (l.k === LOOT.OIL) h.hp = Math.min(h.max, h.hp + 45);
      else if (l.k === LOOT.SHARD) { if (h.potions < potionCap(h)) h.potions++; else h.charge = 100; }
      else if (l.k === LOOT.GOLD) S.gold += treasure(S);
      else if (l.k === LOOT.CURSE) uncurse(S, l);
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
   S.seed = Math.floor(Math.random() * 1e6); S.xp = xpAt(S.from); S.score = S.gold = 0; S.embers = 2; let first = true;
   for (const h of S.heroes) if (h) { h.down = false; h.score = h.kills = 0; h.again = false; h.relic = -1; h.relicT = 0; outfit(S, h); if (first) S.embers += h.meta[3]; first = false; }
   setFloor(S, S.from);
}
// Between floors everyone picks a power. A boss gives two levels of it. The slow ones get one picked for them.
export const AGAIN = 9, RETRY_TIME = 20; // the choice that means "ready to go again"
const PICK_TIME = 25;
export const pickLeft = S => Math.max(0, Math.ceil(PICK_TIME - S.phaseT));
function choose(S, inputs) {
   const late = S.phaseT > PICK_TIME; let all = true;
   for (const h of S.heroes) if (h) {
      const want = inputs[h.slot]?.pick ?? h.wantPick; h.wantPick = undefined;
      if (h.pick < 0 && h.offer.length && (late || h.offer[want] !== undefined)) {
         h.pick = h.offer[want] !== undefined ? want : 0; const b = h.offer[h.pick]; h.boons[b] = Math.min(3, h.boons[b] + (S.map.boss ? 2 : 1)); S.stVer++; S.ev.push(['+', h.x, h.y, h.slot, b]);
      }
      if (h.pick < 0 && h.offer.length) all = false;
   }
   if (!all) S.doneT = S.phaseT; else if (S.phaseT - (S.doneT || 0) > .8) { S.doneT = 0; setFloor(S, S.floor + 1); }
}
// The powers that work by themselves: blades that circle, and the dash that hits
export const bladeAt = (S, h, i) => { const a = S.time * 3.4 + i / h.boons[6] * 6.283; return { x: h.x + Math.cos(a) * 2.7, y: h.y + Math.sin(a) * 2.7, a }; };
function powers(S, h) {
   const hit = h.cuts || (h.cuts = new Map()), touch = (x, y, r, dmg, wait, push, fn) => { for (const f of [...S.foes]) if (f.hp > 0 && Math.hypot(f.x - x, f.y - y) < r + FOES[f.type].r && !(hit.get(f) > S.time)) { hit.set(f, S.time + wait); hurtFoe(S, f, dmg, h.slot, (f.x - h.x) * push, (f.y - h.y) * push, false); if (fn) fn(f); } };
   if (hit.size > 80) hit.clear();
   for (let i = 0; i < h.boons[6]; i++) { const b = bladeAt(S, h, i); touch(b.x, b.y, .7, 17 * power(S), .45, 3, paired(h.boons, RIME) && (f => { f.slow = Math.max(f.slow, 1 + h.boons[5] * .5); })); S.shots = S.shots.filter(s => s.slot >= 0 || S.map.boss || Math.hypot(s.x - b.x, s.y - b.y) > .8); }
   if (h.boons[8] && h.dashT > 0) touch(h.x, h.y, 1.3, 45 * h.boons[8] * power(S), .6, 12, paired(h.boons, COMET) && (f => { S.ev.push(['X', f.x, f.y, 2.4]); blast(S, f.x, f.y, 2.4, (16 + 14 * h.boons[3]) * power(S), h.slot, 10, false); }));
}
const treasure = S => Math.round((12 + S.floor * 1.5) * (S.omen === 2 ? 2 : 1));
function uncurse(S, l) {
   S.gold += treasure(S) * 3; const n = 3 + S.heroes.filter(Boolean).length;
   for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = l.x + Math.cos(a) * 5, y = l.y + Math.sin(a) * 5, ok = !hits(S.map, x, y, .8) && sees(S.map, l.x, l.y, x, y), f = spawnFoe(S, i ? 1 : S.floor > 5 ? 3 : 0, ok ? x : l.x, ok ? y : l.y); if (!f) break; if (!i) crown(S, f); f.awake = true; f.stun = .8; S.ev.push(['a', f.x, f.y]); }
}
function hunt(S, up) { // the champion of The Hunt walks in from out of sight
   const t = up[0], L = t ? S.cracks.filter(c => Math.hypot(c.x - t.x, c.y - t.y) > 14) : []; if (!L.length) return;
   const c = L[Math.floor(Math.random() * L.length)], f = spawnFoe(S, S.floor > 4 && Math.random() < .5 ? 3 : 1, c.x, c.y); if (!f) return;
   crown(S, f); f.awake = f.hunter = true; S.ev.push(['H', f.x, f.y, f.elite]);
}
// Meteors called by the Wizard
function stepFalls(S, dt) { S.falls = S.falls.filter(m => { if ((m.t -= dt) > 0) return true; S.ev.push(['X', m.x, m.y, m.r]); blast(S, m.x, m.y, m.r, m.dmg, 3, 16); return false; }); }

const burst = (S, s) => { S.ev.push(['X', s.x, s.y, s.boom]); blast(S, s.x, s.y, s.boom, s.dmg * .6, s.slot, 8, false); };
function stepShots(S, dt) {
   const m = S.map, keep = [];
   for (const s of S.shots) {
      if ((s.life -= dt) <= 0) { if (s.boom && s.k === 10) burst(S, s); continue; }
      if (s.back && s.life < s.back) { const h = S.heroes[s.slot]; if (h) { if (!s.home) { s.home = true; s.hits = null; } const d = Math.hypot(h.x - s.x, h.y - s.y); if (d < 1) continue; s.vx = (h.x - s.x) / d * 19; s.vy = (h.y - s.y) / d * 19; } }
      if (s.seek) {
         let t = null, bd = 9;
         for (const f of S.foes) { const d = Math.hypot(f.x - s.x, f.y - s.y); if (d < bd && f.hp > 0) { bd = d; t = f; } }
         for (const c of S.cracks) if (c.hp > 0) { const d = Math.hypot(c.x - s.x, c.y - s.y) + 2; if (d < bd) { bd = d; t = c; } }
         if (t) { const a = Math.atan2(s.vy, s.vx), b = a + clamp(angDiff(Math.atan2(t.y - s.y, t.x - s.x), a), -s.seek * dt, s.seek * dt), v = Math.hypot(s.vx, s.vy); s.vx = Math.cos(b) * v; s.vy = Math.sin(b) * v; }
      }
      if (s.k === 2) s.r += dt * 1.5;
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (solid(m, s.x, s.y)) { if (s.back && !s.home) { s.x -= s.vx * dt; s.y -= s.vy * dt; s.life = Math.min(s.life, s.back - .001); keep.push(s); continue; } if (s.boom) burst(S, s); S.ev.push(s.slot === 3 ? ['x', s.x, s.y, s.k] : ['p', s.x, s.y, s.slot]); continue; }
      let spent = false;
      if (s.slot >= 0) {
         const strike = (o, r, fn) => {
            if (spent || o.hp <= 0 || Math.hypot(o.x - s.x, o.y - s.y) > r + s.r) return;
            if (s.hits && s.hits.includes(o)) return;
            fn(); if (s.slot === 3) S.ev.push(['x', s.x, s.y, s.k]); (s.hits || (s.hits = [])).push(o); if (s.pierce-- <= 0) { spent = true; if (s.boom) burst(S, s); }
         };
         for (const f of [...S.foes]) strike(f, FOES[f.type].r, () => { // arrows punch, the disc also throws things off its rim, fire shoves hard, lightning locks them up
            const push = { 1: .2, 2: .25, 3: .5, 10: .4 }[s.k] || .06, q = Math.atan2(f.y - s.y, f.x - s.x), rim = s.k === 2 ? 6 : 0; if (s.k === 6 && f.type < 3) f.stun = Math.max(f.stun, .35);
            hurtFoe(S, f, s.dmg, s.slot, s.vx * push + Math.cos(q) * rim, s.vy * push + Math.sin(q) * rim);
         });
         for (const c of S.cracks) strike(c, .9, () => hurtCrack(S, c, s.dmg, s.slot));
      } else for (const h of S.heroes) if (h && !h.down && !spent && Math.hypot(h.x - s.x, h.y - s.y) < s.r + HERO_R && h.dashT <= 0) { hurtHero(S, h, s.dmg); spent = true; }
      if (!spent) keep.push(s);
   }
   // A boss kill inside the loop clears enemy shots, so apply that here too.
   S.shots = S.exit.open && m.boss ? keep.filter(s => s.slot >= 0) : keep;
}

// How each kind rushes in: from how far, seconds to wind up, seconds of rush, speed, and how well it follows you
const RUSH = [{ range: 8.5, wind: .55, time: 1, speed: 10, bend: 1.7 }, { range: 5.5, wind: .34, time: .32, speed: 17, bend: 0 }, null, { range: 10, wind: .75, time: .75, speed: 14, bend: 0 }];
function stepFoes(S, up, dt) {
   const m = S.map, L = S.foes, frozen = S.freeze > 0, fury = S.omen === 4 ? 1.2 : 1, bold = 1 + (S.floor > 4) + (S.floor > 10);
   for (let i = L.length - 1; i >= 0; i--) if (L[i].hp <= 0) L.splice(i, 1);
   for (const f of [...L]) {
      const d = FOES[f.type], rush = RUSH[f.type], size = f.elite ? 1.35 : 1;
      if (f.hp <= 0) continue;
      f.hit = Math.max(0, f.hit - dt); f.stun = Math.max(0, f.stun - dt); f.slow = Math.max(0, f.slow - dt); f.w += dt;
      if (f.kx || f.ky) { slide(m, f, f.kx * dt, f.ky * dt, d.r * .8); const k = Math.exp(-dt * 7); f.kx *= k; f.ky *= k; }
      if (f.type === 4) { stepBoss(S, f, up, frozen ? dt * .35 : dt); continue; }
      if (frozen || f.stun > 0) continue;
      for (const o of L) if (o.id > f.id && o.type !== 4) {
         const x = f.x - o.x, y = f.y - o.y, r = (d.r + FOES[o.type].r) * 1.05, q = x * x + y * y;
         if (q < r * r && q > 1e-6) { const l = Math.sqrt(q), k = (r - l) / l * .3; slide(m, f, x * k, y * k, d.r * .8); slide(m, o, -x * k, -y * k, FOES[o.type].r * .8); }
      }
      let t = null, td = 1e9;
      for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y) * (h.hp < h.max * .35 && f.nerve > .6 ? .75 : 1); if (q < td) { td = q; t = h; } } // the bold ones smell blood
      if (!t || td > (f.hunter ? 200 : f.awake ? 40 : 15)) { f.press = false; continue; }
      td = Math.hypot(t.x - f.x, t.y - f.y);
      const view = td < 17 && sees(m, f.x, f.y, t.x, t.y);
      if (!f.awake) { if (!view) continue; f.awake = true; for (const o of near(S, f, 6)) o.awake = true; }
      const ux = (t.x - f.x) / (td || 1), uy = (t.y - f.y) / (td || 1), dts = dt * (f.slow > 0 ? .55 : 1) * (f.elite === 1 ? 1.4 : 1) * fury;
      let sp = d.speed * (1 + Math.min(.35, S.floor * .02)), [dx, dy] = view ? [ux, uy] : downhill(m, S.flow, f.x, f.y);
      f.cd -= dts; f.mt -= dts; f.wary -= dt;

      // Every half second or so it changes its mind. Only a few may press one hero at a time, the rest look for an opening.
      if ((f.think -= dt) <= 0) {
         f.think = .35 + Math.random() * .7; if (Math.random() < .3) f.side = -f.side;
         let busy = 0; for (const o of L) if (o !== f && o.press && o.prey === t.slot && o.type !== 2) busy++;
         f.press = busy < bold + 1 && (f.elite > 0 || Math.random() < .45 + f.nerve * .45); f.prey = t.slot;
         if (f.type < 3 && !f.elite && !f.fled && f.hp < f.max * .35 && f.nerve < .4) { f.fled = true; f.run = 1.3 + Math.random(); for (const o of near(S, f, 13)) o.awake = true; } // the timid run for help
      }
      // The quick ones watch for blows. They step off the line of a shot, or out of reach of a sword.
      if (f.wary <= 0 && f.type < 2 && f.mode === 0 && view) {
         const skill = (f.type ? .3 : .16) + Math.min(.25, S.floor * .02); let dodge = 0;
         for (const o of S.shots) if (o.slot >= 0) { const x = f.x - o.x, y = f.y - o.y, v = Math.hypot(o.vx, o.vy) || 1, on = (x * o.vx + y * o.vy) / v; if (on > .5 && on < 5) { const off = (x * o.vy - y * o.vx) / v; if (Math.abs(off) < .9) { dodge = 1; if (Math.random() < skill) { const k = off > 0 ? 1 : -1; f.kx = o.vy / v * k * 13; f.ky = -o.vx / v * k * 13; } break; } } }
         if (!dodge) for (const h of up) if (h.strike > 0 && Math.hypot(h.x - f.x, h.y - f.y) < 5) { dodge = 1; if (Math.random() < skill) { f.kx = -ux * 13; f.ky = -uy * 13; } }
         if (dodge) f.wary = .7 + Math.random() * 1.2;
      }

      if (f.run > 0) { f.run -= dt; if (view) { dx = -ux; dy = -uy; } sp *= 1.1; }
      else if (f.type === 2) { // Demons keep their distance, slide sideways, and aim where you are going
         if (f.mode === 1) { sp = 0; if (f.mt <= 0) {
            f.mode = 0; f.cd = 1.7 + Math.random() * 1.3; const v = 10, lead = td / v * (.4 + Math.random() * .6), a = Math.atan2(t.y + t.vy * lead - f.y, t.x + t.vx * lead - f.x), way = Math.random();
            for (const [o, k] of way < .5 ? [[0, 1]] : way < .8 ? [[-.28, 1], [0, 1], [.28, 1]] : [[0, 1], [.07, .8], [-.07, .65]]) shoot(S, { k: 4, x: f.x, y: f.y, vx: Math.cos(a + o) * v * k, vy: Math.sin(a + o) * v * k, dmg: d.dmg, life: 2.4, r: .4 }); S.ev.push(['w', f.x, f.y]);
         } }
         else if (view) { const want = 7.5 + f.nerve * 2, k = clamp((td - want) / 2, -1, 1); [dx, dy] = [ux * k - uy * f.side * .8, uy * k + ux * f.side * .8]; if (f.cd <= 0) { f.mode = 1; f.mt = .4; } }
      } else if (f.mode === 1) { sp = 0; if (rush.bend || f.type === 3 && f.mt > .2) f.a = Math.atan2(uy, ux); if (f.mt <= 0) { f.mode = 2; f.mt = rush.time; f.struck = false; } }
      else if (f.mode === 2) { if (rush.bend) f.a += clamp(angDiff(Math.atan2(uy, ux), f.a), -rush.bend * dt, rush.bend * dt); dx = Math.cos(f.a); dy = Math.sin(f.a); sp = rush.speed; if (f.mt <= 0) { f.mode = 0; f.mt = 1.2 + Math.random() * 1.6; } }
      else if (view) {
         if (f.type === 3 && td < 4 && f.cd <= 0 && f.nerve > .3) { zone(S, f.x + ux, f.y + uy, 3.3, .85, 22, 0); f.cd = 3.2; f.stun = .9; continue; } // a ground slam against anyone who stays close
         if (f.press && td < rush.range && f.mt <= 0) { f.mode = 1; f.mt = rush.wind; f.a = Math.atan2(uy, ux); f.press = false; f.think = rush.wind + rush.time + .3; }
         else if (f.press) { if (td < 2.4 && f.type !== 3) sp = 0; }
         else { // circle at a distance. Grunts work their way round behind you.
            const ring = (f.type === 3 ? 4.5 : 5.2) + f.nerve * 2.2, now = Math.atan2(-uy, -ux); if (f.type === 1 && f.nerve > .35) { const b = angDiff(t.a + Math.PI, now); if (Math.abs(b) > .5) f.side = Math.sign(b); }
            const a = now + f.side * .5, x = t.x + Math.cos(a) * ring - f.x, y = t.y + Math.sin(a) * ring - f.y, l = Math.hypot(x, y) || 1; dx = x / l; dy = y / l; sp *= .85;
         }
      }
      if (sp) { const free = slide(m, f, dx * sp * dts, dy * sp * dts, d.r * .8); if (!free) { if (f.mode === 2) { f.mode = 0; f.mt = 2; f.stun = f.type === 3 ? .9 : .3; if (f.type === 3) S.ev.push(['m', f.x, f.y]); } else f.side = -f.side; } }
      if (f.mode !== 2 && !(f.mode === 1 && f.type === 3)) f.a += clamp(angDiff(Math.atan2(uy, ux), f.a), -9 * dt, 9 * dt);
      const gap = d.r * size + HERO_R + .2;
      if (td < gap && f.mode !== 2) { const k = Math.min(gap - td, 7 * dt) / (td || 1); slide(m, f, (f.x - t.x) * k, (f.y - t.y) * k, d.r * .8); }
      if (f.mode === 2 && !f.struck) { for (const h of up) if (Math.hypot(h.x - f.x, h.y - f.y) < gap + .15) { f.struck = true; if (!h.inv) hurtHero(S, h, d.dmg * (f.elite ? 1.4 : 1)); } }
      else if (f.mode === 0 && td < gap + .15 && f.cd <= 0) { if (!t.inv) hurtHero(S, t, d.dmg * .6); f.cd = 1.1; f.press = false; }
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
// A boss picks what to do by what it sees: who is near, who hides far off, whether you stand together, and what has hurt you before.
// f.mv is the attack, f.mode the pose the drawing knows: 0 roam, 1 and 2 the first great attack, 3 the second.
// Its health has three acts. Each opens more attacks and shorter rests. Every third attack leaves it winded: strike then.
const LEAD = 14, PLAYS = [
   [{ mode: 1, t: .65, far: 3 }, { mode: 3, t: 2.8 }, { mode: 3, t: 3, near: 3, act: 1 }, { mode: 3, t: 2.9, far: 1.5, act: 1 }], // leap, fault lines, ring quake, boulder rain
   [{ mode: 1, t: .8, near: 2.5 }, { mode: 3, t: 2.8 }, { mode: 3, t: 3.2, act: 1 }, { mode: 3, t: 3, far: 2, act: 1 }],          // breath, pyres, burning lanes, spiral
   [{ mode: 1, t: 1, far: 2 }, { mode: 3, t: 2.8, act: 1 }, { mode: 3, t: 2.8, near: 1.5 }, { mode: 3, t: 3.2, far: 2, act: 1 }], // reap from behind, raise the dead, crossed scythes, the toll
   [{ mode: 1, t: 1.5, near: 1.5 }, { mode: 3, t: 2.8 }, { mode: 3, t: 3, act: 1 }, { mode: 3, t: 3, pack: 3, act: 1 }],         // cross of light, judgement, wall of feathers, closing ring
];
function stepBoss(S, f, up, dt) {
   const c = S.map.exit, kind = wingOf(S.floor), act = f.hp > f.max * .66 ? 0 : f.hp > f.max * .33 ? 1 : 2, rage = act === 2, was = f.mt; f.mt -= dt; f.cd -= dt; f.weak = Math.max(0, f.weak - dt);
   // A player who takes over as host knows only what was sent, so fill in the rest
   f.act ??= act; f.good ??= {}; f.mv ??= f.mode === 3 ? 1 : 0; f.sweep ??= 1; f.count ??= 0;
   let t = up[0], td = 1e9; for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y); if (q < td) { td = q; t = h; } }
   if (!t) return;
   const ahead = (h, s) => ({ x: clamp(h.x + h.vx * s, c.x - 24, c.x + 24), y: clamp(h.y + h.vy * s, c.y - 20, c.y + 20) });
   const aim = Math.atan2(t.y - f.y, t.x - f.x), over = f.mt <= 0, past = v => was > v && f.mt <= v;
   const say = n => S.ev.push(['y', f.x, f.y, kind * 10 + n]), go = (m, t) => { f.mode = m; f.mt = t; }, turn = (to, v) => { f.a += clamp(angDiff(to, f.a), -v * dt, v * dt); };
   const bound = () => { f.x = clamp(f.x, c.x - 21, c.x + 21); f.y = clamp(f.y, c.y - 17, c.y + 17); };
   const move = (x, y, v) => { const q = Math.hypot(x - f.x, y - f.y) || 1, k = Math.min(1, v * dt / q); f.x += (x - f.x) * k; f.y += (y - f.y) * k; bound(); f.step = (f.step || 0) + Math.min(q, v * dt); };
   const stride = len => { if (f.step > len) { f.step = 0; say(2); } };
   const volley = (k, n, gap, v, o, at = aim) => { for (let i = 0; i < n; i++) { const a = at + (i - (n - 1) / 2) * gap; shoot(S, { k, x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 3.2, ...o }); } S.ev.push(['w', f.x, f.y, kind + 1]); };
   const lead = v => { const p = ahead(t, td / v * .7); return Math.atan2(p.y - f.y, p.x - f.x); };
   const call = (type, n) => { n = Math.min(n, 5 + up.length - S.foes.length); for (let i = 0; i < n; i++) { const o = spawnFoe(S, type, f.x + Math.cos(i * 2.4) * 3, f.y + Math.sin(i * 2.4) * 3); if (o) { o.awake = true; S.ev.push(['a', o.x, o.y]); } } };
   const rest = () => { go(0, [2.6, 2, 1.5][act]); if (++f.count % 3 === 0) { f.weak = f.mt = 2.8; S.ev.push(['Z', f.x, f.y]); } };
   const next = () => {
      let far = 0, close = 0; for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y); if (q > 9) far++; if (q < 5) close++; }
      const tight = up.length > 1 && up.every(h => Math.hypot(h.x - t.x, h.y - t.y) < 6), L = PLAYS[kind];
      const w = L.map((p, i) => (p.act || 0) > act ? 0 : (i === f.mv ? .25 : 1) * (far && p.far || 1) * (close && p.near || 1) * (tight && p.pack || 1) * (1 + (f.good[i] || 0)));
      let k = Math.random() * w.reduce((a, b) => a + b), i = 0; while (i < 3 && (k -= w[i]) > 0) i++;
      f.mv = i; f.hops = 0; f.sweep = Math.random() < .5 ? -1 : 1; f.gap = Math.random() * 6.283; go(L[i].mode, L[i].t); say(0);
   };
   if (act > f.act) { // a new act: it shakes off the shots around it, calls for help, and strikes again at once
      f.act = act; f.weak = 0; S.shots = S.shots.filter(s => s.slot >= 0); S.zones = []; S.ev.push(['Y', f.x, f.y, kind, act]); call([1, 2, 1, 0][kind], 2 + (up.length > 2)); go(0, 1);
   }
   if (f.weak > 0) return; // winded: it neither moves nor strikes
   if (td > LEAD && f.mode !== 2) move(t.x, t.y, 9); // never out of sight of the one it hunts

   const M = f.mode, V = f.mv, drop = (x, y, r, t, dmg, look) => zone(S, x, y, r, t, dmg, look);
   if (kind === 0) { // The Gatekeeper trudges, hurls boulders, leaps to crush, and breaks the floor
      if (M === 0) { turn(aim, 2.4); if (td > 2.6) { move(t.x, t.y, 3 + act * .5); stride(1.9); } if (f.cd <= 0) { f.cd = 2.6 - act * .35; volley(7, 3 + act, .3, 9, { dmg: 15, r: .65 }, lead(9)); } if (over) next(); }
      else if (M === 1) { turn(aim, 6); if (over) { go(2, .8); const p = ahead(t, .55); f.lx = clamp(p.x, c.x - 21, c.x + 21); f.ly = clamp(p.y, c.y - 17, c.y + 17); drop(f.lx, f.ly, 4.3, .8, 26, 0); } }
      else if (M === 2) { const k = Math.min(1, dt / Math.max(dt, was)); f.x += (f.lx - f.x) * k; f.y += (f.ly - f.y) * k; if (over) { say(1); volley(7, 8, 6.283 / 8, 8, { dmg: 12, r: .5, life: 1.3 }); if (++f.hops <= act) go(1, .45); else rest(); } }
      else {
         turn(aim, 3);
         if (V === 2) { for (let i = 0; i < 3 + (act > 1); i++) if (past(2.3 - i * .5)) { say(1); const r = 3.2 + i * 3.4, n = Math.round(r * 2.1), g = f.gap + i * 1.9; for (let j = 0; j < n; j++) { const a = j / n * 6.283; if (Math.abs(angDiff(a, g)) > .5) drop(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r, 1.7, .75, 18, 0); } } } // rings run outward, each with one gap
         else if (V === 3) { for (let i = 0; i < 5; i++) if (past(2.4 - i * .4)) { say(2); for (const h of up) { const p = ahead(h, .7 * Math.random() + .3); drop(p.x, p.y, 2.2, .95, 20, 0); } } }
         else if (past(2.1) || act && past(1)) { say(1); for (const h of up) { const a = Math.atan2(h.y - f.y, h.x - f.x); for (let i = 1; i < 9; i++) drop(f.x + Math.cos(a) * (1 + i * 2.1), f.y + Math.sin(a) * (1 + i * 2.1), 1.5, .3 + i * .12, 18, 0); } }
         if (over) rest();
      }
   } else if (kind === 1) { // The Burning King stalks round the hall, sweeps it with breath, and sets the floor alight
      if (M === 0) { const a = f.w * .3; turn(aim, 3); move((c.x + Math.cos(a) * 8 + t.x) / 2, (c.y + Math.sin(a) * 6 + t.y) / 2, 4.2 + act * .5); stride(2.4); if (f.cd <= 0) { f.cd = 1.6 - act * .2; volley(8, 3 + act, .22, 10.5, { dmg: 11, r: .45 }, lead(10.5)); } if (over) next(); }
      else if (M === 1) { turn(aim - f.sweep * 1.1, 5); if (td > 7) move(t.x, t.y, 6); if (over) { go(2, 2.4); say(1); } }
      else if (M === 2) { f.a += f.sweep * (.9 + act * .15) * dt; for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y); if (q < 10.5 && Math.abs(angDiff(Math.atan2(h.y - f.y, h.x - f.x), f.a)) < .36) hurtHero(S, h, 16); } if (over) { if (rage && !f.hops++) { f.sweep = -f.sweep; go(1, .5); } else rest(); } }
      else {
         turn(aim, 3);
         if (V === 2) { for (let i = 0; i < 2 + act; i++) if (past(2.6 - i * .75)) { say(2); const flat = (i + (f.gap > 3)) % 2; for (let u = -20 + i % 2 * 3.4; u <= 20; u += 6.8) for (let v = -20; v <= 20; v += 3.2) drop(c.x + (flat ? v : u), c.y + (flat ? u : v), 1.7, 1.05, 18, 1); } } // lanes of fire, then the spaces between
         else if (V === 3) { for (let u = 2.6; u > .3; u -= .16) if (past(u)) { f.gap += .37 * f.sweep; volley(8, 2 + (act > 1), 6.283 / (2 + (act > 1)), 8.5, { dmg: 10, r: .42 }, f.gap); } }
         else for (const v of rage ? [2.2, 1.75, 1.3, .85, .4] : [2.2, 1.5, .8]) if (past(v)) for (const h of up) { const p = ahead(h, .5); drop(p.x, p.y, 2, .85, 20, 1); const a = Math.random() * 6.283; drop(h.x + Math.cos(a) * 4.5, h.y + Math.sin(a) * 4.5, 2, 1, 20, 1); }
         if (over) rest();
      }
   } else if (kind === 2) { // Death drifts, vanishes and reaps from behind, crosses his scythes, and tolls for one of you
      if (M === 0) { turn(aim, 3); if (td > 5) { move(t.x, t.y, 3.8 + act * .4); stride(4); } if (f.cd <= 0) { f.cd = 1.5 - act * .2; volley(5, 5 + act * 2, .22, 9.5, { dmg: 11, r: .42 }, lead(9.5)); } if (over) next(); }
      else if (M === 1) { if (past(.55)) { const h = [...up].sort((a, b) => a.hp / a.max - b.hp / b.max)[Math.random() < .5 ? 0 : Math.floor(Math.random() * up.length)]; f.x = h.x - Math.cos(h.a) * 2.6; f.y = h.y - Math.sin(h.a) * 2.6; bound(); f.a = Math.atan2(h.y - f.y, h.x - f.x); drop(f.x, f.y, 4.6, 1.1, 28, 2); } if (over) go(2, .95); }
      else if (M === 2) { if (past(.45)) say(1); if (over) { if (++f.hops <= 1 + act) { go(1, .9); say(0); } else rest(); } }
      else {
         turn(aim, 3);
         if (V === 1) { if (past(1.9)) { say(3); call(1, 2 + up.length); if (act > 1) call(0, 2); } if (past(1)) volley(5, 18, 6.283 / 18, 7, { dmg: 11, r: .42 }, 0); }
         else if (V === 3) { const h = up[Math.floor(f.gap * 10) % up.length]; for (let u = 2.9; u > .3; u -= .34) if (past(u)) { const p = ahead(h, .35); drop(p.x, p.y, 2.1, .7, 20, 2); } } // the toll follows one hero: keep running
         else for (const v of act ? [2.2, 1.4, .7] : [2.1, 1.1]) if (past(v)) { say(1); for (const h of up) { const o = Math.random() * 1.57; for (let i = -4; i <= 4; i++) for (const a of [o, o + 1.5708]) if (i || a === o) drop(h.x + Math.cos(a) * i * 2.1, h.y + Math.sin(a) * i * 2.1, 1.35, .9, 20, 2); } }
         if (over) rest();
      }
   } else { // The Seraph wheels overhead shedding feathers, turns a cross of light, and closes the sky on you
      if (M === 0) { const a = f.w * .5; turn(aim, 3); move((c.x + Math.cos(a) * 13 + t.x) / 2, (c.y + Math.sin(a) * 9 + t.y) / 2, 8); stride(6); if (f.cd <= 0) { f.cd = 1.2 - act * .15; f.ring = (f.ring || 0) + .21; volley(9, 9 + act, 6.283 / (9 + act), 7.5, { dmg: 10, r: .35 }, f.ring); } if (over) next(); }
      else if (M === 1) { move((c.x + t.x) / 2, (c.y + t.y) / 2, 13); if (over) { go(2, 3.2 + act * .6); say(1); } }
      else if (M === 2) { f.a += f.sweep * (.44 + act * .08) * dt; for (const h of up) { const q = Math.hypot(h.x - f.x, h.y - f.y), a = angDiff(Math.atan2(h.y - f.y, h.x - f.x), f.a), off = a - Math.round(a / 1.5708) * 1.5708; if (q < 24 && q * Math.abs(Math.sin(off)) < .8) hurtHero(S, h, 18); } if (over) rest(); }
      else {
         turn(aim, 3);
         if (V === 2) { for (let i = 0; i < 3 + act; i++) if (past(2.6 - i * .5)) { const g = aim + (Math.random() - .5) * 1.1; for (let j = -9; j <= 9; j++) if (Math.abs(aim + j * .15 - g) > .26) shoot(S, { k: 9, x: f.x, y: f.y, vx: Math.cos(aim + j * .15) * 8.5, vy: Math.sin(aim + j * .15) * 8.5, dmg: 12, r: .35, life: 3 }); S.ev.push(['w', f.x, f.y, 4]); } } // a wall with one way through
         else if (V === 3) { for (const v of act > 1 ? [2.4, 1.5, .6] : [2.4, 1.2]) if (past(v)) { say(2); for (const h of up) { const g = Math.random() * 6.283; for (let j = 0; j < 9; j++) { const a = j / 9 * 6.283; if (Math.abs(angDiff(a, g)) > .5) drop(h.x + Math.cos(a) * 4, h.y + Math.sin(a) * 4, 1.7, .8, 18, 3); } drop(h.x, h.y, 2.6, 1.35, 22, 3); } } }
         else for (const v of rage ? [2.3, 1.8, 1.3, .8, .3] : [2.2, 1.5, .8]) if (past(v)) { for (const h of up) { const p = ahead(h, .45); drop(p.x, p.y, 1.9, .95, 20, 3); } const o = Math.random() * 6; for (let i = 0; i < 7; i++) drop(c.x + Math.cos(o + i * .9) * (4 + v * 4), c.y + Math.sin(o + i * .9) * (4 + v * 3), 1.9, 1.15, 20, 3); }
         if (over) rest();
      }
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
      c.t = [4, 3.4, 6, 10][c.type] * (1.15 - n * .1) * Math.max(.65, 1 - S.floor * .025) * (.8 + Math.random() * .4);
      if (S.foes.filter(f => f.awake).length >= 5 + n * 3 + Math.floor(S.floor / 4)) continue; // a fight you can read, not a flood
      const a = Math.random() * 6.283; let x = c.x + Math.cos(a), y = c.y + Math.sin(a);
      if (hits(S.map, x, y, .8)) { x = c.x; y = c.y; }
      const f = spawnFoe(S, c.type, x, y); if (f) { f.awake = true; S.ev.push(['a', x, y]); }
   }
}

// ---------- wire format: small integer arrays ----------
const q = v => Math.round(v * 50), uq = v => v / 50, qa = v => Math.round(v * 100);
const PHASES = ['play', 'down', 'over', 'pick'];
export function packFast(S) {
   const H = S.heroes.map(h => h ? [q(h.x), q(h.y), qa(h.a), Math.ceil(h.hp), h.max, Math.round(h.charge), (h.down ? 1 : 0) | (h.fire ? 2 : 0) | (h.inv > .4 ? 4 : 0) | (h.dashT > 0 ? 8 : 0), Math.round(h.rev * 100), h.relic, Math.ceil(h.relicT), h.kills, h.score, h.potions] : 0);
   const F = [], B = [];
   for (const f of S.foes) if (f.hp > 0) F.push(f.id, f.type, q(f.x), q(f.y), qa(f.a), Math.ceil(f.hp / f.max * 100), (f.hit > 0 ? 1 : 0) | f.mode << 1 | (f.stun > 0 ? 8 : 0) | f.elite << 4 | (f.weak > 0 ? 128 : 0) | (f.slow > 0 ? 256 : 0), Math.round(f.max));
   for (const s of S.shots) B.push(s.id, s.k, q(s.x), q(s.y), q(s.vx), q(s.vy), s.slot, Math.round(s.r * 100));
   return { fl: S.floor, sd: S.seed, H, F, B, z: S.braziers.map(b => Math.round(b.p * 100)), c: S.cracks.map(c => Math.max(0, Math.round(c.hp / c.max * 100))), g: [S.xp, S.score, S.embers, qa(S.freeze), qa(S.exitT), PHASES.indexOf(S.phase), qa(S.phaseT), S.gold] };
}
export function packSlow(S) {
   return { from: S.from, kit: S.heroes.map(h => h ? [h.boons, h.meta, h.offer, h.pick] : 0), names: S.heroes.map(h => h ? h.name : 0), loot: S.loot.flatMap(l => [l.id, l.k, q(l.x), q(l.y)]), lit: S.braziers.map(b => b.lit ? 1 : 0), open: S.exit.open ? 1 : 0 };
}
export function blankState(seed, floor) {
   const S = newGame(seed); setFloor(S, floor); S.foes = []; S.ev = []; return S;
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
      h.hp = a[3]; h.max = a[4]; h.charge = a[5]; h.down = !!(a[6] & 1); h.inv = a[6] & 4 ? .5 : 0; h.rev = a[7] / 100; h.relic = a[8]; h.relicT = a[9]; h.kills = a[10]; h.score = a[11]; h.potions = a[12];
   });
   const old = new Map(S.foes.map(f => [f.id, f])); S.foes = [];
   for (let i = 0; i < p.F.length; i += 8) {
      const id = p.F[i], x = uq(p.F[i + 2]), y = uq(p.F[i + 3]); let f = old.get(id);
      if (!f) f = { id, type: p.F[i + 1], x, y, a: p.F[i + 4] / 100, max: p.F[i + 7], cd: 1, hit: 0, kx: 0, ky: 0, mt: 2, w: id % 7, side: id % 2 ? 1 : -1, nerve: id * .37 % 1, think: 0, wary: 0 };
      f.tx = f.lx = x; f.ty = f.ly = y; f.ta = p.F[i + 4] / 100; f.hp = f.max * p.F[i + 5] / 100; f.hit = p.F[i + 6] & 1 ? .1 : 0; f.mode = p.F[i + 6] >> 1 & 3; f.stun = p.F[i + 6] & 8 ? .3 : 0; f.elite = p.F[i + 6] >> 4 & 7; f.weak = p.F[i + 6] & 128 ? .3 : 0; f.slow = p.F[i + 6] & 256 ? .3 : 0; f.awake = true;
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
   [S.xp, S.score, S.embers] = p.g; S.freeze = p.g[3] / 100; S.exitT = p.g[4] / 100; S.phase = PHASES[p.g[5]]; S.phaseT = p.g[6] / 100; S.gold = p.g[7];
}
export function applySlow(S, p) { // sent by a stranger's browser, so powers are kept within limits
   p.names.forEach((n, i) => { const h = S.heroes[i]; if (n && h) { const [b, m, o, k] = p.kit[i]; h.name = n; h.boons = BOONS.map((_, j) => clamp(b[j] | 0, 0, 3)); h.meta = cleanMeta(m); h.offer = o.filter(j => BOONS[j]); h.pick = k | 0; } }); S.from = p.from;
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
   inp.pick = S.phase === 'pick' ? Math.floor(Math.random() * 3) : undefined;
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
      if (h.potions && (S.foes.filter(f => Math.hypot(f.x - h.x, f.y - h.y) < 9).length > 3 || h.hp < h.max * .35 || t.type === 4) && Math.random() < .03) inp.spec++;
   } else { inp.fire = false; inp.dash = false; if (inp.mx || inp.my) inp.a = Math.atan2(inp.my, inp.mx); }
   // Step out of marked floor
   for (const z of S.zones) { const x = h.x - z.x, y = h.y - z.y, d = Math.hypot(x, y); if (d < z.r + .8) { inp.mx = x / (d || 1); inp.my = y / (d || 1); if (z.t < .3 && Math.random() < .1) inp.dash = true; break; } }
   return inp;
}
