(function () {
    'use strict';

    const MP = window.MP;
    const A = MP.audio = { ctx: null, muted: false, song: null };
    let ctx = null, master, musicBus, sfxBus, echoIn, echoDelay, noiseBuf, pulseWave;
    let cur = null, stepIdx = 0, nextT = 0, timer = null, pending = null, eng = null;

    try { A.muted = localStorage.getItem('mp2.muted') === '1'; } catch (e) { /* storage unavailable */ }

    A.init = function () {
        if (ctx) {
            if (ctx.state === 'suspended') ctx.resume();
            return;
        }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = A.ctx = new AC();
        master = ctx.createGain();
        master.gain.value = A.muted ? 0 : 0.85;
        const comp = ctx.createDynamicsCompressor();
        master.connect(comp);
        comp.connect(ctx.destination);
        musicBus = ctx.createGain();
        musicBus.gain.value = 0.5;
        musicBus.connect(master);
        sfxBus = ctx.createGain();
        sfxBus.gain.value = 0.75;
        sfxBus.connect(master);

        echoIn = ctx.createGain();
        echoDelay = ctx.createDelay(1);
        echoDelay.delayTime.value = 0.3;
        const fb = ctx.createGain(), wet = ctx.createGain();
        fb.gain.value = 0.32;
        wet.gain.value = 0.3;
        echoIn.connect(echoDelay);
        echoDelay.connect(fb);
        fb.connect(echoDelay);
        echoDelay.connect(wet);
        wet.connect(musicBus);

        noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const nd = noiseBuf.getChannelData(0);
        for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

        const n = 32, real = new Float32Array(n), imag = new Float32Array(n);
        for (let k = 1; k < n; k++) real[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * 0.25);
        pulseWave = ctx.createPeriodicWave(real, imag);

        if (pending) { const p = pending; pending = null; A.playMusic(p); }
    };

    A.setMuted = function (m) {
        A.muted = m;
        try { localStorage.setItem('mp2.muted', m ? '1' : '0'); } catch (e) { /* storage unavailable */ }
        if (master) master.gain.setTargetAtTime(m ? 0 : 0.85, ctx.currentTime, 0.02);
    };

    A.suspend = function (on) {
        if (!ctx) return;
        if (on) ctx.suspend(); else ctx.resume();
    };

    function tone(o) {
        const t = o.t || ctx.currentTime, d = o.d, v = o.v || 0.2;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        if (o.type === 'pulse') osc.setPeriodicWave(pulseWave); else osc.type = o.type || 'square';
        osc.frequency.setValueAtTime(o.f, t);
        if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + d);
        if (o.vib) {
            const lfo = ctx.createOscillator(), lg = ctx.createGain();
            lfo.frequency.value = 5.5;
            lg.gain.setValueAtTime(0, t);
            lg.gain.linearRampToValueAtTime(o.f * 0.012, t + d * 0.6);
            lfo.connect(lg);
            lg.connect(osc.frequency);
            lfo.start(t);
            lfo.stop(t + d + 0.05);
        }
        const a = Math.min(o.a || 0.004, d * 0.3);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v, t + a);
        if (o.decay) {
            g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        } else {
            const rel = Math.min(0.03, d * 0.3);
            g.gain.setValueAtTime(v, t + d - rel);
            g.gain.linearRampToValueAtTime(0, t + d);
        }
        osc.connect(g);
        g.connect(o.bus || sfxBus);
        if (o.echo) g.connect(echoIn);
        osc.start(t);
        osc.stop(t + d + 0.05);
    }

    function noise(o) {
        const t = o.t || ctx.currentTime, d = o.d;
        const src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
        src.buffer = noiseBuf;
        src.loop = true;
        flt.type = o.type || 'lowpass';
        flt.frequency.setValueAtTime(o.f || 1000, t);
        if (o.f2) flt.frequency.exponentialRampToValueAtTime(o.f2, t + d);
        if (o.q) flt.Q.value = o.q;
        g.gain.setValueAtTime(o.v || 0.2, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(flt);
        flt.connect(g);
        g.connect(o.bus || sfxBus);
        src.start(t, Math.random() * 0.5);
        src.stop(t + d + 0.05);
    }

    const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
    function midi(name) {
        const m = /^([a-g])([#b]?)(\d)$/.exec(name);
        if (!m) { console.warn('bad note ' + name); return 60; }
        return PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (parseInt(m[3], 10) + 1) * 12;
    }
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);

    function parseLine(str) {
        const ev = [];
        let step = 0;
        for (const tok of str.trim().split(/\s+/)) {
            if (tok === '|') continue;
            const p = tok.split('/'), len = p[1] ? parseInt(p[1], 10) : 2;
            if (p[0] !== 'r') ev.push({ step: step, m: midi(p[0]), len: len });
            step += len;
        }
        return { ev: ev, len: step };
    }

    function chord(name) {
        const m = /^([A-G])([#b]?)(m?)$/.exec(name);
        const root = 36 + PC[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
        return { root: root, third: m[3] ? 3 : 4 };
    }

    const SONGS = {
        title: {
            bpm: 96, chords: ['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'E'], form: ['A'],
            bass: '1-------5---8---', arp: '0123432101234321',
            lead: 'e5/6 a5/2 g5/4 e5/4 | f5/6 a5/2 c6/8 | e5/6 g5/2 c6/4 b5/4 | d5/6 g5/2 b5/8 | ' +
                'c6/4 b5/2 a5/2 e5/8 | a5/4 g5/2 f5/2 c5/8 | g5/4 e5/4 c5/4 e5/4 | e5/4 g#5/4 b5/8',
            k: 'x.......x.......', s: '................', h: '..x...x...x...x.'
        },
        luna: {
            bpm: 132, chords: ['Em', 'Em', 'G', 'D', 'Em', 'Em', 'C', 'D'], form: ['A', 'A', 'B'],
            bass: '1.1.8.1.1.1.8.5.', arp: '0232023202320232', arpB: '3.4.5.4.3.4.5.4.',
            lead: 'e5/2 r/2 e5/2 g5/2 a5/4 g5/2 e5/2 | b5/6 a5/2 g5/4 e5/4 | d5/2 r/2 d5/2 g5/2 b5/4 a5/2 g5/2 | a5/6 f#5/2 d5/8 | ' +
                'e5/2 r/2 e5/2 g5/2 a5/4 b5/2 d6/2 | e6/6 d6/2 b5/4 g5/4 | c6/4 b5/2 g5/2 e5/4 g5/4 | a5/4 f#5/4 d5/2 f#5/2 a5/2 d6/2',
            k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.'
        },
        dunes: {
            bpm: 124, chords: ['Am', 'G', 'F', 'E', 'Am', 'G', 'F', 'E'], form: ['A', 'A', 'B'],
            bass: '1..1..1.1..1..5.', arp: '0.1.2.3.2.1.0.1.', arpB: '3.2.4.2.3.2.5.2.',
            lead: 'a4/2 c5/2 e5/2 a5/2 g5/2 e5/2 c5/2 e5/2 | g4/2 b4/2 d5/2 g5/2 f5/2 d5/2 b4/2 d5/2 | f4/2 a4/2 c5/2 f5/2 e5/2 c5/2 a4/2 c5/2 | e5/4 g#5/4 b5/4 g#5/2 e5/2 | ' +
                'a5/6 e5/2 c6/4 b5/2 a5/2 | g5/6 d5/2 b5/4 a5/2 g5/2 | f5/6 c5/2 a5/4 g5/2 f5/2 | e5/2 f5/2 g#5/2 b5/2 e6/8',
            k: 'x..x..x.x..x..x.', s: '....x.......x..x', h: 'x.x.x.x.x.x.x.x.'
        },
        cryo: {
            bpm: 116, chords: ['Bm', 'G', 'D', 'A', 'Bm', 'G', 'D', 'A'], form: ['A', 'A', 'B'],
            bass: '1-----1-5---8---', arp: '0123012301230123', arpB: '3454345434543454',
            lead: 'f#5/8 d5/4 b4/4 | g5/8 d5/4 b4/4 | a5/8 f#5/4 d5/4 | e5/6 c#5/2 a4/4 c#5/2 e5/2 | ' +
                'f#5/4 b5/4 a5/4 f#5/4 | g5/4 b5/4 a5/4 g5/4 | f#5/4 a5/4 d6/6 a5/2 | c#6/4 a5/4 e5/4 c#5/4',
            k: 'x.......x.x.....', s: '........x.......', h: 'x...x...x...x.x.'
        },
        neon: {
            bpm: 112, chords: ['Cm', 'Ab', 'Eb', 'Bb', 'Cm', 'Ab', 'Eb', 'Bb'], form: ['A', 'A', 'B'],
            bass: '1111111811111181', arp: '0.2.1.2.0.2.1.2.', arpB: '3254325432543254',
            lead: 'g5/4 r/2 g5/2 eb5/4 c5/4 | ab5/4 r/2 ab5/2 eb5/4 c5/4 | bb5/4 r/2 bb5/2 g5/4 eb5/4 | f5/4 d5/4 f5/2 g5/2 bb5/4 | ' +
                'c6/6 bb5/2 g5/4 eb5/4 | c6/6 ab5/2 eb5/4 c5/4 | bb5/6 g5/2 eb5/4 g5/4 | f5/2 g5/2 bb5/2 d6/2 f6/8',
            k: 'x...x...x...x...', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx'
        },
        magma: {
            bpm: 150, chords: ['Dm', 'Dm', 'Bb', 'C', 'Dm', 'Dm', 'Bb', 'A'], form: ['A', 'A', 'B'],
            bass: '1.111.111.111.11', arp: '0.3.2.3.0.3.2.3.', arpB: '3.5.4.5.3.5.4.5.',
            lead: 'd5/2 d5/2 f5/2 d5/2 a5/4 g5/2 f5/2 | d5/2 d5/2 f5/2 d5/2 c6/4 a5/4 | bb5/4 a5/2 f5/2 d5/4 f5/4 | c5/2 e5/2 g5/2 c6/2 e6/4 c6/4 | ' +
                'd6/2 d6/2 c6/2 a5/2 f5/4 a5/4 | d6/2 d6/2 c6/2 a5/2 g5/4 f5/4 | bb5/6 d6/2 f6/4 d6/4 | e6/4 c#6/4 a5/4 c#6/2 e6/2',
            k: 'x.x...x.x.x...x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.'
        },
        hive: {
            bpm: 138, chords: ['Em', 'F', 'Em', 'F', 'G', 'F', 'Em', 'B'], form: ['A', 'A', 'B'],
            bass: '1..1.1..1..1.15.', arp: '0.1.3.1.0.1.3.1.', arpB: '3.4.5.4.3.4.5.4.',
            lead: 'e5/4 b5/4 g5/4 e5/2 g5/2 | f5/4 c6/4 a5/4 f5/2 a5/2 | e5/4 b5/4 e6/4 d6/2 b5/2 | c6/4 a5/4 f5/4 a5/2 c6/2 | ' +
                'd6/6 b5/2 g5/4 b5/4 | c6/6 a5/2 f5/4 a5/4 | b5/4 g5/4 e5/4 g5/4 | f#5/4 b5/4 d#6/4 f#6/4',
            k: 'x..x..x.x..x..x.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx'
        }
    };
    SONGS.boss = Object.assign({}, SONGS.hive, { bpm: 158, bass: '1.111.111.111.11', form: ['A'] });

    function compile(name) {
        const s = SONGS[name], len = s.chords.length * 16, steps = [];
        for (let i = 0; i < len; i++) steps.push([]);
        s.chords.forEach(function (cn, b) {
            const c = chord(cn), base = b * 16;
            const bassDeg = { '1': 0, '3': c.third, '5': 7, '7': 10, '8': 12 };
            const tones = [0, c.third, 7, 12, 12 + c.third, 19];
            for (let i = 0; i < 16; i++) {
                const k = s.bass[i];
                if (bassDeg[k] !== undefined) {
                    let n = 1;
                    while (i + n < 16 && s.bass[i + n] === '-') n++;
                    steps[base + i].push({ ch: 'bass', m: c.root + bassDeg[k], len: n });
                }
                if (s.arp[i] !== '.') steps[base + i].push({ ch: 'arp', sec: s.arpB ? 'A' : null, m: c.root + 24 + tones[+s.arp[i]] });
                if (s.arpB && s.arpB[i] !== '.') steps[base + i].push({ ch: 'arp', sec: 'B', m: c.root + 24 + tones[+s.arpB[i]] });
                if (s.k[i] === 'x') steps[base + i].push({ ch: 'kick', bar: b });
                if (s.s[i] === 'x') steps[base + i].push({ ch: 'snare' });
                if (s.h[i] === 'x') steps[base + i].push({ ch: 'hat' });
            }
            if (b === s.chords.length - 1) {
                steps[base + 12].push({ ch: 'snare' });
                steps[base + 14].push({ ch: 'snare' });
                steps[base + 15].push({ ch: 'snare' });
            }
        });
        const lead = parseLine(s.lead);
        if (lead.len !== len) console.warn('song ' + name + ' lead is ' + lead.len + ' steps, expected ' + len);
        for (const e of lead.ev) if (e.step < len) steps[e.step].push({ ch: 'lead', sec: 'A', m: e.m, len: e.len });
        return { name: name, steps: steps, len: len, stepDur: 60 / s.bpm / 4, form: s.form, pass: 0 };
    }

    function playStep(song, i, t) {
        const sec = song.form[song.pass % song.form.length], sd = song.stepDur;
        for (const e of song.steps[i]) {
            if (e.sec && e.sec !== sec) continue;
            switch (e.ch) {
                case 'bass':
                    tone({ type: 'triangle', f: hz(e.m), t: t, d: e.len * sd * 0.92, v: 0.34, bus: musicBus });
                    tone({ type: 'square', f: hz(e.m), t: t, d: Math.min(e.len * sd * 0.8, 0.16), v: 0.035, decay: true, bus: musicBus });
                    break;
                case 'arp':
                    tone({ type: 'square', f: hz(e.m), t: t, d: sd * 0.9, v: 0.04, decay: true, bus: musicBus, echo: true });
                    break;
                case 'lead':
                    tone({ type: 'pulse', f: hz(e.m), t: t, d: e.len * sd * 0.94, v: 0.085, vib: e.len >= 6, bus: musicBus, echo: true });
                    break;
                case 'kick':
                    if (sec === 'B' && e.bar < 4) break;
                    tone({ type: 'sine', f: 150, f2: 42, t: t, d: 0.13, v: 0.5, decay: true, bus: musicBus });
                    break;
                case 'snare':
                    noise({ type: 'bandpass', f: 1800, q: 0.8, t: t, d: 0.11, v: 0.22, bus: musicBus });
                    tone({ type: 'triangle', f: 220, f2: 140, t: t, d: 0.06, v: 0.1, decay: true, bus: musicBus });
                    break;
                case 'hat':
                    noise({ type: 'highpass', f: 7500, t: t, d: 0.035, v: 0.07, bus: musicBus });
                    break;
            }
        }
    }

    function tick() {
        if (!cur || !ctx || ctx.state !== 'running') return;
        if (nextT < ctx.currentTime - 0.2) nextT = ctx.currentTime + 0.05;
        while (cur && nextT < ctx.currentTime + 0.14) {
            playStep(cur, stepIdx, nextT);
            nextT += cur.stepDur;
            if (++stepIdx >= cur.len) { stepIdx = 0; cur.pass++; }
        }
    }

    A.playMusic = function (name) {
        A.song = name;
        if (!ctx) { pending = name; return; }
        if (cur && cur.name === name) return;
        cur = compile(name);
        stepIdx = 0;
        nextT = ctx.currentTime + 0.08;
        echoDelay.delayTime.setValueAtTime(cur.stepDur * 3, ctx.currentTime);
        if (!timer) timer = setInterval(tick, 25);
    };

    A.stopMusic = function () {
        cur = null;
        pending = null;
        A.song = null;
    };

    const JINGLES = {
        start: { bpm: 180, n: 'e5/1 g5/1 b5/1 e6/3' },
        checkpoint: { bpm: 170, n: 'c6/1 e6/1 g6/2' },
        clear: { bpm: 150, n: 'c5/2 e5/2 g5/2 c6/2 r/1 g5/1 c6/2 e6/6' },
        over: { bpm: 96, n: 'e5/3 d5/3 c5/3 b4/3 a4/8' },
        life: { bpm: 200, n: 'c6/1 e6/1 g6/1 c7/3' },
        win: { bpm: 140, n: 'c5/2 c5/1 c5/1 e5/2 g5/2 c6/4 a5/2 c6/2 d6/2 e6/2 g6/8' }
    };
    A.jingle = function (name) {
        if (!ctx) return;
        const j = JINGLES[name], sd = 60 / j.bpm / 4, t0 = ctx.currentTime + 0.03;
        for (const e of parseLine(j.n).ev) {
            tone({ type: 'pulse', f: hz(e.m), t: t0 + e.step * sd, d: e.len * sd * 0.95, v: 0.12, bus: musicBus, echo: true });
            tone({ type: 'triangle', f: hz(e.m - 12), t: t0 + e.step * sd, d: e.len * sd * 0.95, v: 0.14, bus: musicBus });
        }
    };

    const SFX = {
        shoot: function () {
            tone({ type: 'pulse', f: 980, f2: 420, d: 0.09, v: 0.1, decay: true });
            noise({ type: 'highpass', f: 4000, d: 0.04, v: 0.05 });
        },
        jump: function () { tone({ type: 'square', f: 190, f2: 520, d: 0.16, v: 0.09, decay: true }); },
        land: function () { noise({ f: 300, f2: 80, d: 0.08, v: 0.25 }); },
        hit: function () {
            tone({ type: 'square', f: 260, f2: 110, d: 0.07, v: 0.1, decay: true });
            noise({ type: 'bandpass', f: 1400, d: 0.06, v: 0.15 });
        },
        boom: function () {
            noise({ f: 1500, f2: 90, d: 0.32, v: 0.5 });
            tone({ type: 'sine', f: 130, f2: 38, d: 0.28, v: 0.4, decay: true });
        },
        bigboom: function () {
            noise({ f: 2200, f2: 60, d: 0.8, v: 0.65 });
            tone({ type: 'sine', f: 110, f2: 28, d: 0.6, v: 0.5, decay: true });
            tone({ type: 'sawtooth', f: 240, f2: 40, d: 0.5, v: 0.12, decay: true });
        },
        crash: function () {
            noise({ f: 2600, f2: 70, d: 0.9, v: 0.7 });
            tone({ type: 'sawtooth', f: 320, f2: 36, d: 0.7, v: 0.2, decay: true });
            tone({ type: 'sine', f: 100, f2: 30, d: 0.5, v: 0.5, decay: true });
        },
        eshoot: function () { tone({ type: 'sawtooth', f: 520, f2: 180, d: 0.14, v: 0.08, decay: true }); },
        drop: function () { tone({ type: 'sine', f: 1300, f2: 500, d: 0.45, v: 0.05 }); },
        warn: function () {
            tone({ type: 'square', f: 740, d: 0.08, v: 0.08 });
            tone({ type: 'square', f: 740, t: ctx.currentTime + 0.14, d: 0.08, v: 0.08 });
        },
        dive: function () { tone({ type: 'sawtooth', f: 900, f2: 300, d: 0.35, v: 0.06 }); },
        bonus: function () { tone({ type: 'pulse', f: 1320, d: 0.05, v: 0.07 }); },
        beam: function () {
            tone({ type: 'sawtooth', f: 90, f2: 60, d: 0.7, v: 0.25 });
            noise({ type: 'bandpass', f: 900, f2: 2400, d: 0.7, v: 0.25 });
        },
        charge: function () { tone({ type: 'sawtooth', f: 120, f2: 900, d: 1.0, v: 0.07 }); },
        bosshit: function () {
            tone({ type: 'square', f: 150, f2: 90, d: 0.08, v: 0.14, decay: true });
            noise({ type: 'bandpass', f: 2600, q: 3, d: 0.07, v: 0.2 });
        }
    };
    A.sfx = function (name) {
        if (!ctx || ctx.state !== 'running') return;
        SFX[name]();
    };

    A.engine = function (v) {
        if (!ctx) return;
        if (!eng) {
            eng = { osc: ctx.createOscillator(), flt: ctx.createBiquadFilter(), g: ctx.createGain() };
            eng.osc.type = 'sawtooth';
            eng.flt.type = 'lowpass';
            eng.flt.frequency.value = 260;
            eng.g.gain.value = 0;
            eng.osc.connect(eng.flt);
            eng.flt.connect(eng.g);
            eng.g.connect(sfxBus);
            eng.osc.start();
        }
        const t = ctx.currentTime;
        eng.g.gain.setTargetAtTime(v > 0 ? 0.045 : 0, t, 0.06);
        if (v > 0) eng.osc.frequency.setTargetAtTime(38 + v * 46, t, 0.08);
    };
})();
