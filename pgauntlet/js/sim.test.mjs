// Bots fight every boss, then the host leaves mid-attack and another player's copy takes over.
// Run: node pgauntlet/js/sim.test.mjs
import assert from 'node:assert/strict';
import * as G from './sim.js';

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
console.log('ok');
