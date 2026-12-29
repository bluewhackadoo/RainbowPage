// pGAUNTLET: the band. Each instrument is modelled and recorded into short samples when a floor loads, then played like a sampler:
// massed strings, voices, brass, plucked strings, pipes, bells and big drums, in a hall of their own.
// Music: one score per floor. Every fourth floor is Death's.
// tune, arp: one character per step. 0 to 9 then a to e are notes up the scale, a dot holds the note, a dash rests. They follow the chords.
// drum: K low drum, S side drum, T tom, A anvil. The drums and the arp join as the crowd grows.
const SCALE = { dorian: [0, 2, 3, 5, 7, 9, 10], minor: [0, 2, 3, 5, 7, 8, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], harmonic: [0, 2, 3, 5, 7, 8, 11], gypsy: [0, 1, 4, 5, 7, 8, 11], hungarian: [0, 2, 3, 6, 7, 8, 11], lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10], locrian: [0, 1, 3, 5, 6, 8, 10] };
export const SCORES = [
   // The Stone Keep: a cold watch, a round dance, a march, the first meeting
   { bpm: 84, bar: 16, root: 38, scale: 'dorian', chords: [0, 0, 6, 3], pad: 'strings', lead: 'flute', tune: '4...2.3.4...7... 6...4.3.2.......', by: 'lute', arp: '0.4.7.4.2.4.7.4.', drum: 'K.....K.S.......' },
   { bpm: 104, bar: 12, root: 43, scale: 'minor', chords: [0, 5, 6, 0], pad: 'strings', lead: 'viol', tune: '0..2.34..2.0 4.567.4.....', by: 'lute', arp: '047247047247', drum: 'K..S..K.TS..' },
   { bpm: 92, bar: 16, root: 41, scale: 'mixolydian', chords: [0, 6, 3, 0], pad: 'horns', lead: 'horn', tune: '0...0.2.4...4... 6...4.2.4.......', by: 'pluck', arp: '0--00-0-4--44-4-', drum: 'K..KS.K.K..KSTST' },
   { bpm: 134, bar: 16, root: 36, scale: 'phrygian', chords: [0, 0, 1, 0], pad: 'choir', lead: 'horn', tune: '0.......1....... 3.....2.1.......', by: 'viola', arp: '0010001000100310', drum: 'K.K.S..KK.K.S.TT' },
   // The Torch Halls: smoke and strings, a limping seven, a lament, the forge
   { bpm: 98, bar: 16, root: 40, scale: 'gypsy', chords: [0, 1, 0, 6], pad: 'drone', lead: 'viol', tune: '0.1.2...4.5.4... 2.1.2.1.0.......', by: 'lute', arp: '0-04-0400-04-042', drum: 'K..T..T.K.T.S.T.' },
   { bpm: 118, bar: 14, root: 38, scale: 'dorian', chords: [0, 3, 0, 6], pad: 'drone', lead: 'lute', tune: '4.45.42.3.2.0. 2.23.45.4.....', by: 'pluck', arp: '0.4.0.40.4.0.4', drum: 'K...S.K..S..T.' },
   { bpm: 76, bar: 12, root: 45, scale: 'harmonic', chords: [0, 3, 4, 0], pad: 'choir', lead: 'viol', tune: '4.....5..4.. 3..2..1.....', by: 'lute', arp: '0.2.4.7.4.2.', drum: 'K.....T..T..' },
   { bpm: 140, bar: 16, root: 38, scale: 'harmonic', chords: [0, 5, 3, 4], pad: 'horns', lead: 'horn', tune: '0...2...4.5.4... 7.....6.4.......', by: 'viola', arp: '0070050040040020', drum: 'K.A.S.A.K.AKS.AA' },
   // The Castle Crypt: a tolling, a procession, something wrong underfoot, the grave opens
   { bpm: 62, bar: 16, root: 33, scale: 'hungarian', chords: [0, 0, 3, 5], pad: 'choir', lead: 'bell', tune: '7.......4....... 6...7...3.......', by: 'pluck', arp: '0-------4---3---', drum: 'K.......T.......' },
   { bpm: 70, bar: 12, root: 36, scale: 'phrygian', chords: [0, 1, 6, 0], pad: 'organ', lead: 'choir', tune: '4.....3..... 1.....0.....', by: 'organ', arp: '0..4..7..4..', drum: 'K..K..K..T..' },
   { bpm: 88, bar: 10, root: 34, scale: 'locrian', chords: [0, 4, 1, 0], pad: 'drone', lead: 'viola', tune: '0..1..4... 3..1..0...', by: 'pluck', arp: '0-04-0-3-1', drum: 'K..T..K.T.' },
   { bpm: 126, bar: 12, root: 33, scale: 'hungarian', chords: [0, 5, 3, 4], pad: 'choir', lead: 'organ', tune: '7..6..7..4.. 3..4..0.....', by: 'viola', arp: '030040030010', drum: 'K..KS.K..TST' },
   // The High Sanctum: light through glass, the great organ, the climb, the last fight
   { bpm: 74, bar: 16, root: 41, scale: 'lydian', chords: [0, 1, 5, 4], pad: 'choir', lead: 'flute', tune: '4.....3.2...4... 7.......6.......', by: 'harp', arp: '0247a7420247b742', drum: 'K...............' },
   { bpm: 96, bar: 16, root: 38, scale: 'minor', chords: [0, 3, 6, 2, 5, 1, 4, 0], pad: 'organ', lead: 'organ', tune: '7.6.7.4.5.4.3.2. 4.3.4.2.3.2.1.0.', by: 'harp', arp: '0.2.4.7.0.2.4.7.', drum: 'K.......K...T...' },
   { bpm: 112, bar: 16, root: 43, scale: 'dorian', chords: [0, 2, 6, 3], pad: 'horns', lead: 'horn', tune: '0..04...5.4.2... 4..47...6.5.4...', by: 'viola', arp: '0004000400050004', drum: 'K..KS..KK.K.S.TT' },
   { bpm: 152, bar: 16, root: 36, scale: 'harmonic', chords: [0, 5, 3, 4, 0, 5, 1, 4], pad: 'choir', lead: 'choir', tune: '7...6...7...9... 8...7...6.......', by: 'viola', arp: '0047004700570046', drum: 'K.KAS.K.KAK.STST' },
].map(o => ({ ...o, tune: o.tune.replaceAll(' ', '') }));
const hz = m => 440 * 2 ** ((m - 69) / 12), rnd = (a, b) => a + Math.random() * (b - a), RATE = 32000, GRID = 3;

// ---------- recording ----------
const node = (c, type, set, to) => { const n = c['create' + type](); for (const k in set) n[k] instanceof AudioParam ? n[k].value = set[k] : n[k] = set[k]; if (to) n.connect(to); return n; };
const filt = (c, type, frequency, Q, to, gain = 0) => node(c, 'BiquadFilter', { type, frequency, Q, gain }, to);
const hush = (c, len) => { const b = c.createBuffer(1, len * c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; s.start(); return s; };
// Many players on one note: each a little out of tune, with their own place in the room and their own vibrato
function players(c, f, n, { cents = 9, vib = 7, wide = .8, type = 'sawtooth', slow = 1 }, to) {
   for (let i = 0; i < n; i++) {
      const o = node(c, 'Oscillator', { type, frequency: f, detune: n > 1 ? (i / (n - 1) - .5) * 2 * cents + rnd(-2, 2) : 0 }), l = node(c, 'Oscillator', { frequency: rnd(4.4, 6) * slow }), a = node(c, 'Gain', { gain: vib * rnd(.6, 1.2) }, o.detune), g = node(c, 'Gain', { gain: 1 / n }), p = node(c, 'StereoPanner', { pan: n > 1 ? (i / (n - 1) - .5) * 2 * wide * (i % 2 ? 1 : -1) : 0 }, to);
      const w = node(c, 'Oscillator', { frequency: rnd(.2, .7) }), wg = node(c, 'Gain', { gain: .3 / n }, g.gain); w.connect(wg); l.connect(a); o.connect(g).connect(p); o.start(rnd(0, 1 / f)); l.start(rnd(0, .15)); w.start(rnd(0, .5));
   }
}
const body = (c, to, peaks) => peaks.reduceRight((n, [f, q, g]) => filt(c, 'peaking', f, q, n, g), to);
const drive = (c, k, to) => { const w = c.createWaveShaper(), v = new Float32Array(513); for (let i = 0; i < 513; i++) v[i] = Math.tanh((i / 256 - 1) * k) / Math.tanh(k); w.curve = v; w.oversample = '2x'; w.connect(to); return w; };
const LONG = { // held notes. They are looped, so they can last as long as the score asks
   strings: (c, f, o) => { const b = body(c, filt(c, 'lowpass', Math.min(5200, 900 + f * 5), .4, o), [[280, 1, 3], [1100, 1.2, -3], [2700, 1.4, 4]]); players(c, f, 9, { cents: 13, wide: .95 }, b); hush(c, LEN).connect(filt(c, 'bandpass', 3200, .8, node(c, 'Gain', { gain: .012 }, o))); },
   solo: (c, f, o) => { const b = body(c, filt(c, 'lowpass', 4200, .5, o), [[300, 2, 5], [520, 3, 4], [1300, 2, -4], [2800, 2, 6]]); players(c, f, 3, { cents: 4, vib: 15, wide: .3 }, b); hush(c, LEN).connect(filt(c, 'bandpass', f * 5, 2, node(c, 'Gain', { gain: .02 }, o))); },
   choir: (c, f, o) => { const mix = node(c, 'Gain', { gain: 1 }), src = node(c, 'Gain', { gain: 1 }); [[520, 5, 1], [980, 7, .6], [2500, 9, .22], [3300, 9, .14]].forEach(([q, w, g]) => src.connect(filt(c, 'bandpass', q, w, node(c, 'Gain', { gain: g * w * .5 }, mix)))); src.connect(filt(c, 'lowpass', f * 1.6, .5, node(c, 'Gain', { gain: .5 }, mix))); mix.connect(o); players(c, f, 10, { cents: 16, vib: 16, wide: 1 }, src); hush(c, LEN).connect(filt(c, 'bandpass', 2400, 1, node(c, 'Gain', { gain: .02 }, o))); },
   brass: (c, f, o) => { const l = filt(c, 'lowpass', f * 1.6, .8, o); l.frequency.setValueAtTime(f * 1.4, 0); l.frequency.linearRampToValueAtTime(Math.min(3800, f * 7), .28); l.frequency.linearRampToValueAtTime(Math.min(3000, f * 5), .8); players(c, f, 6, { cents: 8, vib: 4, wide: .6 }, drive(c, 1.8, body(c, l, [[420, 1.2, 4], [1200, 1.5, 3]]))); },
   flute: (c, f, o) => { players(c, f, 2, { cents: 2, vib: 13, wide: .15, type: 'sine' }, o); players(c, f * 2, 1, { vib: 13, type: 'sine' }, node(c, 'Gain', { gain: .22 }, o)); players(c, f * 3, 1, { vib: 13, type: 'sine' }, node(c, 'Gain', { gain: .07 }, o)); const h = hush(c, LEN); h.connect(filt(c, 'bandpass', f, 14, node(c, 'Gain', { gain: .9 }, o))); h.connect(filt(c, 'bandpass', f * 2.02, 5, node(c, 'Gain', { gain: .16 }, o))); },
   organ: (c, f, o) => { [[.5, .5], [1, 1], [1.5, .22], [2, .7], [3, .35], [4, .4], [6, .14], [8, .16]].forEach(([k, g]) => players(c, f * k, 3, { cents: 3.5, vib: 1.5, wide: .9, type: 'triangle' }, node(c, 'Gain', { gain: g }, o))); hush(c, LEN).connect(filt(c, 'bandpass', f * 4, 3, node(c, 'Gain', { gain: .05 }, o))); },
};
const LEN = 4.6, FADE = .9;
// A plucked string: a burst of noise running round a loop that softens it a little on every pass. Two strings a hair apart, one each side.
function string(c, f, { bright, ring, hard }) {
   const n = Math.floor(c.sampleRate * 2.6), b = c.createBuffer(2, n, c.sampleRate);
   for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch), per = c.sampleRate / (f * (ch ? 1.0012 : .9988)) - .5, N = Math.floor(per), frac = per - N, buf = new Float32Array(N + 2), loss = Math.exp(-6.9 / (ring * f)), M = N + 2; let lp = 0, sum = 0;
      for (let i = 0; i < M; i++) { lp += ((Math.random() * 2 - 1) - lp) * hard; buf[i] = lp; sum += lp; } for (let i = 0; i < M; i++) buf[i] -= sum / M; // no thump of its own
      let last = 0; for (let i = 0; i < n; i++) { const a = buf[((i - N) % M + M) % M], z = buf[((i - N - 1) % M + M) % M], y = a + (z - a) * frac, out = (y * (.5 + bright / 2) + last * (.5 - bright / 2)) * loss; last = y; d[i] = i < N ? buf[i % M] : out; buf[i % M] = d[i]; }
   }
   return b;
}
const PLUCK = { lute: { bright: .35, ring: 1.7, hard: .55 }, harp: { bright: .1, ring: 3, hard: .28 } };
const modes = (c, o, list) => list.forEach(([f, dur, g, pan = 0]) => { const s = node(c, 'Oscillator', { frequency: f }), a = node(c, 'Gain', { gain: 0 }, node(c, 'StereoPanner', { pan }, o)); a.gain.setValueAtTime(0, 0); a.gain.linearRampToValueAtTime(g, .003); a.gain.setTargetAtTime(0, .003, dur / 5); s.connect(a); s.start(rnd(0, .001)); });
const burst = (c, o, dur, type, f, q, g) => { const a = node(c, 'Gain', { gain: g }, o); a.gain.setValueAtTime(g, 0); a.gain.setTargetAtTime(0, 0, dur / 4); hush(c, dur * 2).connect(filt(c, type, f, q, a)); };
const skin = (c, o, f, drop, dur, g) => [[1, 1], [1.59, .45], [2.14, .3], [2.65, .16]].forEach(([k, v], i) => { const s = node(c, 'Oscillator', { frequency: f * k }), a = node(c, 'Gain', { gain: 0 }, o); s.frequency.setValueAtTime(f * k * drop, 0); s.frequency.setTargetAtTime(f * k, 0, .035); a.gain.setValueAtTime(g * v, 0); a.gain.setTargetAtTime(0, .005, dur / (4 + i * 3)); s.connect(a); s.start(); });
const HIT = { // [seconds, recipe]
   bell: [5, (c, o, f) => modes(c, o, [[.5, 5, .5], [1, 4.2, .8], [1.19, 3, .5], [1.5, 2.4, .3], [2, 2.6, .55], [2.51, 1.5, .22], [2.66, 1.4, .2], [3.01, 1.2, .2], [4.17, .8, .14], [5.43, .5, .1]].flatMap(([k, d, g], i) => [[f * k * .9992, d, g, -.5 + (i % 3) * .2], [f * k * 1.0009, d, g, .5 - (i % 3) * .2]]))],
   pulse: [.7, (c, o, f) => { const l = filt(c, 'lowpass', 200, 5, drive(c, 1.5, o)); l.frequency.setValueAtTime(Math.min(2600, f * 14), 0); l.frequency.setTargetAtTime(f * 2, 0, .07); const a = node(c, 'Gain', { gain: 1 }, l); a.gain.setValueAtTime(1, .05); a.gain.setTargetAtTime(0, .05, .13); players(c, f, 5, { cents: 11, vib: 0, wide: .9 }, a); players(c, f / 2, 1, { vib: 0, type: 'sine' }, a); }],
   K: [1.9, (c, o) => { const d = drive(c, 2.2, o); skin(c, d, 47, 2.3, 1.5, .95); burst(c, d, .05, 'lowpass', 1500, .5, .6); burst(c, d, .5, 'lowpass', 180, .7, .7); }],
   T: [1.3, (c, o) => { const d = drive(c, 1.8, o); skin(c, d, 82, 1.7, .9, .85); burst(c, d, .05, 'bandpass', 1100, .7, .7); burst(c, d, .3, 'lowpass', 330, .7, .5); }],
   S: [1.2, (c, o) => { const d = drive(c, 1.6, o); skin(c, d, 168, 1.3, .3, .5); burst(c, d, .28, 'bandpass', 1900, .5, .9); burst(c, d, .55, 'bandpass', 900, .6, .4); burst(c, d, .1, 'highpass', 4200, .5, .3); }],
   A: [1.6, (c, o) => { modes(c, o, [1, 1.48, 2.11, 2.57, 3.4, 4.16, 5.44, 6.8, 8.2].map((k, i) => [330 * k * rnd(.98, 1.02), 1.5 / (1 + i * .45), .5 / (1 + i * .3), rnd(-.7, .7)])); burst(c, o, .04, 'highpass', 3000, .5, .8); skin(c, o, 95, 1.6, .4, .5); }],
   H: [.16, (c, o) => { const a = node(c, 'Gain', { gain: 0 }, o); a.gain.linearRampToValueAtTime(1, .018); a.gain.linearRampToValueAtTime(0, .13); hush(c, .16).connect(filt(c, 'bandpass', 5200, .7, a)); }],
   B: [4, (c, o) => { const d = drive(c, 3, filt(c, 'lowpass', 900, .5, o)); skin(c, d, 33, 2.4, 3.6, 1); burst(c, d, 1.6, 'lowpass', 140, .8, .9); }], // the boom under a new round
};
async function record(kind, m) {
   if (PLUCK[kind]) return level(string(new OfflineAudioContext(2, 1, RATE), hz(m), PLUCK[kind]), .5);
   const held = LONG[kind], len = held ? LEN : HIT[kind][0], c = new OfflineAudioContext(2, Math.ceil(len * RATE), RATE), o = node(c, 'Gain', { gain: .5 }, c.destination);
   held ? held(c, hz(m), o) : HIT[kind][1](c, o, hz(m)); const b = await c.startRendering();
   if (held) for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch), n = Math.floor(FADE * RATE); for (let i = 0; i < n; i++) { const k = i / n * Math.PI / 2, e = d.length - n + i; d[e] = d[e] * Math.cos(k) + d[i] * Math.sin(k); } } // the end melts into the start, so the loop has no seam
   return level(b, held ? .13 : .8, held);
}
function level(b, want, rms) { let s = 0, n = 0; for (let ch = 0; ch < 2; ch++) for (const v of b.getChannelData(ch)) if (rms) { s += v * v; n++; } else s = Math.max(s, Math.abs(v)); const k = want / ((rms ? Math.sqrt(s / n) : s) || 1); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] *= k; } return b; }

// ---------- playing ----------
// Who plays each part: [sample, semitones up, loudness, attack, release, brightness, shortest and longest note]
const PART = { flute: ['flute', 12, .62, .07, .25, 6000], viol: ['solo', 12, .55, .09, .3, 5000], viola: ['strings', 0, .95, .012, .09, 2600, .06, .17], horn: ['brass', 0, .85, .05, .3, 3600], bell: ['bell', 12, .3, 0, 3, 7000, 3, 9], lute: ['lute', 0, .62, 0, .5, 6000, 1.4, 3], harp: ['harp', 12, .6, 0, .8, 6000, 2, 3], pluck: ['pulse', 0, .42, 0, .2, 5000, .5, 1], organ: ['organ', 0, .6, .03, .25, 5000], choir: ['choir', 0, .9, .14, .45, 5000] };
const PADS = { strings: ['strings', [0, 4, 9]], horns: ['brass', [0, 4, 7]], choir: ['choir', [0, 7, 9, 11]], drone: ['strings', [0, 4, 7]], organ: ['organ', [0, 7, 9, 11]] };
const step = ch => ch === '.' || ch === '-' || !ch ? -1 : parseInt(ch, 36), held = (s, i) => { let n = 1; while (s[i + n] === '.') n++; return n; };
const pitch = (o, chord, d, up) => { d += chord > 3 ? chord - 7 : chord; return o.root + up + SCALE[o.scale][(d % 7 + 7) % 7] + 12 * Math.floor(d / 7); };
const leadUp = (o, part) => part > 5 && o.root < 40 ? 24 : 12, arpUp = o => o.by === 'viola' || o.by === 'pluck' ? 0 : 12;

export function createBand(ac, out) {
   const dry = node(ac, 'Gain', { gain: .8 }, out), room = ac.createConvolver(), n = Math.floor(ac.sampleRate * 4.2), ir = ac.createBuffer(2, n, ac.sampleRate);
   for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch), pre = ac.sampleRate * .022; let lp = 0; for (let i = 0; i < n; i++) { const t = i / ac.sampleRate; if (i < pre) continue; lp += (Math.random() * 2 - 1 - lp) * Math.max(.06, .75 * Math.exp(-t * 1.3)); d[i] = lp * Math.exp(-t * 1.75) * Math.min(1, (i - pre) / 900); } } // a stone hall: the highs die first
   room.buffer = ir; const send = node(ac, 'Gain', { gain: .5 }, room); room.connect(node(ac, 'Gain', { gain: .62 }, out));
   const bank = new Map(); let floor = -1, ready = false, next = 0, beat = 0;
   async function load(f) {
      const o = SCORES[f], need = new Set(['K', 'S', 'T', 'A', 'H', 'B'].map(k => k + ':60')), want = (k, m) => need.add(k + ':' + Math.round(m / GRID) * GRID);
      for (const c of o.chords) {
         for (const ch of o.tune) if (step(ch) >= 0) for (const p of [0, 6]) want(PART[o.lead][0], pitch(o, c, step(ch), leadUp(o, p)) + PART[o.lead][1]);
         for (const ch of o.arp) if (step(ch) >= 0) want(PART[o.by][0], pitch(o, c, step(ch), arpUp(o)) + PART[o.by][1]);
         for (const d of PADS[o.pad][1]) want(PADS[o.pad][0], pitch(o, c, d, 12));
      }
      for (const k of bank.keys()) if (!need.has(k)) bank.delete(k); // only this floor's sounds stay in memory
      await Promise.all([...need].filter(k => !bank.has(k)).map(async k => { const [kind, m] = k.split(':'), b = await record(kind, +m); if (floor === f) bank.set(k, b); }));
      if (floor === f) { ready = true; beat = 0; next = ac.currentTime + .15; }
   }
   function sound(kind, m, t, d, vol, { att = 0, rel = .2, cut = 0, open = 0, wet = .5, pan = 0 } = {}) {
      const at = DRUMS.includes(kind) ? 60 : Math.round(m / GRID) * GRID, b = bank.get(kind + ':' + at); if (!b) return;
      const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = 2 ** ((m - at + rnd(-.03, .03)) / 12); if (LONG[kind]) { s.loop = true; s.loopStart = FADE; s.loopEnd = b.duration; }
      g.gain.setValueAtTime(att ? 0 : vol, t); if (att) g.gain.linearRampToValueAtTime(vol, t + att); g.gain.setValueAtTime(vol, Math.max(t + att, t + d)); g.gain.setTargetAtTime(0, Math.max(t + att, t + d), rel / 3);
      let e = s; if (cut) { const l = filt(ac, 'lowpass', cut, .5); if (open) { l.frequency.setValueAtTime(cut, t); l.frequency.linearRampToValueAtTime(open, t + d * .6); l.frequency.linearRampToValueAtTime(cut, t + d + rel); } e.connect(l); e = l; }
      e.connect(g); let z = g; if (pan) { z = node(ac, 'StereoPanner', { pan }); g.connect(z); } z.connect(dry); const w = node(ac, 'Gain', { gain: wet }, send); z.connect(w); s.start(t); s.stop(t + Math.max(att, d) + rel * 2.2);
   }
   function low(t, m, d, vol) { const o = node(ac, 'Oscillator', { type: 'sine', frequency: hz(m) }), g = node(ac, 'Gain', { gain: 0 }, dry); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .06); g.gain.setTargetAtTime(0, t + d * .92, .08); o.connect(g); o.start(t); o.stop(t + d + .5); } // felt more than heard
   return {
      get ready() { return ready; },
      play(f, heat, boss) {
         if (f !== floor) { floor = f; ready = false; load(f).catch(e => console.error('music', e)); }
         if (!ready) return; if (next < ac.currentTime) next = ac.currentTime + .05;
         while (next < ac.currentTime + .25) {
            const o = SCORES[floor], t = next, h = boss ? 1 : heat, s = 30 / (o.bpm * (boss ? 1 : 1 + heat * .12)), b = beat % o.bar, bar = Math.floor(beat / o.bar), chord = o.chords[bar % o.chords.length], len = s * o.bar;
            const part = (who, d, up, i, line, vol) => { const [kind, shift, v, att, rel, cut, lo = 0, hi = 99] = PART[who], hold = s * held(line, i); sound(kind, pitch(o, chord, d, up) + shift, t + rnd(0, .012), Math.max(lo, Math.min(hi, hold)), vol * v * rnd(.88, 1.06), { att: Math.min(att, hold * .4), rel, cut: cut * (.55 + h * .45) }); };
            if (b === 0) {
               const [kind, notes] = PADS[o.pad]; notes.forEach((d, i) => sound(kind, pitch(o, chord, d, 12), t, len, [.34, .26, .2, .18][i], { att: Math.min(1.1, len * .3), rel: 1.3, cut: 650 + h * 700, open: 1500 + h * 2600, wet: .75, pan: [0, -.35, .35, .1][i] }));
               let r = pitch(o, chord, 0, 0); while (r > 40) r -= 12; while (r < 28) r += 12; low(t, r, len, .2 + h * .1);
               if (h > .45 && bar % 4 === 0) sound('B', 60, t, 3, .5 * h, { rel: 1, wet: .6 });
            }
            // The tune plays for two rounds, rests for one, then returns an octave up
            const round = Math.floor(beat / o.tune.length) % 8, i = beat % o.tune.length, d = step(o.tune[i]);
            if (d >= 0 && (boss || round < 4 || round > 5)) part(o.lead, d, leadUp(o, round), i, o.tune, .62);
            const a = step(o.arp[b]); if (a >= 0 && (h > .2 || round > 1)) part(o.by, a, arpUp(o), b, o.arp, (.3 + h * .22) * (b % 4 ? .8 : 1.1));
            const hit = o.drum[b]; if (hit !== '.' && (h > .35 || h > .1 && b === 0)) sound(hit, 60, t, 2, { K: .8, T: .5, S: .5, A: .22 }[hit] * Math.min(1, h + .3) * rnd(.85, 1), { rel: .4, wet: .45, pan: hit === 'T' ? rnd(-.4, .4) : 0 });
            if (h > .3) sound('H', 60, t, .15, (b % 2 ? .05 : .1) * (.5 + h * .5) * rnd(.7, 1), { wet: .2, pan: .25 });
            beat++; next += s;
         }
      },
   };
}
const DRUMS = 'KSTAHB';
