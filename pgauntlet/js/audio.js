// pGAUNTLET: all sound is synthesised here. The music is generated live, so it never plays the same way twice.
export function createAudio() {
   let ac, out, music, fx, verb, noise, next = 0, beat = 0, heat = 0, wing = 0, boss = false, muted = false, on = false;
   try { muted = localStorage.getItem('pgaMute') === '1'; } catch { }
   const last = {}, FULL = { music: .55, fx: .7 }, level = { music: 1, fx: 1 }; // the two sliders, 0 to 1
   for (const k in level) try { const v = parseFloat(localStorage.getItem('pgaVol_' + k)); if (v >= 0 && v <= 1) level[k] = v; } catch { }
   const gainOf = k => FULL[k] * level[k] ** 2; // squared, so the slider sounds even to the ear
   function start() {
      if (ac) { ac.resume(); return; }
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; out = ac.createGain(); out.gain.value = muted ? 0 : .8; out.connect(comp).connect(ac.destination);
      music = ac.createGain(); music.gain.value = gainOf('music'); fx = ac.createGain(); fx.gain.value = gainOf('fx'); verb = ac.createConvolver();
      const n = ac.sampleRate * 3, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; } verb.buffer = b;
      const wet = ac.createGain(); wet.gain.value = .32; music.connect(out); fx.connect(out); music.connect(verb); const fs = ac.createGain(); fs.gain.value = .35; fx.connect(fs).connect(verb); verb.connect(wet).connect(out);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      next = ac.currentTime + .1; on = true; setInterval(schedule, 60);
   }
   const hz = m => 440 * 2 ** ((m - 69) / 12);
   function tone(t, f, dur, { type = 'sine', vol = .2, to = f, att = .005, dest = fx, cut = 0 } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); let n = o; if (cut) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = cut; o.connect(l); n = l; } n.connect(g).connect(dest); o.start(t); o.stop(t + dur + .05); }
   function hiss(t, dur, { f = 1200, to = f, q = 1, vol = .2, type = 'bandpass', att = 0, dest = fx } = {}) { const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur); if (att) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); } else g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(l).connect(g).connect(dest); s.start(t, Math.random() * .8); s.stop(t + dur); }
   const bell = (t, f, dur, vol, dest = fx) => [1, 2.01, 2.76, 5.4].forEach((k, i) => tone(t, f * k, dur / (1 + i * .7), { vol: vol / (1 + i * 1.4), dest }));

   // Building blocks for the fight: struck steel, heavy blows, throats, horns, bowstrings, fire and falling stone
   const clang = (t, f, dur, vol) => { [1, 1.47, 2.09, 2.56, 3.39, 4.17, 5.43].forEach((k, i) => { const p = f * k * (.98 + Math.random() * .04), d = dur / (1 + i * .35); hiss(t, d, { f: p, q: 28, vol: vol * 5 / (1 + i * .5) }); tone(t, p, d * .8, { vol: vol * .45 / (1 + i * .7), att: .002 }); }); hiss(t, .03, { f: 3800, type: 'highpass', vol: vol * 1.2 }); };
   const thud = (t, f, dur, vol) => { tone(t, f, dur, { to: f * .35, vol, att: .003 }); hiss(t, dur * .5, { f: f * 5, to: f, type: 'lowpass', vol: vol * .9 }); };
   const growl = (t, f, to, dur, vol, cut = 700) => { for (const k of [1, 1.06, .51]) tone(t, f * k, dur, { to: to * k, type: 'sawtooth', vol: vol * .6, att: .03, cut }); hiss(t, dur, { f: cut, to: cut * .4, q: 2, att: .03, vol: vol * .7 }); };
   const horn = (t, f, dur, vol) => { for (const k of [1, 1.004, 1.5]) tone(t, f * k, dur, { type: 'sawtooth', vol: vol * (k > 1.4 ? .4 : .7), att: .09, cut: f * 5 }); };
   const twang = (t, r, vol) => { hiss(t, .03, { f: 2600 * r, vol: vol * 1.6 }); tone(t, 150 * r, .13, { to: 92 * r, type: 'sawtooth', vol, att: .002, cut: 1100 }); thud(t, 210 * r, .07, vol * .9); hiss(t + .02, .2, { f: 3600 * r, to: 1300, q: 3, att: .03, vol: vol * 1.1 }); };
   const fire = (t, dur, vol) => { hiss(t, dur, { f: 1500, to: 160, type: 'lowpass', att: .025, vol }); for (let i = 0; i < 4; i++) hiss(t + Math.random() * dur * .7, .025, { f: 1800 + Math.random() * 1800, vol: vol * .5 }); };
   const rubble = (t, n, vol) => { for (let i = 0; i < n; i++) { const w = t + i * .05 + Math.random() * .05, k = 1 - i / n * .7; hiss(w, .09, { f: 300 + Math.random() * 700, q: 2, vol: vol * k }); tone(w, 70 + Math.random() * 80, .08, { to: 45, vol: vol * .6 * k }); } };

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
      if (!on || ac.state !== 'running') return; const t = ac.currentTime, gap = { h: .045, k: .035, f: .04, a: .12, p: .05, w: .06, x: .06 }[k] || 0; if (gap && t - (last[k] || 0) < gap) return; last[k] = t; const r = .92 + Math.random() * .16, v = vol;
      if (k === 'f') {
         if (a === 0) { hiss(t + .04, .32, { f: 170 * r, to: 900 * r, q: 1.4, att: .16, vol: .65 * v }); thud(t + .19, 100 * r, .2, .28 * v); clang(t + .2, 410 * r, .22, .035 * v); }
         else if (a === 1) twang(t, r, .15 * v);
         else if (a === 2) { hiss(t, .24, { f: 420 * r, to: 1500 * r, q: 1.5, att: .06, vol: .38 * v }); clang(t, 290 * r, .3, .06 * v); thud(t, 125 * r, .14, .22 * v); }
         else { hiss(t, .42, { f: 520 * r, to: 230 * r, q: .5, att: .07, vol: .3 * v }); hiss(t + .02, .3, { f: 900 * r, to: 1700 * r, q: .8, att: .1, vol: .08 * v }); } // a soft rush of flame, no boom: it is heard twice a second
      }
      else if (k === 'h') { const w = Math.min(1.7, .45 + (a || 0) / 30); thud(t, 150 * r / w ** .7, .07 + w * .07, .15 * w * v); hiss(t, .05 + w * .03, { f: 800 * r / w, vol: .16 * w * v }); if (Math.random() < .3) clang(t, 520 * r, .12, .03 * v); } // the more damage, the deeper the blow
      else if (k === 'k') {
         if (a === 4) { thud(t, 90, 1.6, .6); growl(t, 120, 26, 2.6, .4, 800); fire(t + .1, 2.2, .5); rubble(t + .3, 12, .3); bell(t + .5, 98, 5, .2); }
         else if (a === 0) { hiss(t, .5, { f: 850 * r, to: 230, q: 7, att: .05, vol: .5 * v }); growl(t, 135 * r, 62, .4, .08 * v, 600); }
         else if (a === 1) { growl(t, 165 * r, 68, .24, .17 * v, 950); thud(t + .03, 120 * r, .13, .24 * v); }
         else if (a === 2) { growl(t, 92 * r, 38, .5, .22 * v, 650); fire(t + .04, .4, .3 * v); }
         else { thud(t, 78 * r, .4, .4 * v); rubble(t, 7, .32 * v); }
      }
      else if (k === 'c') { thud(t, 82, .7, .5 * v); rubble(t, 11, .36 * v); growl(t, 105, 34, .6, .15 * v, 500); }
      else if (k === 'x') { // a spell lands: a gout of fire, or a crack of lightning
         if (a === 6) { for (let i = 0; i < 5; i++) hiss(t + i * .03 + Math.random() * .02, .03, { f: 900 + Math.random() * 900, q: 1.2, att: .006, vol: (.15 - i * .02) * v }); hiss(t, .32, { f: 620 * r, to: 140, type: 'lowpass', att: .02, vol: .2 * v }); }
         else hiss(t, .3, { f: 760 * r, to: 170, type: 'lowpass', att: .025, vol: .24 * v });
      }
      else if (k === 'p') { thud(t, 170 * r, .06, .1 * v); hiss(t, .04, { f: 1100 * r, vol: .1 * v }); }
      else if (k === 'u') { const q = .8 + Math.random() * .4; thud(t, 92 * q, .22, .42 * v); hiss(t, .13, { f: 420 * q, to: 160, q: .8, vol: .5 * v }); hiss(t + .012, .05, { f: 1300 * q, q: .9, vol: .2 * v }); clang(t + .015, 480 * q, .13, .05 * v); hiss(t + .07, .06, { f: 2100 * q, q: 5, vol: .16 * v }); hiss(t + .12, .05, { f: 1650 * q, q: 5, vol: .1 * v }); } // blow lands, then mail and plate rattle
      else if (k === 's') {
         thud(t, 68, 1, .55);
         if (a === 0) { horn(t, 98, 1.3, .17); clang(t + .05, 190, .7, .08); } else if (a === 1) { for (let i = 0; i < 7; i++) twang(t + i * .045, .85 + Math.random() * .3, .09); hiss(t + .1, .8, { f: 2400, to: 700, att: .2, vol: .3 }); }
         else if (a === 2) { horn(t, 147, .5, .13); horn(t + .42, 196, 1.1, .15); clang(t, 260, .8, .07); } else { hiss(t, 1.1, { f: 5200, to: 380, q: .7, vol: .3 }); for (let i = 0; i < 9; i++) hiss(t + Math.random() * .6, .04, { f: 1400 + Math.random() * 2600, q: 6, vol: .3 }); growl(t, 70, 34, 1.1, .16, 420); }
      }
      else if (k === 'd') { thud(t, 88, .35, .45); [0, .09, .2, .28].forEach((w, i) => clang(t + w, 210 + i * 47, .2, .06 - i * .01)); bell(t + .35, 98, 2.6, .14); }
      else if (k === 'r' || k === 'j' || k === 'e') { horn(t, 131, .35, .11); horn(t + .3, 196, .8, .13); thud(t, 80, .3, .3); }
      else if (k === 'b') { fire(t, 1.5, .55); thud(t, 74, .6, .45); bell(t + .12, 110, 3.4, .16); }
      else if (k === 'o') { hiss(t, 2.2, { f: 170, to: 90, q: 2, type: 'lowpass', att: .3, vol: .7 }); for (let i = 0; i < 8; i++) clang(t + i * .19 + Math.random() * .04, 330 + Math.random() * 90, .09, .035); thud(t + 1.75, 58, .8, .6); rubble(t + 1.8, 6, .22); }
      else if (k === 'l') { if (a) { clang(t, 930 * r, .16, .03 * v); clang(t + .07, 1130 * r, .2, .024 * v); } else { thud(t, 150 * r, .08, .2 * v); hiss(t, .09, { f: 900, vol: .14 * v }); } }
      else if (k === 'v') { horn(t, 147, .22, .11 * v); horn(t + .2, 220, .7, .13 * v); thud(t, 85, .3, .34 * v); thud(t + .2, 85, .3, .34 * v); }
      else if (k === 'z') { hiss(t, 1.6, { f: 420, to: 80, type: 'lowpass', att: .1, vol: .6 }); rubble(t, 9, .2); thud(t + 1.2, 55, .5, .5); }
      else if (k === 'y') { growl(t, 310, 85, 1.1, .3 * v, 1700); hiss(t, 1, { f: 2100, to: 480, q: 4, att: .05, vol: .4 * v }); }
      else if (k === 'w') { fire(t, .3, .26 * v); growl(t, 120 * r, 62, .2, .07 * v, 500); }
      else if (k === 'm') { thud(t, 72, .35, .5 * v); rubble(t, 5, .28 * v); }
      else if (k === 'g') [98, 92, 78, 49].forEach((f, i) => bell(t + i * .8, f, 4, .2));
      else if (k === 'dash') { hiss(t, .24, { f: 340, to: 1100, att: .07, vol: .32 }); hiss(t, .05, { f: 500, vol: .16 }); }
      else if (k === 'ui') { thud(t, 170, .06, .16); clang(t + .02, 640, .07, .018); }
   }
   return { start, play, level, setLevel(k, v) { level[k] = v; try { localStorage.setItem('pgaVol_' + k, v); } catch { } if (ac) (k === 'music' ? music : fx).gain.setTargetAtTime(gainOf(k), ac.currentTime, .03); }, mood(h, w, b) { heat += (h - heat) * .02; wing = w; boss = b; }, get muted() { return muted; }, toggle() { muted = !muted; try { localStorage.setItem('pgaMute', muted ? '1' : '0'); } catch { } if (out) out.gain.setTargetAtTime(muted ? 0 : .8, ac.currentTime, .03); return muted; } };
}
