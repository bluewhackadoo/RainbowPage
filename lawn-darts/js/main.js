// Lawn Darts '88: menus, controls, the camera man and the clock.
import * as sim from './sim.js';
import { createRenderer } from './render.js';
import { createAudio } from './audio.js';
import { pick, fill, SUITS, ENDS } from './jokes.js';
import { Net, cleanName, cleanCode, newCode } from './net.js';
const { PEOPLE, YARDS, PERKS } = sim, $ = s => document.querySelector(s), q = new URLSearchParams(location.search), touch = matchMedia('(pointer: coarse)').matches, LADY = [0, 1, 0, 1, 0, 0, 0], COLORS = ['#ff3b2a', '#2f7bff', '#ffd21f', '#38d66b'];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('ld88_' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('ld88_' + k, JSON.stringify(v)); } catch { } } };
const audio = createAudio(); let R; try { R = createRenderer($('#c'), { touch, low: q.has('low') }); } catch (e) { console.error(e); $('#load').textContent = 'This game needs WebGL. Turn on hardware acceleration in your browser, then reload.'; throw e; }
let who = Math.min(5, store.get('who', 0) | 0), name = store.get('name', ''), best = store.get('best', 0), gore = store.get('gore', true), S, screen = 'menu', role = 'local', me = 0, paused = false, snapRun = null, settled = false; R.setGore(gore);
const aim = { on: false, x: 0, y: 0, yaw: 0, p: 0, t: 0, key: false }, keys = new Set(), stick = { id: null, x: 0, y: 0 };
const mine = () => S.actors.find(a => a.id === me), myTurn = () => S.turn === me, el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; };

// ---------- menu ----------
function menuState() {
   const s = sim.newSolo({ ...sim.newRun(who, ''), yard: 1 }); s.ph = 'menu'; s.wind = .3; s.hoops = [{ x: -3.4, z: -5, cx: -3.4, r: .62, amp: 0 }]; const A = s.actors[0]; Object.assign(A, { x: 0, z: -1.4, f: 0 }); s.turn = -1; s.actors.length = 1;
   let i = 0; for (let w = 0; w < 6; w++) if (w !== who) { const [x, z] = [[1.9, -4.6], [3.3, -6.2], [-1.3, -6.6], [2.4, -8], [.4, -5.6]][i++]; s.actors.push({ ...A, id: 9000 + w, k: 'n', who: w, x, z, hx: x, hz: z, go: w === 3 ? 'dance' : 'loiter', seed: w * 7, stuck: w === 0 ? [{ p: 'head', c: 2, id: 1, at: [.03, 1.84, .1], v: [.1, -1, -.5] }] : [] }); }
   s.props = [['flamingo', 1.3, -3.4], ['gnome', -1.5, -3], ['grill', 4.4, -5], ['boombox', -3.4, -7.4]].map(([type, x, z], id) => ({ id, type, x, z, ok: 1 })); return s;
}
function toMenu() {
   net.leave(); role = 'local'; screen = 'menu'; paused = false; endReplay(); pendingHit = null; hist.length = 0; S = menuState(); $('#menu').hidden = false; $('#hud').hidden = $('#menuBtn').hidden = $('#pad').hidden = $('#meter').hidden = true; dlg.close(); audio.setSong('menu'); R.wash(); audio.hush(); aim.on = false;
   const run = store.get('run'); $('#solo').firstChild.textContent = run ? 'Back to the yard' : 'Summer of ’88'; $('#solo small').textContent = run ? `Yard ${run.yard + 1} of ${YARDS.length}, ${run.score} points` : best ? `Ten yards, solo. Your best is ${best}.` : 'Ten yards, solo'; $('#fresh').hidden = !run; drawBio();
}
const drawBio = () => { $('#bio b').textContent = PEOPLE[who].name + '.'; $('#bio span').textContent = PEOPLE[who].bio; document.querySelectorAll('#faces button').forEach((b, i) => b.setAttribute('aria-pressed', i === who)); };
PEOPLE.forEach((p, i) => { const b = el('button'); b.type = 'button'; b.style.setProperty('--k', '#' + p.color.toString(16).padStart(6, '0')); b.setAttribute('aria-label', p.name); b.onclick = () => { who = i; store.set('who', i); S = menuState(); S.actors[0].an = 'taunt'; drawBio(); audio.start(); audio.play('taunt'); }; $('#faces').append(b); });
$('#solo').onclick = () => { ui(); const r = store.get('run'); startYard(r || sim.newRun(who, name)); }; $('#fresh').onclick = () => { ui(); store.set('run', null); startYard(sim.newRun(who, name)); };
$('#vs').onclick = () => { ui(); versus(); }; $('#online').onclick = () => { ui(); online(); };
const ui = () => { audio.start(); audio.play('ui'); };
addEventListener('pointerdown', () => audio.start(), { capture: true }); addEventListener('keydown', () => audio.start(), { capture: true });

// ---------- panels ----------
const dlg = $('#dlg'); let onEsc = null; dlg.addEventListener('cancel', e => { e.preventDefault(); onEsc?.(); });
function panel(title, color, body, esc) { const top = el('div', 'top'), box = el('div', 'in'); top.append(el('h2', '', title)); box.append(...body.filter(Boolean)); dlg.replaceChildren(top, box); dlg.style.setProperty('--k', color); onEsc = esc; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; (box.querySelector('.main') || box.querySelector('button'))?.focus({ preventScroll: true }); }
const btn = (t, f, c = '') => { const b = el('button', c, t); b.type = 'button'; b.onclick = () => { ui(); f(b); }; return b; }, P = s => el('p', '', s), closeP = () => dlg.close();
function opts(list, cur, f) { const w = el('div', 'opts'); list.forEach(([t, v]) => { const b = btn(t, () => { [...w.children].forEach(c => c.setAttribute('aria-pressed', c === b)); f(v); }); b.setAttribute('aria-pressed', v === cur); w.append(b); }); return w; }
let rivals = 2, skill = .5;
function versus() { panel('Versus computer', 'var(--yellow)', [P('Take turns throwing. Everyone else waits by the hoop. Stand close for nerve points, and get out of the way.'), el('b', '', 'Rivals'), opts([['One', 1], ['Two', 2], ['Three', 3]], rivals, v => rivals = v), el('b', '', 'How sober they are'), opts([['Not', .25], ['Somewhat', .5], ['Annoyingly', .82]], skill, v => skill = v), btn('Start throwing', () => { closeP(); startDuel('local', rivals); }, 'main'), btn('Back', closeP, 'plain')], closeP); }
function nameBox() { const i = el('input'); i.maxLength = 14; i.placeholder = PEOPLE[who].name; i.value = name; i.setAttribute('aria-label', 'Your name'); i.autocomplete = 'off'; i.oninput = () => { name = cleanName(i.value); store.set('name', name); }; return i; }
function online(msg) { const code = el('input'); code.maxLength = 6; code.placeholder = 'Yard code'; code.setAttribute('aria-label', 'Yard code'); code.autocapitalize = 'characters'; code.autocomplete = 'off'; const row = el('div', 'two'); row.append(code, btn('Join', () => { const c = cleanCode(code.value); if (c) connect(s => net.join(c, me1())); })); panel('Play online', 'var(--yellow)', [msg && P(msg), el('b', '', 'Your name'), nameBox(), btn('Quick play', () => connect(s => net.quick(me1(), s)), 'main'), btn('Open a private yard for friends', () => connect(async () => { for (let i = 0; i < 4; i++) try { await net.claim(newCode()); return { role: 'host' }; } catch (e) { if (e !== 'unavailable-id') throw 'offline'; } throw 'offline'; })), row, btn('Back', closeP, 'plain')], closeP); }
const me1 = () => ({ who, name: name || PEOPLE[who].name });
async function connect(f) {
   const s = P('Looking over the fence…'); let gone = false; const stop = () => { gone = true; net.leave(); online(); }; panel('Play online', 'var(--yellow)', [s, btn('Cancel', stop, 'plain')], stop);
   try { const r = await f(t => s.textContent = t); if (gone) return net.leave(); closeP(); if (r.role === 'host') startDuel('host', 3); else startGuest(r.hi); }
   catch (e) { if (gone || e === 'cancelled') return; net.leave(); online({ full: 'That yard is full. Four people with darts is the limit.', missing: 'No yard has that code. Ask your friend to check it.', offline: 'Could not reach the matchmaking service. Check your connection and try again.' }[e] || 'Found the yard, but could not connect. A strict network or a VPN can cause that.'); }
}
const inviteUrl = () => `${location.origin}/lawn-darts/?yard=${net.code}`;
function pause() {
   if (screen === 'menu' || dlg.open) return; paused = role === 'local'; const sl = (t, k) => { const l = el('label', 'sl', t), i = el('input'); i.type = 'range'; i.min = 0; i.max = 1; i.step = .05; i.value = audio.level[k]; i.oninput = () => audio.setLevel(k, +i.value); l.append(i); return l; }, back = () => { paused = false; closeP(); };
   const inv = role !== 'local' && !net.code.startsWith('PUB'); panel(role === 'local' ? 'Paused' : 'The game goes on', 'var(--yellow)', [inv && P('Yard code. Friends can join at any time.'), inv && el('div', 'code', net.code), inv && btn('Copy invite link', b => { navigator.clipboard?.writeText(inviteUrl()).then(() => b.textContent = 'Copied', () => b.textContent = inviteUrl()); }), sl('Music', 'music'), sl('Effects', 'fx'), sl('Commentary', 'voice'), opts([['Blood', true], ['Confetti', false]], gore, v => { gore = v; store.set('gore', v); R.setGore(v); }), opts([['Sound on', false], ['Sound off', true]], audio.muted, v => audio.setMuted(v)), btn('Keep playing', back, 'main'), btn('Leave', toMenu, 'plain')], back);
}
$('#menuBtn').onclick = () => { ui(); pause(); };

// ---------- starting a game ----------
function enter(s) { S = s; screen = s.mode; settled = false; endReplay(); pendingHit = null; hist.length = 0; land = null; aim.on = false; $('#menu').hidden = true; $('#hud').hidden = $('#menuBtn').hidden = false; $('#call').classList.remove('on'); $('#say').classList.remove('on'); $('#hint').textContent = ''; R.wash(); hudKey = ''; if (dlg.open) closeP(); }
function startYard(run) { snapRun = structuredClone(run); store.set('run', snapRun); role = 'local'; enter(sim.newSolo(run)); me = S.actors[0].id; audio.setSong(S.sky); call(S.name, `${S.goal} points to pass`, 'var(--paper)'); say(pick('start'), run.yard === 0); }
function startDuel(r, n) { role = r; const bots = [0, 1, 2, 3, 4, 5].filter(i => i !== who).sort(() => Math.random() - .5).slice(0, n), pl = [me1(), ...bots.map((w, i) => ({ who: w, name: PEOPLE[w].name, bot: r === 'host' ? .5 : Math.min(.95, skill + i * .06) }))]; enter(sim.newDuel(pl)); me = S.order[0]; audio.setSong(S.sky); S.ev.push({ k: 'round', n: 0 }); if (r === 'host' && !net.code.startsWith('PUB')) setTimeout(() => { if (screen === 'duel') pause(); }, 300); }
function startGuest(hi) { role = 'guest'; enter(JSON.parse(hi.s)); me = hi.you; audio.setSong(S.sky); call('You made it', 'Mind the darts', 'var(--paper)'); }

// ---------- online ----------
const net = new Net({
   arrive(m) { const a = S?.mode === 'duel' && S.actors.find(a => a.bot); if (!a) return null; a.bot = 0; a.who = m.who; a.name = m.name || PEOPLE[m.who].name; a.mx = a.mz = 0; note(`${a.name} climbed over the fence`); return { t: 'hi', you: a.id, s: sim.pack(S) }; },
   depart(id) { const a = S.actors.find(a => a.id === id); if (a) { note(`${a.name} went home`); a.bot = .5; a.name = PEOPLE[a.who].name; a.mx = a.mz = 0; } },
   fromGuest(id, d) { const a = S.actors.find(a => a.id === id); if (!a) return; if (d.t === 'throw' && S.turn === id) sim.doThrow(S, d.yaw, d.p, d.q); if (S.turn === id) return; if (d.t === 'me' && [d.x, d.z, d.mx, d.mz].every(Number.isFinite)) { if (a.an !== 'down' && a.an !== 'dive' && Math.hypot(a.x - d.x, a.z - d.z) < 1.5) { a.x = d.x; a.z = d.z; } const l = Math.max(1, Math.hypot(d.mx, d.mz)); a.mx = d.mx / l; a.mz = d.mz / l; } if (d.t === 'dive' && Number.isFinite(d.x + d.z)) sim.dive(a, d.x, d.z) && S.ev.push({ k: 'dive', a: id }); if (d.t === 'taunt' && sim.taunt(a)) S.ev.push({ k: 'taunt', a: id }); },
   fromHost(d) {
      if (d.t !== 's' || role !== 'guest') return; let n; try { n = JSON.parse(d.s); } catch { return; } const old = S, was = new Map(old.actors.map(a => [a.id, a])), moved = n.turn !== old.turn || n.round !== old.round;
      for (const a of n.actors) { const o = was.get(a.id); if (!o) continue; const e = Math.hypot(o.x - a.x, o.z - a.z); if (a.id === me && !moved && n.turn !== me && a.an !== 'down' && o.an !== 'down' && e < 1.4) Object.assign(a, { x: o.x, z: o.z, an: o.an, at: o.at, f: o.f, dx: o.dx, dz: o.dz, mx: o.mx, mz: o.mz }); else if (e < 2 && !moved) { a.ox = o.x - a.x; a.oz = o.z - a.z; } }
      for (const a of n.darts) { const o = old.darts.find(o => o.id === a.id); if (o && a.st === 'fly' && o.st === 'fly') Object.assign(a, { x: o.x, y: o.y, z: o.z, vx: o.vx, vy: o.vy, vz: o.vz, t: o.t }); }
      n.ev = []; S = n; for (const e of d.ev || []) event(e); if (S.ph !== 'done' && dlg.open && settled) { settled = false; closeP(); } },
   hostLost() { if (role !== 'guest') return; role = 'local'; for (const a of S.actors) if (a.k === 'p' && a.id !== me) { a.bot = .5; } S.ev = []; note('The host left. The computer is filling in.'); },
});
function guestStep(dt) { S.t += dt; S.pt += dt; for (const h of S.hoops) if (h.amp) h.x = h.cx + h.amp * Math.sin(S.t * h.sp); for (const a of S.actors) { if (a.k === 'p' || a.an !== 'dance') sim.moveActor(S, a, dt); if (a.ox) { const k = Math.min(1, dt * 9); a.x += a.ox * k; a.z += a.oz * k; a.ox *= 1 - k; a.oz *= 1 - k; } } for (const d of S.darts) if (d.st === 'fly') { d.t += dt; d.vx += S.wind * dt; d.vy -= sim.G * dt; d.x += d.vx * dt; d.y = Math.max(.02, d.y + d.vy * dt); d.z += d.vz * dt; } }

// ---------- words on screen ----------
let sayT = 0, callT = 0, hudKey = '', land = null;
function say(s, voice = true) { if (!s) return; const d = $('#say'); d.replaceChildren(el('span', '', s)); d.classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => d.classList.remove('on'), 1600 + s.length * 50); if (voice) audio.say(s.replaceAll('’', "'")); }
const note = s => say(s, false);
function call(a, b = '', c = 'var(--yellow)') { const d = $('#call'); d.querySelector('b').textContent = a; d.querySelector('span').textContent = b; d.style.setProperty('--c', c); d.classList.remove('on'); void d.offsetWidth; d.classList.add('on'); }
function pop(e) { const p = R.project(e.x, e.y + .5, e.z); if (!p.on) return; const d = el('div', 'pop', '+' + e.n); d.append(el('small', '', e.why)); d.style.left = Math.max(60, Math.min(innerWidth - 60, p.x)) + 'px'; d.style.top = Math.max(90, Math.min(innerHeight - 120, p.y)) + 'px'; $('#pops').append(d); setTimeout(() => d.remove(), 1500); }
const dartSvg = (c, used) => `<svg viewBox="0 0 15 34" class="${used ? 'used' : ''}"><path d="M2 1 7.5 6 13 1v9L9 15H6L2 10z" fill="${c}"/><path d="M6 14h3l.6 9-2.1 11L5.4 23z" fill="#e6ebf0"/></svg>`;
function hud() {
   const key = [S.ph === 'aim', S.pts, S.left, S.streak, S.run?.law, S.turn, S.round, S.wind, ...S.actors.map(a => a.k === 'p' ? a.score + a.name : '')].join(); if (key === hudKey) return; hudKey = key; const L = $('#left'); L.replaceChildren(); const solo = S.mode === 'solo';
   if (solo) { const s = el('div', 'score', S.pts); s.append(el('small', '', `of ${S.goal} points`)); const b = el('div', 'bar' + (S.pts >= S.goal ? ' ok' : '')), i = el('i'); i.style.width = Math.min(100, S.pts / S.goal * 100) + '%'; b.append(i); const d = el('div', 'darts'), tot = YARDS[S.yard].darts + S.run.perks.filter(p => p === 'extra').length; d.innerHTML = Array.from({ length: tot }, (_, i) => dartSvg(COLORS[0], i >= S.left)).join(''); d.setAttribute('aria-label', S.left + ' darts left'); const w = el('div', 'law'); w.append(el('b', '', S.run.law), ` of ${sim.MAXLAW} lawsuits`); L.append(s, b, d, w); if (S.streak > 0) L.append(el('div', 'law', `Next hoop counts x${Math.min(3, S.streak + 1)}`)); }
   else for (const a of S.actors.filter(a => a.k === 'p').sort((a, b) => b.score - a.score)) { const r = el('div', 'row' + (a.id === S.turn ? ' on' : '')), n = el('span', '', a.id === me ? `${a.name} (you)` : a.name), i = el('i'); i.style.background = COLORS[a.slot]; r.append(el('b', '', a.score), n, i); L.append(r); }
   const w = Math.abs(S.wind); $('#wind').hidden = w < .05; $('#wind').style.setProperty('--w', Math.sign(S.wind || 1) * (catching() ? -1 : 1) * (.5 + w * .5)); $('#wind span').textContent = w > .85 ? 'Strong wind' : w > .55 ? 'Windy' : 'Breeze'; $('#stamp').textContent = solo ? S.date.toUpperCase() : `ROUND ${S.round + 1} OF ${S.rounds}`;
}
const catching = () => S.mode === 'duel' && !myTurn();
function hint() { let t = ''; const A = mine(); if (S.ph === 'aim' && myTurn() && !aim.on && (S.pt > 1.2 || !store.get('thrown', 0))) t = touch ? 'Pull back to aim the spot on the grass. Let go when it turns gold.' : 'Hold the mouse and pull back to aim the spot on the grass. Let go when it turns gold.'; else if (catching() && S.ph !== 'done' && A?.an !== 'down' && store.get('caught', 0) < 4) t = touch ? 'Stand near the hoop for nerve points. Dive out of the way.' : 'WASD to move, Space to dive, E to taunt. Stand near the hoop for nerve points.'; if ($('#hint').textContent !== t) $('#hint').textContent = t; }
const tagEls = new Map();
function tags() { const seen = new Set(); if (!replay) for (const a of S.actors) { const show = a.k === 'n' ? a.mark && a.an !== 'down' && (S.ph === 'aim' || S.ph === 'intro') : a.k === 'p' && S.mode === 'duel' && a.id !== me; if (!show) continue; const p = R.project(a.x, a.an === 'down' ? .8 : 2.12, a.z); if (!p.on) continue; seen.add(a.id); let t = tagEls.get(a.id); if (!t) { t = el('div'); $('#tags').append(t); tagEls.set(a.id, t); } const txt = a.mark ? `${a.name} ${a.mark}` : a.name; if (t.textContent !== txt) { t.textContent = txt; } t.className = 'tag' + (a.mark ? ' mark' : ''); t.style.left = (a.mark ? Math.max(96, Math.min(innerWidth - 96, p.x)) : p.x) + 'px'; t.style.top = p.y + 'px'; if (!a.mark) t.style.color = COLORS[a.slot]; } for (const [id, t] of tagEls) if (!seen.has(id)) { t.remove(); tagEls.delete(id); } }

// ---------- what just happened ----------
let focus = null, keptAt = -9, pendingHit = null, lastHit = null, lastHitAt = -9, thrownAt = -9, bang = null, hurtFx = 0;
function event(e) {
   if ((e.k === 'hit' || e.k === 'boom') && now - keptAt > 1) { keptAt = now; R.keep(); }
   R.fx(e); const A = S.actors.find(a => a.id === (e.v ?? e.a)), nm = A?.id === me && S.mode === 'duel' ? name || A.name : e.name || A?.name, o = { n: nm, she: LADY[A?.who], k: e.n };
   if (e.k === 'hit' || e.k === 'boom' || (['ring', 'bull', 'dirt', 'dog', 'prop'].includes(e.k) && now - keptAt > 3)) focus = { x: e.x, z: e.z };
   if (e.k === 'throw') { thrownAt = now; focus = null; audio.play('throw', { q: e.q }); if (catching()) { land = { x: e.lx, z: e.lz, T: e.T, left: e.T }; audio.play('fall', { T: e.T }); } if (e.q && e.a === me) call('Perfect release', '', 'var(--yellow)'); if (e.a === me) store.set('thrown', 1); }
   if (e.k === 'ring' || e.k === 'bull') { audio.play(e.k, { s: e.s }); call(e.k === 'bull' ? 'Dead centre' : 'In the hoop', S.mode === 'solo' && e.s > 1 ? `${e.s} in a row` : ''); say(pick(e.k), e.k === 'bull' || Math.random() < .5); }
   if (e.k === 'dirt') { audio.play('dirt'); if (now - lastHitAt > 3 && (S.mode === 'solo' || Math.random() < .4)) say(pick(e.d < sim.NEAR ? 'close' : 'dirt'), Math.random() < .35); }
   if (e.k === 'hit') { audio.play('hit', { she: o.she, sever: e.sever }); if (e.v === me) { hurtFx = 1; navigator.vibrate?.(200); } if (e.part !== 'boom' || !pendingHit) { pendingHit = { e, at: now, o, boom: e.part === 'boom' ? bang : null }; } lastHit = o; lastHitAt = now; call(e.v === me ? 'You got darted' : { head: 'Headshot', arm: e.sever ? 'Disarmed' : 'Right in the arm', body: 'Impaled', leg: 'Kneecapped', boom: 'Well done' }[e.part], '', 'var(--red)'); say(pick(e.sever ? 'sever' : e.part, o)); }
   if (e.k === 'boom') { bang = e; audio.play('boom'); } if (e.k === 'class') say(pick('class', { k: e.n })); if (e.k === 'prop') { audio.play('prop', { t: e.type }); if (Math.random() < .7) say(pick(e.type), Math.random() < .6); }
   if (e.k === 'sued') { audio.play('sued'); setTimeout(() => { if (screen === 'solo') note(`Lawsuit ${e.n} of ${sim.MAXLAW}. ` + fill(SUITS[Math.random() * SUITS.length | 0], lastHit || { n: 'Neighbour' })); }, 3900); } if (e.k === 'waiver') setTimeout(() => say(pick('waiver', lastHit || {})), 3600);
   if (e.k === 'dog') { audio.play('dog'); call('Good boy', '', 'var(--paper)'); say(pick('dog')); } if (e.k === 'pts') pop(e);
   if (e.k === 'nerve') { audio.play('nerve'); if (e.a === me || Math.random() < .3) say(pick(e.n > 1 ? 'taunt' : 'nerve', o), Math.random() < .5); } if (e.k === 'dive' || e.k === 'taunt') audio.play(e.k);
   if (e.k === 'turn') { land = null; const T = S.actors.find(a => a.id === e.a); audio.play('turn'); call(e.a === me ? 'Your throw' : `${T?.name} throws`, e.pity ? 'Third dart, out of pity' : '', e.a === me ? 'var(--yellow)' : 'var(--paper)'); audio.setSong(S.sky, S.round / 3); if (e.a !== me) store.set('caught', store.get('caught', 0) + 1); }
   if (e.k === 'round') { R.wash(); setTimeout(() => say(sim.ROUND_NAMES[e.n]), 1700); } if (e.k === 'done') setTimeout(finish, 500);
}
function finish() {
   if (settled || S.ph !== 'done') return; settled = true; endReplay(); if (S.mode === 'duel') return finishDuel(); const run = S.run, r = S.result;
   if (r === 'win') {
      audio.play('win'); R.cheer(); run.yard++; const last = run.yard >= YARDS.length; if (run.score > best) { best = run.score; store.set('best', best); }
      if (last) { store.set('run', null); say(''); panel('That was the summer', 'var(--green)', [P(ENDS.final), stats(run), btn('Back to the box', toMenu, 'main')], toMenu); return; }
      const save = structuredClone(run); store.set('run', save); const c = el('div', 'cards'); for (const k of sim.offer(run)) { const b = btn('', () => { sim.takePerk(run, k); closeP(); startYard(run); }); b.append(el('b', '', PERKS[k].name), el('span', '', PERKS[k].text)); c.append(b); }
      panel(`${S.pts} points. Party saved.`, 'var(--green)', [P(pick('win')), el('b', '', `Take one thing to ${YARDS[run.yard].name}`), c], () => { }); return;
   }
   audio.play('lose'); const again = btn('Throw again', () => startYard(structuredClone({ ...snapRun, tries: snapRun.tries + 1 })), 'main'), short = S.goal - S.pts;
   if (r === 'sued') { if (run.score > best) { best = run.score; store.set('best', best); } panel('You have been served', 'var(--red)', [P(ENDS.sued[Math.random() * 2 | 0]), stats(run), btn('Replay this yard', () => startYard(structuredClone({ ...snapRun, tries: snapRun.tries + 1 })), 'main'), btn('New summer', () => { store.set('run', null); startYard(sim.newRun(who, name)); }), btn('Leave', toMenu, 'plain')], toMenu); return; }
   const n = el('div', 'near'), i = el('i'); i.style.width = S.pts / S.goal * 100 + '%'; n.append(i); panel(short <= 3 ? `So close. ${short} short.` : `${short} points short`, 'var(--red)', [P(pick('lose')), n, P(`${S.pts} of ${S.goal} points`), again, btn('Leave', toMenu, 'plain')], toMenu);
}
const stats = r => { const d = el('div', 'rank'), row = (a, b) => { const x = el('div'); x.append(el('span', '', a), el('b', '', b)); d.append(x); }; row('Points', r.score); row('In the hoop', r.rings); row('In a person', r.hits); row('Longest streak', r.best); return d; };
let again = 0;
function finishDuel() {
   const L = sim.ranking(S), d = el('div', 'rank'), won = L[0].id === me; audio.play(won ? 'win' : 'lose'); if (won) R.cheer(); L.forEach(a => { const x = el('div'); x.append(el('span', '', a.name + (a.id === me ? ' (you)' : '')), el('b', '', a.score), el('small', '', `Hit ${a.hits} ${a.hits === 1 ? 'person' : 'people'}. Was hit ${a.ouch} ${a.ouch === 1 ? 'time' : 'times'}.`)); d.append(x); });
   const re = () => { closeP(); if (role === 'guest') return; rematch(); }, wait = role !== 'local'; again = wait ? 15 : 0; const c = wait && P(''); if (c) c.id = 'count'; panel(won ? 'You win. Call somebody.' : `${L[0].name} wins`, won ? 'var(--green)' : 'var(--red)', [d, c, role !== 'guest' && btn('Rematch', re, 'main'), btn('Leave', toMenu, 'plain')], toMenu);
}
function rematch() { const pl = S.order.map(id => S.actors.find(a => a.id === id)), ids = pl.map(a => a.id), n = sim.newDuel(pl.map(a => ({ who: a.who, name: a.name, bot: a.bot }))), map = new Map(n.order.map((id, i) => [id, ids[i]])); for (const a of n.actors) if (map.has(a.id)) a.id = map.get(a.id); n.order = ids; n.turn = map.get(n.turn); n.ev.forEach(e => { if (map.has(e.a)) e.a = map.get(e.a); }); const keep = me, r = role; enter(n); me = keep; role = r; S.ev.push({ k: 'round', n: 0 }); }

// ---------- controls ----------
const PER = 1.15, scaleAt = t => 2.1 - 1.5 * (t % PER / PER), windowOf = () => S.run?.perks.includes('steady') ? .27 : .135;
const canThrow = () => screen !== 'menu' && !paused && !dlg.open && S.ph === 'aim' && myTurn() && S.left > 0;
function beginAim(x, y, key) { Object.assign(aim, { on: true, x, y, yaw: 0, u: key ? .5 : 0, p: key ? sim.pullToPower(.5) : 0, t: 0, key, tick: false }); $('#meter').hidden = false; placeMeter(x, y); }
const placeMeter = (x, y) => { $('#meter').style.left = Math.max(60, Math.min(innerWidth - 60, x)) + 'px'; $('#meter').style.top = Math.max(60, Math.min(innerHeight - 90, y)) + 'px'; };
function release() { if (!aim.on) return; aim.on = false; $('#meter').hidden = true; if (!canThrow() || aim.u < .05) return; const sw = sway(), t = { t: 'throw', yaw: aim.yaw + sw[0], p: aim.p + sw[1], q: quality() }; if (role === 'guest') net.send(t); else sim.doThrow(S, t.yaw, t.p, t.q); }
const quality = () => { const o = Math.abs(scaleAt(aim.t) - 1), tired = Math.max(0, aim.t - 5) * .06; return o < windowOf() && !tired ? 1 : Math.max(.1, .88 - o * .55 - tired); }, feet = () => { const d = sim.launch(0, 0, aim.yaw, aim.p); return Math.round(Math.hypot(d.vx, d.vz) * sim.predict({ wind: 0 }, d).T * 3.28) + ' ft'; };
const sway = () => S.run?.perks.includes('beer') ? [Math.sin(S.t * 2.1) * .045, Math.sin(S.t * 1.7 + 1) * .03] : [0, 0];
const C = $('#c'); C.addEventListener('pointerdown', e => { if (replay || (S.ph === 'settle' && S.gory)) { if (role === 'local') { sim.skipGore(S); endReplay(); } return; } if (canThrow() && !aim.on) { beginAim(e.clientX, e.clientY); aim.id = e.pointerId; C.setPointerCapture(e.pointerId); } });
C.addEventListener('pointermove', e => { if (!aim.on || aim.key || e.pointerId !== aim.id) return; const H = Math.min(innerHeight * .42, 330), room = Math.max(90, Math.min(H, innerHeight - aim.y - 8)); aim.u = Math.max(0, Math.min(1, (e.clientY - aim.y) / room)); aim.p = aim.u < .05 ? 0 : sim.pullToPower(aim.u); aim.yaw = Math.max(-.5, Math.min(.5, (e.clientX - aim.x) / Math.min(innerWidth * 1.1, 760))); placeMeter(e.clientX, e.clientY); });
C.addEventListener('pointerup', e => { if (e.pointerId === aim.id && !aim.key) release(); }); C.addEventListener('pointercancel', () => { aim.on = false; $('#meter').hidden = true; }); C.addEventListener('contextmenu', e => e.preventDefault());
const canMove = () => screen === 'duel' && !paused && !dlg.open && catching() && mine() && S.ph !== 'done';
function doDive() { if (!canMove()) return; const [x, z] = moveDir(); const a = mine(); if (sim.dive(a, x, z)) { audio.play('dive'); if (role === 'guest') net.send({ t: 'dive', x: a.dx, z: a.dz }); } } function doTaunt() { if (canMove() && sim.taunt(mine())) { audio.play('taunt'); if (role === 'guest') net.send({ t: 'taunt' }); } }
addEventListener('keydown', e => { if (e.target.matches?.('input')) return; const k = e.code; if (k === 'Escape' && !dlg.open) { e.preventDefault(); return pause(); } if (dlg.open || screen === 'menu') return; if (/^Arrow|^Space$/.test(k)) e.preventDefault(); if (e.repeat) return; keys.add(k); if (k === 'KeyM') audio.setMuted(!audio.muted); if (replay && k === 'Space' && role === 'local') { sim.skipGore(S); endReplay(); return; } if (canThrow()) { if (!aim.on && /^(Arrow|Key[WASD]$|Space)/.test(k)) { beginAim(innerWidth / 2, innerHeight * .74, true); } else if (k === 'Space' && aim.key) release(); } else { if (k === 'Space') doDive(); if (k === 'KeyE') doTaunt(); } });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
const st = $('#stick'), stMove = e => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left - 56) / 44, y = (e.clientY - r.top - 56) / 44, l = Math.max(1, Math.hypot(x, y)); stick.x = x / l; stick.y = y / l; st.firstElementChild.style.transform = `translate(${stick.x * 34}px,${stick.y * 34}px)`; }, stEnd = () => { stick.id = null; stick.x = stick.y = 0; st.firstElementChild.style.transform = ''; }; st.addEventListener('pointerdown', e => { stick.id = e.pointerId; st.setPointerCapture(e.pointerId); stMove(e); }); st.addEventListener('pointermove', e => { if (e.pointerId === stick.id) stMove(e); }); st.addEventListener('pointerup', stEnd); st.addEventListener('pointercancel', stEnd);
$('#bDive').addEventListener('pointerdown', doDive); $('#bTaunt').addEventListener('pointerdown', doTaunt);
const held = (...k) => k.some(c => keys.has(c)) ? 1 : 0;
function moveDir() { let x = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft') + stick.x, y = held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') - stick.y; return [-x, y]; } // you face the thrower, so right is left

// ---------- instant replay ----------
const hist = []; let replay = null;
const frame = () => ({ T: now, t: S.t, actors: S.actors.map(a => ({ ...a })), darts: S.darts.map(d => ({ ...d })), hoops: S.hoops.map(h => ({ ...h })), props: S.props.map(p => ({ ...p })) });
const endReplay = () => { if (replay) { replay = null; snapNext = true; R.unwind(); } };
function startReplay() { const h = pendingHit; pendingHit = null; const f = hist.filter(f => f.T > Math.max(thrownAt - .12, h.at - 2.6) && f.T < h.at + .75); if (f.length < 12) return; audio.play('vhs'); R.rewind(h.e); replay = { f, h: h.e, boom: h.boom, hit: h.at, T: f[0].T, a: h.e.x > 0 ? -.5 : .5, done: false, snap: true }; }
// The whole throw again: behind the dart as it flies, then slow and close as it lands. Seen from the thrower's side, so left is still left.
function between(f, g, T) { if (!g) return f; const u = Math.max(0, Math.min(1, (T - f.T) / Math.max(.001, g.T - f.T))), mix = (a, b) => a + (b - a) * u; return { ...f, actors: f.actors.map(a => { const b = g.actors.find(b => b.id === a.id); return b && b.an === a.an && Math.hypot(a.x - b.x, a.z - b.z) < 1 ? { ...a, x: mix(a.x, b.x), z: mix(a.z, b.z), at: b.at >= a.at ? mix(a.at, b.at) : a.at } : a; }), darts: f.darts.map(a => { const b = g.darts.find(b => b.id === a.id); return b && b.st === 'fly' ? { ...a, x: mix(a.x, b.x), y: mix(a.y, b.y), z: mix(a.z, b.z) } : a; }) }; }
function playReplay(dt) {
   const r = replay, left = r.hit - r.T, rate = left > .22 ? 1.35 : left > -.22 ? .22 : .6; r.T += dt * rate; while (r.f.length > 1 && r.f[1].T <= r.T) r.f.shift(); const h = r.h; if (!r.done && r.T >= r.hit) { r.done = true; R.rehit(h, r.boom); audio.play(r.boom ? 'boom' : 'splat'); }
   const f = between(r.f[0], r.f[1], r.T), v = f.actors.find(a => a.id === h.v) || h, d = f.darts.find(d => d.st === 'fly' && (!h.d || d.id === h.d)), low = h.part === 'leg' ? .7 : h.part === 'head' ? 1.5 : 1.15, near = Math.max(0, Math.min(1, 1 - (left - .1) / .55)), k = near * near * (3 - 2 * near), mix = (a, b) => a + (b - a) * k, dist = r.boom ? 4.6 : 2.7, fall = Math.max(0, -left);
   const shot = { x: v.x + Math.sin(r.a) * dist, y: low + .4, z: v.z + Math.cos(r.a) * dist, lx: v.x, ly: low - fall * .7, lz: v.z - fall * .5 }, c = d ? { x: mix(d.x + .5, shot.x), y: mix(d.y + .45, shot.y), z: mix(d.z + 2.3, shot.z), lx: mix(d.x + (v.x - d.x) * .25, shot.lx), ly: mix(d.y - .15 + d.vy * .04, shot.ly), lz: mix(d.z - 2, shot.lz) } : left > .3 ? { x: 1.3, y: 1.9, z: 9, lx: .2, ly: 1.1, lz: 4 } : shot;
   R.draw({ ...S, ...f, works: 0, ph: 'fly' }, dt * rate, { view: 'replay', real: dt, snap: r.snap, rp: c }); r.snap = false; $('#tape span').textContent = `SP 0:${String(new Date().getMinutes()).padStart(2, '0')}:${String(Math.floor(S.t % 60)).padStart(2, '0')}`; if (r.f.length < 2) endReplay();
}

// ---------- the clock ----------
const DT = 1 / 60; let now = 0, prev = performance.now(), acc = 0, sendT = 0, snapNext = false, evOut = [];
function simulate(dt) {
   acc = Math.min(acc + dt, 1.5); while (acc >= DT) { acc -= DT; if (screen === 'menu') { S.t += DT; for (const a of S.actors) { if (a.k === 'n') { if (a.go === 'dance') { a.an = 'dance'; } a.f = a.go === 'dance' ? 0 : Math.sin(a.seed + S.t * .2) * .8; } else a.f = Math.sin(S.t * .5) * .12; a.at += DT; if (a.an === 'taunt' && a.at > 1.2) { a.an = 'idle'; a.at = 0; } } continue; }
      const A = mine(); if (A && !myTurn()) { const [x, z] = canMove() ? moveDir() : [0, 0], l = Math.max(1, Math.hypot(x, z)); A.mx = x / l; A.mz = z / l; }
      if (role === 'guest') guestStep(DT); else { sim.step(S, DT); const ev = S.ev.splice(0); if (role === 'host') evOut.push(...ev); ev.forEach(event); } }
   sendT += dt; if (sendT > .066 && role !== 'local') { sendT = 0; if (role === 'host') { net.broadcast(sim.pack(S), evOut); evOut = []; } else { const A = mine(); if (A && !myTurn()) net.send({ t: 'me', x: A.x, z: A.z, mx: A.mx, mz: A.mz }); else net.send({ t: 'hey' }); net.watch(); } }
}
function loop(t) {
   requestAnimationFrame(loop); const dt = Math.min(.1, Math.max(0, (t - prev) / 1000)); prev = t; const run = !paused; if (run) { now += dt; simulate(dt); }
   if (screen !== 'menu') { if (run) { hist.push(frame()); while (hist.length && hist[0].T < now - 4.5) hist.shift(); } if (pendingHit && now - pendingHit.at > .78 && !replay) startReplay(); if (land) { land.left -= run ? dt : 0; if (land.left < -.1) land = null; } }
   if (aim.on) { if (!canThrow()) { aim.on = false; $('#meter').hidden = true; } else { aim.t += dt; if (aim.key) { aim.yaw = Math.max(-.5, Math.min(.5, aim.yaw + (held('ArrowRight', 'KeyD') - held('ArrowLeft', 'KeyA')) * dt * .3)); aim.u = Math.max(.08, Math.min(1, aim.u + (held('ArrowUp', 'KeyW') - held('ArrowDown', 'KeyS')) * dt * .4)); aim.p = sim.pullToPower(aim.u); } const good = Math.abs(scaleAt(aim.t) - 1) < windowOf() && aim.t < 5; if (good && !aim.tick) audio.play('tick'); aim.tick = good; $('#meter').classList.toggle('good', good); $('#meter b').textContent = aim.u < .05 ? 'Pull back' : aim.t > 5 ? 'Arm is tired' : good ? 'Let go' : feet(); } }
   if (again > 0) { again -= dt; const c = $('#count'); if (c) c.textContent = `Next match in ${Math.ceil(Math.max(0, again))}`; if (again <= 0 && role === 'host' && S.ph === 'done') { closeP(); rematch(); } }
   hurtFx *= Math.exp(-dt * .9); $('#hud').classList.toggle('rp', !!replay); $('#tape').hidden = !replay; $('#tape i').hidden = role !== 'local'; const pd = $('#pad'); if (screen !== 'menu') pd.hidden = !(touch && catching() && !replay && S.ph !== 'done');
   if (replay && run) { playReplay(dt); return; }
   const sw = sway(), view = screen === 'menu' ? 'menu' : catching() ? 'catch' : 'throw', good = aim.on && Math.abs(scaleAt(aim.t) - 1) < windowOf();
   R.draw(S, run ? dt : 0, { view, real: dt, me: mine(), mine: myTurn(), power: aim.on ? aim.p : -1, yaw: aim.yaw + sw[0], good, off: aim.on ? 1 - quality() : 0, focus, eye: S.run?.perks.includes('eye'), land: catching() ? land : null, hurt: hurtFx, snap: snapNext }); snapNext = false;
   if (screen !== 'menu') { hud(); hint(); tags(); }
}
// A hidden tab stops drawing, but a hosted yard keeps running for everyone else
setInterval(() => { if (document.hidden && role !== 'local') { const t = performance.now(); simulate(Math.min(1.4, (t - prev) / 1000)); now += (t - prev) / 1000; prev = t; } }, 100);
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (role === 'local' && screen !== 'menu') pause(); audio.sleep(true); } else { prev = performance.now(); audio.sleep(false); } });
addEventListener('pagehide', () => net.leave());

toMenu(); R.portraits().forEach((u, i) => { const im = new Image(); im.alt = ''; im.src = u; $('#faces').children[i].append(im); }); $('#load').remove(); requestAnimationFrame(loop);
const inv = cleanCode(q.get('yard')); if (inv) { history.replaceState(null, '', location.pathname); panel('You are invited', 'var(--yellow)', [P('Somebody wants to throw darts near you.'), el('b', '', 'Your name'), nameBox(), btn('Climb the fence', () => connect(() => net.join(inv, me1())), 'main'), btn('Not today', closeP, 'plain')], closeP); }
window.__ld = { get S() { return S; }, get me() { return me; }, get role() { return role; }, get replay() { return !!replay; }, R, sim, net, startYard, startDuel, aim };
