// pGAUNTLET: the Voice of the dungeon. The browser's own speech does the talking, and every line is also shown as text.
export function createVoice(audio, caption) {
   const synth = window.speechSynthesis; let pick = null, level = 1, busy = 0, queued = null, hide = 0;
   try { const v = parseFloat(localStorage.getItem('pgaVol_voice')); if (v >= 0 && v <= 1) level = v; } catch { }
   // The deepest English voice this device has
   const choose = () => { const L = synth.getVoices().filter(v => /^en/i.test(v.lang)); pick = [/Daniel|Arthur|Oliver/i, /George|Ryan|Thomas/i, /UK English Male/i, /David|Mark|Guy|Alex|Fred|Male/i].map(r => L.find(v => r.test(v.name))).find(Boolean) || L[0] || null; };
   if (synth) { choose(); synth.addEventListener?.('voiceschanged', choose); }
   const show = (t, s) => { caption.textContent = t; caption.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => caption.classList.remove('on'), s * 1000); };
   // rank: 0 chatter, 1 matters, 2 story and danger. A line gives way to a higher one, and chatter is dropped rather than queued.
   let rank = -1;
   function say(t, r = 0) {
      if (!t) return; const now = performance.now();
      if (now < busy && r <= rank) { if (r && (!queued || r >= queued[1])) queued = [t, r]; return; }
      rank = r; const s = 1.2 + t.length * .075; busy = now + s * 1000 + 500; show(t, s + 1);
      if (synth && pick && !audio.muted && level > 0) {
         synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = pick; u.lang = pick.lang; u.pitch = .45; u.rate = .88; u.volume = level; audio.play('voice'); audio.duck(s);
         u.onend = () => { busy = Math.min(busy, performance.now() + 500); }; synth.speak(u);
      }
      setTimeout(next, s * 1000 + 600);
   }
   function next() { if (queued && performance.now() >= busy) { const q = queued; queued = null; say(...q); } }
   return { say, get level() { return level; }, setLevel(v) { level = v; try { localStorage.setItem('pgaVol_voice', v); } catch { } }, hush() { queued = null; busy = 0; rank = -1; synth?.cancel(); caption.classList.remove('on'); } };
}
