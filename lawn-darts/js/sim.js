// Lawn Darts '88: the rules. No drawing, no sound, no browser. The state is plain data, so it can be sent to guests.
export const G = 9.8, LINE = 6.5, LOFT = .84, HAND = 1.35, RING = .62, BULL = .17, NEAR = .75, NERVE = 1.6;
export const BOUNDS = { x: 8, z0: -11.5, z1: 4 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, hyp = Math.hypot;
export const SIDE = .24; // the throwing hand
// Pull distance, 0 to 1, to power, so the landing spot moves evenly across the lawn
export const pullToPower = u => (Math.sqrt(38 + clamp(u, 0, 1) * 130) - 6.5) / 8.5;
export const speedOf = p => 6.5 + clamp(p, 0, 1) * 8.5;

// Everybody at this party is an adult. Even we have a line.
export const PEOPLE = [
   { name: 'Randy', bio: 'Says he can throw a dart over them mountains.', color: 0xe8402a },
   { name: 'Debbie', bio: 'Her perm is load-bearing.', color: 0xff5fa8 },
   { name: 'Chad', bio: 'His father is a lawyer. You will meet him.', color: 0x35c4b5 },
   { name: 'Tammy', bio: 'Feel the burn. Then apply pressure to it.', color: 0x9a5cff },
   { name: 'Walt', bio: 'Survived Korea. Might not survive brunch.', color: 0xffb52e },
   { name: 'Kowalski', bio: 'HOA president. Nobody is rooting for him.', color: 0x4f8cff },
];
export const AGENT = 6;

// npc: who, how they move (loiter, cross, circle, dance), and why it is fine to hit them (mark).
export const YARDS = [
   { name: "Randy's Backyard", date: 'May 30, 1988', sky: 'gold', goal: 8, darts: 6, wind: 0, hoops: [{ x: 0, z: -4 }], npcs: [{ who: 4, x: -4.6, z: -5, go: 'loiter' }, { who: 0, x: 3.4, z: -7, go: 'loiter', mark: 'never gave back your hedge trimmer' }], props: [['gnome', -2.2, -6], ['cooler', 5.6, -3], ['flamingo', -6, -8.5]] },
   { name: 'Flamingo Estates', date: 'June 11, 1988', sky: 'dusk', goal: 12, darts: 6, wind: .7, hoops: [{ x: 1.2, z: -5.5 }], npcs: [{ who: 1, x: -3, z: -7, go: 'loiter' }, { who: 2, x: 4.6, z: -5, go: 'loiter', mark: 'called your Camaro "cute"' }], props: [['flamingo', -2.4, -4.5], ['flamingo', -3, -5.2], ['flamingo', 3.4, -8], ['flamingo', 2.9, -7.2], ['pool', -5.3, -8.4]] },
   { name: 'The Potluck', date: 'June 25, 1988', sky: 'gold', goal: 13, darts: 6, wind: -.4, dog: 1, hoops: [{ x: -.6, z: -6 }], npcs: [{ who: 1, x: -5, z: -4.6, go: 'cross' }, { who: 4, x: 5, z: -7.2, go: 'cross' }, { who: 5, x: 2, z: -8.6, go: 'loiter', mark: 'brought raisins in the potato salad' }], props: [['melon', -3.6, -7.6], ['melon', 3.8, -4.2], ['grill', 5.4, -8], ['gnome', 1.6, -5]] },
   { name: 'Fourth of July', date: 'July 4, 1988', sky: 'night', goal: 15, darts: 7, wind: .5, works: 1, hoops: [{ x: 0, z: -6.5 }], npcs: [{ who: 0, x: -2.6, z: -8, go: 'loiter', mark: 'is holding lit fireworks' }, { who: 2, x: 2.8, z: -5.2, go: 'loiter' }, { who: 3, x: 4, z: -8.4, go: 'loiter' }], props: [['grill', -1.9, -8.6], ['cooler', -5, -5], ['boombox', 5, -5.6], ['grill', 6, -9]] },
   { name: 'Jazzercise Outdoors', date: 'July 16, 1988', sky: 'dusk', goal: 16, darts: 7, wind: 0, hoops: [{ x: 0, z: -6.8 }], npcs: [{ who: 3, x: 0, z: -4.6, go: 'dance', mark: 'is the one who started this' }, { who: 1, x: -2.2, z: -5.4, go: 'dance' }, { who: 1, x: 2.2, z: -5.4, go: 'dance' }, { who: 4, x: 0, z: -8.6, go: 'dance' }], props: [['boombox', -4.4, -4], ['flamingo', 5, -7], ['gnome', -3.6, -8]] },
   { name: 'Hoop on a Skateboard', date: 'July 30, 1988', sky: 'gold', goal: 15, darts: 7, wind: .8, dog: 1, hoops: [{ x: 0, z: -5.8, amp: 2.4, sp: .8 }], npcs: [{ who: 2, x: 5, z: -7.6, go: 'loiter', mark: 'put the hoop on a skateboard' }, { who: 4, x: -5, z: -6.8, go: 'loiter' }], props: [['gnome', -2.8, -7.4], ['gnome', 0, -7.4], ['gnome', 2.8, -7.4], ['pool', -5.6, -9.2]] },
   { name: 'HOA Inspection', date: 'August 13, 1988', sky: 'dusk', goal: 17, darts: 7, wind: -.8, hoops: [{ x: -1, z: -6.6 }], npcs: [{ who: 5, x: -1, z: -6.6, go: 'circle', mark: 'measured your grass with a ruler' }, { who: 0, x: 4.6, z: -5.4, go: 'loiter' }, { who: 1, x: -5.4, z: -8, go: 'cross' }], props: [['flamingo', .8, -8.6], ['flamingo', 1.6, -8.6], ['flamingo', 2.4, -8.6], ['grill', -4.6, -4.4], ['gnome', 3.4, -7.4]] },
   { name: 'Block Party', date: 'September 3, 1988', sky: 'night', goal: 19, darts: 8, wind: .6, dog: 1, hoops: [{ x: -2.4, z: -5.4 }, { x: 2.6, z: -7.6, r: .8 }], npcs: [{ who: 0, x: 0, z: -6, go: 'loiter' }, { who: 1, x: -4.4, z: -7.6, go: 'cross' }, { who: 2, x: 4.6, z: -5, go: 'loiter', mark: 'will not stop playing the saxophone' }, { who: 3, x: 1, z: -8.8, go: 'dance' }, { who: 4, x: -5, z: -4.4, go: 'loiter' }], props: [['grill', .4, -8], ['boombox', -5.8, -6], ['melon', 5.4, -8.6], ['cooler', 3.8, -4], ['grill', -3.6, -8.8]] },
   { name: 'The Wake', date: 'October 29, 1988', sky: 'dusk', goal: 20, darts: 8, wind: -1, hoops: [{ x: .4, z: -7.4, amp: 1.5, sp: .55 }], npcs: [{ who: 4, x: -2, z: -6, go: 'loiter' }, { who: 1, x: 2.4, z: -5.8, go: 'loiter' }, { who: 5, x: 0, z: -9.4, go: 'cross', mark: 'is billing the widow for lawn damage' }, { who: 2, x: 4.8, z: -8, go: 'cross' }], props: [['melon', -4.4, -8.4], ['grill', 4.6, -4.6], ['gnome', -3.2, -4.6], ['gnome', 3, -9]] },
   { name: 'One Day Before the Ban', date: 'December 18, 1988', sky: 'snow', goal: 22, darts: 8, wind: .9, hoops: [{ x: 0, z: -7.2, amp: 1.9, sp: .7 }], npcs: [{ who: AGENT, x: -1.6, z: -6, go: 'circle', mark: 'is from the government' }, { who: AGENT, x: 4, z: -5, go: 'cross', mark: 'is from the government' }, { who: AGENT, x: -4.6, z: -8.4, go: 'cross', mark: 'is from the government' }, { who: 4, x: 3, z: -8.6, go: 'loiter' }], props: [['gnome', -2.6, -4.6], ['flamingo', 5.4, -7.4], ['grill', -5.4, -5], ['grill', 1.8, -9.4]] },
];

export const PERKS = {
   extra: { name: 'One for the Road', text: 'One more dart in every yard.', max: 3 },
   eye: { name: "Dad's Eye", text: 'The landing ring allows for the wind.', max: 1 },
   uncle: { name: 'Uncle With a Law Degree', text: 'Drops one lawsuit. He owes you for the boat.', max: 9 },
   hula: { name: 'Hula Hoop', text: 'Every hoop is a quarter bigger.', max: 2 },
   magnet: { name: 'Magnet Tip', text: 'Darts pull toward the hoop on the way down.', max: 2 },
   lead: { name: 'Lead Core', text: 'Wind does nothing, and darts go through people.', max: 1 },
   beer: { name: 'Liquid Courage', text: 'All points up by half. Your aim sways.', max: 1 },
   streak: { name: 'Hot Hand', text: 'Start every yard with a double streak.', max: 1 },
   propane: { name: 'Extra Propane', text: 'Bigger grill blasts. Nobody can prove it was you.', max: 1 },
   waiver: { name: 'Signed Waivers', text: 'The first bystander in every yard is free.', max: 1 },
   steady: { name: 'Steady Hands', text: 'The perfect release window is twice as wide.', max: 1 },
};
export const PROPS = { // size, height, points
   gnome: { r: .24, h: .62, pts: 1 }, flamingo: { r: .2, h: 1, pts: 2 }, melon: { r: .42, h: 1.02, pts: 2 }, cooler: { r: .38, h: .5, pts: 1 },
   boombox: { r: .36, h: .62, pts: 1 }, grill: { r: .36, h: 1.1, pts: 2 }, pool: { r: 1.15, h: .35, pts: 1 },
};
export const MAXLAW = 3, SPREAD = .1;

let uid = 1;
const actor = o => ({ id: uid++, k: 'p', who: 0, name: '', x: 0, z: 0, f: 0, an: 'idle', at: 0, mx: 0, mz: 0, stuck: [], lost: 0, tape: 0, score: 0, hits: 0, ouch: 0, nerve: 0, bot: 0, hx: 0, hz: 0, go: '', mark: '', seed: Math.random() * 99, ...o });
const base = o => ({ mode: 'solo', t: 0, ph: 'intro', pt: 0, actors: [], props: [], hoops: [], darts: [], wind: 0, left: 0, sky: 'gold', works: 0, ev: [], streak: 0, panic: 0, gory: 0, dart: 1, ...o });
const mkHoop = h => ({ x: h.x, z: h.z, cx: h.x, amp: h.amp || 0, sp: h.sp || 0, r: h.r || RING });
const mkProps = l => l.map(([type, x, z], i) => ({ id: i, type, x, z, ok: 1 }));
const has = (S, p) => S.run?.perks.filter(q => q === p).length || 0;

// ---------- starting ----------
export const newRun = (who, name) => ({ who, name, yard: 0, score: 0, law: 0, perks: [], hits: 0, rings: 0, best: 0, tries: 0 });
export function newSolo(run) {
   const Y = YARDS[run.yard], S = base({ mode: 'solo', run, yard: run.yard, name: Y.name, date: Y.date, sky: Y.sky, goal: Y.goal, works: Y.works || 0, wind: Y.wind });
   const big = 1 + .25 * has(S, 'hula');
   S.left = Y.darts + has(S, 'extra'); S.streak = has(S, 'streak') ? 1 : 0; S.waiver = has(S, 'waiver'); if (has(S, 'lead')) S.wind = 0;
   S.hoops = Y.hoops.map(mkHoop); for (const h of S.hoops) h.r *= big; S.props = mkProps(Y.props); S.pts = 0;
   S.actors = [actor({ who: run.who, name: run.name || PEOPLE[run.who].name, x: 0, z: LINE, f: Math.PI })];
   const busy = new Set([run.who, ...Y.npcs.map(n => n.who)]); // nobody meets their own twin
   for (let n of Y.npcs) { if (n.who === run.who) n = { ...n, who: [0, 2, 4, 5, 1, 3].find(w => !busy.has(w)) ?? (run.who + 1) % 6 }; S.actors.push(actor({ k: 'n', who: n.who, name: n.who === AGENT ? 'Agent' : PEOPLE[n.who].name, x: n.x, z: n.z, hx: n.x, hz: n.z, go: n.go, mark: n.mark || '', dir: n.x > 0 ? -1 : 1 })); }
   if (Y.dog) S.actors.push(actor({ k: 'd', name: 'Biscuit', x: 6, z: -4, hx: 2, hz: -6, go: 'dog' }));
   S.turn = S.actors[0].id; return S;
}
const ROUNDS = [
   { z: -5, x: 0, wind: 0 }, { z: -6.5, x: 1, wind: .7 }, { z: -6, x: 0, wind: -.5, amp: 2, sp: .75 }, { z: -7.4, x: -.6, wind: .9 },
];
export const ROUND_NAMES = ['Warm-up', 'The wind picks up', 'Hoop on a skateboard', 'Sudden death. Points double.'];
export function newDuel(players, rounds = 4) {
   const S = base({ mode: 'duel', round: -1, rounds, ti: 0, sky: 'dusk', name: 'The Backyard Classic' });
   S.actors = players.map((p, i) => actor({ who: p.who, name: p.name, bot: p.bot || 0, slot: i }));
   S.actors.push(actor({ k: 'd', name: 'Biscuit', x: 6, z: -4, hx: 4, hz: -4, go: 'dog' }));
   S.order = S.actors.filter(a => a.k === 'p').map(a => a.id); nextRound(S); return S;
}
function nextRound(S) {
   S.round++; S.ti = 0; const R = ROUNDS[S.round % ROUNDS.length];
   S.sky = ['gold', 'dusk', 'dusk', 'night'][S.round % 4]; S.works = S.round === S.rounds - 1 ? 1 : 0; S.wind = R.wind; S.hoops = [mkHoop({ x: R.x, z: R.z, amp: R.amp, sp: R.sp, r: .7 })]; S.darts = [];
   S.props = mkProps([['gnome', -3.4, R.z + 1], ['flamingo', 3.6, R.z - 1.4], ['grill', S.round % 2 ? -4.6 : 4.8, R.z - .6], ['cooler', 5.8, -3], ['melon', -5.4, -8.6]]);
   for (const a of S.actors) a.placed = 0;
   startTurn(S);
}
export const byId = (S, id) => S.actors.find(a => a.id === id);
export const thrower = S => byId(S, S.turn);
export const receivers = S => S.actors.filter(a => a.k === 'p' && a.id !== S.turn);
function startTurn(S) {
   S.turn = S.order[S.ti]; const T = thrower(S), ps = S.actors.filter(a => a.k === 'p'), top = Math.max(...ps.map(a => a.score));
   S.left = 2; S.pity = S.round > 0 && top - T.score >= 6 ? 1 : 0; S.left += S.pity; // the one furthest behind gets a third dart
   T.x = 0; T.z = LINE; T.f = Math.PI; T.an = 'idle'; T.at = 0; T.placed = 0; T.mx = T.mz = 0;
   const h = S.hoops[0]; let i = 0;
   for (const a of ps) if (a !== T) { if (!a.placed) { a.x = h.cx + [-2.4, 2.4, 0][i % 3]; a.z = h.z + [-.6, -.6, -2.6][i % 3]; a.placed = 1; a.an = 'idle'; a.at = 0; } a.f = 0; a.nerve = 0; i++; }
   S.darts = S.darts.filter(d => d.st !== 'fly').slice(-8); setPh(S, 'intro'); S.ev.push({ k: 'turn', a: T.id, pity: S.pity });
}
const setPh = (S, p) => { S.ph = p; S.pt = 0; };

// ---------- throwing ----------
export function launch(x, z, yaw, p) { const v = speedOf(p), c = Math.cos(LOFT) * v; return { x: x + SIDE, y: HAND, z: z - .3, vx: Math.sin(yaw) * c, vy: Math.sin(LOFT) * v, vz: -Math.cos(yaw) * c }; }
// The throw that lands on a spot, wind included
export function solve(x0, z0, tx, tz, wind, y = 0) {
   x0 += SIDE; const dx = tx - x0, dz = z0 - .3 - tz; let yaw = Math.atan2(dx, dz), p = .5;
   for (let k = 0; k < 4; k++) {
      let a = 0, b = 1, T = 1; const want = Math.hypot(tx - x0, dz);
      for (let i = 0; i < 18; i++) { p = (a + b) / 2; const v = speedOf(p), vy = Math.sin(LOFT) * v; T = (vy + Math.sqrt(vy * vy + 2 * G * (HAND - y))) / G; if (Math.cos(LOFT) * v * T < want) a = p; else b = p; }
      yaw = Math.atan2(dx - .5 * wind * T * T, dz); if (k === 3) return { yaw, p, T };
   }
}
// q: how well the release was timed, 0 to 1. Only 1 flies exactly where it was aimed.
export function doThrow(S, yaw, p, q, rnd = Math.random) {
   if (S.ph !== 'aim' || S.left <= 0) return false;
   const A = thrower(S), off = 1 - clamp(+q || 0, 0, 1), g = () => rnd() + rnd() - 1;
   yaw = clamp(+yaw || 0, -.6, .6) + g() * off * SPREAD; p = clamp((+p || 0) + g() * off * SPREAD * .6, 0, 1);
   const d = { id: S.dart++, o: A.id, c: A.slot ?? 0, ...launch(A.x, A.z, yaw, p), st: 'fly', t: 0, q: off < .01 ? 1 : 0 };
   S.darts.push(d); S.left--; A.an = 'throw'; A.at = 0; S.gory = 0; S.victims = 0; S.sued = 0; S.hitIds = []; setPh(S, 'fly');
   const land = predict(S, d); S.ev.push({ k: 'throw', id: d.id, a: A.id, q: d.q, lx: land.x, lz: land.z, T: land.T }); S.land = land;
   for (const a of receivers(S)) a.react = .25 + rnd() * .5;
   return true;
}
export function predict(S, d) { const T = (d.vy + Math.sqrt(d.vy * d.vy + 2 * G * d.y)) / G; return { x: d.x + d.vx * T + .5 * S.wind * T * T, z: d.z + d.vz * T, T }; }
function award(S, a, pts, why, at, o = {}) {
   let m = 1; if (S.mode === 'solo') { if (has(S, 'beer')) m = 1.5; } else if (S.round === S.rounds - 1) m = 2;
   pts = Math.round(pts * m); a.score += pts; if (S.mode === 'solo') { S.pts += pts; S.run.score += pts; }
   S.ev.push({ k: 'pts', a: a.id, n: pts, why, x: at.x, y: at.y ?? .6, z: at.z, ...o });
}

// part: head, arm, body, leg, boom
export function hurt(S, v, part, d) {
   if (v.an === 'down' || S.hitIds?.includes(v.id)) return; S.hitIds?.push(v.id);
   const solo = S.mode === 'solo', by = thrower(S), sever = part === 'arm' && !v.lost && across(v, d) > 0 && Math.random() < .85; // only the left one comes off
   v.an = 'down'; v.at = 0; v.ouch++; v.mx = v.mz = 0; by.hits++; S.gory = 1; S.victims++; S.panic = 2.6;
   if (part !== 'boom' && !sever) { // where it went in and which way it was going, seen from the victim, so it stays exactly there
      const c = Math.cos(v.f), s = Math.sin(v.f), turn = (x, z) => [x * c - z * s, x * s + z * c], [lx, lz] = turn(d.x - v.x, d.z - v.z), [vx, vz] = turn(d.vx, d.vz); v.stuck = [...v.stuck, { p: part, c: d.c, id: d.id, at: [lx, d.y, lz], v: [vx, d.vy, vz] }].slice(-6);
   }
   if (sever) v.lost = 1;
   S.ev.push({ k: 'hit', v: v.id, a: by.id, part, sever: sever ? 1 : 0, d: d?.id, x: v.x, y: part === 'head' ? 1.62 : part === 'leg' ? .5 : 1.2, z: v.z, mark: v.mark, who: v.who, name: v.name });
   if (!solo) { award(S, by, part === 'head' ? 5 : 4, part === 'head' ? 'Headshot' : 'Direct hit', v); return; }
   S.run.hits++; award(S, by, v.mark ? 6 : 4, v.mark ? 'He had it coming' : 'Accident', v);
   if (v.mark) return; S.streak = 0;
   if (part === 'boom' && has(S, 'propane')) return;
   if (S.waiver) { S.waiver = 0; S.ev.push({ k: 'waiver' }); return; }
   if (!S.sued) { S.sued = 1; S.run.law++; S.ev.push({ k: 'sued', n: S.run.law }); } // one throw, one lawsuit, however many bodies
}
function boom(S, p) {
   const R = has(S, 'propane') ? 3.6 : 2.5; S.ev.push({ k: 'boom', x: p.x, z: p.z, r: R });
   for (const a of S.actors) if (a.k !== 'd' && a.id !== S.turn && hyp(a.x - p.x, a.z - p.z) < R) hurt(S, a, 'boom');
   for (const q of S.props) if (q.ok && hyp(q.x - p.x, q.z - p.z) < R) breakProp(S, q);
   if (S.victims > 1) S.ev.push({ k: 'class', n: S.victims });
}
function breakProp(S, q) {
   if (!q.ok) return; q.ok = 0; S.ev.push({ k: 'prop', type: q.type, x: q.x, z: q.z, id: q.id });
   if (S.mode === 'solo' || q.type === 'flamingo' || q.type === 'melon') award(S, thrower(S), S.mode === 'solo' ? PROPS[q.type].pts : 1, { gnome: 'Gnome', flamingo: 'Flamingo', melon: 'Melon', cooler: 'Beer', boombox: 'Boombox', grill: 'Propane', pool: 'Pool' }[q.type], { x: q.x, z: q.z, y: .9 });
   if (q.type === 'grill') boom(S, q);
}
const across = (a, d) => (d.x - a.x) * Math.cos(a.f) - (d.z - a.z) * Math.sin(a.f); // how far to the victim's left
function partAt(a, d) {
   const r = hyp(d.x - a.x, d.z - a.z), low = a.an === 'dive' && a.at > .12 && a.at < .95, y = d.y;
   if (a.an === 'down') return null; if (low) return y < .42 && r < .5 ? 'body' : null;
   if (y > 1.42 && y < 1.92) return r < .22 ? 'head' : null;
   if (y > .82 && y <= 1.42) return r < .22 ? 'body' : r < .36 && Math.abs(across(a, d)) > .19 ? 'arm' : null;
   if (y <= .82) return r < .2 ? 'leg' : null; return null;
}
function land(S, d) {
   d.y = 0; d.st = 'in'; const A = thrower(S), solo = S.mode === 'solo'; let best = null, bd = 99;
   S.hoops.forEach((h, i) => { const s = hyp(d.x - h.x, d.z - h.z) - h.r; if (s < bd) { bd = s; best = h; d.h = i; } });
   const c = hyp(d.x - best.x, d.z - best.z);
   if (bd <= 0) {
      const bull = c < BULL; d.hx = d.x - best.x; S.streak++; const m = solo ? Math.min(3, S.streak) : 1; if (solo) { S.run.rings++; S.run.best = Math.max(S.run.best, S.streak); }
      S.ev.push({ k: bull ? 'bull' : 'ring', x: d.x, z: d.z, h: d.h, s: S.streak }); award(S, A, (bull ? 5 : 3) * m, (bull ? 'Dead centre' : 'In the hoop') + (m > 1 ? ' x' + m : ''), d, { big: 1 });
   } else { S.streak = 0; d.h = -1; S.ev.push({ k: 'dirt', x: d.x, z: d.z, d: +bd.toFixed(2) }); if (bd < NEAR) award(S, A, 1, 'Close', d); }
   if (!solo) for (const a of receivers(S)) if (a.an !== 'down' && a.an !== 'dive' && hyp(a.x - d.x, a.z - d.z) < NERVE) { const n = a.an === 'taunt' ? 2 : 1; a.nerve += n; award(S, a, n, n > 1 ? 'Did not even look' : 'Nerve', { x: a.x, z: a.z, y: 2 }); S.ev.push({ k: 'nerve', a: a.id, n }); }
}
function fly(S, d, dt) {
   const n = 4, h = dt / n, mag = has(S, 'magnet');
   for (let i = 0; i < n && d.st === 'fly'; i++) {
      d.t += h; d.vx += S.wind * h; d.vy -= G * h;
      if (mag && d.vy < 0) { let H = null, b = 2.4; for (const o of S.hoops) { const T = Math.max(.05, predict(S, d).T), e = hyp(d.x + d.vx * T - o.x, d.z + d.vz * T - o.z); if (e < b) { b = e; H = [o, T]; } } if (H) { const [o, T] = H; d.vx += clamp((o.x - d.x - d.vx * T) / T, -1, 1) * 2.2 * mag * h; d.vz += clamp((o.z - d.z - d.vz * T) / T, -1, 1) * 2.2 * mag * h; } }
      d.x += d.vx * h; d.y += d.vy * h; d.z += d.vz * h;
      for (const a of S.actors) {
         if (a.id === S.turn) continue;
         if (a.k === 'd') { if (d.vy < 0 && d.y < 1.3 && d.y > .2 && !a.has && hyp(a.x - d.x, a.z - d.z) < .75) { a.has = 1 + d.c; d.st = 'gone'; a.an = 'catch'; a.at = 0; S.ev.push({ k: 'dog', x: a.x, z: a.z }); award(S, thrower(S), 1, 'Good boy', a); break; } continue; }
         const part = partAt(a, d); if (part && !S.hitIds.includes(a.id)) { hurt(S, a, part, d); if (!has(S, 'lead')) { d.st = 'gone'; break; } }
      }
      if (d.st !== 'fly') break;
      for (const p of S.props) if (p.ok && d.y < PROPS[p.type].h && hyp(p.x - d.x, p.z - d.z) < PROPS[p.type].r + .05) { breakProp(S, p); S.streak = S.mode === 'solo' ? S.streak : 0; if (p.type === 'grill' || p.type === 'melon') { d.st = 'gone'; } else { d.vx *= .3; d.vz *= .3; } break; }
      if (d.st === 'fly' && d.y <= 0) land(S, d);
   }
   if (d.t > 6) d.st = 'gone';
}

// ---------- people ----------
export function moveActor(S, a, dt) { // also run by guests for their own player, so it feels instant
   a.at += dt;
   if (a.an === 'dive') { const k = a.at < .42 ? 5.2 : 0; a.x += a.dx * k * dt; a.z += a.dz * k * dt; if (a.at > .95) { a.an = 'idle'; a.at = 0; } }
   else if (a.an === 'taunt') { if (a.at > 1.3) { a.an = 'idle'; a.at = 0; } }
   else if (a.an === 'down') { if (a.k === 'p' && a.at > 3.1) { a.an = 'idle'; a.at = 0; } }
   else if (a.an === 'throw') { if (a.at > .8) { a.an = 'idle'; a.at = 0; } }
   else if (a.id !== S.turn) {
      const l = hyp(a.mx, a.mz), s = a.k === 'p' ? 2.7 : a.sp || 1;
      if (l > .1) { const k = s / Math.max(1, l); a.x += a.mx * k * dt; a.z += a.mz * k * dt; a.f = Math.atan2(a.mx, a.mz); if (a.an !== 'run' || s < 2) a.an = s > 2 ? 'run' : 'walk'; } else if (a.an === 'walk' || a.an === 'run') { a.an = 'idle'; a.at = 0; if (a.k === 'p') a.f = 0; }
   }
   if (a.id !== S.turn) { a.x = clamp(a.x, -BOUNDS.x + .6, BOUNDS.x - .6); a.z = clamp(a.z, BOUNDS.z0 + .8, BOUNDS.z1 - 1); }
}
export const canAct = a => a.an !== 'dive' && a.an !== 'taunt' && a.an !== 'down' && a.an !== 'throw';
export function dive(a, x, z) { if (!canAct(a)) return false; let l = hyp(x, z); if (l < .1) { x = a.x > 0 ? 1 : -1; z = 0; l = 1; } a.dx = x / l; a.dz = z / l; a.f = Math.atan2(a.dx, a.dz); a.an = 'dive'; a.at = 0; return true; }
export function taunt(a) { if (!canAct(a)) return false; a.an = 'taunt'; a.at = 0; a.f = 0; return true; }

function npc(S, a, dt) {
   if (a.an === 'down') return; const to = (x, z, sp, stop = .15) => { const dx = x - a.x, dz = z - a.z, l = hyp(dx, dz); a.sp = sp; if (l < stop) { a.mx = a.mz = 0; return true; } a.mx = dx / l; a.mz = dz / l; return false; };
   if (a.k === 'd') { if (a.an === 'catch') { if (a.at > .5) { a.an = 'run'; } return; } a.tt = (a.tt || 0) - dt; if (a.tt <= 0) { a.tt = 1.5 + Math.random() * 3; a.hx = (Math.random() - .5) * 11; a.hz = -3 - Math.random() * 6.5; if (Math.random() < .3) a.has = 0; } to(a.hx, a.hz, 2.6, .3); return; }
   if (S.panic > 0 && a.go !== 'dance') { if (!a.px) { a.px = (a.x < 0 ? -1 : 1) * (4 + Math.random() * 3); a.pz = -4 - Math.random() * 6; } to(a.px, a.pz, 3.1, .3); return; } a.px = 0;
   if (a.go === 'loiter') { a.tt = (a.tt || Math.random() * 3) - dt; if (a.tt < 0) { a.tt = 2.5 + Math.random() * 4; const g = Math.random() * 6.28, r = Math.random() * 1.5; a.gx = a.hx + Math.cos(g) * r; a.gz = a.hz + Math.sin(g) * r; } if (to(a.gx ?? a.hx, a.gz ?? a.hz, .9)) a.f += (Math.sin(a.seed) * .9 - a.f) * dt * 2; }
   if (a.go === 'cross') { if (to(a.dir * 5, a.hz, 1.15, .3)) a.dir = -a.dir; }
   if (a.go === 'circle') { const g = S.t * .75 + a.seed; to(S.hoops[0].cx + Math.cos(g) * 1.35, S.hoops[0].z + Math.sin(g) * 1.35, 1.25, .05); }
   if (a.go === 'dance') { a.an = 'dance'; a.mx = a.mz = 0; a.x = a.hx + Math.sin(S.t * 1.2) * 1.15; a.z = a.hz; a.f = 0; }
}
function botRun(S, a, dt) { // a computer player waiting by the hoop
   const h = S.hoops[0], fl = S.ph === 'fly' && S.darts.find(d => d.st === 'fly'); a.mx = a.mz = 0; if (!canAct(a)) return;
   if (fl) { a.react -= dt; const L = S.land, dx = a.x - L.x, dz = a.z - L.z, l = hyp(dx, dz), tl = L.T - fl.t;
      if (a.react <= 0) { if (l < .55) { if (!a.chk) { a.chk = Math.random() < .35 + a.bot * .5 ? 1 : 2; } if (a.chk === 1) { if (tl < .45) dive(a, dx || .5, dz); else { a.mx = dx / (l || 1); a.mz = dz / (l || 1); if (l < .05) a.mx = 1; } } } else if (l > .7 && l < NERVE && tl < 1.1 && !a.tk) { a.tk = 1; if (Math.random() < .3) taunt(a); } } return; }
   a.chk = a.tk = 0; a.tt = (a.tt || 0) - dt; if (a.tt <= 0) { a.tt = 1 + Math.random() * 2.2; const g = Math.random() * 6.28, r = .9 + Math.random() * 1.1; a.gx = Math.cos(g) * r; a.gz = Math.sin(g) * r; }
   const dx = h.x + (a.gx || 1) - a.x, dz = h.z + (a.gz || 0) - a.z, l = hyp(dx, dz); if (l > .25) { a.mx = dx / l * .6; a.mz = dz / l * .6; }
}
function botThrow(S, A) {
   if (S.pt < (S.botT ||= 1.1 + Math.random() * 1.3)) return; S.botT = 0; const h = S.hoops[0], R = receivers(S), sk = A.bot;
   let tx, tz, v = Math.random() < .34 && R[Math.floor(Math.random() * R.length)]; let y = 0;
   if (v) { tx = v.x; tz = v.z; y = 1; } else { const T = solve(A.x, A.z, h.x, h.z, S.wind).T; tx = h.amp ? h.cx + h.amp * Math.sin((S.t + T) * h.sp) : h.x; tz = h.z; }
   const s = solve(A.x, A.z, tx, tz, S.wind, y), e = (1 - sk) * 1.1, g = () => Math.random() + Math.random() - 1; doThrow(S, s.yaw + g() * .07 * e, s.p + g() * .07 * e, Math.random() < sk * .6 ? 1 : .55 + sk * .3);
}

// ---------- the clock ----------
export const AIM_TIME = 20;
export function step(S, dt) {
   S.t += dt; S.pt += dt; S.panic = Math.max(0, S.panic - dt); const solo = S.mode === 'solo';
   for (const h of S.hoops) if (h.amp) { const x = h.cx + h.amp * Math.sin(S.t * h.sp), dx = x - h.x; h.x = x; for (const d of S.darts) if (d.st === 'in' && d.h >= 0 && S.hoops[d.h] === h) d.x += dx; }
   for (const a of S.actors) { if (a.k !== 'p') npc(S, a, dt); else if (a.bot && a.id !== S.turn) botRun(S, a, dt); moveActor(S, a, dt); }
   for (const d of S.darts) if (d.st === 'fly') fly(S, d, dt);
   if (S.ph === 'intro' && S.pt > (solo ? 1 : 1.5)) setPh(S, 'aim');
   else if (S.ph === 'aim') { const A = thrower(S); if (!solo) { if (A.bot) botThrow(S, A); else if (S.pt > AIM_TIME) doThrow(S, (Math.random() - .5) * .5, .2 + Math.random() * .5, 0); } }
   else if (S.ph === 'fly' && !S.darts.some(d => d.st === 'fly')) setPh(S, 'settle');
   else if (S.ph === 'settle' && S.pt > (S.gory ? 4.4 : solo ? .7 : 1.25)) {
      S.darts = S.darts.filter(d => d.st !== 'gone');
      if (solo) { if (S.run.law >= MAXLAW) end(S, 'sued'); else if (S.left > 0) setPh(S, 'aim'); else end(S, S.pts >= S.goal ? 'win' : 'lose'); }
      else if (S.left > 0) setPh(S, 'aim');
      else if (++S.ti < S.order.length) startTurn(S);
      else if (S.round + 1 < S.rounds) { for (const a of S.actors) if (a.lost) { a.lost = 0; a.tape = 1; } nextRound(S); S.ev.push({ k: 'round', n: S.round }); }
      else end(S, 'over');
   }
}
const end = (S, r) => { S.result = r; setPh(S, 'done'); S.ev.push({ k: 'done', r }); };
export const skipGore = S => { if (S.ph === 'settle' && S.pt < 4) S.pt = Math.max(S.pt, 3.9); };
export const ranking = S => S.actors.filter(a => a.k === 'p').sort((a, b) => b.score - a.score);
export function offer(run, rnd = Math.random) { const all = Object.keys(PERKS).filter(k => run.perks.filter(p => p === k).length < PERKS[k].max && (k !== 'uncle' || run.law > 0)), out = []; while (out.length < 3 && all.length) out.push(all.splice(Math.floor(rnd() * all.length), 1)[0]); return out; }
export function takePerk(run, k) { if (k === 'uncle') run.law = Math.max(0, run.law - 1); else run.perks.push(k); }
// Trim the state for sending
export const pack = S => JSON.stringify({ ...S, ev: [] }, (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1000) / 1000 : v);
