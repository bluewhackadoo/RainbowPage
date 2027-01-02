// Lawn Darts '88: all sound is made here. A drum machine, a fat bass, an arpeggio and a brassy lead, plus the wet noises.
const hz = m => 440 * 2 ** ((m - 69) / 12);
// chords: semitones from the root, minor (m) or major (M). tune: notes of the scale, a dot holds, a dash rests.
const SONGS = {
   menu: { bpm: 104, root: 45, ch: ['0m', '-4M', '3M', '-2M'], tune: '4..5..7.......5.4..2..4.........4..5..7...8.7.5.4..5..4..2.0...', lead: 1 },
   gold: { bpm: 116, root: 40, ch: ['0M', '5M', '-3m', '7M'], tune: '2...4.5.4...2.0.1...2...-.......2...4.5.7...5.4.5...4...-.......', lead: 1, major: 1 },
   dusk: { bpm: 110, root: 42, ch: ['0m', '3M', '-2M', '-4M'], tune: '-...4.4.5.4.2...0.......-.......-...4.4.5.4.7...8.7.5...-.......', lead: 1 },
   night: { bpm: 126, root: 38, ch: ['0m', '0m', '-4M', '-2M'], tune: '0.0.2.0.4...2...0.0.2.0.5...4...7.7.5.7.4...2...4.2.0...-.......', lead: 1 },
   snow: { bpm: 84, root: 41, ch: ['0m', '-4M', '5m', '7M'], tune: '7.......5...4...2...........-...4.......2...0...1...........-...', lead: 1 },
};
export function createAudio() {
   let ac, out, music, fx, noise, rev, song = 'menu', step = 0, next = 0, tense = 0, hole = 0, muted = false; const level = { music: .7, fx: 1, voice: .9 };
   try { muted = localStorage.getItem('ld88_mute') === '1'; for (const k in level) { const v = parseFloat(localStorage.getItem('ld88_' + k)); if (v >= 0 && v <= 1) level[k] = v; } } catch { }
   const FULL = { music: .42, fx: .85 };
   function start() {
      if (ac) { if (ac.state !== 'running') ac.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -15; comp.ratio.value = 5; out = ac.createGain(); out.gain.value = muted ? 0 : .8; out.connect(comp).connect(ac.destination);
      music = ac.createGain(); music.gain.value = FULL.music * level.music ** 2; fx = ac.createGain(); fx.gain.value = FULL.fx * level.fx ** 2; music.connect(out); fx.connect(out);
      const n = ac.sampleRate * 2, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2; } rev = ac.createConvolver(); rev.buffer = b; const w = ac.createGain(); w.gain.value = .28; rev.connect(w).connect(music); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      next = ac.currentTime + .1; setInterval(play8, 40);
   }
   const tone = (t, f, dur, { type = 'sine', vol = .2, to = f, att = .004, dest = fx, cut = 0, cutTo = cut, q = 1, det = 0, wet = 0 } = {}) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.detune.value = det; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(18, to), t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); let n = o; if (cut) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.Q.value = q; l.frequency.setValueAtTime(cut, t); if (cutTo !== cut) l.frequency.exponentialRampToValueAtTime(cutTo, t + dur); o.connect(l); n = l; } n.connect(g).connect(dest); if (wet) g.connect(rev); o.start(t); o.stop(t + dur + .05); };
   const hiss = (t, dur, { f = 1200, to = f, q = 1, vol = .2, type = 'bandpass', att = 0, dest = fx, gate = 0 } = {}) => { const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, t); if (to !== f) l.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur); if (att) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); } else g.gain.setValueAtTime(vol, t); if (gate) { g.gain.setValueAtTime(vol * .55, t + dur * .9); g.gain.linearRampToValueAtTime(.0001, t + dur); } else g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(l).connect(g).connect(dest); s.start(t, Math.random() * .8); s.stop(t + dur + .02); };
   // ---------- the band: one sixteenth at a time ----------
   const MIN = [0, 2, 3, 5, 7, 8, 10], MAJ = [0, 2, 4, 5, 7, 9, 11];
   function play8() {
      if (!ac || ac.state !== 'running') return; if (next < ac.currentTime - .3) next = ac.currentTime + .05;
      while (next < ac.currentTime + .16) {
         const S = SONGS[song], t = next, s = step % 16, bar = (step >> 4) % 4, d = 60 / S.bpm / 4, c = S.ch[bar], r = S.root + parseInt(c), third = c.endsWith('m') ? 3 : 4, m = { dest: music };
         if (t > hole) {
            if (s % 8 === 0 || (s === 10 && bar % 2)) tone(t, 150, .22, { to: 42, vol: .75, ...m }); if (s % 8 === 4) { hiss(t, .2, { f: 1900, q: .5, vol: .5, gate: 1, ...m }); tone(t, 210, .12, { to: 130, vol: .3, ...m }); }
            if (s % 2 === 0) hiss(t, s % 4 === 2 ? .09 : .035, { f: 9000, type: 'highpass', vol: .11, ...m }); if (bar === 3 && s >= 12 && (step >> 6) % 2) tone(t, 260 - (s - 12) * 42, .2, { to: 70, vol: .4, ...m });
            const bn = [0, 0, 12, 0, 0, 12, 0, 10][s >> 1]; if (s % 2 === 0) { tone(t, hz(r - 12 + bn), d * 1.9, { type: 'sawtooth', vol: .26, cut: 900 + tense * 1400, cutTo: 160, q: 6, ...m }); tone(t, hz(r - 12 + bn), d * 1.7, { type: 'square', vol: .09, cut: 500, ...m }); }
            const ar = [0, 7, 12, 12 + third, 19, 12 + third, 12, 7][s % 8] + 12; tone(t, hz(r + ar), d * 1.5, { type: 'square', vol: .035 + tense * .03, cut: 2600, wet: 1, ...m });
            if (s === 0) for (const k of [0, third, 7, 12]) for (const dt of [-9, 8]) tone(t, hz(r + 12 + k), d * 16.5, { type: 'sawtooth', vol: .03, att: .12, cut: 1500, det: dt, wet: 1, ...m });
            const i = step % S.tune.length, n = S.tune[i], on = (step >> 6) % 3 !== 2; if (on && n !== '.' && n !== '-') { let l = 1; while (S.tune[i + l] === '.') l++; const k = +n, sc = S.major ? MAJ : MIN, f = hz(S.root + 24 + sc[k % 7] + (k > 6 ? 12 : 0)); for (const dt of [-6, 7]) tone(t, f, d * l * .95 + .12, { type: 'sawtooth', vol: .055, att: .02, cut: 3400, cutTo: 1300, det: dt, wet: 1, ...m }); }
         }
         next += d; step++;
      }
   }
   const thud = (t, f, d, v) => { tone(t, f, d, { to: f * .35, vol: v }); hiss(t, d * .5, { f: f * 5, to: f, type: 'lowpass', vol: v * .9 }); };
   const squelch = (t, v) => { hiss(t, .09, { f: 2600, to: 500, q: 2, vol: v }); for (let i = 0; i < 6; i++) tone(t + .02 + i * .045, 240 + Math.random() * 300, .06, { to: 90, vol: v * .4, cut: 900 }); hiss(t + .1, .45, { f: 700, to: 260, q: 5, vol: v * .55 }); };
   const yell = (t, she, v) => { const f = (she ? 420 : 210) * (.9 + Math.random() * .3); for (const k of [1, 2.01]) tone(t, f * k * 1.35, .55, { type: 'sawtooth', to: f * k * .7, vol: v / k, att: .03, cut: 1500, q: 4 }); };
   const crowd = (t, up, v) => { for (let i = 0; i < 9; i++) { const f = 150 + Math.random() * 260; tone(t + Math.random() * .12, f, up ? .9 : 1.1, { type: 'sawtooth', to: f * (up ? 1.3 : .62), vol: v * .1, att: .15, cut: up ? 1300 : 700, q: 3 }); } hiss(t, up ? 1.3 : .7, { f: up ? 2200 : 700, q: .6, att: .2, vol: v * .25 }); };
   const last = {};
   function play(k, o = {}) {
      if (!ac || ac.state !== 'running') return; const t = ac.currentTime; if (t - (last[k] || 0) < .04) return; last[k] = t; const v = o.v ?? 1;
      if (k === 'throw') { hiss(t, .38, { f: 500, to: 2400, q: 1.5, att: .1, vol: .4 * v }); if (o.q) { tone(t, 880, .12, { type: 'triangle', vol: .16 }); tone(t + .07, 1320, .3, { type: 'triangle', vol: .16 }); } }
      if (k === 'fall') { tone(t, 1500, Math.max(.2, o.T || 1), { to: 420, vol: .07, att: .1 }); }
      if (k === 'dirt') { thud(t, 120, .18, .5 * v); hiss(t, .08, { f: 400, vol: .4 * v }); tone(t, 620, .2, { type: 'triangle', vol: .08 * v }); }
      if (k === 'ring' || k === 'bull') { thud(t, 130, .16, .4); const r = 72 + Math.min(4, (o.s || 1) - 1) * 2; (k === 'bull' ? [0, 4, 7, 12, 16] : [0, 4, 7]).forEach((n, i) => { tone(t + i * .07, hz(r + n), .5, { type: 'square', vol: .09, cut: 3200 }); tone(t + i * .07, hz(r + n + 12), .6, { type: 'triangle', vol: .1 }); }); crowd(t + .1, 1, k === 'bull' ? 1.3 : .7); }
      if (k === 'hit') { thud(t, 90, .22, .8); squelch(t, .6); yell(t + .07, o.she, .2); crowd(t + .35, 0, 1); if (o.sever) { hiss(t, .14, { f: 3000, to: 900, q: 6, vol: .7 }); } }
      if (k === 'splat') { thud(t, 80, .3, .7); squelch(t, .7); }
      if (k === 'boom') { thud(t, 75, 1.3, 1.1); hiss(t, 1.6, { f: 2600, to: 90, type: 'lowpass', vol: 1 }); for (let i = 0; i < 8; i++) hiss(t + .2 + Math.random() * .9, .05, { f: 1500 + Math.random() * 2500, vol: .25 }); }
      if (k === 'prop') { if (o.t === 'gnome') for (let i = 0; i < 9; i++) tone(t + Math.random() * .16, 1400 + Math.random() * 2600, .14, { type: 'triangle', vol: .1 }); else if (o.t === 'melon') squelch(t, .8); else if (o.t === 'boombox') { hole = t + 2.6; tone(t, 900, .8, { type: 'sawtooth', to: 40, vol: .3, cut: 1800 }); hiss(t, .5, { f: 5000, vol: .3 }); } else if (o.t === 'cooler' || o.t === 'pool') { hiss(t, .9, { f: 3800, to: 900, vol: .45 }); } else { thud(t, 300, .1, .4); tone(t, 700, .12, { to: 300, type: 'square', vol: .1, cut: 1400 }); } }
      if (k === 'dog') { for (const d of [0, .16]) { tone(t + d, 520, .1, { type: 'sawtooth', to: 260, vol: .3, cut: 1500, q: 3 }); hiss(t + d, .08, { f: 900, vol: .3 }); } }
      if (k === 'sued') { for (const d of [0, .2]) { thud(t + .5 + d, 210, .1, .8); hiss(t + .5 + d, .05, { f: 1500, vol: .5 }); } }
      if (k === 'nerve') { tone(t, 660, .1, { type: 'square', vol: .1, cut: 2000 }); tone(t + .08, 990, .25, { type: 'square', vol: .1, cut: 2000 }); }
      if (k === 'dive') hiss(t, .25, { f: 700, to: 250, vol: .3 }); if (k === 'taunt') { [0, 4, 0, 4].forEach((n, i) => tone(t + i * .12, hz(64 + n), .1, { type: 'sawtooth', vol: .12, cut: 1600 })); }
      if (k === 'tick') tone(t, 1900, .03, { type: 'square', vol: .035 }); if (k === 'ui') { tone(t, 520, .06, { type: 'square', vol: .07, cut: 2400 }); tone(t + .05, 780, .08, { type: 'square', vol: .07, cut: 2400 }); }
      if (k === 'turn') { [60, 67, 72].forEach((n, i) => tone(t + i * .09, hz(n), .3, { type: 'sawtooth', vol: .09, cut: 2600 })); } if (k === 'vhs') { hiss(t, .3, { f: 6000, to: 900, q: 3, vol: .25 }); tone(t, 60, .4, { type: 'square', vol: .06 }); }
      if (k === 'win') { [0, 4, 7, 12, 7, 12, 16].forEach((n, i) => { for (const d of [-7, 7]) tone(t + i * .13, hz(57 + n), i === 6 ? 1.6 : .3, { type: 'sawtooth', vol: .11, cut: 3000, det: d }); }); crowd(t + .2, 1, 1.6); } if (k === 'lose') { [7, 6, 5, 4].forEach((n, i) => tone(t + i * .28, hz(50 + n), i === 3 ? 1.2 : .26, { type: 'sawtooth', vol: .2, cut: 1000, q: 4 })); }
   }
   // ---------- the commentator ----------
   const synth = window.speechSynthesis; let voice = null; const choose = () => { const L = synth.getVoices().filter(v => /^en/i.test(v.lang)); voice = [/Google US English/i, /Guy|Christopher|Eric|Roger/i, /Alex|Aaron|Tom|Fred/i, /David|Mark|Male/i].map(r => L.find(v => r.test(v.name))).find(Boolean) || L[0] || null; }; if (synth) { choose(); synth.addEventListener?.('voiceschanged', choose); }
   function say(s) { if (!synth || !voice || muted || !level.voice || !ac) return; synth.cancel(); const u = new SpeechSynthesisUtterance(s); u.voice = voice; u.lang = voice.lang; u.rate = 1.06; u.pitch = .85; u.volume = level.voice; if (music) { music.gain.cancelScheduledValues(0); music.gain.setTargetAtTime(FULL.music * level.music ** 2 * .45, ac.currentTime, .08); const back = () => music.gain.setTargetAtTime(FULL.music * level.music ** 2, ac.currentTime, .3); u.onend = u.onerror = back; setTimeout(back, 7000); } synth.speak(u); }
   const save = (k, v) => { try { localStorage.setItem('ld88_' + k, v); } catch { } };
   return { start, play, say, hush: () => synth?.cancel(), level, get muted() { return muted; }, setMuted(v) { muted = v; save('mute', v ? 1 : 0); if (out) out.gain.setTargetAtTime(v ? 0 : .8, ac.currentTime, .03); if (v) synth?.cancel(); }, setLevel(k, v) { level[k] = v; save(k, v); if (k === 'music' && music) music.gain.setTargetAtTime(FULL.music * v * v, ac.currentTime, .03); if (k === 'fx' && fx) fx.gain.setTargetAtTime(FULL.fx * v * v, ac.currentTime, .03); }, setSong(s, t = 0) { if (SONGS[s] && s !== song) { song = s; step = 0; } tense = t; }, sleep(v) { if (ac) v ? ac.suspend() : ac.resume(); if (v) synth?.cancel(); } };
}
