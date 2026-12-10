(function () {
    'use strict';

    const MP = window.MP = {};

    MP.W = 384;
    MP.H = 216;
    MP.HORIZON = 122;
    MP.LANE = 176;
    MP.LANE_H = MP.LANE - MP.HORIZON;
    MP.FOCAL = 150;

    MP.clamp = (v, a, b) => v < a ? a : v > b ? b : v;
    MP.lerp = (a, b, t) => a + (b - a) * t;

    MP.rng = function (seed) {
        let s = seed >>> 0;
        return function () {
            s = (s + 0x6D2B79F5) >>> 0;
            let t = s;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    };

    MP.hash = function (a, b, c) {
        let h = (Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul(b | 0, 0x165667b1) ^ Math.imul(c | 0, 0x9e3779b1)) >>> 0;
        h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
        h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
        return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    };

    MP.pickW = function (list, r) {
        let total = 0;
        for (const e of list) total += e[1];
        let v = r() * total;
        for (const e of list) { v -= e[1]; if (v < 0) return e[0]; }
        return list[list.length - 1][0];
    };

    const smooth = f => f * f * (3 - 2 * f);

    MP.noise1 = function (seed, cells) {
        const r = MP.rng(seed), v = [];
        for (let i = 0; i < cells; i++) v.push(r());
        return function (x) {
            const p = (x % 1 + 1) % 1 * cells, i = Math.floor(p), s = smooth(p - i);
            return v[i % cells] * (1 - s) + v[(i + 1) % cells] * s;
        };
    };

    MP.noise2 = function (seed, n) {
        const r = MP.rng(seed), v = new Float32Array(n * n);
        for (let i = 0; i < v.length; i++) v[i] = r();
        const w = i => ((i % n) + n) % n;
        return function (x, y) {
            const xi = Math.floor(x), yi = Math.floor(y), sx = smooth(x - xi), sy = smooth(y - yi);
            const x0 = w(xi), x1 = w(xi + 1), y0 = w(yi) * n, y1 = w(yi + 1) * n;
            return (v[y0 + x0] * (1 - sx) + v[y0 + x1] * sx) * (1 - sy) + (v[y1 + x0] * (1 - sx) + v[y1 + x1] * sx) * sy;
        };
    };

    MP.noise3 = function (seed) {
        const h = (x, y, z) => MP.hash(x + seed * 131, y, z);
        return function (x, y, z) {
            const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
            const sx = smooth(x - xi), sy = smooth(y - yi), sz = smooth(z - zi);
            const l = (a, b, t) => a + (b - a) * t;
            return l(
                l(l(h(xi, yi, zi), h(xi + 1, yi, zi), sx), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), sx), sy),
                l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), sx), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), sx), sy),
                sz);
        };
    };

    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    MP.bayer = (x, y) => (BAYER[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

    MP.rgb = function (hex) {
        if (hex.length === 4) return [parseInt(hex[1] + hex[1], 16), parseInt(hex[2] + hex[2], 16), parseInt(hex[3] + hex[3], 16)];
        return [parseInt(hex.substr(1, 2), 16), parseInt(hex.substr(3, 2), 16), parseInt(hex.substr(5, 2), 16)];
    };
    const h2 = v => (v < 16 ? '0' : '') + v.toString(16);
    MP.hex = (r, g, b) => '#' + h2(MP.clamp(Math.round(r), 0, 255)) + h2(MP.clamp(Math.round(g), 0, 255)) + h2(MP.clamp(Math.round(b), 0, 255));
    MP.mix = function (a, b, t) {
        const A = MP.rgb(a), B = MP.rgb(b);
        return MP.hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
    };
    const c32cache = {};
    MP.c32 = function (c) {
        if (typeof c === 'number') return c;
        let v = c32cache[c];
        if (v === undefined) {
            const k = MP.rgb(c);
            v = c32cache[c] = ((255 << 24) | (k[2] << 16) | (k[1] << 8) | k[0]) >>> 0;
        }
        return v;
    };
    MP.gradient = function (stops, t) {
        if (t <= stops[0][0]) return stops[0][1];
        for (let i = 1; i < stops.length; i++) {
            if (t <= stops[i][0]) return MP.mix(stops[i - 1][1], stops[i][1], (t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
        }
        return stops[stops.length - 1][1];
    };

    MP.canvas = function (w, h) {
        const c = document.createElement('canvas');
        c.width = Math.max(1, w);
        c.height = Math.max(1, h);
        c.ctx = c.getContext('2d');
        c.ctx.imageSmoothingEnabled = false;
        return c;
    };

    class Px {
        constructor(w, h) {
            this.w = w;
            this.h = h;
            this.d = new Uint32Array(w * h);
        }
        static rows(rows, pal) {
            const w = rows.reduce((m, r) => Math.max(m, r.length), 0), p = new Px(w, rows.length);
            rows.forEach((row, y) => {
                if (row.length !== w) console.warn('sprite row ' + y + ' is ' + row.length + ' wide, expected ' + w, rows);
                for (let x = 0; x < row.length; x++) {
                    const c = pal[row[x]];
                    if (c) p.d[y * w + x] = MP.c32(c);
                }
            });
            return p;
        }
        set(x, y, c) {
            x = Math.round(x); y = Math.round(y);
            if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = MP.c32(c);
        }
        get(x, y) {
            return (x >= 0 && y >= 0 && x < this.w && y < this.h) ? this.d[y * this.w + x] : 0;
        }
        rect(x, y, w, h, c) {
            for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.set(i, j, c);
        }
        ellipse(cx, cy, rx, ry, c) {
            const fn = typeof c === 'function' ? c : null;
            for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
                for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
                    const a = (x - cx) / (rx + 0.4), b = (y - cy) / (ry + 0.4);
                    if (a * a + b * b > 1) continue;
                    const col = fn ? fn(x, y, a, b) : c;
                    if (col) this.set(x, y, col);
                }
            }
        }
        line(x0, y0, x1, y1, c) {
            const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
            for (let i = 0; i <= n; i++) this.set(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c);
        }
        outline(c) {
            const src = this.d.slice(), k = MP.c32(c), w = this.w, h = this.h;
            const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h) ? src[y * w + x] : 0;
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                if (!src[y * w + x] && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) this.d[y * w + x] = k;
            }
            return this;
        }
        edge(c, test) {
            const src = this.d.slice(), k = MP.c32(c), w = this.w, h = this.h;
            const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h) ? src[y * w + x] : 0;
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                if (src[y * w + x] && (!at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1)) && (!test || test(x, y))) this.d[y * w + x] = k;
            }
            return this;
        }
        blit(src, dx, dy) {
            for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) {
                const c = src.d[y * src.w + x];
                if (c) this.set(dx + x, dy + y, c);
            }
            return this;
        }
        flipX() {
            const p = new Px(this.w, this.h);
            for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) p.d[y * this.w + (this.w - 1 - x)] = this.d[y * this.w + x];
            return p;
        }
        canvas() {
            const c = MP.canvas(this.w, this.h), img = c.ctx.createImageData(this.w, this.h);
            new Uint32Array(img.data.buffer).set(this.d);
            c.ctx.putImageData(img, 0, 0);
            return c;
        }
    }
    MP.Px = Px;

    MP.tint = function (src, color, alpha) {
        const c = MP.canvas(src.width, src.height);
        c.ctx.drawImage(src, 0, 0);
        c.ctx.globalCompositeOperation = 'source-atop';
        c.ctx.globalAlpha = alpha === undefined ? 1 : alpha;
        c.ctx.fillStyle = color;
        c.ctx.fillRect(0, 0, c.width, c.height);
        return c;
    };
    const whites = new WeakMap();
    MP.white = function (src) {
        let c = whites.get(src);
        if (!c) { c = MP.tint(src, '#ffffff'); whites.set(src, c); }
        return c;
    };
    MP.scaled = function (src, s) {
        const c = MP.canvas(Math.max(1, Math.round(src.width * s)), Math.max(1, Math.round(src.height * s)));
        c.ctx.drawImage(src, 0, 0, c.width, c.height);
        return c;
    };

    const FONT = {
        'A': '01110 10001 11111 10001 10001', 'B': '11110 10001 11110 10001 11110', 'C': '01111 10000 10000 10000 01111',
        'D': '11110 10001 10001 10001 11110', 'E': '11111 10000 11110 10000 11111', 'F': '11111 10000 11110 10000 10000',
        'G': '01111 10000 10011 10001 01111', 'H': '10001 10001 11111 10001 10001', 'I': '111 010 010 010 111',
        'J': '00111 00010 00010 10010 01100', 'K': '10001 10010 11100 10010 10001', 'L': '10000 10000 10000 10000 11111',
        'M': '10001 11011 10101 10001 10001', 'N': '10001 11001 10101 10011 10001', 'O': '01110 10001 10001 10001 01110',
        'P': '11110 10001 11110 10000 10000', 'Q': '01110 10001 10101 10010 01101', 'R': '11110 10001 11110 10010 10001',
        'S': '01111 10000 01110 00001 11110', 'T': '11111 00100 00100 00100 00100', 'U': '10001 10001 10001 10001 01110',
        'V': '10001 10001 10001 01010 00100', 'W': '10001 10001 10101 11011 10001', 'X': '10001 01010 00100 01010 10001',
        'Y': '10001 01010 00100 00100 00100', 'Z': '11111 00010 00100 01000 11111',
        '0': '01110 10011 10101 11001 01110', '1': '00100 01100 00100 00100 01110', '2': '11110 00001 01110 10000 11111',
        '3': '11110 00001 01110 00001 11110', '4': '10010 10010 11111 00010 00010', '5': '11111 10000 11110 00001 11110',
        '6': '01110 10000 11110 10001 01110', '7': '11111 00001 00010 00100 00100', '8': '01110 10001 01110 10001 01110',
        '9': '01110 10001 01111 00001 01110',
        ' ': '000 000 000 000 000', '.': '0 0 0 0 1', ',': '00 00 00 01 10', '!': '1 1 1 0 1', '?': '11110 00001 00110 00000 00100',
        '-': '000 000 111 000 000', '+': '000 010 111 010 000', ':': '0 1 0 1 0', '/': '00001 00010 00100 01000 10000',
        '\'': '1 1 0 0 0', '<': '001 010 100 010 001', '>': '100 010 001 010 100', '(': '01 10 10 10 01', ')': '10 01 01 01 10',
        '=': '000 111 000 111 000', '*': '00000 01010 00100 01010 00000', '%': '11001 11010 00100 01011 10011'
    };
    const glyphs = {};
    for (const ch in FONT) {
        const rows = FONT[ch].split(' ');
        glyphs[ch] = { w: rows[0].length, rows: rows };
    }
    const atlases = {};
    function atlas(color) {
        let a = atlases[color];
        if (a) return a;
        let w = 0;
        for (const ch in glyphs) w += glyphs[ch].w + 1;
        const cv = MP.canvas(w, 5), pos = {};
        let x = 0;
        cv.ctx.fillStyle = color;
        for (const ch in glyphs) {
            const g = glyphs[ch];
            pos[ch] = x;
            for (let r = 0; r < 5; r++) for (let c = 0; c < g.w; c++) if (g.rows[r][c] === '1') cv.ctx.fillRect(x + c, r, 1, 1);
            x += g.w + 1;
        }
        return atlases[color] = { cv: cv, pos: pos };
    }
    MP.textW = function (s, sc) {
        s = String(s).toUpperCase();
        let w = 0;
        for (const ch of s) w += (glyphs[ch] || glyphs['?']).w + 1;
        return (w - 1) * (sc || 1);
    };
    function run(ctx, s, x, y, sc, color) {
        const a = atlas(color);
        for (const c of s) {
            const ch = glyphs[c] ? c : '?', g = glyphs[ch];
            if (ch !== ' ') ctx.drawImage(a.cv, a.pos[ch], 0, g.w, 5, x, y, g.w * sc, 5 * sc);
            x += (g.w + 1) * sc;
        }
    }
    MP.text = function (ctx, s, x, y, o) {
        o = o || {};
        s = String(s).toUpperCase();
        const sc = o.scale || 1, w = MP.textW(s, sc);
        if (o.align === 'center') x -= w / 2; else if (o.align === 'right') x -= w;
        x = Math.round(x); y = Math.round(y);
        if (o.shadow) run(ctx, s, x + sc, y + sc, sc, o.shadow);
        run(ctx, s, x, y, sc, o.color || '#ffffff');
        return w;
    };

    const KEYS = {
        ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
        Space: 'jump', ArrowUp: 'jump', KeyW: 'jump',
        KeyF: 'fire', KeyX: 'fire', KeyJ: 'fire', KeyZ: 'fire',
        Enter: 'start', KeyP: 'pause', Escape: 'pause', KeyM: 'mute'
    };
    const I = MP.input = { down: {}, hit: {} };
    I.press = function (a) {
        if (!I.down[a]) I.hit[a] = true;
        I.down[a] = true;
    };
    I.release = function (a) { I.down[a] = false; };
    I.endFrame = function () { I.hit = {}; };
    window.addEventListener('keydown', function (e) {
        const a = KEYS[e.code];
        if (!a || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        if (!e.repeat) I.press(a);
    });
    window.addEventListener('keyup', function (e) {
        const a = KEYS[e.code];
        if (a) I.release(a);
    });
    window.addEventListener('blur', function () { I.down = {}; });
})();
