// pGAUNTLET: ties the rules, drawing, sound, network and screens together.
import * as G from './sim.js';
import { createRenderer } from './render.js';
import { createAudio } from './audio.js';
import { Net, cleanName } from './net.js';
import { HALLS, PREFIX, VERSION } from './config.js';
import { createVoice } from './voice.js';
import { INTRO, TALE, AWAKE, DAWN, AGAIN, SAY } from './story.js';

const $ = id => document.getElementById(id), Q = new URLSearchParams(location.search), touch = matchMedia('(pointer:coarse)').matches || Q.has('touch');
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { } } };
if (touch) document.body.classList.add('touch');

let S, view, mode = 'menu', me = -1, hall = -1, hero = Math.min(3, Math.max(0, +(store.get('pgaHero') ?? Math.floor(Math.random() * 4)) | 0)), session = 0, hostSlot = -1;
let demo = [{}, {}, {}, {}], waiting = {}, busy = false, seen = null, myCd = 0, dark = 0;
const audio = createAudio(), voice = createVoice(audio, $('voice')), inp = { mx: 0, my: 0, a: -1.57, fire: false, dash: false, spec: 0 }, keys = new Set(), mouse = { x: innerWidth / 2, y: innerHeight / 2, on: false, down: false, walk: false, used: false };

// ---------- what lasts between runs ----------
const save = (() => { let d = {}; try { d = JSON.parse(store.get('pgaSave')) || {}; } catch { } const n = v => Math.max(0, Math.min(1e9, +v | 0)); return { gold: n(d.gold), up: G.cleanMeta(d.up), wing: Math.min(3, n(d.wing)), from: Math.min(3, n(d.from)), dawns: n(d.dawns), deep: n(d.deep) }; })();
const keep = () => store.set('pgaSave', JSON.stringify(save));
let banked = 0; // how much of the party's gold is already mine. Banked as you go, so a lost run or a closed tab still pays.
// ---------- a run you can come back to ----------
// The whole run is written down as you play, in the form other players receive it. A new run takes its place once it has cleared a floor.
// shortcut: a change of network format drops the saved run, convert it if that ever happens often.
let parked = {}, mine = false, first = 0, parkT = 0; // parked: friends' heroes from a saved run, handed back when they join
const readRun = () => { try { const d = JSON.parse(store.get('pgaRun')); return d?.v === PREFIX && d.fast.H[d.me] ? d : null; } catch { return null; } };
const dropRun = () => { try { localStorage.removeItem('pgaRun'); } catch { } };
const keeps = () => mine || S.floor !== first || !readRun(); // an older saved run stays until this one has cleared a floor
function park() {
   if (mode !== 'host' && mode !== 'client' || S.phase === 'over' || !S.heroes[me] || !keeps()) return;
   mine = true; bank(); store.set('pgaRun', JSON.stringify({ v: PREFIX, me, fast: G.packFast(S), slow: G.packSlow(S) }));
}
function unpark() {
   const d = readRun(); if (busy || !d) return;
   try {
      const R = G.blankState(d.fast.sd, d.fast.fl); G.applyFast(R, d.fast, -1); G.applySlow(R, d.slow); R.ev = [];
      session++; audio.start(); S = R; me = d.me; mine = true; parked = {}; S.heroes.forEach((h, i) => { if (h && i !== me) { parked[i] = h; S.heroes[i] = null; } });
      const h = S.heroes[me]; h.name = myName() || h.name; h.specSeq = inp.spec; h.inv = 3; hall = Math.floor(Math.random() * HALLS); hostSlot = me; waiting = {}; begin('host', S.gold); openDoors(hall);
   } catch (e) { console.error(e); dropRun(); startDemo(); shopUi(); $('status').textContent = 'That saved game could not be opened.'; }
}
function bank() { if (mode === 'menu') return; if (S.gold < banked) banked = 0; if (S.gold > banked) { save.gold += S.gold - banked; banked = S.gold; } save.deep = Math.max(save.deep, S.floor); keep(); }
const RANKS = ['Wanderer', 'Torchbearer', 'Gatebreaker', 'Kingsbane', 'Deathless', 'Dawnbringer'], rankOf = () => save.dawns ? 5 : save.wing ? save.wing + 1 : save.deep > 2 ? 1 : 0;

// ---------- network events ----------
const net = new Net({
   halls: showLive,
   info: () => ({ t: 'info', slots: S.heroes.map(h => h ? h.name : 0), floor: S.floor }),
   arrive({ hero: want, name, resume, meta }) {
      if (mode !== 'host') return null;
      let slot = want >= 0 && want < 4 ? want : 0;
      if (resume && S.heroes[slot] && waiting[slot]) delete waiting[slot];
      else { if (S.heroes[slot]) slot = S.heroes.indexOf(null); if (slot < 0) return null; const h = G.addHero(S, slot, name || G.HEROES[slot].name, meta), old = parked[slot]; if (old) { for (const k of ['boons', 'potions', 'charge', 'kills', 'score']) h[k] = old[k]; h.hp = h.max = G.maxHp(S, h); delete parked[slot]; } toast(`${S.heroes[slot].name} joined as ${G.HEROES[slot].name}`); }
      return { t: 'hi', slot, hs: me, fast: G.packFast(S), slow: G.packSlow(S) };
   },
   depart(slot) { if (S.heroes[slot]) toast(`${S.heroes[slot].name} left`); G.dropHero(S, slot); },
   fromGuest(slot, d) {
      const h = S.heroes[slot]; if (!h || d.t !== 'i' || d.f !== S.floor || d.sd !== S.seed) return;
      if (![d.x, d.y, d.a, d.b, d.s].every(Number.isFinite)) return;
      const now = performance.now(), gap = Math.min(1, (now - (h.at || now)) / 1000), fx = h.tx ?? h.x, fy = h.ty ?? h.y; h.at = now;
      if (!h.down && S.phase === 'play' && Math.hypot(d.x - fx, d.y - fy) < 4 + gap * 34 && !G.solid(S.map, d.x, d.y)) { h.tx = d.x; h.ty = d.y; }
      if (Number.isInteger(d.p)) h.wantPick = d.p; h.a = d.a; h.fire = !!(d.b & 1); h.dashT = d.b & 2 ? .1 : 0;
      if (h.netSpec === undefined) h.netSpec = d.s; else if (d.s !== h.netSpec) { h.netSpec = d.s; h.wantSpec = (h.wantSpec || 0) + 1; }
   },
   fromHost(d) {
      if (mode !== 'client' || d.t !== 's') return;
      hostSlot = d.hs; G.applyFast(S, d, me); if (d.st) G.applySlow(S, d.st);
      for (const e of d.ev || []) if (e[0] === 'f' && e[3] === me) mySide = e[5]; else happen(e);
   },
   hostLost: () => migrate(),
});

// ---------- start, join, leave ----------
const myName = () => cleanName($('name').value);
function begin(newMode, had = newMode === 'host' ? 0 : S.gold) { // had: gold in this run that is already mine
   mode = newMode; net.stopScan(); busy = false; seen = null; keys.clear(); inp.fire = inp.dash = false; mouse.down = mouse.walk = false; view.snap(); $('menu').hidden = true; $('muteBtn').hidden = true; $('hud').hidden = false; $('menuBtn').hidden = false; $('pad').hidden = !touch; document.activeElement?.blur(); document.body.classList.toggle('playing', !touch); $('aim').style.setProperty('--c', G.HEROES[me].color); lockMouse(); history.replaceState(null, '', urlFor(hall));
   banked = had; first ||= S.floor; fell = null; told.clear(); voice.hush(); floorBanner();
}
if (location.pathname !== '/pgauntlet/') history.replaceState(null, '', '/pgauntlet/' + location.search + location.hash); // one address, however it was typed
const cleanPath = () => '/pgauntlet/';
const urlFor = h => { const q = new URLSearchParams(location.search); h >= 0 ? q.set('hall', h + 1) : q.delete('hall'); const s = q.toString(); return cleanPath() + (s ? '?' + s : ''); };
async function joinHall(h, resume) {
   const run = session, d = await net.join(h, { hero: resume ? me : hero, name: myName(), resume, meta: save.up }, resume ? 7000 : 15000);
   if (run !== session) { net.host?.close(); throw 'left'; }
   hall = h; me = d.slot; hostSlot = d.hs; S = G.blankState(d.fast.sd, d.fast.fl); G.applyFast(S, d.fast, -1); G.applySlow(S, d.slow); S.ev = [];
   S.heroes[me].a = -1.57; begin('client', resume ? banked : S.gold);
   if (me !== hero && !resume) toast(`${G.HEROES[hero].name} was taken, so you are ${G.HEROES[me].name}`);
}
function hostGame(h, open) {
   hall = h; me = hero; S = G.newGame(Math.floor(Math.random() * 1e6), Math.min(save.from, save.wing) * 4 + 1); S.ev = []; G.addHero(S, me, myName(), save.up); S.ev = []; hostSlot = me; waiting = {}; parked = {}; begin('host');
   if (open) toast('Your game is open. Friends can drop in.'); else openDoors(h);
}
// Start playing at once and register the hall in the background.
async function openDoors(h, tries = 0) {
   const run = session;
   try { await net.claim(h); if (run !== session) { net.hostPeer?.destroy(); return; } hall = h; history.replaceState(null, '', urlFor(h)); toast('Your game is open. Friends can drop in.'); }
   catch (why) {
      if (run !== session || mode !== 'host') return;
      if (why === 'unavailable-id') {
         if (tries === 0 && !S.xp && !mine) try { await joinHall(h); return; } catch { if (run !== session) return; }
         if (tries < HALLS) return openDoors((h + 1) % HALLS, tries + 1);
      }
      toast('Playing solo. Multiplayer is unreachable, still trying.'); setTimeout(() => { if (run === session && mode === 'host' && !net.hostPeer) openDoors(h); }, 20000);
   }
}
async function enter(h) {
   if (busy) return; busy = true; mine = false; first = 0; session++; const run = session; audio.start(); audio.play('ui'); store.set('pgaHero', hero); store.set('pgaName', cleanName($('name').value));
   const say = t => $('status').textContent = t;
   if (h === undefined) {
      const wait = Math.max(0, 3800 - (performance.now() - net.scanAt)); say('Looking for a live game…');
      for (let t = 0; t < wait && !net.offline && !net.halls.some(o => o.state === 'open') && net.halls.some(o => o.state === 'checking'); t += 100) await new Promise(r => setTimeout(r, 100));
      if (run !== session) return;
      const free = o => o.info ? o.info.slots.filter(s => !s).length : 0, live = net.halls.map((o, i) => ({ o, i })).filter(({ o }) => o.state === 'open' && free(o) > 0).sort((a, b) => free(a.o) - free(b.o));
      for (const { i } of live) { say('Joining a live game…'); try { await joinHall(i); return; } catch { if (run !== session) return; } }
      const found = net.halls.findIndex(o => o.state === 'linking' || o.state === 'blocked'); h = found >= 0 ? found : net.halls.findIndex(o => o.state !== 'open'); if (h < 0) { say('Every game is full. Try again in a minute.'); busy = false; return; }
   } else if (net.halls[h].state === 'open' || net.halls[h].state === 'checking') {
      say('Joining the game…');
      try { await joinHall(h); return; } catch (why) { if (run !== session) return; if (why === 'full') { say('That game is full. Press Play to find another.'); busy = false; return; } }
   }
   // A slow connection can make a live hall look empty. Only one browser can hold a hall's name, so try to
   // take it first: if someone already has it, there is a game to join.
   let cut = false;
   for (let k = 0; k < HALLS && !net.offline; k++, h = (h + 1) % HALLS) {
      say('Opening your game…'); let why = '';
      try { await net.claim(h); } catch (e) { why = e; }
      if (run !== session) { if (!why) net.hostPeer?.destroy(); return; }
      if (!why) { say(''); hostGame(h, true); if (cut) toast('Couldn’t connect to the live game, so this is a new one'); return; }
      if (why !== 'unavailable-id') break;
      say('Found players. Connecting…');
      try { await joinHall(h); return; } catch (e) { if (run !== session) return; if (e !== 'full') cut = true; }
   }
   say(''); hostGame(h);
}
// The host left. The first remaining player takes over from the last known state, the others reconnect to them.
async function migrate() {
   if (mode !== 'client') return; mode = 'moving'; const run = session; toast('The host left. Handing over…'); delete S.heroes[hostSlot]; S.heroes[hostSlot] = null;
   const rank = S.heroes.filter((h, i) => h && i < me).length;
   for (let k = 0; k < 6 && run === session; k++) {
      if (k || rank) await new Promise(r => setTimeout(r, k ? 1500 : 1200 + rank * 1300));
      if (run !== session) return;
      if (rank || k) try { await joinHall(hall, true); return; } catch { if (run !== session) return; }
      if (rank && k < rank) continue;
      try { await net.claim(hall); if (run !== session) return; takeOver(); return; } catch { }
   }
   if (run === session) { takeOver(); openDoors((hall + 1) % HALLS, 1); }
}
function takeOver() { mode = 'host'; hostSlot = me; waiting = {}; S.ev = []; S.heroes.forEach((h, i) => { if (h && i !== me) waiting[i] = performance.now() + 9000; if (h) { h.specSeq = inp.spec; h.netSpec = undefined; h.fire = false; } }); toast('You are hosting now'); }
function leave() {
   park(); bank(); voice.hush(); $('picks').hidden = true; session++; net.leave(); mode = 'menu'; me = -1; busy = false; document.body.classList.remove('playing'); $('aim').hidden = true; if (locked()) document.exitPointerLock(); $('pause').close(); $('hud').hidden = $('menuBtn').hidden = $('pad').hidden = $('fell').hidden = true; $('menu').hidden = false; pauseUi(); $('status').textContent = ''; document.body.classList.remove('bossy'); history.replaceState(null, '', urlFor(-1)); startDemo(); net.scan(); showLive(); shopUi();
}
// The demo party joins on one spot, so fan the four heroes out around the start, each on open floor.
function spreadDemo() { const m = S.map.start; for (let i = 0; i < 4; i++) { const h = S.heroes[i]; if (!h) continue; const a = i * Math.PI / 2 + Math.PI / 4; for (const rad of [3.4, 2.8, 2.2, 1.6]) { const x = m.x + Math.cos(a) * rad, y = m.y + Math.sin(a) * rad; if (!G.solid(S.map, x, y) && !G.solid(S.map, x + .6, y) && !G.solid(S.map, x - .6, y) && !G.solid(S.map, x, y + .6) && !G.solid(S.map, x, y - .6)) { h.x = x; h.y = y; break; } } } }
function startDemo() { S = G.newGame(Q.has('seed') ? +Q.get('seed') : Math.floor(Math.random() * 1e6)); for (let i = 0; i < 4; i++) G.addHero(S, i, G.HEROES[i].name); spreadDemo(); demo = [{}, {}, {}, {}]; S.ev = []; view?.snap(); }

// ---------- things that happen ----------
let mySide = -1; // which way my sword goes next, kept in step with the host
const BIG = 'cbozgdresyYZH+';
const told = new Map(), kindOf = i => G.HEROES[i].name; // when each kind of line was last said, so nobody is nagged
function tell(key, line, rank, every = 12) { const now = performance.now(); if (now - (told.get(key) ?? -1e9) < every * 1000) return; told.set(key, now); voice.say(line(), rank); }
function happen(e) {
   const [k, x, y, a, b] = e, h = S.heroes[me]; view.event(e, S, me); if (mode === 'menu') return;
   const d = h ? Math.hypot(x - h.x, y - h.y) : 0; if (BIG.includes(k) || d < 26) audio.play(k, a, Math.max(.25, 1 - d / 30), e[5]);
   if (k === 'n') { bank(); park(); floorBanner(); }
   else if (k === 'b') { const n = S.braziers.filter(o => o.lit).length || 1; toast('A brazier is lit. Here they come!'); tell('b', () => SAY.brazier(), 0, 50); }
   else if (k === 'o') banner(S.map.boss ? lord().falls : 'The way down is open', S.map.boss ? 'One ember earned. Head for the light.' : 'Everyone, head for the light.'), S.map.boss || tell('o', () => SAY.exit(), 1);
   else if (k === 'l') { if (!a) tell('food' + b, () => SAY.food(kindOf(b)), 0, 40); if (b === me && a === 5) toast('Treasure!'); if (a === 6) { toast('Triple treasure. Now its keepers want it back!'); tell('c', () => SAY.curse(), 1); } if (a > 1 && a < 5 && b === me) toast(['Volley: extra shots', 'Speed: faster feet and hands', 'Shield: most damage blocked'][a - 2]); }
   else if (k === 'd') toast(a === me ? (S.heroes.filter(Boolean).length > 1 ? 'You are down. A friend can stand by you.' : 'You are down') : `${S.heroes[a]?.name || 'A friend'} is down. Stand close to help.`);
   else if (k === 'e') tell('e', () => SAY.ember(), 2, 5), toast(a ? `An ember brings you back. ${a} left.` : 'Your last ember brings you back');
   else if (k === 'v' && a === me) { toast(`Level ${b}: stronger and tougher`); tell('v', () => SAY.level(kindOf(a)), 0, 60); }
   else if (k === 'r') tell('r' + a, () => SAY.back(kindOf(a)), 0);
   else if (k === 'j') { if (a !== me) tell('j' + a, () => SAY.join(kindOf(a)), 1); }
   else if (k === 'i') { if (a === me) toast('Potion ready'); tell('i' + a, () => SAY.potion(kindOf(a)), 0, 45); }
   else if (k === 's') { if (S.heroes[a]?.potions === 0) tell('s' + a, () => SAY.empty(kindOf(a)), 0, 45); }
   else if (k === 'H') { toast(`${G.CHAMPIONS[a].name} champion is hunting you`); tell('H', () => SAY.hunt(), 1); }
   else if (k === 'Y') tell('Y' + b, () => SAY.act(a, b), 2, 3);
   else if (k === 'Z') { toast('Winded! Strike now'); tell('Z', () => SAY.weak(), 1, 20); }
   else if (k === '+') {
      if (a !== me) toast(`${S.heroes[a]?.name || kindOf(a)} took ${G.BOONS[b].name}`);
      else if (h.boons[b] === (S.map.boss ? 2 : 1)) for (const [p, q, name, line] of G.UNIONS) if ((p === b || q === b) && h.boons[p] && h.boons[q]) toast(`${name}! Now ${line}.`);
   }
   else if (k === 'k' && a === 4) { // a guardian falls: the next wing opens for good, and the last one brings the dawn
      const w = G.wingOf(S.floor); save.wing = Math.max(save.wing, Math.min(3, w + 1)); if (w === 3) save.dawns++; bank(); voice.say(SAY.fell(w), 2); if (w === 3) setTimeout(() => { if (playing()) banner(...DAWN, true); }, 2500);
   }
   else if (k === 'g') { bank(); if (mine) dropRun(); tell('g', () => SAY.over(), 2, 3); store.set('pgaBest', Math.max(b, +(store.get('pgaBest') || 0))); }
   if (k === 'd') tell('d' + a, () => SAY.down(kindOf(a)), 1, 5);
}
function restartAnim(el) { el.classList.remove('on', 'stay'); void el.offsetWidth; }
function banner(a, b, stay) { const el = $('banner'); el.children[0].textContent = a; el.children[1].textContent = b; restartAnim(el); el.classList.add(stay ? 'stay' : 'on'); }
const lord = () => G.BOSSES[G.wingOf(S.floor)];
function floorBanner() { banner(S.map.boss ? lord().name : G.WINGS[G.wingOf(S.floor)], S.map.boss ? lord().line : S.floor === 1 ? 'Light every brazier to open the way down.' : `Floor ${S.floor}` + (S.omen ? `. ${G.OMENS[S.omen].name}: ${G.OMENS[S.omen].line}` : ''));
   const w = G.wingOf(S.floor), i = (S.floor - 1) % 4; voice.say(S.floor > 16 && !i && !w ? AGAIN : TALE[w][i], 2);
   if (!i && G.tierOf(S) && me >= 0) { const [name, line] = G.WEAPONS[me][G.tierOf(S)]; if (S.floor <= 16) setTimeout(() => { if (playing()) { banner(name, line); voice.say(AWAKE[G.tierOf(S)], 1); } }, 3600); }
}
// ---------- when the party falls: how close it was, and straight back in ----------
let fell = null;
function drawFell() {
   const on = S.phase === 'over', el = $('fell'); if (el.hidden === on) { el.hidden = !on; if (on) { if (locked()) document.exitPointerLock(); } else { fell = null; lockMouse(); } }
   if (!on) return;
   if (!fell) {
      const lordHp = S.foes.find(f => f.type === 4), lit = S.braziers.filter(b => b.lit).length, goal = Math.ceil(S.floor / 16) * 16, at = Math.min(goal, S.floor - 1 + (S.map.boss ? lordHp ? 1 - lordHp.hp / lordHp.max : 1 : S.exit.open ? .95 : lit / S.braziers.length * .9));
      const best = Math.max(+store.get('pgaFar') || 0, save.deep - 1), goalName = goal > 16 ? `Floor ${goal}` : 'The dawn'; fell = { at }; store.set('pgaFar', Math.max(best, at)); const next = nextBuy();
      $('fellNear').textContent = lordHp ? `${lord().name} had ${Math.max(1, Math.round(lordHp.hp / lordHp.max * 100))}% health left.` : S.exit.open ? 'The way down was open.' : `${S.braziers.length - lit} brazier${S.braziers.length - lit === 1 ? '' : 's'} short of the way down.`;
      $('fellBar').style.width = at / goal * 100 + '%'; $('fellBest').style.left = Math.min(1, best / goal) * 100 + '%'; $('fellBest').hidden = best <= at;
      $('fellWhere').textContent = `Floor ${S.floor}. ` + (at > best ? 'Your furthest yet.' : 'The line marks your furthest.'); $('fellGoal').textContent = goalName;
      $('fellKeep').textContent = `${S.score.toLocaleString()} points. You keep your ${S.gold.toLocaleString()} gold.${next ? ` ${next}.` : ''}`; $('again').disabled = false; inp.pick = undefined;
   }
   text($('again'), inp.pick === G.AGAIN && S.heroes.filter(Boolean).length > 1 ? `Waiting for the others… ${Math.max(0, Math.ceil(G.RETRY_TIME - S.phaseT))}` : 'Go again');
}
const again = () => { if (playing() && S.phase === 'over') { inp.pick = G.AGAIN; $('again').disabled = true; } };
$('again').onclick = again; $('fellLeave').onclick = () => leave(); addEventListener('keydown', e => { if (e.code === 'Enter' && !$('pause').open) again(); });
// ---------- choosing a power ----------
let shown = '';
const pips = n => '●'.repeat(n) + '○'.repeat(3 - n);
function drawPicks(h) {
   const on = S.phase === 'pick' && !!h && h.offer.length > 0, el = $('picks'); if (el.hidden === on) { el.hidden = !on; shown = ''; if (on) { if (locked()) document.exitPointerLock(); if (S.map.boss && $('banner').classList.contains('stay')) $('banner').classList.remove('stay'); } else lockMouse(); }
   if (!on) { if (S.phase !== 'over') inp.pick = undefined; return; }
   if (h.pick >= 0) inp.pick = undefined;
   const key = [S.floor, h.pick, ...h.offer].join(), left = S.heroes.filter(o => o && o.pick < 0).length;
   el.children[1].textContent = h.pick >= 0 ? (left ? 'Waiting for the others…' : 'Onward') : `${S.map.boss ? 'A guardian’s power: two levels at once. ' : ''}${G.pickLeft(S)} seconds left.`;
   if (key === shown) return; shown = key; const box = el.lastElementChild; box.textContent = '';
   h.offer.forEach((b, i) => { const c = document.createElement('button'), d = G.BOONS[b], had = h.boons[b], to = h.pick >= 0 ? had : Math.min(3, had + (S.map.boss ? 2 : 1)); c.type = 'button'; c.innerHTML = '<b></b><em></em><span></span><kbd></kbd>'; c.children[0].textContent = d.name; c.children[1].textContent = pips(to); c.children[2].textContent = d.line; const pair = !had && G.UNIONS.find(([p, q]) => p === b && h.boons[q] || q === b && h.boons[p]); if (pair) { const u = document.createElement('u'); u.textContent = `${pair[2]}, with ${G.BOONS[pair[0] === b ? pair[1] : pair[0]].name}: ${pair[3]}.`; c.children[2].after(u); } c.lastChild.textContent = i + 1; c.disabled = h.pick >= 0; c.className = h.pick === i ? 'mine' : ''; c.onclick = () => take(i); box.append(c); });
}
function take(i) { const h = S.heroes[me]; if (S.phase === 'pick' && h && h.pick < 0 && h.offer[i] !== undefined) { inp.pick = i; audio.play('+'); } }
addEventListener('keydown', e => { const i = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code); if (playing() && i >= 0) take(i); });
// ---------- the Reliquary: gold buys what lasts ----------
const costOf = i => G.RELIQUARY[i].cost[save.up[i]];
const nextBuy = () => { const L = G.RELIQUARY.map((r, i) => [costOf(i), r.name]).filter(c => c[0]).sort((a, b) => a[0] - b[0]); return !L[0] ? '' : save.gold >= L[0][0] ? `${L[0][1]} is yours for ${L[0][0]} gold` : `${L[0][0] - save.gold} more gold for ${L[0][1]}`; };
function shopUi() {
   const run = readRun(); $('continue').hidden = !run; if (run) { const f = run.fast.fl; $('continue').textContent = `Continue: floor ${f}, ${G.isBossFloor(f) ? G.BOSSES[G.wingOf(f)].name : G.WINGS[G.wingOf(f)]}`; $('continue').title = 'Play starts a new game. It replaces this one once you clear a floor.'; }
   $('shopBtn').textContent = `The Reliquary · ${save.gold.toLocaleString()} gold`; $('purse').textContent = `${save.gold.toLocaleString()} gold`;
   $('rank').textContent = save.deep ? `${RANKS[rankOf()]}. Deepest floor: ${save.deep}.${save.dawns ? ` Dawns: ${save.dawns}.` : ''} ${nextBuy()}` : INTRO;
   $('wares').textContent = ''; G.RELIQUARY.forEach((r, i) => { const c = costOf(i), b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<b></b><span></span><i></i><em></em>'; b.children[0].textContent = r.name; b.children[1].textContent = r.line; b.children[2].textContent = '●'.repeat(save.up[i]) + '○'.repeat(r.cost.length - save.up[i]); b.children[3].textContent = c ? `${c} gold` : 'Complete'; b.disabled = !c || save.gold < c; b.onclick = () => { if (!c || save.gold < c) return; save.gold -= c; save.up[i]++; keep(); audio.start(); audio.play('+'); shopUi(); }; $('wares').append(b); });
   const f = $('from'); f.textContent = ''; for (let w = 0; w <= save.wing; w++) f.append(new Option(`${G.WINGS[w]} (floor ${w * 4 + 1})`, w)); f.value = Math.min(save.from, save.wing); $('startAt').hidden = !save.wing;
}
$('continue').onclick = unpark; $('shopBtn').onclick = () => { shopUi(); $('shop').showModal(); }; $('shopDone').onclick = () => $('shop').close(); $('from').onchange = () => { save.from = +$('from').value; keep(); };
let toasts = []; function toast(t) { if (mode === 'menu') return; toasts.push(t); if (toasts.length > 3) toasts.shift(); if (toasts.length === 1) nextToast(); }
function nextToast() { const el = $('toast'); if (!toasts.length) return; el.textContent = toasts[0]; restartAnim(el); el.classList.add('on'); setTimeout(() => { toasts.shift(); nextToast(); }, toasts.length > 1 ? 1300 : 2400); }

// ---------- input ----------
const KEY = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', Space: 'dash', KeyF: 'fire', ShiftLeft: 'dash', ShiftRight: 'dash', KeyE: 'spec', KeyQ: 'spec' };
const playing = () => mode === 'host' || mode === 'client' || mode === 'moving';
// M toggles mute on the home screen and in the game, but never while typing a name.
addEventListener('keydown', e => { if (e.code !== 'KeyM' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target; if (t && (t.tagName === 'INPUT' && t.type !== 'range' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return; e.preventDefault(); toggleMute(); });
addEventListener('keydown', e => { if (!playing() || $('pause').open) return; if (e.code === 'Escape') { e.preventDefault(); openPause(); return; } const k = KEY[e.code]; if (!k || e.target.tagName === 'INPUT') return; e.preventDefault(); if (!e.repeat) { if (k === 'spec') inp.spec++; keys.add(k); } });
addEventListener('keyup', e => keys.delete(KEY[e.code])); addEventListener('blur', () => { keys.clear(); mouse.down = mouse.walk = false; });
const cv = $('c'); const locked = () => document.pointerLockElement === cv;
// Keep the mouse inside the game. The browser always frees it on Escape, which also opens the menu.
// Browsers can refuse (no recent click, or too soon after Escape). The next click in the game then tries again.
function lockMouse() { if (!touch && playing() && !locked() && cv.requestPointerLock) try { cv.requestPointerLock()?.catch?.(() => { }); } catch { } }
document.addEventListener('pointerlockchange', () => { if (locked()) { if (!playing() || $('pause').open) document.exitPointerLock(); } else { mouse.down = mouse.walk = false; if (playing() && S.phase !== 'pick' && S.phase !== 'over') openPause(); } });
addEventListener('mousemove', e => { if (touch) return; mouse.on = true; if (locked()) { mouse.x = Math.max(0, Math.min(innerWidth, mouse.x + e.movementX)); mouse.y = Math.max(0, Math.min(innerHeight, mouse.y + e.movementY)); } else { mouse.x = e.clientX; mouse.y = e.clientY; } });
cv.addEventListener('mousedown', e => { if (!playing() || touch) return; lockMouse(); if (e.button === 0) mouse.down = true; if (e.button === 2) mouse.walk = true; if (e.button === 1) { e.preventDefault(); inp.spec++; } }); addEventListener('mouseup', e => { if (e.button === 0) mouse.down = false; if (e.button === 2) mouse.walk = false; }); addEventListener('contextmenu', e => { if (playing()) e.preventDefault(); });
const stick = { id: null, x: 0, y: 0, ox: 0, oy: 0 }, sEl = $('stick'), press = {};
const setStick = () => { const k = sEl.firstElementChild; k.style.setProperty('--x', stick.x * 40 + 'px'); k.style.setProperty('--y', stick.y * 40 + 'px'); };
sEl.addEventListener('pointerdown', e => { stick.id = e.pointerId; sEl.setPointerCapture(e.pointerId); stick.ox = e.clientX; stick.oy = e.clientY; });
sEl.addEventListener('pointermove', e => { if (e.pointerId !== stick.id) return; let x = (e.clientX - stick.ox) / 46, y = (e.clientY - stick.oy) / 46; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = y; setStick(); });
for (const t of ['pointerup', 'pointercancel']) sEl.addEventListener(t, e => { if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; setStick(); } });
for (const [id, k] of [['bFire', 'fire'], ['bDash', 'dash'], ['bSpec', 'spec']]) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); press[k] = true; b.classList.add('down'); if (k === 'spec') inp.spec++; }); for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { press[k] = false; b.classList.remove('down'); }); }
let padSpec = false;
function readInput(h) {
   let mx = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0) + stick.x, my = (keys.has('d') ? 1 : 0) - (keys.has('u') ? 1 : 0) + stick.y, fire = keys.has('fire') || press.fire, dash = keys.has('dash') || press.dash, aim = null;
   const gp = [...(navigator.getGamepads?.() || [])].find(g => g?.connected && g.mapping === 'standard');
   if (gp) { const [x, y, rx, ry] = gp.axes, b = i => gp.buttons[i]?.pressed; if (Math.hypot(x, y) > .2) { mx += x; my += y; } if (Math.hypot(rx, ry) > .35) { aim = Math.atan2(ry, rx); fire = true; } fire ||= b(0) || b(7); dash ||= b(1) || b(5); const s = b(3) || b(2); if (S.phase === 'pick') { [2, 0, 1, 3].forEach((n, i) => { if (b(n)) take(i); }); } else if (S.phase === 'over') { if (b(9)) again(); } else if (s && !padSpec) inp.spec++; padSpec = s; }
   // Hold right click to walk to the pointer. Movement keys win if both are held.
   if (mouse.walk && !mx && !my) { const p = view.pick(mouse.x, mouse.y), x = p.x - h.x, y = p.y - h.y, d = Math.hypot(x, y); if (d > .5) { const k = Math.min(1, d / 1.5) / d; mx = x * k; my = y * k; } }
   inp.mx = mx; inp.my = my; inp.dash = !!dash; inp.fire = !!(fire || mouse.down);
   if (mouse.down) { const p = view.pick(mouse.x, mouse.y); aim = Math.atan2(p.y - h.y, p.x - h.x); }
   if (aim === null) { const t = inp.fire && G.nearestTarget(S, h, h.slot === 0 ? 8 : 15); if (t) aim = Math.atan2(t.y - h.y, t.x - h.x); else if (Math.hypot(mx, my) > .15) aim = Math.atan2(my, mx); else if (mouse.on && !touch && !inp.fire) { const p = view.pick(mouse.x, mouse.y); aim = Math.atan2(p.y - h.y, p.x - h.x); } }
   if (aim !== null) inp.a = aim;
   if (document.hidden || $('pause').open) { inp.mx = inp.my = 0; inp.fire = inp.dash = false; }
   return inp;
}

// ---------- the loop ----------
let sendT = 0, infoT = 0;
function logic(dt) {
   const now = performance.now();
   if (mode === 'menu') { if (document.hidden) return; const ins = S.heroes.map((h, i) => h && G.autopilot(S, h, demo[i]));
      // Push demo heroes apart so they never pile up on the same spot
      for (const h of S.heroes) { if (!h || !ins[h.slot]) continue; for (const o of S.heroes) { if (!o || o === h) continue; const dx = h.x - o.x, dy = h.y - o.y, d = Math.hypot(dx, dy); if (d < 3 && d > 1e-3) { const k = (3 - d) / 3 * 1.8; ins[h.slot].mx += dx / d * k; ins[h.slot].my += dy / d * k; } else if (d <= 1e-3) { ins[h.slot].mx += Math.cos(h.slot * 1.57); ins[h.slot].my += Math.sin(h.slot * 1.57); } } } for (const h of S.heroes) if (h) h.hp = Math.max(h.hp, h.max * .4); G.step(S, ins, dt); flush(); return; }
   const h = S.heroes[me]; if (!h) return;
   const solo = mode === 'host' && !net.guests.size && !Object.keys(waiting).length;
   if (solo && ($('pause').open || document.hidden)) { if ((infoT -= dt) < 0) { infoT = 2; net.announce(); } return; }
   if ((parkT -= dt) < 0) { parkT = 5; park(); }
   readInput(h); if (inp.dash && !h.dashCD && !h.down) audio.play('dash');
   if (mode === 'host') {
      const ins = []; ins[me] = inp;
      for (const o of S.heroes) if (o && o.slot !== me) { G.glideHero(o, dt); if (o.wantSpec) { o.wantSpec = 0; const keep = { a: o.a, fire: o.fire, mx: 0, my: 0, dash: false, spec: o.specSeq + 1 }; ins[o.slot] = keep; } }
      for (const s in waiting) if (now > waiting[s]) { delete waiting[s]; G.dropHero(S, +s); }
      G.step(S, ins, dt); const ev = flush();
      pend.push(...ev); if ((sendT -= dt) <= 0) { sendT = .05; if (net.guests.size) net.broadcast({ ...G.packFast(S), hs: me }, pend, S.stVer, () => G.packSlow(S)); pend = []; }
      if ((infoT -= dt) < 0) { infoT = 2; net.announce(); }
   } else {
      h.a = inp.a; h.fire = inp.fire; if (S.phase === 'play') G.moveHero(S, h, inp, dt);
      // Show your own swing right away, the host decides what it hits
      if ((myCd -= dt) <= 0 && inp.fire && !h.down && S.phase === 'play') { myCd = G.rateOf(h); happen(['f', h.x, h.y, me, h.a, mySide = -mySide]); }
      G.glide(S, me, dt);
      if (mode === 'client') { if ((sendT -= dt) <= 0) { sendT = .033; net.toHost({ t: 'i', f: S.floor, sd: S.seed, x: +h.x.toFixed(2), y: +h.y.toFixed(2), a: +h.a.toFixed(2), b: (inp.fire ? 1 : 0) | (h.dashT > 0 ? 2 : 0), s: inp.spec, p: inp.pick }); } if (now - net.heard > 5000 && net.host) net.lost(net.host); }
   }
}
let pend = []; function flush() { const ev = S.ev; S.ev = []; for (const e of ev) happen(e); return ev; }
let prev = performance.now(), prevL = prev;
function advance(now) { let dt = Math.min(.25, (now - prevL) / 1000); prevL = now; while (dt > .0005) { const d = Math.min(dt, 1 / 30); logic(d); dt -= d; } }
function frame(now) {
   requestAnimationFrame(frame); const dt = Math.min(.1, Math.max(.001, (now - prev) / 1000)); prev = now; advance(performance.now());
   audio.mood(Math.min(1, S.foes.filter(f => f.awake).length / 12), S.floor, S.map.boss && !S.exit.open);
   view.draw(S, me, dt, { orbit: mode === 'menu', aim: mode !== 'menu' && mouse.on && !touch ? view.pick(mouse.x, mouse.y) : null }); if (mode !== 'menu') drawHud();
}
// A hidden tab gets no animation frames, so a worker keeps the host's world turning.
const tick = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'], { type: 'text/javascript' }))); tick.onmessage = () => { if (document.hidden) advance(performance.now()); };

// ---------- HUD ----------
const cards = G.HEROES.map(d => { const c = document.createElement('div'); c.className = 'card'; c.style.setProperty('--c', d.color); c.innerHTML = '<div class="n"><span></span><em></em></div><div class="bar hp"><i></i><b></b></div><div class="bar sp"><i></i></div><div class="belt"></div><div class="x"></div><div class="boons"></div>'; $('team').append(c); const t = document.createElement('b'); t.style.color = d.color; t.innerHTML = '<span></span><u><s></s></u>'; $('tags').append(t); return { c, t, tn: t.children[0], tb: t.children[1], n: c.querySelector('span'), e: c.querySelector('em'), hp: c.querySelectorAll('i')[0], sp: c.querySelectorAll('i')[1], x: c.querySelector('.x'), num: c.querySelector('.hp b'), belt: c.querySelector('.belt'), boons: c.querySelector('.boons') }; });
const text = (el, t) => { if (el.textContent !== t) el.textContent = t; };
let miniT = 0, base = null, baseMap = null;
function drawHud() {
   const lvl = G.levelOf(S.xp), lit = S.braziers.filter(b => b.lit).length, boss = S.foes.find(f => f.type === 4);
   text($('floor'), S.map.boss ? lord().name : G.WINGS[G.wingOf(S.floor)]);
   text($('task'), `Floor ${S.floor}. ` + (S.exit.open ? 'Go down together' : S.map.boss ? 'Bring it down' : `Braziers ${lit}/${S.braziers.length}`) + ` · Embers ${S.embers} · Gold ${S.gold.toLocaleString()}`); drawPicks(S.heroes[me]); drawFell();
   const me1 = S.heroes[me]; if (me1 && S.phase === 'play' && S.loot.some(l => l.k === 6 && Math.hypot(l.x - me1.x, l.y - me1.y) < 6) && !told.has('chest' + S.floor)) { told.set('chest' + S.floor, 1); toast('A cursed chest. Stand still on it for triple treasure, and a fight.'); }
   cards.forEach((k, i) => {
      const h = S.heroes[i], d = G.HEROES[i]; k.c.className = 'card' + (h ? '' : ' off') + (i === me ? ' me' : '') + (h && h.potions ? ' ready' : '') + (h && h.hp / h.max < .3 ? ' low' : '');
      text(k.n, h ? h.name : d.name); text(k.e, h ? 'Lv ' + lvl : 'Open'); k.hp.style.transform = `scaleX(${h ? Math.max(0, h.hp / h.max) : 0})`; k.sp.style.transform = `scaleX(${h ? h.charge / 100 : 0})`;
      text(k.x, !h ? 'Waiting for a player' : h.down ? 'Down' : h.relic >= 0 ? `${G.RELICS[h.relic]} ${Math.ceil(h.relicT)}s` : h.potions ? `${d.special} ready${i === me && !touch ? ' (E)' : ''}` : `${h.score.toLocaleString()} pts`);
      text(k.num, h ? `${Math.ceil(Math.max(0, h.hp))} / ${h.max}` : '');
      const cap = h ? G.potionCap(h) : 0, sig = h ? h.potions + '/' + cap + h.boons : ''; if (k.sig !== sig) { k.sig = sig; k.belt.innerHTML = h ? Array.from({ length: cap }, (_, n) => `<div class="flask${n < h.potions ? ' full' : ''}"></div>`).join('') + '<span>potions</span>' : ''; k.boons.innerHTML = h ? h.boons.map((n, b) => n ? `<i>${G.BOONS[b].name} ${'I'.repeat(n)}</i>` : '').join('') + G.UNIONS.map(([p, q, name]) => h.boons[p] && h.boons[q] ? `<i class="pair">${name}</i>` : '').join('') : ''; }
      if (h && !h.down && S.phase === 'play') { const p = h.hp / h.max; if (p < .15) tell('low' + i, () => SAY.dying(kindOf(i)), 2, 16); else if (p < .35) tell('low' + i, () => SAY.hungry(kindOf(i)), 1, 16); }
      const show = !!h; k.t.hidden = !show; if (show) { const p = view.project(h.x, h.y, 3.8), x = Math.max(60, Math.min(innerWidth - 60, p.x)), y = Math.max(120, Math.min(innerHeight - 130, p.y)); k.t.style.left = x + 'px'; k.t.style.top = y + 'px'; k.t.className = h.down ? 'sos' : ''; text(k.tn, h.down ? (h.rev > .01 ? `Reviving ${Math.round(h.rev * 100)}%` : i === me ? 'Down' : `Help ${h.name}!`) : i === me ? '' : h.name); k.tb.hidden = h.down; k.tb.firstChild.style.transform = `scaleX(${h.hp / h.max})`; k.tb.firstChild.style.background = h.hp < h.max * .3 ? '#ff3d5c' : ''; }
   });
   const am = $('aim'); am.hidden = touch || !mouse.on || $('pause').open; am.style.transform = `translate(${mouse.x}px,${mouse.y}px)`; am.classList.toggle('down', mouse.down);
   $('bSpec').classList.toggle('ready', S.heroes[me]?.potions > 0); text($('bSpec'), `Special ${S.heroes[me]?.potions || 0}`);
   $('bossbar').hidden = !boss; document.body.classList.toggle('bossy', !!boss); if (boss) text($('bossbar').firstElementChild, lord().name); if (boss) $('bossbar').querySelector('i').style.transform = `scaleX(${Math.max(0, boss.hp / boss.max)})`;
   if (S.phase === 'play' && !(S.map.boss && S.exit.open) && $('banner').classList.contains('stay')) $('banner').classList.remove('stay');
   if (++miniT % 6 === 0) drawMini();
}
function drawMini() {
   const m = S.map, n = m.n, x = $('mini').getContext('2d'), k = 180 / n; if (baseMap !== m) { baseMap = m; seen = new Uint8Array(n * n); }
   for (const h of S.heroes) if (h) { const cx = Math.floor(h.x / 2), cy = Math.floor(h.y / 2); for (let j = -6; j <= 6; j++) for (let i = -7; i <= 7; i++) { const a = cx + i, b = cy + j; if (a >= 0 && b >= 0 && a < n && b < n && i * i + j * j < 46) seen[b * n + a] = 1; } }
   x.clearRect(0, 0, 180, 180); x.fillStyle = '#e8d8b055'; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (seen[j * n + i] && m.t[j * n + i] === 1) x.fillRect(i * k, j * k, k + .3, k + .3);
   const dot = (o, c, r) => { x.fillStyle = c; x.beginPath(); x.arc(o.x / 2 * k, o.y / 2 * k, r, 0, 7); x.fill(); }, vis = o => seen[Math.floor(o.y / 2) * n + Math.floor(o.x / 2)];
   for (const c of S.cracks) if (c.hp > 0 && vis(c)) dot(c, '#ff4d6a', 3); for (const l of S.loot) if (l.k === 6 && vis(l)) dot(l, '#c86bff', 4); for (const b of S.braziers) { dot(b, b.lit ? '#ffa33e' : '#fff6e0', b.lit ? 4 : 3.5 + Math.sin(performance.now() / 250) * 1.2); } if (S.exit.open) { // the way down: a turning white swirl
      const X = S.exit.x / G.CELL * k, Y = S.exit.y / G.CELL * k, spin = performance.now() / 260; x.fillStyle = '#000a'; x.beginPath(); x.arc(X, Y, 13, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.lineCap = 'round';
      for (let a = 0; a < 3; a++) { x.beginPath(); for (let i = 0; i <= 14; i++) { const u = i / 14, w = spin + a * 2.094 - u * 3.6; x.lineTo(X + Math.cos(w) * u * 12, Y + Math.sin(w) * u * 12); } x.stroke(); }
   } S.heroes.forEach((h, i) => { if (h) dot(h, G.HEROES[i].color, i === me ? 5 : 4); });
}

// ---------- menu ----------
function showLive() {
   if (mode !== 'menu') return;
   const live = net.halls.filter(h => h.state === 'open').length; if (!busy) text($('status'), live ? `${live} live ${live > 1 ? 'games' : 'game'}. Play drops you in.` : net.halls.some(h => h.state === 'linking') ? 'Found a live game. Connecting…' : net.halls.some(h => h.state === 'blocked') ? 'There is a live game, but this network is blocking the connection. If you use a VPN, try turning it off.' : '');
}
function buildMenu(pics) {
   G.HEROES.forEach((d, i) => { const b = document.createElement('button'); b.className = 'hero'; b.style.setProperty('--c', d.color); b.innerHTML = '<img alt=""><b></b><small></small><span></span>'; b.children[0].src = pics[i]; b.children[1].textContent = d.name; b.children[2].textContent = d.role; b.children[3].textContent = d.blurb; b.onclick = () => { hero = i; audio.start(); audio.play('ui'); mark(); }; $('pick').append(b); });
   const d = new Date(VERSION), z = n => String(n).padStart(2, '0'); $('ver').textContent = `v${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`;
   const mark = () => [...$('pick').children].forEach((b, i) => b.setAttribute('aria-pressed', i === hero)); mark();
   $('name').value = store.get('pgaName') || ''; $('name').onkeydown = e => { if (e.key === 'Enter') $('play').click(); };
   const invite = +Q.get('hall') - 1; const ok = invite >= 0 && invite < HALLS; if (ok) $('play').textContent = 'Join your friend'; $('play').onclick = () => { const first = $('play').textContent !== 'Play'; $('play').textContent = 'Play'; enter(first ? invite : undefined); };
   $('keys').textContent = touch ? 'Left thumb moves. Right thumb attacks, and aims for you.' : 'Move: WASD, arrows, or hold right click. Attack: hold left click, or F to auto-aim. Dash: Space or Shift. Special: E or middle click. Esc frees the mouse. M mutes sound. Gamepads work too.';
}
const syncMute = () => { const b = $('muteBtn'); b.textContent = audio.muted ? 'Unmute' : 'Mute'; b.setAttribute('aria-pressed', audio.muted); b.title = (audio.muted ? 'Unmute' : 'Mute') + ' sound (M)'; };
for (const [id, k] of [['volMusic', 'music'], ['volFx', 'fx']]) { const r = $(id); r.value = audio.level[k]; r.oninput = () => audio.setLevel(k, +r.value); if (k === 'fx') r.onchange = () => audio.play('h', 20); } // a sample blow, to judge the level by
{ const r = $('volVoice'); r.value = voice.level; r.oninput = () => voice.setLevel(+r.value); r.onchange = () => { voice.hush(); voice.say('Can you hear me?', 2); }; }
const toggleMute = () => { audio.start(); audio.toggle(); voice.hush(); pauseUi(); };
const pauseUi = () => { $('sound').textContent = audio.muted ? 'Turn sound on' : 'Turn sound off'; syncMute(); $('muteBtn').hidden = mode !== 'menu'; const g = net.guests.size + (mode === 'client' ? 1 : 0); $('where').textContent = (g ? 'The fight goes on while this is open.' : 'Paused.'); $('copy').textContent = 'Copy invite link'; if (mode !== 'menu') $('leave').textContent = keeps() && S.phase !== 'over' ? 'Save and leave' : 'Leave, and keep your older saved game'; };
function openPause() { if ($('pause').open) return; mouse.down = mouse.walk = false; pauseUi(); $('pause').showModal(); if (locked()) document.exitPointerLock(); }
$('menuBtn').onclick = openPause; $('resume').onclick = () => { $('pause').close(); lockMouse(); }; $('sound').onclick = () => { audio.toggle(); pauseUi(); }; $('muteBtn').onclick = toggleMute; $('leave').onclick = leave;
$('copy').onclick = async () => { const u = new URL(cleanPath(), location.href); u.searchParams.set('hall', hall + 1); try { await navigator.clipboard.writeText(u.href); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = u.href; } };
addEventListener('pagehide', () => { park(); bank(); voice.hush(); if (mode !== 'menu') net.leave(); });

try {
   startDemo(); await new Promise(r => setTimeout(r, 30));
   view = createRenderer($('c'), { low: Q.get('q') === '0', touch });
   buildMenu(view.portraits()); pauseUi(); $('menu').hidden = false; shopUi(); showLive(); net.scan(); prev = prevL = performance.now(); requestAnimationFrame(frame); $('load').remove();
} catch (e) { console.error(e); $('load').textContent = 'This game needs WebGL, and your browser could not start it. Try updating it or turning on hardware acceleration.'; }
// On this computer only: debug hooks, and a way to try any floor at any strength. Menu > Floor and Strength, or the [ and ] keys.
if (['localhost', '127.0.0.1'].includes(location.hostname)) {
   window.dbg = { G, net, inp, save, voice, take, get S() { return S; }, get mode() { return mode; }, get me() { return me; }, get view() { return view; } };
   const pick = document.createElement('select'), field = (name, el) => { const l = document.createElement('label'); l.className = 'vol'; l.title = 'Only on this computer'; l.append(name, el); return l; }, build = document.createElement('select');
   // The level a hero reaches each floor with after clearing everything before it, measured by playing whole runs with a bot
   const EARNED = [1, 3, 4, 5, 6, 7, 8, 8, 9, 10, 10, 11, 11, 12, 12, 13], lvlFor = f => ({ built: EARNED[f - 1], over: EARNED[f - 1] * 2 + 4, fresh: 1 })[build.value];
   build.append(new Option('Built up for the floor', 'built'), new Option('Overpowered', 'over'), new Option('Level 1', 'fresh'), new Option('Leave as it is', 'own'));
   const arm = () => { const lvl = lvlFor(Math.min(16, S.floor)); if (!lvl) return; S.xp = 260 * (lvl - 1) ** 2; S.embers = Math.max(S.embers, 2); for (const h of S.heroes) if (h) { h.boons.fill(0); if (build.value !== 'fresh') for (let i = Math.min(30, (S.floor - 1) * (build.value === 'over' ? 2 : 1)); i > 0;) { const b = Math.floor(Math.random() * h.boons.length); if (h.boons[b] < 3) { h.boons[b]++; i--; } } h.hp = h.max = G.maxHp(S, h); h.potions = G.potionCap(h); h.down = false; } S.stVer++; };
   for (let w = 0; w < 4; w++) { const o = document.createElement('optgroup'); o.label = G.WINGS[w]; for (let f = w * 4 + 1; f < w * 4 + 5; f++) o.append(new Option(G.isBossFloor(f) ? `${f}. Death's chamber` : `Floor ${f}`, f)); pick.append(o); }
   const hop = f => { if (mode !== 'host') return toast('Only the host can change floors.'); G.setFloor(S, Math.max(1, Math.min(16, f))); arm(); $('pause').close(); };
   pick.onchange = () => hop(+pick.value); build.onchange = () => { if (mode !== 'host') return toast('Only the host can change strength.'); arm(); $('pause').close(); }; $('menuBtn').addEventListener('click', () => { pick.value = S.floor; }); $('resume').after(field('Floor', pick), field('Strength', build));
   addEventListener('keydown', e => { if (mode !== 'menu' && !$('pause').open && (e.key === '[' || e.key === ']')) hop(S.floor + (e.key === ']' ? 1 : -1)); });
}
