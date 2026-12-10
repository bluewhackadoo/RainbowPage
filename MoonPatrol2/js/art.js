(function () {
    'use strict';

    const MP = window.MP, Px = MP.Px, clamp = MP.clamp;
    const art = MP.art = {};
    const OUT = '#10122a';
    art.OUT = OUT;

    const rle = s => s.replace(/(\d+)(.)/g, (m, n, ch) => ch.repeat(+n));
    const spr = (rows, pal) => Px.rows(rows.map(rle), pal);

    const LIGHT = [-0.52, -0.68, 0.52];
    function lit(a, b, ramp, gain, bias) {
        const z = Math.sqrt(Math.max(0, 1 - a * a - b * b));
        const s = (a * LIGHT[0] + b * LIGHT[1] + z * LIGHT[2]) * (gain || 0.62) + (bias || 0.42);
        return ramp[clamp((s * ramp.length) | 0, 0, ramp.length - 1)];
    }

    /* ---------- player ---------- */

    const BUGGY_PAL = {
        o: OUT, O: '#f58a1f', Y: '#ffc94a', r: '#c2591a', R: '#7d3618', w: '#f2f4f8', g: '#aab2c5', d: '#6b7390',
        k: '#2b2f45', c: '#4cc9f0', C: '#c9f5ff', b: '#2380b0', l: '#fff7b0', s: '#e8384a', h: '#ffe9a8'
    };
    const BUGGY = [
        '12.oo26.',
        '11.okko25.',
        '11.ogdo6.8o11.',
        '11.ogdo4.oob3C3cboo9.',
        '10.oogdoo2.ob2C9cbo7.',
        '9.okggddkoobC9c4bbo5.',
        '2.8odggddkob12c4bbo4.',
        '.o3h31Yooo.',
        'osY17O2w15OYYo',
        'os4OwwO2k9O2w16Olo',
        'oO18r2w17ro',
        '.orR7k3R7k6R7k3Ro2.',
        '2.oo7kooo7k6o7kooo3.'
    ];

    function wheel(rot) {
        const p = new Px(9, 9);
        for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
            const dx = x - 4, dy = y - 4, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + rot;
            if (r > 4.2) continue;
            let c;
            if (r > 3.0) c = (Math.floor(a / (Math.PI / 4)) & 1) ? '#1c1e30' : '#353a54';
            else if (r > 1.3) c = Math.cos(a * 2) > 0.15 ? '#d3d9e6' : '#59607a';
            else c = '#ffb23e';
            p.set(x, y, c);
        }
        return p.canvas();
    }

    function headlight() {
        const c = MP.canvas(64, 20), x = c.ctx;
        x.fillStyle = '#fff3b0';
        for (let i = 0; i < 64; i++) {
            const half = 1.5 + i * 0.12, cy = 8 + i * 0.05;
            x.globalAlpha = i < 18 ? 0.26 : i < 40 ? 0.16 : 0.08;
            const y0 = Math.round(cy - half), y1 = Math.round(cy + half);
            x.fillRect(i, y0, 1, y1 - y0 + 1);
        }
        return c;
    }

    /* ---------- enemies ---------- */

    function saucer(f) {
        const p = new Px(23, 13);
        p.ellipse(11, 5, 5, 4, (x, y, a, b) => (a < -0.15 && b < -0.2) ? '#e6fbff' : a > 0.45 ? '#2c86c0' : '#6fd8f5');
        p.ellipse(11, 8, 10, 3, (x, y) => y <= 6 ? '#dde2f6' : y === 7 ? '#aeb5d6' : y === 8 ? '#7c82a8' : y === 9 ? '#585d85' : '#3c4064');
        for (let i = 0; i < 5; i++) p.set(3 + i * 4, 8, (i + f) % 4 === 0 ? '#fff27a' : '#e8483a');
        p.rect(9, 11, 5, 1, f % 2 ? '#ff6ad5' : '#c93aa8');
        return p.outline(OUT).canvas();
    }

    function orb(f) {
        const p = new Px(17, 17), ramp = ['#2a2148', '#4a3a78', '#7460a8', '#a892d8', '#e0d4ff'];
        p.ellipse(8, 8, 6.6, 6.6, (x, y, a, b) => lit(a, b, ramp, 0.7, 0.4));
        for (let x = 2; x <= 14; x++) p.set(x, 9, '#1c1a34');
        for (let i = 0; i < 3; i++) p.set(4 + i * 4, 9, (i + f) % 2 ? '#ff5a4a' : '#7a1f2a');
        p.ellipse(8, 13, 2, 1, f % 2 ? '#ffe14a' : '#ff9a1e');
        return p.outline(OUT).canvas();
    }

    const DIVER_PAL = { o: OUT, V: '#e354d6', v: '#8f2aa0', W: '#ffc0f4', e: '#fff36a' };
    const DIVER = [
        '10.4o4.',
        '6.4o4Voo2.',
        '3.3o8Vvoo.',
        '.oo3W8Vvvo.',
        'oeW12Vvvo',
        '.oo3V8vvvo.',
        '3.3o8vvoo.',
        '6.4o4voo2.',
        '10.4o4.'
    ];

    const TANK_PAL = { o: OUT, p: '#8d5fd3', P: '#c9a2ff', q: '#4b2f86', m: '#aab2cc', e: '#ff4060', k: '#1b1b30', g: '#6a7090' };
    const TANK = [
        '11.8o9.',
        '10.o8Po8.',
        '.9oe8pqo7.',
        'o9mp8pqo7.',
        '.9oq8pqqo6.',
        '4.20o4.',
        '3.o20Po3.',
        '2.o4P14p4qo2.',
        '2.o22qo2.',
        '.26o.',
        'o26ko',
        'okgkkgkkgkkgkkgkkgkkgkkgkkko',
        'o26ko',
        '.26o.'
    ];

    const MINE = ['5.e5.', '4.ooo4.', '2.oo3moo2.', '.o7mo.', 'o2m5d2mo', 'o9do', '11o'];

    const RAMMER_PAL = { o: OUT, E: '#ff5a5a', e: '#b3243f', c: '#2a8ac0', w: '#8fe6ff', y: '#fff27a', k: '#1b1b30' };
    const RAMMER = [
        '8.8o8.',
        '6.oo3c5woo6.',
        '3.3o12Eooo3.',
        '.oo18Eoo.',
        'oEE18eEyo',
        'o22eo',
        '.oo5k4e5k4eoo.',
        '3.18o3.'
    ];

    function boss(f) {
        const p = new Px(111, 46), cx = 55;
        const dome = ['#0c3a2c', '#1e6a4a', '#3aa66a', '#7fe08a', '#d8ffc0'];
        p.ellipse(cx, 16, 30, 14, (x, y, a, b) => lit(a, b, dome, 0.75, 0.38));
        for (let i = -2; i <= 2; i++) p.line(cx + i * 11, 4 + Math.abs(i) * 2, cx + i * 14, 15, '#0c3a2c');
        p.ellipse(cx, 24, 54, 9, (x, y) => y <= 18 ? '#dfe4f6' : y <= 21 ? '#a9b0d2' : y <= 24 ? '#7a81aa' : y <= 28 ? '#555b84' : '#383c60');
        for (let x = 10; x <= 100; x += 9) if (Math.abs(x - cx) > 3) p.rect(x, 20, 1, 2, '#555b84');
        for (let i = 0; i < 13; i++) p.set(7 + i * 8, 25, (i + f) % 4 === 0 ? '#fff27a' : '#e8483a');
        for (let i = 0; i < 13; i++) p.set(8 + i * 8, 25, (i + f) % 4 === 0 ? '#fff27a' : '#e8483a');
        p.ellipse(cx, 32, 26, 6, (x, y) => y <= 30 ? '#3c4064' : y <= 34 ? '#2c2f50' : '#1e2038');
        p.ellipse(cx, 38, 9, 5, (x, y, a, b) => {
            const d = a * a + b * b;
            return d < 0.2 ? (f % 2 ? '#ffffff' : '#ffd0ff') : d < 0.6 ? '#ff5ad8' : '#a02a9a';
        });
        return p.outline(OUT).canvas();
    }

    /* ---------- generated scenery ---------- */

    art.boulder = function (w, h, seed, ramp, o) {
        o = o || {};
        const rot = o.rot || 0, round = !!o.round;
        const p = new Px(w, h), n3 = MP.noise3(seed), r = MP.rng(seed * 7919 + 13), lump = [];
        for (let i = 0; i < 6; i++) lump.push(r());
        const lumpAt = function (a) {
            const t = ((a / (Math.PI * 2)) % 1 + 1) % 1 * 6, i = Math.floor(t);
            let f = t - i;
            f = f * f * (3 - 2 * f);
            return lump[i % 6] * (1 - f) + lump[(i + 1) % 6] * f;
        };
        const cx = (w - 1) / 2, cy = round ? (h - 1) / 2 : h * 0.57, rx = w / 2, ry = round ? h / 2 : h * 0.59;
        const amp = round ? 0.12 : 0.22, cr = Math.cos(-rot), sr = Math.sin(-rot), nc = ramp.length;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            const nx = (x - cx) / rx, ny = (y - cy) / ry, d = Math.hypot(nx, ny);
            const lim = 1 - amp * lumpAt(Math.atan2(ny, nx) - rot);
            if (d > lim) continue;
            const q = d / lim, nz = Math.sqrt(Math.max(0, 1 - q * q));
            const ux = nx * cr - ny * sr, uy = nx * sr + ny * cr;
            const b = n3(ux * 2.3 + 9, uy * 2.3 + 9, nz * 2.3) - 0.5;
            let s = (nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) * 0.6 + 0.42 + b * 0.6;
            if (n3(ux * 5 + 40, uy * 5 + 3, nz * 5) > 0.7) s -= 0.2;
            p.d[y * w + x] = MP.c32(ramp[clamp((s * nc) | 0, 0, nc - 1)]);
        }
        for (let i = 0; i < (o.cracks || 0); i++) {
            let x = cx + (r() - 0.5) * w * 0.3, y = cy - h * 0.1 + (r() - 0.5) * h * 0.3, a = r() * Math.PI * 2;
            for (let k = 0; k < Math.max(w, h) * 0.6; k++) {
                if (p.get(Math.round(x), Math.round(y))) p.set(x, y, ramp[0]);
                a += (r() - 0.5) * 1.4;
                x += Math.cos(a);
                y += Math.sin(a);
            }
        }
        const dark = MP.mix(ramp[0], '#000008', 0.35);
        p.edge(dark);
        return o.px ? p : p.canvas();
    };

    art.hole = function (w, ramp, glow) {
        const rx = w / 2, ry = Math.round(w * 0.18) + 1, h = ry * 2 + 3, p = new Px(w, h);
        const cx = (w - 1) / 2, cy = ry + 1, D = ry * 0.9;
        const inE = function (x, y, oy, k) {
            const a = (x - cx) / (rx * k), b = (y - cy - oy) / (ry * k);
            return a * a + b * b <= 1;
        };
        const pit = MP.mix(ramp[0], '#000004', 0.7);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            if (!inE(x, y, 0, 1)) {
                if (y < cy && inE(x, y + 1, 0, 1)) p.set(x, y, ramp[6]);
                continue;
            }
            let c;
            if (inE(x, y, D, 0.96)) {
                c = glow ? (inE(x, y, D + 1.5, 0.7) ? glow[1] : glow[0]) : pit;
            } else {
                const t = (x - cx) / rx, top = cy - ry * Math.sqrt(Math.max(0, 1 - t * t));
                c = y - top < 1.6 ? ramp[3] : t > 0.3 ? ramp[2] : t < -0.5 ? ramp[0] : ramp[1];
            }
            p.set(x, y, c);
        }
        const c = p.canvas();
        c.cy = cy;
        return c;
    };

    function shard(p, cx, by, hw, hh, c) {
        for (let y = 0; y < hh; y++) {
            const t = y / hh, w = t < 0.3 ? hw * t / 0.3 : hw * (1 - 0.3 * (t - 0.3) / 0.7), yy = by - hh + 1 + y;
            for (let x = -Math.round(w); x <= Math.round(w); x++) p.set(cx + x, yy, x < -w * 0.2 ? c[0] : x > w * 0.35 ? c[2] : c[1]);
        }
        p.set(cx, by - hh + 1, c[3]);
    }

    art.prop = function (type, th, seed) {
        const R = th.rock;
        let p;
        switch (type) {
            case 'rockS': return art.boulder(11, 8, seed, R);
            case 'rockM': return art.boulder(18, 12, seed, R);
            case 'spire': return art.boulder(8, 20, seed, R);
            case 'mesa': return art.boulder(26, 11, seed, R);
            case 'mast':
                p = new Px(7, 20);
                p.rect(3, 3, 1, 17, '#8a92ac');
                p.rect(1, 7, 5, 1, '#aab2c5');
                p.rect(2, 11, 3, 1, '#aab2c5');
                p.rect(2, 19, 3, 1, '#5b6280');
                p.rect(3, 1, 1, 2, '#ff4050');
                break;
            case 'flag':
                p = new Px(10, 15);
                p.rect(1, 0, 1, 15, '#c8cedb');
                for (let y = 1; y <= 5; y++) p.rect(2, y, 7, 1, y % 2 ? '#f2f4f8' : '#e8384a');
                p.rect(2, 1, 3, 3, '#2f5fc4');
                break;
            case 'dome':
                p = new Px(23, 11);
                p.ellipse(11, 10, 10, 9, (x, y, a, b) => y > 10 ? 0 : lit(a, b * 0.9, ['#4a5576', '#7783a2', '#a9b2c8', '#d6dcea', '#ffffff'], 0.7, 0.45));
                for (let i = 0; i < 4; i++) p.set(5 + i * 4, 8, '#ffe27a');
                p.rect(1, 10, 21, 1, '#343d5c');
                break;
            case 'crystal':
                p = new Px(15, 21);
                shard(p, 4, 20, 2, 12, [R[4], R[3], R[2], '#ffffff']);
                shard(p, 11, 20, 2, 9, [R[4], R[3], R[2], '#ffffff']);
                shard(p, 7, 20, 3, 20, [R[4], R[3], R[1], '#ffffff']);
                break;
            case 'pylon':
                p = new Px(5, 22);
                p.rect(1, 2, 3, 20, '#1a0e36');
                p.rect(1, 2, 1, 20, '#3a2470');
                p.rect(2, 4, 1, 14, '#40e0ff');
                p.rect(0, 0, 5, 2, '#ff4ad8');
                p.rect(0, 21, 5, 1, '#3a2470');
                break;
            case 'ruin':
                p = new Px(10, 15);
                for (let x = 1; x < 9; x++) {
                    const top = 2 + ((x * 5 + seed) % 5);
                    p.rect(x, top, 1, 15 - top, x < 3 ? '#5a3a9a' : x > 6 ? '#22124a' : '#3a2470');
                }
                p.rect(0, 13, 10, 2, '#22124a');
                p.rect(4, 7, 2, 3, '#ff4ad8');
                break;
            case 'vent':
                p = new Px(17, 9);
                for (let y = 1; y < 9; y++) {
                    const hw = 2 + y;
                    for (let x = 8 - hw; x <= 8 + hw; x++) p.set(x, y, x < 8 - hw * 0.3 ? R[3] : x > 8 + hw * 0.4 ? R[0] : R[1]);
                }
                p.rect(6, 0, 5, 1, '#ffd84a');
                p.rect(6, 1, 5, 1, '#ff6a1a');
                p.set(8, 2, '#ff6a1a');
                p.set(8, 3, '#ff6a1a');
                break;
            case 'pod':
                p = new Px(11, 15);
                p.ellipse(5, 8, 4.4, 6.4, (x, y, a, b) => lit(a, b, ['#0c2018', '#1e4030', '#3a6a4a', '#6aa068', '#c0e8a0'], 0.7, 0.4));
                p.set(4, 6, '#ff6ad5');
                p.set(6, 9, '#ff6ad5');
                p.set(3, 10, '#ff6ad5');
                break;
            case 'stalk':
                p = new Px(7, 21);
                for (let y = 5; y < 21; y++) p.set(3 + Math.round(Math.sin(y * 0.45 + seed) * 1.1), y, y % 3 ? '#2e6a4a' : '#4a8c60');
                p.ellipse(3, 3, 2.4, 2.4, (x, y, a, b) => (a < 0 && b < 0) ? '#ffd0ff' : '#ff5ad8');
                break;
            default:
                return art.boulder(11, 8, seed, R);
        }
        return p.outline(MP.mix(R[0], '#000008', 0.4)).canvas();
    };

    const glows = {};
    art.glow = function (r, color) {
        const key = r + color;
        let c = glows[key];
        if (c) return c;
        c = glows[key] = MP.canvas(r * 2 + 1, r * 2 + 1);
        c.ctx.fillStyle = color;
        for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
            const d = Math.hypot(x, y) / (r + 0.3);
            if (d > 1) continue;
            c.ctx.globalAlpha = d < 0.35 ? 0.5 : d < 0.65 ? 0.26 : 0.11;
            c.ctx.fillRect(x + r, y + r, 1, 1);
        }
        return c;
    };

    function logo() {
        const w = 196, h = 64, m = MP.canvas(w, h);
        MP.text(m.ctx, 'MOON', (w - 6) / 2, 0, { scale: 6, align: 'center' });
        MP.text(m.ctx, 'PATROOOL', (w - 6) / 2, 37, { scale: 4, align: 'center' });
        const face = MP.canvas(w, h), f = face.ctx;
        f.drawImage(m, 0, 0);
        f.globalCompositeOperation = 'source-atop';
        const bands = ['#fffbe0', '#ffe27a', '#ffb53e', '#ff7a3a', '#f0436a'];
        for (let i = 0; i < 5; i++) {
            f.fillStyle = bands[i];
            f.fillRect(0, i * 6, w, 6);
            f.fillRect(0, 37 + i * 4, w, 4);
        }
        const out = MP.canvas(w, h), x = out.ctx, edge = MP.tint(m, OUT);
        const ext = [MP.tint(m, '#2a0c40'), MP.tint(m, '#4a1466'), MP.tint(m, '#6e1f86'), MP.tint(m, '#9a2c9a')];
        for (let dy = -1; dy <= 6; dy++) for (let dx = -1; dx <= 6; dx++) x.drawImage(edge, dx + 1, dy + 1);
        for (let i = 4; i >= 1; i--) x.drawImage(ext[4 - i], i + 1, i + 1);
        x.drawImage(face, 1, 1);
        return out;
    }

    art.build = function () {
        art.buggy = spr(BUGGY, BUGGY_PAL).canvas();
        art.wheels = [];
        for (let i = 0; i < 8; i++) art.wheels.push(wheel(i * Math.PI / 8));
        art.headlight = headlight();
        art.life = spr(['2.ooo4.', '.oOOcoo2.', 'oOOOOOOOo', '.oko.oko.'], BUGGY_PAL).canvas();

        art.shotF = spr(['2.4y.', '2yY4W', '2.4y.'], { y: '#ff9a1e', Y: '#ffe27a', W: '#ffffff' }).canvas();
        art.shotU = spr(['.W.', 'yWy', 'yWy', 'yWy', 'yYy', '.y.', '.y.'], { y: '#ff9a1e', Y: '#ffe27a', W: '#ffffff' }).canvas();
        art.muzzle = spr(['..y..', '.yWy.', 'yWWWy', '.yWy.', '..y..'], { y: '#ffe27a', W: '#ffffff' }).canvas();

        art.saucer = [0, 1, 2, 3].map(saucer);
        art.orb = [0, 1].map(orb);
        art.diver = spr(DIVER, DIVER_PAL).canvas();
        art.tank = spr(TANK, TANK_PAL).canvas();
        art.mine = ['#ff3048', '#ffd6d6'].map(e => spr(MINE, { o: OUT, m: '#b9c0d6', d: '#5b6280', e: e }).canvas());
        art.rammer = spr(RAMMER, RAMMER_PAL).canvas();
        art.boss = [0, 1, 2, 3].map(boss);

        const bombPal = { o: OUT, R: '#ff7a6a', r: '#c22a44', y: '#fff27a' };
        art.bomb = [spr(['.ooo.', 'oRRro', 'oRyro', 'orrro', '.oro.', '..o..'], bombPal).canvas(),
            spr(['.ooo.', 'oRRro', 'oRrro', 'orrro', '.oro.', '..o..'], bombPal).canvas()];
        const cbPal = { o: OUT, G: '#aab2cc', g: '#6a7090', d: '#33384f', y: '#ffe14a', x: '#ff5a4a' };
        art.cbomb = [spr(['2.ooo2.', '.oGGgo.', 'oGGgggo', 'oGgyggo', 'oggggdo', '.ogddo.', '2.ooo2.'], cbPal).canvas(),
            spr(['2.ooo2.', '.oGGgo.', 'oGGgggo', 'oGgxggo', 'oggggdo', '.ogddo.', '2.ooo2.'], cbPal).canvas()];
        art.shell = spr(['.4o.', 'wYYyro', '.4o.'], { o: OUT, w: '#ffffff', Y: '#ffe27a', y: '#ff9a1e', r: '#e8384a' }).canvas();
        art.orbShot = spr(['.pp.', 'pWWp', 'pWWp', '.pp.'], { p: '#ff5ad8', W: '#ffffff' }).canvas();

        const mr = ['#3a1408', '#8a2a10', '#e0601a', '#ffb03a', '#fff0a0'];
        art.meteor = [0, 1, 2, 3].map(i => art.boulder(11, 11, 77, mr, { round: true, rot: i * Math.PI / 2 }));

        art.fade = [];
        const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
        for (let i = 0; i <= 16; i++) {
            const c = MP.canvas(4, 4);
            c.ctx.fillStyle = '#05040c';
            for (let k = 0; k < 16; k++) if (B[k] < i) c.ctx.fillRect(k & 3, k >> 2, 1, 1);
            art.fade.push(c.ctx.createPattern(c, 'repeat'));
        }
        art.logo = logo();
    };
})();
