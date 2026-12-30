// Bots fight every boss, then the host leaves mid-attack and another player's copy takes over.
// Run: node pgauntlet/js/sim.test.mjs
import assert from 'node:assert/strict';
import * as G from './sim.js';
import { SAY } from './story.js';

const wire = o => JSON.parse(JSON.stringify(o));
const play = (S, mem) => {
   for (const h of S.heroes) if (h) { h.hp = h.max; h.down = false; }
   G.step(S, S.heroes.map((h, i) => h && G.autopilot(S, h, mem[i])), 1 / 30); S.ev = [];
};
const bossOf = S => S.foes.find(f => f.type === 4);

for (const floor of [4, 8, 12, 16]) for (const party of [1, 2, 4]) {
   const S = G.newGame(7), mem = [{}, {}, {}, {}], seen = new Set();
   for (let i = 0; i < party; i++) G.addHero(S, i, 'h' + i);
   G.setFloor(S, floor);
   for (let i = 0; i < 6000 && seen.size < 4; i++) {
      play(S, mem); const boss = bossOf(S); if (!boss) continue;
      boss.hp = Math.max(boss.hp, boss.max * .6); // keep the fight going until every attack has been seen
      if (seen.has(boss.mode)) continue; seen.add(boss.mode);
      const at = `floor ${floor}, ${party} players, attack ${boss.mode}`;

      const fast = wire(G.packFast(S)), C = G.blankState(fast.sd, fast.fl);
      G.applyFast(C, fast, -1); G.applySlow(C, wire(G.packSlow(S)));
      for (const f of S.foes.filter(f => f.hp > 0)) {
         const c = C.foes.find(o => o.id === f.id);
         assert.ok(Math.abs(c.max - f.max) <= .5, `${at}: foe ${f.type} max health ${f.max} became ${c.max}`);
         assert.ok(Math.abs(c.hp - f.hp) <= f.max * .011 + 1, `${at}: foe ${f.type} health ${f.hp} became ${c.hp}`);
      }
      if (party > 1) C.heroes[0] = null; // the host is gone
      const mem2 = [{}, {}, {}, {}];
      for (let k = 0; k < 200; k++) {
         play(C, mem2);
         for (const f of C.foes) assert.ok([f.x, f.y, f.a, f.hp].every(Number.isFinite), `${at}: foe ${f.type} broke after the host left`);
      }
   }
   assert.equal(seen.size, 4, `floor ${floor}, ${party} players: only saw attacks ${[...seen]}`);
}

// Clearing a floor offers powers. A bad choice is ignored, a good one counts, nobody can stall the party, and guests see it all.
const S = G.newGame(3), clear = () => { S.foes = []; S.exit.open = true; for (const h of S.heroes) if (h) { h.x = S.exit.x; h.y = S.exit.y; h.hp = h.max; } }, idle = p => ({ mx: 0, my: 0, a: 0, fire: false, dash: false, spec: 0, pick: p });
const run = (secs, a, b) => { for (let i = 0; i < secs * 30; i++) { G.step(S, [idle(a), idle(b)], 1 / 30); S.ev = []; } };
G.addHero(S, 0, 'a', [99, -5, 'x', null]); G.addHero(S, 1, 'b');
assert.deepEqual(S.heroes[0].meta, G.RELIQUARY.map((r, i) => i ? 0 : r.cost.length), 'upgrades sent by a player are kept within limits');
for (let i = 0; i < 300 && S.phase !== 'pick'; i++) { if (S.phase === 'play') clear(); run(.1); }
assert.equal(S.phase, 'pick'); const [a, b] = S.heroes, sum = h => h.boons.reduce((x, y) => x + y, 0), had = sum(a);
run(.5, 77); assert.equal(a.pick, -1, 'a card that is not there cannot be picked');
run(.1, 1); assert.equal(sum(a), had + 1); assert.equal(a.boons[a.offer[1]] > 0, true);
const fast = wire(G.packFast(S)), C = G.blankState(fast.sd, fast.fl); G.applyFast(C, fast, -1); G.applySlow(C, wire(G.packSlow(S)));
assert.equal(C.phase, 'pick'); assert.deepEqual(C.heroes[0].boons, a.boons); assert.deepEqual(C.heroes[1].offer, b.offer);
run(30); assert.equal(S.floor, 2, 'the party moves on when one player never picks'); assert.equal(sum(b), 1);

// Powers in a pair strengthen each other: lightning hits a chilled foe three times as hard.
const zap = chill => { const Z = G.newGame(3); Z.foes = []; const h = G.addHero(Z, 1, 'e'); h.boons.fill(0); h.boons[4] = 1; h.boons[5] = chill; const { x, y } = Z.map.start; for (const d of [2, 4]) G.spawnFoe(Z, 3, x + d, y); Z.foes[1].slow = 1; h.zap = 9; G.hurtFoe(Z, Z.foes[0], 1, 1); return Z.foes[1].max - Z.foes[1].hp; };
assert.ok(Math.abs(zap(1) / zap(0) - 3) < .01);

// Circling blades and the smashing dash work alone, and do more with their partner.
const near1 = (...on) => { const Z = G.newGame(3); Z.cracks = []; const h = G.addHero(Z, 0, 'w'); h.boons.fill(0); for (const b of on) h.boons[b] = 1; Z.foes = []; for (const d of [1.5, 3.2]) { const f = G.spawnFoe(Z, 3, h.x + d, h.y); f.hp = f.max = 1e5; } for (let i = 0; i < 60; i++) { h.dashT = .1; h.inv = 1; G.step(Z, [], 1 / 30); } return Z.foes; };
assert.equal(near1(6)[0].slow, 0); assert.ok(near1(6)[0].hp < near1()[0].hp); assert.ok(near1(6, 5)[0].slow > 0);
assert.ok(near1(8)[0].hp < near1()[0].hp); assert.ok(near1(8, 3)[1].hp < near1(8)[1].hp);

// A cursed chest opens only for someone who stops on it. It pays triple and wakes a champion's pack.
let chests = 0;
for (let seed = 0; seed < 40; seed++) {
   const K = G.newGame(seed); G.addHero(K, 0, 'a'); G.setFloor(K, 5); const l = K.loot.find(o => o.k === G.LOOT.CURSE); if (!l) continue; chests++;
   K.foes = []; K.cracks = []; K.loot = [l]; const h = K.heroes[0]; h.x = l.x; h.y = l.y; h.vx = 7; G.step(K, [], 1 / 30); assert.equal(K.loot.length, 1, 'running past leaves it shut');
   h.vx = 0; G.step(K, [], 1 / 30); assert.equal(K.loot.length, 0); assert.ok(K.gold >= 60); assert.equal(K.foes.length, 4); assert.equal(K.foes.filter(f => f.elite).length, 1);
   assert.ok(K.foes.every(f => !G.solid(K.map, f.x, f.y)), 'its keepers stand on open floor');
}
assert.ok(chests > 15 && chests < 36, `${chests} of 40 floors had a cursed chest`);

// After a defeat the party is back at once when all are ready, and after a while when someone is not.
for (const [ready, secs] of [[true, .1], [false, G.RETRY_TIME + 1]]) {
   const O = G.newGame(3); G.addHero(O, 0, 'a'); G.addHero(O, 1, 'b'); const go = (t, p) => { for (let i = 0; i < t * 30; i++) { G.step(O, [idle(G.AGAIN), idle(p)], 1 / 30); O.ev = []; } };
   O.phase = 'over'; O.phaseT = 0; O.score = 5; go(.1); assert.equal(O.phase, 'over'); go(secs, ready ? G.AGAIN : undefined); assert.equal(O.phase, 'play'); assert.equal(O.score, 0);
}
// The Voice goes through every line before it says one again, and never the same twice running.
{ const said = Array.from({ length: 45 }, () => SAY.brazier()), n = 9; for (let i = 0; i < 45; i += n) assert.equal(new Set(said.slice(i, i + n)).size, n); said.forEach((t, i) => i && assert.notEqual(t, said[i - 1])); }
console.log('ok');
