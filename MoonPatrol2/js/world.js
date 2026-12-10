(function () {
    'use strict';

    const MP = window.MP, Px = MP.Px, art = MP.art, clamp = MP.clamp;
    const W = MP.W, H = MP.H, HORIZON = MP.HORIZON, LANE_H = MP.LANE_H, FOCAL = MP.FOCAL;
    const GH = H - HORIZON, TW = 512;
    const BACK_ROWS = [0.2, 0.28, 0.38, 0.5, 0.66], FRONT_ROWS = [1.42];

    const THEMES = [
        {
            sky: [[0, '#03040f'], [0.45, '#070b24'], [0.8, '#101c4a'], [1, '#22386e']],
            stars: 150, fog: '#2a3f78',
            ground: { style: 'regolith', ramp: ['#141829', '#222941', '#343d5c', '#4a5576', '#66728f', '#8792a8', '#a9b2c2', '#d6dce6'] },
            rock: ['#1c2038', '#3a4160', '#606a88', '#8e98b0', '#c8d0de'],
            boulder: ['#2b1b12', '#5e3f28', '#90683f', '#c0955e', '#ecd09a'],
            dust: ['#8792a8', '#66728f'],
            ranges: [
                { style: 'peaks', h: 46, base: 6, amp: 36, col: ['#0c1532', '#152148', '#263a6e'], par: 0.015, seed: 11 },
                { style: 'peaks', h: 30, base: 4, amp: 22, col: ['#0a102a', '#1a2450', '#3a4e88'], par: 0.04, seed: 23 }
            ],
            bodies: [{ type: 'planet', kind: 'earth', x: 286, y: 44, r: 26, spin: 5, seed: 5 }],
            props: ['rockS', 'rockM', 'rockS', 'mast', 'flag', 'dome']
        },
        {
            sky: [[0, '#1a0a2e'], [0.35, '#4a1648'], [0.65, '#a8323e'], [0.88, '#e87a3a'], [1, '#ffc46a']],
            stars: 45, fog: '#e88a4e',
            ground: { style: 'dunes', ramp: ['#2a0f1a', '#4a1a22', '#6e2a2a', '#96402f', '#b85c3a', '#d47f4e', '#e8a56a', '#f7cf9a'] },
            rock: ['#2a1220', '#5a2a2e', '#8a4638', '#b86e4c', '#e6a472'],
            boulder: ['#1e100c', '#472a1a', '#75492a', '#a37044', '#d6a66c'],
            dust: ['#e8a56a', '#b85c3a'],
            ranges: [
                { style: 'mesa', h: 42, base: 6, amp: 32, col: ['#7a2c44', '#98404a', '#c8684e'], par: 0.015, seed: 31 },
                { style: 'mesa', h: 28, base: 3, amp: 22, col: ['#3a1228', '#5c2030', '#8e3e3a'], par: 0.04, seed: 37 }
            ],
            bodies: [
                { type: 'sun', x: 92, y: 96, r: 9, col: '#fff4c8', glow: '#ffb84a' },
                { type: 'planet', kind: 'moon', x: 304, y: 30, r: 8, spin: 3, seed: 8, cols: ['#8a5a6e', '#b8808a', '#e0b0a8', '#5e3e52'] },
                { type: 'planet', kind: 'moon', x: 336, y: 56, r: 4, spin: 4, seed: 9, cols: ['#8a5a6e', '#b8808a', '#e0b0a8', '#5e3e52'] }
            ],
            props: ['rockS', 'rockM', 'spire', 'mesa', 'spire'],
            weather: 'dust'
        },
        {
            sky: [[0, '#02060f'], [0.4, '#051a30'], [0.75, '#0c4460'], [1, '#3aa0b0']],
            stars: 130, fog: '#3a98ac',
            ground: { style: 'ice', ramp: ['#0c2a44', '#16466a', '#2a6a90', '#4a90b0', '#78b4cc', '#a4d2e0', '#cfeaf2', '#ffffff'] },
            rock: ['#0e2e4e', '#2a6a94', '#5aa4c4', '#9ad4e6', '#eafaff'],
            boulder: ['#2b1b12', '#5e3f28', '#90683f', '#c0955e', '#ecd09a'],
            dust: ['#cfeaf2', '#78b4cc'],
            ranges: [
                { style: 'spikes', h: 56, base: 5, amp: 48, col: ['#0a3450', '#125274', '#2e86a4'], par: 0.015, seed: 41 },
                { style: 'peaks', h: 26, base: 4, amp: 18, col: ['#08283e', '#145070', '#52a8c0'], par: 0.04, seed: 43 }
            ],
            bodies: [{ type: 'planet', kind: 'gas', x: 92, y: 50, r: 32, spin: 2.5, seed: 3, ring: true }],
            aurora: true,
            props: ['crystal', 'crystal', 'rockS', 'rockM'],
            weather: 'snow'
        },
        {
            sky: [[0, '#07021a'], [0.4, '#1e0840'], [0.7, '#5a1670'], [0.9, '#c03a8a'], [1, '#ff7a9a']],
            stars: 100, fog: '#a0388a',
            ground: { style: 'grid', ramp: ['#0a0418', '#140a2c', '#1e1040', '#2c1658', '#5a2290', '#a030c0', '#ff4ad8', '#ffd0ff'] },
            rock: ['#150a30', '#34226a', '#6444ae', '#a078ea', '#e6c8ff'],
            boulder: ['#2a1814', '#5a3a2a', '#8c6242', '#bd9064', '#ecca9c'],
            dust: ['#ff4ad8', '#a030c0'],
            ranges: [
                { style: 'city', h: 52, base: 6, amp: 42, col: ['#2a0c4e', '#3a1266', '#6a2496'], win: '#ff8ad8', par: 0.015, seed: 51 },
                { style: 'city', h: 34, base: 4, amp: 26, col: ['#10042a', '#1a0838', '#34146a'], win: '#40e0ff', par: 0.045, seed: 53 }
            ],
            bodies: [{ type: 'synthsun', x: 192, y: 84, r: 38 }],
            props: ['pylon', 'ruin', 'pylon', 'rockS'],
            pulse: true, holeGlow: ['#3a1a8a', '#40e0ff']
        },
        {
            sky: [[0, '#070102'], [0.4, '#1e0606'], [0.72, '#5a1408'], [0.92, '#c0481a'], [1, '#ff9a3a']],
            stars: 40, fog: '#9a3412',
            ground: { style: 'magma', ramp: ['#0e0808', '#1c1010', '#2c1818', '#3e2420', '#58332a', '#7a4a38', '#ff6a1a', '#ffd84a'] },
            rock: ['#140a0a', '#30201c', '#54362c', '#806048', '#b89070'],
            boulder: ['#32200f', '#684628', '#9c7242', '#c9a066', '#f2d8a4'],
            dust: ['#7a4a38', '#3e2420'],
            ranges: [
                { style: 'volcano', h: 58, base: 5, amp: 48, col: ['#1c0606', '#2e0c0a', '#5a1e12'], win: '#ffb03a', par: 0.015, seed: 61 },
                { style: 'peaks', h: 26, base: 4, amp: 18, col: ['#0e0404', '#1e0a08', '#4e1a0e'], par: 0.04, seed: 67 }
            ],
            bodies: [{ type: 'planet', kind: 'lava', x: 306, y: 38, r: 18, spin: 4, seed: 9 }],
            props: ['vent', 'rockM', 'rockS', 'spire'],
            weather: 'embers', pulse: true, holeGlow: ['#c2400e', '#ffb03a']
        },
        {
            sky: [[0, '#010806'], [0.4, '#04201a'], [0.75, '#0c4a36'], [1, '#58c06a']],
            stars: 90, fog: '#2e8a5a',
            ground: { style: 'hive', ramp: ['#06100c', '#0c2018', '#143426', '#1e4c36', '#2e6a4a', '#4a8c60', '#8af08a', '#e0ffc0'] },
            rock: ['#0a1a14', '#1e4030', '#3a6a4a', '#6aa068', '#c0e8a0'],
            boulder: ['#2b1b12', '#5e3f28', '#90683f', '#c0955e', '#ecd09a'],
            dust: ['#8af08a', '#2e6a4a'],
            ranges: [
                { style: 'hive', h: 58, base: 5, amp: 46, col: ['#062a22', '#0c3e30', '#1e6a4e'], win: '#ff6ad5', par: 0.015, seed: 71 },
                { style: 'hive', h: 32, base: 4, amp: 22, col: ['#04140f', '#0a261c', '#1c5038'], win: '#b0ff8a', par: 0.045, seed: 73 }
            ],
            bodies: [{ type: 'planet', kind: 'hive', x: 84, y: 44, r: 24, spin: 4, seed: 12 }],
            props: ['pod', 'stalk', 'pod', 'rockS'],
            weather: 'spores', pulse: true, holeGlow: ['#1e7a3a', '#b0ff8a']
        }
    ];

    /* ---------- sky ---------- */

    function bakeSky(th) {
        const p = new Px(W, HORIZON + 1), bands = 16, cols = [];
        for (let i = 0; i <= bands; i++) cols.push(MP.c32(MP.gradient(th.sky, i / bands)));
        for (let y = 0; y <= HORIZON; y++) {
            const b = y / HORIZON * bands, bi = Math.floor(b), fr = clamp((b - bi - 0.3) / 0.4, 0, 1);
            for (let x = 0; x < W; x++) p.d[y * W + x] = cols[Math.min(bands, bi + (fr > MP.bayer(x, y) ? 1 : 0))];
        }
        return p.canvas();
    }

    function bakeStars(th) {
        const c = MP.canvas(W, HORIZON), x = c.ctx, r = MP.rng(900 + th.stars);
        const cols = ['#ffffff', '#cfe0ff', '#ffe9c0', '#9fb4ff'];
        for (let i = 0; i < th.stars; i++) {
            const sx = Math.floor(r() * W), sy = Math.floor(Math.pow(r(), 1.7) * (HORIZON - 24));
            x.globalAlpha = 0.25 + r() * 0.75 * (1 - sy / HORIZON);
            x.fillStyle = cols[Math.floor(r() * cols.length)];
            x.fillRect(sx, sy, 1, 1);
        }
        x.globalAlpha = 1;
        const tw = [];
        for (let i = 0; i < Math.round(th.stars / 9); i++) {
            tw.push({ x: Math.floor(r() * W), y: Math.floor(Math.pow(r(), 1.5) * (HORIZON - 40)), f: 1 + r() * 2.5, ph: r() * 6.28 });
        }
        c.tw = tw;
        return c;
    }

    const PLANETS = {
        earth: { cols: ['#173f8f', '#2a74c0', '#3f9a4a', '#b59a5a', '#eef4ff', '#ffffff'] },
        gas: { cols: ['#b8784a', '#e0b07a', '#8a4a30', '#f0d8a8', '#d05a2a'] },
        moon: { cols: ['#5a5a6e', '#8a8a9c', '#b4b4c2', '#3e3e52'] },
        lava: { cols: ['#1a0a0a', '#3a1410', '#ff6a1a', '#ffd84a'], emit: [2, 3] },
        hive: { cols: ['#0c2a20', '#1a4a36', '#2e6a4a', '#ff6ad5'], emit: [3] }
    };

    function planetTex(kind, seed, tw, th) {
        const t = new Uint8Array(tw * th), n = MP.noise2(seed, 8), n2 = MP.noise2(seed + 1, 16), r = MP.rng(seed + 5);
        const fb = (u, v) => n(u / tw * 8, v / th * 4) * 0.65 + n2(u / tw * 16, v / th * 8) * 0.35;
        const BANDS = [0, 1, 0, 2, 1, 3, 1, 0, 2, 1, 0];
        for (let v = 0; v < th; v++) for (let u = 0; u < tw; u++) {
            const f = fb(u, v), lat = Math.abs(v / th - 0.5) * 2;
            let a = 0;
            if (kind === 'earth') {
                a = f < 0.5 ? 0 : f < 0.55 ? 1 : f < 0.68 ? 2 : 3;
                if (lat > 0.84 + (f - 0.5) * 0.25) a = 4;
                if (n2(u / tw * 16 + 3.3, v / th * 8 + 7.1) * 0.6 + n(u / tw * 8 + 1.7, v / th * 4 + 2.2) * 0.4 > 0.61) a = 5;
            } else if (kind === 'gas') {
                a = BANDS[clamp(Math.floor(v / th * 11 + (f - 0.5) * 1.5), 0, 10)];
                const du = (u - 40) / 9, dv = (v - 40) / 4;
                if (du * du + dv * dv < 1) a = 4;
            } else if (kind === 'moon') {
                a = f < 0.42 ? 0 : f < 0.6 ? 1 : 2;
            } else if (kind === 'lava') {
                const c = Math.abs(f - 0.5);
                a = c < 0.022 ? 3 : c < 0.05 ? 2 : f < 0.5 ? 0 : 1;
            } else {
                a = f < 0.5 ? 0 : f < 0.7 ? 1 : 2;
                if (MP.hash(u >> 1, v >> 1, seed) < 0.06) a = 3;
            }
            t[v * tw + u] = a;
        }
        if (kind === 'moon') {
            for (let i = 0; i < 12; i++) {
                const cu = Math.floor(r() * tw), cv = 8 + Math.floor(r() * (th - 16)), cr = 2 + Math.floor(r() * 3);
                for (let dv = -cr; dv <= cr; dv++) for (let du = -cr; du <= cr; du++) {
                    const d = Math.hypot(du, dv) / cr;
                    if (d <= 1) t[(cv + dv) * tw + ((cu + du + tw) % tw)] = d > 0.7 ? 2 : 3;
                }
            }
        }
        return t;
    }

    function makePlanet(o, th) {
        const r = o.r, d = 2 * r + 1, cv = MP.canvas(d, d), img = cv.ctx.createImageData(d, d), out = new Uint32Array(img.data.buffer);
        const tw = 128, tH = 64, tex = planetTex(o.kind, o.seed, tw, tH), def = PLANETS[o.kind], cols = o.cols || def.cols;
        const night = MP.mix(MP.gradient(th.sky, o.y / HORIZON), '#000004', 0.25);
        const pal = new Uint32Array(cols.length * 4);
        cols.forEach(function (c, a) {
            const em = def.emit && def.emit.indexOf(a) >= 0;
            const ramp = em ? [c, c, c, c] : [MP.mix(c, night, 0.9), MP.mix(c, night, 0.5), c, MP.mix(c, '#ffffff', 0.28)];
            for (let s = 0; s < 4; s++) pal[a * 4 + s] = MP.c32(ramp[s]);
        });
        const L = [-0.62, -0.42, 0.66], idx = [], us = [], vs = [], sh = [];
        for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) {
            const dx = (x - r) / (r + 0.3), dy = (y - r) / (r + 0.3), d2 = dx * dx + dy * dy;
            if (d2 > 1) continue;
            const dz = Math.sqrt(1 - d2), lam = dx * L[0] + dy * L[1] + dz * L[2];
            idx.push(y * d + x);
            us.push(Math.atan2(dx, dz) / (Math.PI * 2) * tw);
            vs.push(clamp(Math.floor((Math.asin(dy) / Math.PI + 0.5) * tH), 0, tH - 1));
            sh.push(clamp(Math.floor(lam * 3.4 + 0.7 + (MP.bayer(x, y) - 0.5) * 0.8), 0, 3));
        }
        cv.spin = o.spin || 0;
        cv.render = function (t) {
            const off = t * cv.spin + tw * 4096;
            for (let i = 0; i < idx.length; i++) out[idx[i]] = pal[tex[vs[i] * tw + (Math.floor(us[i] + off) & (tw - 1))] * 4 + sh[i]];
            cv.ctx.putImageData(img, 0, 0);
        };
        cv.render(0);
        if (o.ring) {
            const rw = Math.ceil(r * 2.1), back = new Px(rw * 2 + 1, rw * 2 + 1), front = new Px(rw * 2 + 1, rw * 2 + 1);
            const ca = Math.cos(-0.32), sa = Math.sin(-0.32), ringCols = ['#f0e0c0', '#c8a880', '#e0c8a0', '#a08060'];
            for (let y = -rw; y <= rw; y++) for (let x = -rw; x <= rw; x++) {
                const rx = x * ca - y * sa, ry = x * sa + y * ca;
                const e = Math.hypot(rx / (r * 2.0), ry / (r * 0.46));
                if (e > 1 || e < 0.66) continue;
                const band = Math.floor((e - 0.66) / 0.34 * 7);
                if (band === 3) continue;
                (ry > 0 ? front : back).set(x + rw, y + rw, ringCols[band % 4]);
            }
            cv.ringBack = back.canvas();
            cv.ringFront = front.canvas();
            cv.rw = rw;
        }
        return cv;
    }

    function bakeSynthSun(r) {
        const d = 2 * r + 1, p = new Px(d, d), stops = [[0, '#fff9a8'], [0.45, '#ffb03a'], [0.75, '#ff4a7a'], [1, '#c02a9a']];
        for (let y = 0; y < d; y++) {
            const t = y / d;
            if (t > 0.48 && ((t - 0.48) * 20) % 1 < 0.22 + (t - 0.48) * 0.9) continue;
            const c = MP.gradient(stops, t);
            for (let x = 0; x < d; x++) if (Math.hypot(x - r, y - r) <= r + 0.3) p.set(x, y, c);
        }
        return p.canvas();
    }

    /* ---------- mountain ranges ---------- */

    function bakeFaceted(sp, p, r) {
        const Hh = sp.h, st = sp.style, cd = sp.col[0], cm = sp.col[1], cl = sp.col[2], strata = MP.mix(cm, cd, 0.6);
        const put = (x, y, c) => { if (y >= 0 && y < Hh) p.d[y * TW + (((x % TW) + TW) % TW)] = MP.c32(c); };
        for (let x = 0; x < TW; x++) for (let y = Hh - sp.base; y < Hh; y++) put(x, y, cm);
        const n = st === 'spikes' ? 18 : st === 'volcano' ? 8 : st === 'mesa' ? 8 : 12, list = [];
        for (let i = 0; i < n; i++) {
            const big = !(st === 'volcano' && i % 3);
            list.push({ x: Math.round((i + r() * 0.9) * TW / n), h: sp.base + sp.amp * (big ? 0.4 + r() * 0.6 : 0.2 + r() * 0.25), big: big });
        }
        list.sort((a, b) => b.h - a.h);
        for (const pk of list) {
            const steep = st === 'spikes' ? 0.26 + r() * 0.2 : st === 'mesa' ? 0.3 : st === 'volcano' ? 1.0 + r() * 0.5 : 0.9 + r() * 0.8;
            const sl = steep * (0.8 + r() * 0.4), sr = steep * (0.8 + r() * 0.5);
            const topW = st === 'mesa' ? 14 + Math.floor(r() * 44) : st === 'volcano' && pk.big ? 6 : 0;
            const ty = Hh - Math.round(pk.h), cap = st === 'mesa' ? 1 : 3 + Math.floor(r() * 4);
            let jl = 0, jr = 0, jm = 0;
            for (let y = ty; y < Hh; y++) {
                const d = y - ty;
                if (r() < 0.4) jl = clamp(jl + (r() < 0.5 ? -1 : 1), -2, 2);
                if (r() < 0.4) jr = clamp(jr + (r() < 0.5 ? -1 : 1), -2, 2);
                if (r() < 0.5) jm = clamp(jm + (r() < 0.5 ? -1 : 1), -3, 3);
                const xl = Math.round(pk.x - topW / 2 - d * sl) + (d ? jl : 0), xr = Math.round(pk.x + topW / 2 + d * sr) + (d ? jr : 0);
                const ridge = st === 'mesa' ? xr - 3 - Math.round(d * 0.25) + jm : Math.round(pk.x + topW / 2 + d * sr * 0.3) + (d ? jm : 0);
                for (let x = xl; x <= xr; x++) {
                    let c = x > ridge ? cd : (d < cap || x - xl < 2) ? cl : cm;
                    if (st === 'mesa' && d > 1 && d % 6 === 0 && x <= ridge && x - xl >= 2) c = strata;
                    put(x, y, c);
                }
            }
            if (st === 'volcano' && pk.big) {
                for (let i = -3; i <= 3; i++) {
                    put(pk.x + i, ty, sp.win);
                    if (Math.abs(i) < 3) put(pk.x + i, ty + 1, '#ff6a1a');
                }
                let lx = pk.x - 1;
                for (let k = 0; k < 18; k++) {
                    put(lx, ty + 2 + k, k < 9 ? '#ff6a1a' : '#a0300e');
                    if (r() < 0.55) lx--;
                }
            }
        }
    }

    function bakeBuilt(sp, p, r) {
        const Hh = sp.h, h = new Float32Array(TW).fill(sp.base), marks = [], tops = new Int16Array(TW);
        const raise = (x, v) => { const i = ((Math.round(x) % TW) + TW) % TW; if (v > h[i]) h[i] = v; };
        if (sp.style === 'city') {
            let x = 0;
            while (x < TW - 8) {
                const bw = 7 + Math.floor(r() * 14), bh = sp.base + sp.amp * (0.2 + r() * 0.8);
                for (let i = 0; i < bw && x + i < TW; i++) h[x + i] = bh;
                marks.push({ x: x, w: Math.min(bw, TW - x), h: bh });
                if (r() < 0.25) raise(x + (bw >> 1), bh + 5 + r() * 6);
                x += bw + (r() < 0.35 ? 2 + Math.floor(r() * 6) : 0);
            }
        } else {
            for (let i = 0; i < 6; i++) {
                const c = r() * TW, hw = 16 + r() * 26, hh = sp.amp * (0.25 + r() * 0.4);
                for (let dx = -hw; dx <= hw; dx++) raise(c + dx, sp.base + hh * Math.sqrt(1 - (dx / hw) * (dx / hw)));
            }
            for (let i = 0; i < 7; i++) {
                const c = r() * TW, hw = 2 + Math.floor(r() * 3), hh = sp.amp * (0.55 + r() * 0.45);
                for (let dx = -hw - 3; dx <= hw + 3; dx++) {
                    const a = Math.abs(dx);
                    raise(c + dx, sp.base + (a <= hw ? hh - a * 0.8 : hh * 0.35 - (a - hw) * 3));
                }
                marks.push({ x: c, h: sp.base + hh });
            }
        }
        for (let x = 0; x < TW; x++) tops[x] = Hh - Math.round(clamp(h[x], 1, Hh - 1));
        const top = x => tops[((x % TW) + TW) % TW];
        for (let x = 0; x < TW; x++) for (let y = tops[x]; y < Hh; y++) {
            const d = y - tops[x];
            let c = sp.col[1];
            if (d === 0 || (top(x - 1) > tops[x] && d < top(x - 1) - tops[x])) c = sp.col[2];
            else if (sp.style === 'hive' && top(x + 3) > tops[x] + 1 && d < 10) c = sp.col[0];
            else if (sp.style === 'city' && top(x + 1) > tops[x] && d < top(x + 1) - tops[x]) c = sp.col[0];
            p.set(x, y, c);
        }
        if (sp.style === 'city') {
            for (const b of marks) {
                const ty = Hh - Math.round(b.h);
                for (let wy = ty + 3; wy < Hh - 6; wy += 4) for (let wx = b.x + 2; wx < b.x + b.w - 2; wx += 3) {
                    if (r() < 0.38) p.rect(wx, wy, 1, 2, sp.win);
                }
            }
        } else {
            for (const m of marks) p.rect(Math.round(m.x) - 1, Hh - Math.round(m.h) + 2, 2, 2, sp.win);
            for (let i = 0; i < 70; i++) {
                const x = Math.floor(r() * TW), y = tops[x] + 3 + Math.floor(r() * 14);
                if (y < Hh - 8) p.set(x, y, sp.win);
            }
        }
    }

    function bakeRange(sp, th) {
        const Hh = sp.h, p = new Px(TW, Hh), r = MP.rng(sp.seed * 131 + 7);
        if (sp.style === 'city' || sp.style === 'hive') bakeBuilt(sp, p, r); else bakeFaceted(sp, p, r);
        const haze = MP.c32(MP.mix(sp.col[1], th.fog, 0.5));
        for (let y = Hh - 12; y < Hh; y++) for (let x = 0; x < TW; x++) {
            if (p.d[y * TW + x] && MP.bayer(x, y) < (y - (Hh - 12)) / 12 * 0.85) p.d[y * TW + x] = haze;
        }
        const c = p.canvas();
        c.par = sp.par;
        return c;
    }

    /* ---------- perspective floor ---------- */

    function genTex(style, seed) {
        const S = 256, t = new Float32Array(S * S), r = MP.rng(seed);
        const n = MP.noise2(seed + 1, 8), n2 = MP.noise2(seed + 2, 32), n3 = MP.noise2(seed + 3, 16);
        const fb = (x, y) => n(x / 32, y / 32) * 0.62 + n2(x / 8, y / 8) * 0.38;
        const put = (x, y, v) => { t[((y & 255) << 8) | (x & 255)] = v; };
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
            const f = fb(x, y);
            let v;
            if (style === 'regolith') {
                v = f < 0.38 ? 2 : f < 0.62 ? 3 : 4;
            } else if (style === 'dunes') {
                const s = Math.sin(y * 0.2 + x * 0.049 + f * 7);
                v = s > 0.8 ? 6 : s > 0.25 ? 5 : s > -0.3 ? 4 : s > -0.8 ? 3 : 2;
            } else if (style === 'ice') {
                const c = Math.abs(n3(x / 16 + 0.37, y / 16 + 0.71) - 0.5);
                v = c < 0.016 ? 1 : c < 0.04 ? 3 : 4 + (f > 0.5 ? 1 : 0) + (f > 0.68 ? 1 : 0);
            } else if (style === 'grid') {
                const gx = x & 31, gy = y & 31, lx = gx === 0, ly = gy <= 2;
                v = lx && ly ? 7 : lx || ly ? 6 : (gx === 1 || gx === 31 || gy === 3 || gy === 31) ? 4 : f < 0.5 ? 1 : 2;
            } else if (style === 'magma') {
                const c = Math.abs(n3(x / 16 + 0.37, y / 16 + 0.71) - 0.5);
                v = c < 0.02 ? 7 : c < 0.045 ? 6 : f < 0.4 ? 1 : f < 0.58 ? 2 : f < 0.76 ? 3 : 4;
            } else {
                v = 2;
            }
            t[(y << 8) | x] = v;
        }
        if (style === 'regolith') {
            for (let i = 0; i < 18; i++) {
                const cx = Math.floor(r() * S), cy = Math.floor(r() * S), R = 4 + Math.floor(r() * r() * 22);
                for (let dy = -R - 1; dy <= R + 1; dy++) for (let dx = -R - 1; dx <= R + 1; dx++) {
                    const d = Math.hypot(dx, dy) / R, side = dx / R;
                    if (d > 1.06) continue;
                    put(cx + dx, cy + dy, d > 0.8 ? (side < 0.15 ? 5 : 3) : d > 0.5 ? (side < -0.1 ? 1 : side > 0.3 ? 5 : 2) : 2);
                }
            }
        }
        if (style === 'regolith' || style === 'dunes' || style === 'magma') {
            for (let i = 0; i < (style === 'dunes' ? 60 : 220); i++) {
                const x = Math.floor(r() * S), y = Math.floor(r() * S);
                put(x, y, style === 'magma' ? 5 : 6);
                put(x + 1, y, 1);
            }
        }
        if (style === 'ice') {
            for (let i = 0; i < 160; i++) put(Math.floor(r() * S), Math.floor(r() * S), 7);
        }
        if (style === 'hive') {
            const pts = [];
            for (let i = 0; i < 44; i++) pts.push([r() * S, r() * S]);
            for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
                let d1 = 1e9, d2 = 1e9;
                for (const q of pts) {
                    let dx = Math.abs(x - q[0]), dy = Math.abs(y - q[1]);
                    if (dx > 128) dx = 256 - dx;
                    if (dy > 128) dy = 256 - dy;
                    const d = dx * dx + dy * dy;
                    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
                }
                d1 = Math.sqrt(d1);
                const e = Math.sqrt(d2) - d1;
                t[(y << 8) | x] = e < 1.5 ? 6 : e < 3.5 ? 4 : d1 < 5 ? 3 : d1 < 12 ? 2 : 1;
            }
        }
        const mips = [];
        let src = t, size = S;
        for (let m = 0; m < 6; m++) {
            const u8 = new Uint8Array(size * size);
            for (let i = 0; i < u8.length; i++) u8[i] = clamp(Math.round(src[i]), 0, 7);
            mips.push(u8);
            const half = size >> 1, next = new Float32Array(half * half);
            for (let y = 0; y < half; y++) for (let x = 0; x < half; x++) {
                next[y * half + x] = (src[(y * 2) * size + x * 2] + src[(y * 2) * size + x * 2 + 1] + src[(y * 2 + 1) * size + x * 2] + src[(y * 2 + 1) * size + x * 2 + 1]) / 4;
            }
            src = next;
            size = half;
        }
        return mips;
    }

    function bakeRowPal(th) {
        const frames = th.pulse ? 8 : 1, out = [], ramp = th.ground.ramp;
        for (let f = 0; f < frames; f++) {
            const pal = new Uint32Array(GH * 8), k = 0.5 + 0.5 * Math.sin(f / frames * Math.PI * 2);
            for (let y = 0; y < GH; y++) {
                const sy = y + 0.5;
                const fog = sy < LANE_H ? Math.pow(1 - sy / LANE_H, 1.5) * 0.94 : 0;
                const dark = sy > LANE_H ? (sy - LANE_H) / (GH - LANE_H) * 0.22 : 0;
                for (let i = 0; i < 8; i++) {
                    let c = ramp[i];
                    if (th.pulse && i >= 6) c = MP.mix(c, ramp[i === 6 ? 5 : 6], k * 0.45);
                    c = MP.mix(c, th.fog, fog);
                    if (dark) c = MP.mix(c, '#000006', dark);
                    pal[y * 8 + i] = MP.c32(c);
                }
            }
            out.push(pal);
        }
        return out;
    }

    const fcv = MP.canvas(W, GH), fimg = fcv.ctx.createImageData(W, GH), f32 = new Uint32Array(fimg.data.buffer);

    function drawFloor(ctx, th, camX, t) {
        const cxw = camX + W / 2, mips = th.b.mips, pal = th.b.rowPal[th.pulse ? Math.floor(t * 5) & 7 : 0];
        for (let y = 0; y < GH; y++) {
            const scale = LANE_H / (y + 0.5);
            let m = 0, s = scale;
            while (s >= 2 && m < 5) { s /= 2; m++; }
            const size = 256 >> m, mask = size - 1, tex = mips[m], div = 1 << m;
            const row = ((Math.floor(FOCAL * scale / div)) & mask) * size, du = scale / div, po = y * 8;
            let u = (cxw - (W / 2) * scale) / div + size * 65536, o = y * W;
            for (let x = 0; x < W; x++, u += du) f32[o++] = pal[po + tex[row + ((u | 0) & mask)]];
        }
        fcv.ctx.putImageData(fimg, 0, 0);
        ctx.drawImage(fcv, 0, HORIZON);
    }

    /* ---------- theme bake ---------- */

    function bake(th, idx) {
        const b = th.b = {};
        b.sky = bakeSky(th);
        b.stars = bakeStars(th);
        b.ranges = th.ranges.map(sp => bakeRange(sp, th));
        b.bodies = th.bodies.map(function (o) {
            if (o.type === 'planet') return makePlanet(o, th);
            if (o.type === 'synthsun') return bakeSynthSun(o.r);
            return null;
        });
        b.mips = genTex(th.ground.style, 500 + idx * 31);
        b.rowPal = bakeRowPal(th);

        b.props = th.props.map(function (type, i) {
            const base = art.prop(type, th, 100 + i * 7 + idx);
            return {
                short: base.height <= 13,
                back: BACK_ROWS.map(s => MP.tint(MP.scaled(base, s), th.fog, Math.pow(1 - s, 1.5) * 0.9)),
                front: FRONT_ROWS.map(s => MP.tint(MP.scaled(base, s), '#000008', 0.5))
            };
        });

        b.fprops = b.props.filter(q => q.short);

        const R = th.boulder, SIZES = [[14, 12, 1], [20, 18, 2], [28, 27, 3]];
        b.rocks = SIZES.map(function (sz, s) {
            const variants = [];
            for (let v = 0; v < 3; v++) {
                const states = [];
                for (let dmg = 0; dmg < sz[2]; dmg++) states.push(art.boulder(sz[0], sz[1], 40 + idx * 13 + s * 5 + v, R, { cracks: dmg * 2 }));
                variants.push(states);
            }
            return variants;
        });
        b.rollers = [15, 21].map(function (d, i) {
            const frames = [];
            for (let f = 0; f < 12; f++) frames.push(art.boulder(d, d, 70 + idx * 3 + i, R, { round: true, rot: -f * Math.PI / 6 }));
            return frames;
        });
        b.holes = {};
    }

    const world = MP.world = { theme: null, idx: -1, wx: [] };

    world.load = function (idx) {
        const th = THEMES[idx];
        if (!th.b) bake(th, idx);
        world.theme = th;
        world.idx = idx;
        world.wx = [];
        if (th.weather) for (let i = 0; i < 44; i++) world.wx.push({ x: Math.random() * W, y: Math.random() * H, z: 0.35 + Math.random() * 0.65, ph: Math.random() * 6.28 });
        world.frame = 0;
    };

    world.hole = function (w) {
        const th = world.theme;
        return th.b.holes[w] || (th.b.holes[w] = art.hole(w, th.ground.ramp, th.holeGlow));
    };

    world.update = function (dt, speed, t) {
        const kind = world.theme.weather;
        for (const p of world.wx) {
            if (kind === 'dust') {
                p.x -= (70 + speed) * p.z * 1.4 * dt;
                p.y += Math.sin(t * 2 + p.ph) * 5 * dt;
            } else if (kind === 'snow') {
                p.x -= (24 + speed * 0.7) * p.z * dt;
                p.y += (12 + 22 * p.z) * dt;
            } else if (kind === 'embers') {
                p.x -= (12 + speed * 0.6) * p.z * dt + Math.sin(t * 3 + p.ph) * 8 * dt;
                p.y -= (10 + 26 * p.z) * dt;
            } else {
                p.x -= (6 + speed * 0.5) * p.z * dt;
                p.y += Math.sin(t * 0.9 + p.ph) * 7 * dt;
            }
            if (p.x < -4) { p.x = W + 4; p.y = Math.random() * H; }
            if (p.y > H + 2) { p.y = -2; p.x = Math.random() * (W + 80); }
            if (p.y < -3) { p.y = H + 2; p.x = Math.random() * (W + 80); }
        }
    };

    function drawProps(ctx, th, camX, rows, front) {
        const cxw = camX + W / 2, list = front ? th.b.fprops : th.b.props, n = list.length;
        for (let r = 0; r < rows.length && n; r++) {
            const s = rows[r], yG = Math.round(HORIZON + LANE_H * s), cw = front ? 150 : 58, key = front ? r + 20 : r;
            const i0 = Math.floor((cxw - (W / 2 + 30) / s) / cw), i1 = Math.floor((cxw + (W / 2 + 30) / s) / cw);
            for (let i = i0; i <= i1; i++) {
                if (MP.hash(i, key, world.idx + 3) > (front ? 0.45 : 0.34)) continue;
                const set = list[Math.floor(MP.hash(i, key + 40, world.idx) * n)];
                const sp = front ? set.front[r] : set.back[r];
                const X = (i + 0.15 + 0.7 * MP.hash(i, key + 80, world.idx)) * cw;
                ctx.drawImage(sp, Math.round(W / 2 + (X - cxw) * s - sp.width / 2), yG - sp.height + 1);
            }
        }
    }

    world.drawBack = function (ctx, camX, t) {
        const th = world.theme, b = th.b;
        world.frame++;
        ctx.drawImage(b.sky, 0, 0);

        const so = Math.floor(camX * 0.004) % W;
        ctx.drawImage(b.stars, -so, 0);
        ctx.drawImage(b.stars, W - so, 0);
        ctx.fillStyle = '#ffffff';
        for (const s of b.stars.tw) {
            const k = Math.sin(t * s.f + s.ph);
            if (k < 0.55) continue;
            const x = ((s.x - so) % W + W) % W;
            ctx.fillRect(x, s.y, 1, 1);
            if (k > 0.85) { ctx.fillRect(x - 1, s.y, 3, 1); ctx.fillRect(x, s.y - 1, 1, 3); }
        }

        th.bodies.forEach(function (o, i) {
            const x = Math.round(o.x - camX * 0.002), y = o.y, cv = b.bodies[i];
            if (o.type === 'planet') {
                if (cv.spin && (world.frame & 3) === 0) cv.render(t);
                if (cv.ringBack) ctx.drawImage(cv.ringBack, x - cv.rw, y - cv.rw);
                ctx.drawImage(cv, x - o.r, y - o.r);
                if (cv.ringFront) ctx.drawImage(cv.ringFront, x - cv.rw, y - cv.rw);
            } else if (o.type === 'synthsun') {
                ctx.globalCompositeOperation = 'lighter';
                const g = art.glow(o.r + 14, '#ff3a8a');
                ctx.drawImage(g, x - o.r - 14, y - o.r - 14);
                ctx.globalCompositeOperation = 'source-over';
                ctx.drawImage(cv, x - o.r, y - o.r);
            } else {
                ctx.globalCompositeOperation = 'lighter';
                const g = art.glow(o.r * 3, o.glow);
                ctx.drawImage(g, x - o.r * 3, y - o.r * 3);
                ctx.globalCompositeOperation = 'source-over';
                ctx.fillStyle = o.col;
                for (let dy = -o.r; dy <= o.r; dy++) {
                    const w = Math.floor(Math.sqrt(o.r * o.r - dy * dy) + 0.3);
                    ctx.fillRect(x - w, y + dy, w * 2 + 1, 1);
                }
            }
        });

        if (th.aurora) {
            for (let x = 0; x < W; x += 2) {
                const y = Math.round(26 + Math.sin(x * 0.021 + t * 0.35) * 9 + Math.sin(x * 0.053 - t * 0.22) * 4);
                const h = Math.round(13 + Math.sin(x * 0.09 + t * 0.8) * 5);
                ctx.globalAlpha = 0.1;
                ctx.fillStyle = '#5affc0';
                ctx.fillRect(x, y, 2, h);
                ctx.globalAlpha = 0.2;
                ctx.fillStyle = '#b0ffe0';
                ctx.fillRect(x, y, 2, 2);
            }
            ctx.globalAlpha = 1;
        }

        for (const rg of b.ranges) {
            const off = Math.floor(camX * rg.par) % TW, y = HORIZON + 1 - rg.height;
            ctx.drawImage(rg, -off, y);
            if (TW - off < W) ctx.drawImage(rg, TW - off, y);
        }

        drawFloor(ctx, th, camX, t);
        drawProps(ctx, th, camX, BACK_ROWS, false);
    };

    world.drawFront = function (ctx, camX, t) {
        const th = world.theme, kind = th.weather;
        drawProps(ctx, th, camX, FRONT_ROWS, true);
        if (!kind) return;
        for (const p of world.wx) {
            const x = Math.round(p.x), y = Math.round(p.y);
            if (kind === 'dust') {
                ctx.globalAlpha = 0.25 + p.z * 0.3;
                ctx.fillStyle = th.dust[0];
                ctx.fillRect(x, y, 1 + Math.round(p.z * 4), 1);
            } else if (kind === 'snow') {
                ctx.globalAlpha = 0.4 + p.z * 0.6;
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(x, y, p.z > 0.8 ? 2 : 1, p.z > 0.8 ? 2 : 1);
            } else if (kind === 'embers') {
                ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 9 + p.ph);
                ctx.fillStyle = p.z > 0.7 ? '#ffd84a' : '#ff6a1a';
                ctx.fillRect(x, y, 1, 1);
            } else {
                ctx.globalAlpha = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + p.ph));
                ctx.fillStyle = p.z > 0.7 ? '#e0ffc0' : '#ff6ad5';
                ctx.fillRect(x, y, 1, 1);
            }
        }
        ctx.globalAlpha = 1;
    };

    MP.THEMES = THEMES;
})();
