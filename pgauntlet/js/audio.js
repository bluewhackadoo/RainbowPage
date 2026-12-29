// pGAUNTLET: all sound is synthesised here. The music is generated live, so it never plays the same way twice.
export function createAudio() {
   let ac, out, music, fx, verb, noise, next = 0, beat = 0, heat = 0, wing = 0, boss = false, muted = false, on = false;
   try { muted = localStorage.getItem('pgaMute') === '1'; } catch { }
   const last = {};
   function start() {
      if (ac) { ac.resume(); return; }
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; out = ac.createGain(); out.gain.value = muted ? 0 : .8; out.connect(comp).connect(ac.destination);
      music = ac.createGain(); music.gain.value = .55; fx = ac.createGain(); fx.gain.value = .7; verb = ac.createConvolver();
      const n = ac.sampleRate * 3, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; } verb.buffer = b;
      const wet = ac.createGain(); wet.gain.value = .32; music.connect(out); fx.connect(out); music.connect(verb); const fs = ac.createGain(); fs.gain.value = .35; fx.connect(fs).connect(verb); verb.connect(wet).connect(out);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      next = ac.currentTime + .1; on = true; setInterval(schedule, 60);
   }
   const hz = m => 440 * 2 ** ((m - 69) / 12);
   function tone(t, f, dur, { type = 'sine', vol = .2, to = f, att = .005, dest = fx, cut = 0 } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); let n = o; if (cut) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = cut; o.connect(l); n = l; } n.connect(g).connect(dest); o.start(t); o.stop(t + dur + .05); }
   function hiss(t, dur, { f = 1200, to = f, q = 1, vol = .2, type = 'bandpass', dest = fx } = {}) { const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(l).connect(g).connect(dest); s.start(t, Math.random() * .8); s.stop(t + dur); }
   const bell = (t, f, dur, vol, dest = fx) => [1, 2.01, 2.76, 5.4].forEach((k, i) => tone(t, f * k, dur / (1 + i * .7), { vol: vol / (1 + i * 1.4), dest }));

   // Music: a dungeon drone, distant castle bells, and drums that join as the crowd grows
   const MODES = [[0, 2, 3, 5, 7], [0, 2, 4, 7, 9], [0, 1, 3, 7, 8], [0, 2, 4, 7, 11]], ROOTS = [36, 38, 33, 41], STEPS = [0, 0, -5, 3, 0, -2, -3, -7];
   function schedule() {
      if (!on || ac.state !== 'running') { if (ac) next = Math.max(next, ac.currentTime + .1); return; }
      while (next < ac.currentTime + .25) {
         const t = next, bpm = boss ? 132 : 84 + heat * 26, s = 30 / bpm, root = ROOTS[wing] + (boss ? -2 : 0) + STEPS[Math.floor(beat / 16) % 8], mode = MODES[wing], b = beat % 16, o = { dest: music };
         if (b === 0) { tone(t, hz(root), s * 17, { ...o, type: 'sawtooth', vol: .11, att: 1, cut: 260 }); tone(t, hz(root + 7), s * 17, { ...o, type: 'sawtooth', vol: .06, att: 1.4, cut: 380 }); for (const i of [2, 3]) tone(t, hz(root + 24 + mode[i]), s * 16, { ...o, type: 'triangle', vol: .035, att: 1.8, cut: 900 }); }
         if (Math.random() < (b % 4 === 0 ? .5 : .16) * (1 - heat * .4)) bell(t, hz(root + 36 + mode[Math.floor(Math.random() * 5)] + (Math.random() < .3 ? 12 : 0)), 2.2, .05, music);
         const h = boss ? 1 : heat;
         if (h > .15 && (b % 8 === 0 || h > .55 && b % 8 === 5)) tone(t, 120, .3, { ...o, to: 38, vol: .5 * Math.min(1, h + .3) });
         if (h > .35 && b % 8 === 4) { hiss(t, .18, { ...o, f: 1700, to: 500, vol: .16 }); tone(t, 210, .12, { ...o, to: 120, vol: .16 }); }
         if (h > .25) hiss(t, .04, { ...o, f: 7500, type: 'highpass', vol: b % 2 ? .02 : .045 });
         if (h > .45) tone(t, hz(root + 12 + (b % 3 === 0 ? 0 : b % 5 === 0 ? 7 : 12)), s * .8, { ...o, type: 'square', vol: .045, cut: 500 + h * 700 });
         beat++; next += s;
      }
   }
   // kinds are the game events, plus a few UI ones
   function play(k, a, vol = 1) {
      if (!on || ac.state !== 'running') return; const t = ac.currentTime, gap = { h: .045, k: .035, f: .04, a: .12, p: .05, w: .06 }[k] || 0; if (gap && t - (last[k] || 0) < gap) return; last[k] = t; const r = .92 + Math.random() * .16, v = vol;
      if (k === 'f') { if (a === 0) { hiss(t, .18, { f: 420 * r, to: 140, vol: .32 * v }); tone(t + .04, 180 * r, .22, { to: 70, type: 'square', vol: .1 * v, cut: 600 }); } else if (a === 1) { hiss(t, .08, { f: 2800 * r, to: 900, q: 5, vol: .14 * v }); tone(t, 740 * r, .08, { to: 420, type: 'triangle', vol: .06 * v }); } else if (a === 2) { tone(t, 330 * r, .26, { type: 'triangle', vol: .12 * v }); tone(t, 494 * r, .2, { vol: .07 * v }); hiss(t, .12, { f: 1800 * r, to: 700, vol: .08 * v }); } else { tone(t, 980 * r, .16, { to: 420, type: 'sawtooth', vol: .08 * v, cut: 1800 }); tone(t, 1470 * r, .1, { type: 'triangle', vol: .05 * v }); } }
      else if (k === 'h') hiss(t, .05, { f: 1500 * r, vol: .1 * v });
      else if (k === 'k') { if (a === 4) { hiss(t, 2.4, { f: 1800, to: 60, type: 'lowpass', vol: .7 }); tone(t, 190, 2.4, { to: 28, type: 'sawtooth', vol: .4, cut: 900 }); bell(t + .3, 196, 4, .2); } else { hiss(t, .16, { f: [2600, 4200, 900, 420][a] * r, to: 300, vol: .2 * v }); tone(t, [300, 700, 170, 100][a] * r, .16, { to: 60, type: 'triangle', vol: .16 * v }); } }
      else if (k === 'c') { hiss(t, .8, { f: 2400, to: 90, type: 'lowpass', vol: .5 * v }); tone(t, 140, .6, { to: 34, vol: .45 * v }); bell(t, 520 * r, 1.2, .08 * v); }
      else if (k === 'u') { tone(t, 150 * r, .2, { to: 70, type: 'square', vol: .16 * v, cut: 700 }); hiss(t, .1, { f: 800, vol: .15 * v }); }
      else if (k === 's') { tone(t, 55, 1.1, { to: 28, vol: .5 }); [[82, 123, 164], [523, 784, 1046], [196, 247, 330, 392], [622, 466, 311]][a].forEach((f, i) => a === 0 ? tone(t + i * .03, f, 1.6, { type: 'sawtooth', vol: .14, cut: 900 }) : tone(t + i * .06, f, 1.3, { type: a === 2 ? 'sawtooth' : 'triangle', vol: .12, cut: 2600 })); hiss(t, .9, { f: a === 1 ? 1200 : 280, to: a === 1 ? 4200 : 80, vol: .25 }); }
      else if (k === 'd') [330, 262, 196, 131].forEach((f, i) => tone(t + i * .14, f, .5, { type: 'triangle', vol: .16 }));
      else if (k === 'r' || k === 'j' || k === 'e') [262, 392, 523, 784].forEach((f, i) => bell(t + i * .08, f, 1, .08));
      else if (k === 'b') { hiss(t, 1.2, { f: 300, to: 1600, vol: .35 }); [147, 220, 294, 440].forEach((f, i) => bell(t + i * .1, f, 2.6, .11)); }
      else if (k === 'o') { tone(t, 48, 2.4, { to: 80, type: 'sawtooth', vol: .3, cut: 300 }); [294, 440, 587].forEach((f, i) => bell(t + .3 + i * .16, f, 3, .1)); }
      else if (k === 'l') [0, 1, 2].forEach(i => tone(t + i * .055, (a > 1 ? 660 : 520) * [1, 1.26, 1.5][i], .16, { type: 'triangle', vol: .11 * v }));
      else if (k === 'v') [0, 4, 7, 12].forEach((n, i) => tone(t + i * .06, hz(67 + n), .3, { type: 'triangle', vol: .08 * v }));
      else if (k === 'z') { hiss(t, 1.5, { f: 1800, to: 100, vol: .35 }); tone(t, 330, 1.5, { to: 45, vol: .2 }); }
      else if (k === 'y') { tone(t, 900, .9, { to: 260, type: 'sawtooth', vol: .2 * v, cut: 2400 }); tone(t, 943, .9, { to: 240, type: 'square', vol: .1 * v, cut: 2000 }); }
      else if (k === 'w') tone(t, 420 * r, .2, { to: 180, vol: .1 * v });
      else if (k === 'm') { tone(t, 90, .25, { to: 40, vol: .35 * v }); hiss(t, .2, { f: 500, vol: .2 * v }); }
      else if (k === 'g') [220, 208, 175, 110].forEach((f, i) => bell(t + i * .5, f, 3, .15));
      else if (k === 'dash') hiss(t, .18, { f: 900, to: 3000, vol: .13 });
      else if (k === 'ui') tone(t, 620, .07, { type: 'triangle', vol: .07 });
   }
   return { start, play, mood(h, w, b) { heat += (h - heat) * .02; wing = w; boss = b; }, get muted() { return muted; }, toggle() { muted = !muted; try { localStorage.setItem('pgaMute', muted ? '1' : '0'); } catch { } if (out) out.gain.setTargetAtTime(muted ? 0 : .8, ac.currentTime, .03); return muted; } };
}
