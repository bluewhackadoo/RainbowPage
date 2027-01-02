// node lawn-darts/js/sim.test.mjs
import assert from 'node:assert/strict';
import * as s from './sim.js';
const DT = 1 / 60, until = (S, f, max = 60) => { const log = []; for (let t = 0; t < max; t += DT) { s.step(S, DT); log.push(...S.ev.splice(0)); if (f(S)) return log; } throw Error('timed out in ' + S.ph); };
const clear = S => { S.actors = S.actors.filter(a => a.id === S.turn); S.props = []; };
// A solved, perfect throw lands dead centre, with and without wind
for (const y of [0, 1, 6]) { const S = s.newSolo({ ...s.newRun(0, 'T'), yard: y }); clear(S); S.hoops[0].amp = 0; until(S, S => S.ph === 'aim'); const h = S.hoops[0], t = s.solve(0, s.LINE, h.x, h.z, S.wind); s.doThrow(S, t.yaw, t.p, 1); const ev = until(S, S => S.ph === 'settle'); assert(ev.some(e => e.k === 'bull'), 'bull in yard ' + y); assert.equal(S.pts, 5); }
// Aiming at a bystander hurts, scores and brings one lawsuit. A marked one is free.
for (const mark of ['', 'x']) { const S = s.newSolo(s.newRun(0, 'T')); S.props = []; S.actors.length = 2; Object.assign(S.actors[1], { mark, go: '', x: 2, z: -5 }); until(S, S => S.ph === 'aim'); const t = s.solve(0, s.LINE, 2, -5, 0, 1); s.doThrow(S, t.yaw, t.p, 1); const ev = until(S, S => S.ph === 'settle'); assert(ev.some(e => e.k === 'hit')); assert.equal(S.run.law, mark ? 0 : 1); assert.equal(S.pts, mark ? 6 : 4); }
// A dart down the middle hits the body, one on the left hits the arm, side-on the near arm is in the way, and it is remembered where it went in
for (const [dx, f, want] of [[0, 0, 'body'], [.29, 0, 'arm'], [-.29, 0, 'arm'], [0, Math.PI / 2, 'arm']]) { const S = s.newSolo(s.newRun(0, 'T')); S.props = []; S.actors.length = 2; Object.assign(S.actors[1], { go: '', x: 1, z: -5, f }); until(S, S => S.ph === 'aim'); const t = s.solve(0, s.LINE, 1 + dx, -5, 0, 1.15); s.doThrow(S, t.yaw, t.p, 1); const e = until(S, S => S.ph === 'settle').find(e => e.k === 'hit'); assert.equal(e?.part, want, `${dx} ${f}`); if (!e.sever) assert.equal(S.actors[1].stuck[0].at.length, 3); if (dx < 0) assert.equal(e.sever, 0); }
// A grill takes out everyone near it for a single lawsuit
{ const S = s.newSolo(s.newRun(0, 'T')); S.props = [{ id: 0, type: 'grill', x: 0, z: -5, ok: 1 }]; S.actors.slice(1).forEach((a, i) => Object.assign(a, { mark: '', go: '', x: 1.2 - i * 2.4, z: -5 })); until(S, S => S.ph === 'aim'); const t = s.solve(0, s.LINE, 0, -5, 0, .5); s.doThrow(S, t.yaw, t.p, 1); const ev = until(S, S => S.ph === 'settle'); assert.equal(ev.filter(e => e.k === 'hit').length, 2); assert.equal(S.run.law, 1); }
// Every yard can be finished, and every yard can reach its goal
for (let y = 0; y < s.YARDS.length; y++) { const Y = s.YARDS[y]; assert(Y.darts * 3 >= Y.goal * .9, 'goal ' + y); const S = s.newSolo({ ...s.newRun(1, 'T'), yard: y }); while (S.ph !== 'done') { until(S, S => S.ph === 'aim' || S.ph === 'done'); if (S.ph === 'aim') s.doThrow(S, 0, .45, .5); } assert(S.result); }
// Computer players finish whole matches, and the state survives being sent
let sum = 0, hits = 0, N = 40, nerve = 0; for (let i = 0; i < N; i++) { const S = s.newDuel([.2, .5, .8].slice(0, 2 + i % 2).map((bot, j) => ({ who: j, name: 'B' + j, bot }))); until(S, S => S.ph === 'done', 900).forEach(e => { if (e.k === 'hit') hits++; if (e.k === 'nerve') nerve++; }); JSON.parse(s.pack(S)); sum += s.ranking(S)[0].score; }
console.log('average winner', sum / N, 'hits per match', hits / N, 'nerve', nerve / N, 'state bytes', s.pack(s.newDuel([{ who: 0, name: 'a' }, { who: 1, name: 'b' }, { who: 1, name: 'b' }, { who: 1, name: 'b' }])).length);
console.log('ok');
