(function () {
    'use strict';

    const MP = window.MP, W = MP.W, H = MP.H, LANE = MP.LANE, HORIZON = MP.HORIZON, clamp = MP.clamp, lerp = MP.lerp;
    const I = MP.input, A = MP.audio, art = MP.art, world = MP.world, text = MP.text;
    const rnd = Math.random;

    const SLOW = 70, CRUISE = 112, FAST = 168, ACC = 180;
    const JUMP_V = 205, GRAV = 620, JUMP_CUT = 80;
    const SX_MIN = 40, SX_MAX = 130;
    const WHEEL_X = [7, 17, 30];
    const ROCK = [{ w: 14, h: 12, hp: 1, score: 100 }, { w: 20, h: 18, hp: 2, score: 200 }, { w: 28, h: 27, hp: 3, score: 300 }];
    const ROLLER = [{ d: 15, hp: 1, score: 200 }, { d: 21, hp: 2, score: 400 }];
    const SHADOW = '#05040c';
    const FIRE = ['#ffffff', '#ffe27a', '#ffb03a', '#ff6a1a', '#c2400e'];
    const LETTERS = 'ABCDEFGH';

    let cv, ctx, last = 0;

    const G = MP.game = {
        state: 'title', t: 0, st: 0, paused: false,
        level: 0, loop: 0, score: 0, hi: 0, lives: 3, nextLife: 20000,
        camX: 0, speed: 0, lv: null, spawnIdx: 0, evIdx: 0, cp: 0, levelTime: 0, aggro: 1,
        b: null, obs: [], holes: [], en: [], shots: [], eshots: [], parts: [], pops: [],
        shake: 0, inv: 0, fade: 1, fadeDir: -1, fadeFn: null, banner: null, boss: null, bonus: null, fillNext: 0
    };
    try { G.hi = parseInt(localStorage.getItem('mp2.hi'), 10) || 0; } catch (e) { /* storage unavailable */ }

    const pad = (n, l) => String(n).padStart(l, '0');
    const overlap = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    const newBuggy = () => ({ sx: 70, y: 0, vy: 0, ground: true, rot: 0, cool: 0, jbuf: 0, sq: 0, mf: 0, mu: 0, dust: 0 });
    const buggyRect = () => [G.b.sx + 4, LANE - 17 - G.b.y, G.b.sx + 36, LANE - 1 - G.b.y];

    /* ---------- flow ---------- */

    function fadeTo(fn) {
        if (G.fadeDir > 0) return;
        G.fadeDir = 1;
        G.fadeFn = fn;
    }

    function setBanner(title, sub, dur) {
        G.banner = { title: title, sub: sub, t: 0, dur: dur || 2.4 };
    }

    function clearStage() {
        G.obs = [];
        G.holes = [];
        G.en = [];
        G.shots = [];
        G.eshots = [];
        G.parts = [];
        G.pops = [];
        G.boss = null;
    }

    function resetStage(cp) {
        clearStage();
        G.cp = cp;
        G.camX = cp === 0 ? 0 : G.lv.cps[cp - 1] - 100;
        G.spawnIdx = G.lv.items.findIndex(it => it.x > G.camX - 30);
        if (G.spawnIdx < 0) G.spawnIdx = G.lv.items.length;
        G.evIdx = G.lv.events.findIndex(it => it.x > G.camX + 110);
        if (G.evIdx < 0) G.evIdx = G.lv.events.length;
        G.b = newBuggy();
        G.speed = CRUISE;
        G.inv = 2;
        G.state = 'play';
        G.st = 0;
        A.playMusic(G.lv.def.music);
    }

    function loadLevel(idx) {
        G.level = idx;
        G.lv = MP.buildLevel(idx, G.loop);
        G.aggro = 1 + idx * 0.07 + G.loop * 0.25;
        G.levelTime = 0;
        world.load(G.lv.def.theme);
        resetStage(0);
        setBanner('STAGE ' + (idx + 1), G.lv.def.name, 2.6);
    }

    function newGame() {
        G.score = 0;
        G.lives = 3;
        G.loop = 0;
        G.nextLife = 20000;
        loadLevel(0);
    }

    function toTitle() {
        clearStage();
        world.load(0);
        G.state = 'title';
        G.st = 0;
        G.b = newBuggy();
        G.speed = 0;
        G.banner = null;
        A.playMusic('title');
    }

    function addScore(n, x, y, label) {
        G.score += n;
        if (G.score > G.hi) {
            G.hi = G.score;
            try { localStorage.setItem('mp2.hi', String(G.hi)); } catch (e) { /* storage unavailable */ }
        }
        if (G.score >= G.nextLife) {
            G.nextLife += 20000;
            G.lives++;
            A.jingle('life');
            G.pops.push({ x: G.b.sx + 20, y: LANE - 34, txt: '1UP', t: 0, c: '#5affa0' });
        }
        if (x !== undefined) G.pops.push({ x: x, y: y, txt: label || String(n), t: 0, c: '#ffe27a' });
    }

    function levelClear() {
        if (G.state !== 'play') return;
        G.state = 'clear';
        G.st = 0;
        G.en = [];
        G.eshots = [];
        const par = G.lv.end / CRUISE * 1.12;
        G.bonus = { clear: 1000 * (G.level + 1), time: Math.max(0, Math.round((par - G.levelTime) * 10)) * 10 };
        addScore(G.bonus.clear + G.bonus.time);
        A.stopMusic();
        A.jingle('clear');
    }

    /* ---------- effects ---------- */

    function part(o) {
        if (G.parts.length > 420) return;
        o.t = 0;
        G.parts.push(o);
    }

    function boom(x, y, sz, cols, world_) {
        const wd = world_ !== false;
        part({ k: 'flash', x: x, y: y, r: sz, life: 0.2 + sz * 0.006, w: wd });
        for (let i = 0; i < sz * 1.3; i++) {
            const a = rnd() * Math.PI * 2, sp = 30 + rnd() * (60 + sz * 4);
            part({ k: 'px', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, g: 300, life: 0.35 + rnd() * 0.6, c: cols[Math.floor(rnd() * cols.length)], s: rnd() < 0.3 ? 2 : 1, w: wd, bounce: true });
        }
        for (let i = 0; i < sz / 4; i++) {
            part({ k: 'smoke', x: x + (rnd() - 0.5) * sz, y: y + (rnd() - 0.5) * sz * 0.6, vx: (rnd() - 0.5) * 16, vy: -12 - rnd() * 16, g: 0, r: sz * (0.2 + rnd() * 0.25), life: 0.5 + rnd() * 0.5, w: wd });
        }
        if (y > LANE - 26) part({ k: 'ring', x: x, y: LANE + 1, r: 3, vr: 70 + sz * 2.5, life: 0.36, w: wd });
        G.shake = Math.max(G.shake, Math.min(9, sz * 0.3));
    }

    function sparks(x, y, cols, n) {
        for (let i = 0; i < n; i++) {
            const a = rnd() * Math.PI * 2, sp = 20 + rnd() * 70;
            part({ k: 'px', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, g: 240, life: 0.2 + rnd() * 0.3, c: cols[Math.floor(rnd() * cols.length)], s: 1, w: true });
        }
    }

    function disc(x, y, r, c) {
        ctx.fillStyle = c;
        for (let dy = -r; dy <= r; dy++) {
            const w = Math.floor(Math.sqrt(r * r - dy * dy) + 0.4);
            ctx.fillRect(x - w, y + dy, w * 2 + 1, 1);
        }
    }

    function ell(x, y, rx, ry, c) {
        ctx.fillStyle = c;
        const n = Math.max(16, Math.round(rx * 4));
        for (let i = 0; i < n; i++) {
            const a = i / n * Math.PI * 2;
            ctx.fillRect(Math.round(x + Math.cos(a) * rx), Math.round(y + Math.sin(a) * ry), 1, 1);
        }
    }

    function shadow(cx, y, rx) {
        if (rx < 2) return;
        ctx.fillStyle = 'rgba(4,4,16,0.42)';
        ctx.fillRect(cx - rx, y, rx * 2, 1);
        ctx.fillRect(cx - rx + 2, y - 1, rx * 2 - 4, 1);
        ctx.fillRect(cx - rx + 2, y + 1, rx * 2 - 4, 1);
    }

    function glow(x, y, r, c) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(art.glow(r, c), x - r, y - r);
        ctx.globalCompositeOperation = 'source-over';
    }

    /* ---------- spawning ---------- */

    function addEnemy(k, delay, o) {
        const d = EN[k], e = Object.assign({ k: k, x: -999, y: -999, w: d.w, h: d.h, hp: d.hp, t: 0, delay: delay || 0, flash: 0, on: false }, o);
        G.en.push(e);
        return e;
    }

    function eshot(k, x, y) {
        const big = k === 'cbomb';
        G.eshots.push({ k: k, x: x, y: y, vy: k === 'shell' ? 0 : 46, w: k === 'shell' ? 6 : big ? 7 : 5, h: k === 'shell' ? 3 : big ? 7 : 6 });
    }

    function addHole(wx, w) {
        const bx = G.camX + G.b.sx;
        if (wx < bx + 62 && wx + w > bx - 30) return false;
        for (const h of G.holes) if (wx < h.x + h.w + 64 && wx + w > h.x - 64) return false;
        for (const o of G.obs) if (wx < o.x + o.w + 50 && wx + w > o.x - 50) return false;
        for (let i = G.spawnIdx; i < G.lv.items.length && G.lv.items[i].x < wx + w + 90; i++) {
            if (G.lv.items[i].x > wx - 90) return false;
        }
        for (const c of G.lv.cps) if (Math.abs(c - wx) < 60) return false;
        G.holes.push({ x: wx, w: w });
        return true;
    }

    function spawn(it) {
        switch (it.k) {
            case 'rock': {
                const d = ROCK[it.s];
                G.obs.push({ k: 'rock', x: it.x, w: d.w, h: d.h, hp: d.hp, max: d.hp, s: it.s, v: Math.floor(MP.hash(it.x, 5, G.level) * 3), score: d.score, flash: 0 });
                break;
            }
            case 'hole': G.holes.push({ x: it.x, w: it.w }); break;
            case 'mine': G.obs.push({ k: 'mine', x: it.x, w: 11, h: 7, hp: 99, score: 0, flash: 0 }); break;
            case 'roller': {
                const d = ROLLER[it.s];
                G.obs.push({ k: 'roller', x: it.x, w: d.d, h: d.d, hp: d.hp, max: d.hp, s: it.s, vx: 46 + it.s * 6, rot: 0, score: d.score, flash: 0 });
                break;
            }
            case 'tank': G.obs.push({ k: 'tank', x: it.x, w: 28, h: 14, hp: 3, max: 3, cool: 0.6, score: 600, flash: 0 }); break;
            case 'rammer': addEnemy('rammer'); break;
            case 'wave':
                if (G.en.length < 5) for (let i = 0; i < it.n; i++) addEnemy(it.kind, i * 0.75);
                break;
            case 'boss':
                addEnemy('boss');
                A.playMusic('boss');
                setBanner('WARNING', 'MOTHERSHIP APPROACHING', 2.4);
                A.sfx('warn');
                break;
        }
    }

    function spawnItems() {
        const items = G.lv.items, ev = G.lv.events;
        while (G.spawnIdx < items.length && items[G.spawnIdx].x <= G.camX + W + 60) spawn(items[G.spawnIdx++]);
        while (G.evIdx < ev.length && ev[G.evIdx].x <= G.camX + G.b.sx + 30) spawn(ev[G.evIdx++]);
        if (G.boss && !G.boss.dying && G.camX > G.fillNext) {
            G.fillNext = G.camX + 360 + rnd() * 220;
            const x = Math.round(G.camX + W + 60);
            spawn(rnd() < 0.5 ? { x: x, k: 'rock', s: 0 } : { x: x, k: 'hole', w: 22 });
        }
    }

    /* ---------- enemies ---------- */

    const EN = {
        saucer: {
            w: 23, h: 13, hp: 1, score: 300, shadow: true,
            init: function (e) {
                e.hx = clamp(G.b.sx + 20 + (rnd() - 0.5) * 220, 24, W - 50);
                e.hy = 26 + rnd() * 34;
                e.x0 = e.hx + (rnd() - 0.5) * 90;
                e.enter = 0;
                e.z = 0.15;
                e.retarget = 1 + rnd();
                e.bomb = 1.1 + rnd() * 1.2;
                e.life = 10 + rnd() * 4;
            },
            update: function (e, dt) {
                if (e.enter < 1) {
                    e.enter = Math.min(1, e.enter + dt / 1.3);
                    const k = e.enter * e.enter * (3 - 2 * e.enter);
                    e.x = lerp(e.x0, e.hx, k);
                    e.y = lerp(HORIZON - 14, e.hy, k);
                    e.z = lerp(0.15, 1, k);
                    return;
                }
                e.life -= dt;
                if (e.life < 0) {
                    e.y -= 60 * dt;
                    e.x += 140 * dt;
                    if (e.y < -20 || e.x > W + 30) e.dead = true;
                    return;
                }
                e.retarget -= dt;
                if (e.retarget < 0) {
                    e.hx = clamp(G.b.sx + 8 + (rnd() - 0.5) * 170, 10, W - 40);
                    e.hy = 24 + rnd() * 38;
                    e.retarget = 1.1 + rnd() * 1.4;
                }
                e.x += clamp((e.hx - e.x) * 1.8, -120, 120) * dt;
                e.y += (e.hy + Math.sin(e.t * 3.2) * 5 - e.y) * Math.min(1, dt * 3);
                e.bomb -= dt * G.aggro;
                if (e.bomb < 0 && G.state === 'play') {
                    e.bomb = 1.5 + rnd() * 1.3;
                    eshot('bomb', e.x + 9, e.y + 11);
                    A.sfx('drop');
                }
            },
            sprite: e => art.saucer[Math.floor(e.t * 9) & 3]
        },
        bomber: {
            w: 17, h: 17, hp: 2, score: 500, shadow: true,
            init: function (e) {
                e.x = W + 20;
                e.y = 20 + rnd() * 20;
                e.hx = W - 60;
                e.hy = e.y;
                e.retarget = 0;
                e.bomb = 1.5;
                e.life = 13;
            },
            update: function (e, dt) {
                e.life -= dt;
                if (e.life < 0) {
                    e.x += 110 * dt;
                    e.y -= 40 * dt;
                    if (e.x > W + 30) e.dead = true;
                    return;
                }
                e.retarget -= dt;
                if (e.retarget < 0) {
                    e.hx = clamp(G.b.sx + 150 + rnd() * 110, 150, W - 30);
                    e.hy = 22 + rnd() * 22;
                    e.retarget = 2 + rnd() * 1.5;
                }
                e.x += clamp((e.hx - e.x) * 1.4, -90, 90) * dt;
                e.y += (e.hy + Math.sin(e.t * 2.4) * 4 - e.y) * Math.min(1, dt * 2.5);
                e.bomb -= dt * G.aggro;
                if (e.bomb < 0 && G.state === 'play' && Math.abs(e.hx - e.x) < 30) {
                    e.bomb = 2.6 + rnd();
                    eshot('cbomb', e.x + 5, e.y + 15);
                    A.sfx('drop');
                }
            },
            sprite: e => art.orb[Math.floor(e.t * 5) & 1]
        },
        diver: {
            w: 18, h: 9, hp: 1, score: 400, shadow: true,
            init: function (e) {
                e.x = W + 14;
                e.y = 20 + rnd() * 26;
                e.mode = 0;
            },
            update: function (e, dt) {
                if (e.mode === 0) {
                    e.x -= 80 * dt;
                    e.y += Math.sin(e.t * 5) * 14 * dt;
                    if (e.x < G.b.sx + 215) { e.mode = 1; A.sfx('dive'); }
                } else if (e.mode === 1) {
                    e.x -= 150 * dt;
                    e.y += 135 * dt;
                    if (e.y >= LANE - 19) { e.y = LANE - 19; e.mode = 2; }
                } else if (e.mode === 2) {
                    e.x -= 185 * dt;
                    if (e.x < G.b.sx - 44) e.mode = 3;
                } else {
                    e.x -= 150 * dt;
                    e.y -= 110 * dt;
                }
                if (rnd() < dt * 30) part({ k: 'px', x: e.x + 18, y: e.y + 4, vx: 20, vy: (rnd() - 0.5) * 20, g: 0, life: 0.25, c: rnd() < 0.5 ? '#ff9af0' : '#8f2aa0', s: 1 });
                if (e.x < -30 || e.y < -20) e.dead = true;
            },
            sprite: () => art.diver
        },
        meteor: {
            w: 11, h: 11, hp: 1, score: 200,
            init: function (e) {
                const T = 1.7;
                e.tx = G.camX + G.b.sx + 110 + rnd() * 170;
                e.wx = e.tx + 150;
                e.y = -14;
                e.vx = -150 / T;
                e.vy = (LANE + 6) / T;
                e.x = e.wx - G.camX - 5;
            },
            update: function (e, dt) {
                e.wx += e.vx * dt;
                e.y += e.vy * dt;
                e.x = e.wx - G.camX - 5;
                if (rnd() < dt * 60) part({ k: 'px', x: e.x + 5 + (rnd() - 0.5) * 6, y: e.y + 4, vx: 30 + rnd() * 30, vy: -40 - rnd() * 30, g: 0, life: 0.3 + rnd() * 0.3, c: FIRE[1 + Math.floor(rnd() * 4)], s: rnd() < 0.4 ? 2 : 1, w: true });
                if (e.y + 9 >= LANE) {
                    boom(e.x + 5, LANE - 4, 18, FIRE);
                    blast(e.x + 5, 13);
                    addHole(Math.round(e.wx - 13), 26);
                    A.sfx('boom');
                    e.dead = true;
                }
            },
            draw: function (e) {
                const tx = Math.round(e.tx - G.camX);
                if (Math.floor(G.t * 10) & 1) {
                    ell(tx, LANE + 1, 12, 4, '#ff4050');
                    ell(tx, LANE + 1, 6, 2, '#ff4050');
                }
                glow(Math.round(e.x) + 5, Math.round(e.y) + 5, 10, '#ff6a1a');
                const s = art.meteor[Math.floor(e.t * 10) & 3];
                ctx.drawImage(e.flash > 0 ? MP.white(s) : s, Math.round(e.x), Math.round(e.y));
            }
        },
        rammer: {
            w: 24, h: 8, hp: 2, score: 500, ground: true,
            init: function (e) {
                e.x = -44;
                e.y = LANE - 9;
                e.warn = 1.3;
                A.sfx('warn');
            },
            update: function (e, dt) {
                if (e.warn > 0) {
                    const w0 = e.warn;
                    e.warn -= dt;
                    if (w0 > 0.65 && e.warn <= 0.65) A.sfx('warn');
                    return;
                }
                e.x += (245 - G.speed) * dt;
                if (rnd() < dt * 50) part({ k: 'px', x: e.x - 1, y: e.y + 4 + rnd() * 2, vx: -40 - rnd() * 40, vy: (rnd() - 0.5) * 16, g: 0, life: 0.2 + rnd() * 0.2, c: FIRE[1 + Math.floor(rnd() * 3)], s: rnd() < 0.5 ? 2 : 1 });
                if (!e.passed && e.x > G.b.sx + 40) {
                    e.passed = true;
                    if (G.state === 'play') addScore(200, e.x, e.y - 8);
                }
                if (e.x > W + 30) e.dead = true;
            },
            draw: function (e) {
                if (e.warn > 0) {
                    if (Math.floor(e.warn * 8) & 1) {
                        ctx.fillStyle = '#ff4050';
                        ctx.fillRect(3, LANE - 22, 11, 13);
                        text(ctx, '!', 8, LANE - 18, { color: '#ffffff' });
                        text(ctx, '<', 16, LANE - 18, { color: '#ff4050' });
                    }
                    return;
                }
                const x = Math.round(e.x), y = Math.round(e.y);
                shadow(x + 12, LANE + 1, 11);
                ctx.fillStyle = Math.floor(G.t * 20) & 1 ? '#40e0ff' : '#2a8ac0';
                ctx.fillRect(x + 4, y + 8, 16, 1);
                ctx.drawImage(e.flash > 0 ? MP.white(art.rammer) : art.rammer, x, y);
            }
        },
        boss: {
            w: 111, h: 46, hp: 44, score: 5000,
            init: function (e) {
                e.x = W + 10;
                e.y = 14;
                e.mode = 'enter';
                e.mt = 0;
                e.max = e.hp;
                e.sw = 0;
                e.bt = 0;
                G.boss = e;
                G.fillNext = G.camX + 300;
            },
            update: function (e, dt) {
                const next = function (m, rest, after) {
                    e.mode = m;
                    e.mt = 0;
                    e.rest = rest;
                    e.after = after;
                };
                if (e.dying) {
                    e.dying -= dt;
                    e.y += 7 * dt;
                    e.bt -= dt;
                    if (e.bt < 0) {
                        e.bt = 0.11;
                        boom(e.x + 8 + rnd() * 95, e.y + 6 + rnd() * 34, 10 + rnd() * 10, FIRE, false);
                        A.sfx(rnd() < 0.5 ? 'boom' : 'hit');
                    }
                    if (e.dying <= 0) {
                        boom(e.x + 55, e.y + 24, 44, FIRE, false);
                        boom(e.x + 25, e.y + 24, 30, FIRE, false);
                        boom(e.x + 85, e.y + 24, 30, FIRE, false);
                        A.sfx('bigboom');
                        G.shake = 12;
                        e.dead = true;
                        G.boss = null;
                        addScore(5000, e.x + 55, e.y + 20);
                        levelClear();
                    }
                    return;
                }
                e.mt += dt;
                const hard = e.hp < e.max / 2, rate = hard ? 1.35 : 1, home = W / 2 - 55;
                switch (e.mode) {
                    case 'enter':
                        e.x -= 70 * dt;
                        if (e.x <= home + 100) { e.sw = Math.asin(clamp((e.x - home) / 125, -1, 1)); next('bombs'); e.sw = Math.PI - e.sw; }
                        break;
                    case 'bombs':
                        e.sw += dt * 0.95 * rate;
                        e.x = home + Math.sin(e.sw) * 125;
                        e.bt -= dt * rate;
                        if (e.bt < 0 && G.state === 'play') {
                            e.bt = 0.52;
                            eshot(hard && rnd() < 0.3 ? 'cbomb' : 'bomb', e.x + 25 + rnd() * 60, e.y + 38);
                            A.sfx('drop');
                        }
                        if (e.mt > 3.6) next('rest', 0.9 / rate, 'aim');
                        break;
                    case 'rest':
                        if (e.mt > e.rest) {
                            next(e.after);
                            if (e.mode === 'bombs') e.sw = Math.asin(clamp((e.x - home) / 125, -1, 1));
                        }
                        break;
                    case 'aim':
                        e.x += clamp((G.b.sx + 20 - 55 - e.x) * 3.5, -170, 170) * dt;
                        if (e.mt > 1.0) { e.bx = Math.round(e.x + 55); next('charge'); A.sfx('charge'); }
                        break;
                    case 'charge':
                        if (e.mt > 1.05 / Math.sqrt(rate)) { next('fire'); A.sfx('beam'); G.shake = 6; }
                        break;
                    case 'fire':
                        if (overlap(buggyRect(), [e.bx - 8, 0, e.bx + 8, H])) kill();
                        sparks(e.bx + (rnd() - 0.5) * 14, LANE, ['#ffffff', '#ff5ad8', '#ffd0ff'], 2);
                        if (e.mt > 0.6) next('rest', 1.0 / rate, 'divers');
                        break;
                    case 'divers':
                        addEnemy('diver', 0);
                        addEnemy('diver', 0.7);
                        if (hard) addEnemy('saucer', 0.3);
                        next('rest', 2.4 / rate, 'bombs');
                        break;
                }
            },
            draw: function (e) {
                const x = Math.round(e.x), y = Math.round(e.y), s = art.boss[Math.floor(e.t * 8) & 3];
                if (e.mode === 'charge') {
                    const k = e.mt;
                    glow(e.bx, y + 40, 8 + (Math.floor(k * 12) & 3) * 2, '#ff5ad8');
                    ctx.fillStyle = '#ff5ad8';
                    for (let yy = y + 44; yy < LANE; yy += 4) if ((yy + Math.floor(G.t * 40)) & 4) ctx.fillRect(e.bx, yy, 1, 2);
                    ell(e.bx, LANE + 1, 9, 3, '#ff5ad8');
                } else if (e.mode === 'fire') {
                    const wob = Math.floor(G.t * 30) & 1;
                    ctx.fillStyle = '#a02a9a';
                    ctx.fillRect(e.bx - 8 - wob, y + 42, 17 + wob * 2, LANE - y - 41);
                    ctx.fillStyle = '#ff5ad8';
                    ctx.fillRect(e.bx - 6, y + 42, 13, LANE - y - 41);
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(e.bx - 3 + wob, y + 42, 7 - wob * 2, LANE - y - 41);
                    glow(e.bx, LANE - 2, 16, '#ff5ad8');
                }
                ctx.drawImage(e.flash > 0 ? MP.white(s) : s, x, y);
                glow(x + 55, y + 39, 12, '#ff5ad8');
            }
        }
    };

    function blast(x, r) {
        if (G.state === 'play' && overlap(buggyRect(), [x - r, LANE - 14, x + r, LANE + 1])) kill();
    }

    function hittable(e) {
        if (!e.on || e.dying || e.dead) return false;
        if (e.z !== undefined && e.z < 1) return false;
        if (e.k === 'rammer' && e.warn > 0) return false;
        return true;
    }

    function damageEnemy(e, x, y) {
        e.hp--;
        e.flash = 0.07;
        sparks(x, y, ['#ffffff', '#ffe27a'], 4);
        if (e.hp > 0) {
            A.sfx(e.k === 'boss' ? 'bosshit' : 'hit');
            return;
        }
        if (e.k === 'boss') {
            e.dying = 2.8;
            G.en = G.en.filter(o => o === e);
            G.eshots = [];
            A.stopMusic();
            A.sfx('bigboom');
            return;
        }
        e.dead = true;
        boom(e.x + e.w / 2, e.y + e.h / 2, 14 + e.w * 0.3, FIRE, false);
        A.sfx('boom');
        addScore(EN[e.k].score, e.x + e.w / 2, e.y - 4);
    }

    function damageObs(o, x, y) {
        const rk = world.theme.boulder;
        o.hp--;
        o.flash = 0.07;
        sparks(x, y, [rk[4], rk[3], '#ffffff'], 5);
        if (o.hp > 0) {
            A.sfx('hit');
            return;
        }
        o.dead = true;
        const cols = o.k === 'tank' ? FIRE : [rk[1], rk[2], rk[3], rk[4]];
        boom(o.x - G.camX + o.w / 2, LANE - o.h / 2, 8 + o.w * 0.5, cols);
        A.sfx('boom');
        addScore(o.score, o.x - G.camX + o.w / 2, LANE - o.h - 8);
    }

    function kill() {
        if (G.state !== 'play' || G.inv > 0 || G.god) return;
        const b = G.b, x = b.sx + 20, y = LANE - 9 - b.y;
        G.state = 'dying';
        G.st = 0;
        G.speed = 0;
        boom(x, y, 26, ['#ffc94a', '#f58a1f', '#ffffff', '#6b7390'], false);
        for (let i = 0; i < 3; i++) {
            part({ k: 'spr', spr: art.wheels[0], x: b.sx + WHEEL_X[i], y: LANE - 5 - b.y, vx: -70 + rnd() * 170, vy: -130 - rnd() * 90, g: 430, life: 1.7, bounce: true });
        }
        for (let i = 0; i < 4; i++) {
            part({ k: 'chunk', spr: art.buggy, sx: i * 10, sw: 10, x: b.sx + i * 10 + 5, y: LANE - 13 - b.y, vx: (i - 1.5) * 55 + (rnd() - 0.5) * 40, vy: -150 - rnd() * 90, g: 430, life: 1.6, rot: 0, vr: (rnd() - 0.5) * 16, bounce: true });
        }
        A.sfx('crash');
        A.engine(0);
        G.shake = 9;
    }

    /* ---------- update ---------- */

    function updateBuggy(dt, auto) {
        const b = G.b;
        const tgt = auto ? CRUISE : I.down.left ? SLOW : I.down.right ? FAST : CRUISE;
        if (G.speed < tgt) G.speed = Math.min(tgt, G.speed + ACC * dt); else G.speed = Math.max(tgt, G.speed - ACC * dt);
        const sxT = SX_MIN + (G.speed - SLOW) / (FAST - SLOW) * (SX_MAX - SX_MIN);
        b.sx += (sxT - b.sx) * Math.min(1, dt * 4.5);

        if (!auto && I.hit.jump) b.jbuf = 0.12;
        if (b.jbuf > 0) {
            b.jbuf -= dt;
            if (b.ground) {
                b.vy = JUMP_V;
                b.ground = false;
                b.jbuf = 0;
                A.sfx('jump');
                for (let i = 0; i < 5; i++) part({ k: 'px', x: b.sx + 6 + rnd() * 26, y: LANE - 1, vx: -30 - rnd() * 30, vy: -10 - rnd() * 30, g: 120, life: 0.3 + rnd() * 0.2, c: world.theme.dust[i & 1], s: 1, w: true });
            }
        }
        if (!b.ground) {
            b.vy -= GRAV * dt;
            if (!I.down.jump && b.vy > JUMP_CUT) b.vy = JUMP_CUT;
            b.y += b.vy * dt;
            if (b.y <= 0) {
                b.y = 0;
                b.vy = 0;
                b.ground = true;
                b.sq = 0.1;
                A.sfx('land');
                for (let i = 0; i < 6; i++) part({ k: 'px', x: b.sx + 4 + rnd() * 30, y: LANE - 1, vx: (rnd() - 0.6) * 70, vy: -10 - rnd() * 34, g: 140, life: 0.3 + rnd() * 0.25, c: world.theme.dust[i & 1], s: 1, w: true });
            }
        }
        b.rot += G.speed * dt / 4.5;
        if (b.sq > 0) b.sq -= dt;
        if (b.mf > 0) b.mf -= dt;
        if (b.mu > 0) b.mu -= dt;

        if (b.ground) {
            b.dust -= dt * G.speed / 22;
            if (b.dust < 0) {
                b.dust = 1;
                part({ k: 'px', x: b.sx + 3, y: LANE - 1, vx: -10 - rnd() * 30, vy: -8 - rnd() * 22, g: 70, life: 0.3 + rnd() * 0.3, c: world.theme.dust[rnd() < 0.5 ? 0 : 1], s: rnd() < 0.3 ? 2 : 1, w: true });
            }
        }

        b.cool -= dt;
        if (!auto && I.down.fire && b.cool <= 0) {
            b.cool = 0.2;
            const base = LANE - b.y;
            let fw = 0, up = 0;
            for (const s of G.shots) { if (s.up) up++; else fw++; }
            if (fw < 3) { G.shots.push({ x: b.sx + 38, y: base - 11, vx: 250, vy: 0, life: 0.5 }); b.mf = 0.06; }
            if (up < 4) { G.shots.push({ x: b.sx + 11, y: base - 26, vx: 0, vy: -300, up: true, life: 1 }); b.mu = 0.06; }
            A.sfx('shoot');
        }
    }

    function updateWorldObjects(dt) {
        const scroll = G.speed * dt, b = G.b;

        for (const o of G.obs) {
            if (o.k === 'roller') {
                o.x -= o.vx * dt;
                o.rot += o.vx * dt / (o.w / 2);
            } else if (o.k === 'tank') {
                const sx = o.x - G.camX;
                if (o.kick > 0) o.kick -= dt;
                if (sx < W - 8 && sx > b.sx + 80) {
                    o.cool -= dt * G.aggro;
                    if (o.cool <= 0 && G.state === 'play') {
                        o.cool = 2.2;
                        o.kick = 0.12;
                        eshot('shell', sx - 5, LANE - 11);
                        A.sfx('eshoot');
                    }
                }
            }
            if (o.flash > 0) o.flash -= dt;
        }
        G.obs = G.obs.filter(o => !o.dead && o.x + o.w > G.camX - 30);
        G.holes = G.holes.filter(h => h.x + h.w > G.camX - 20);

        for (const e of G.en) {
            if (e.delay > 0) { e.delay -= dt; continue; }
            if (!e.on) { e.on = true; EN[e.k].init(e); }
            e.t += dt;
            if (e.flash > 0) e.flash -= dt;
            EN[e.k].update(e, dt);
        }
        G.en = G.en.filter(e => !e.dead);

        for (const s of G.shots) {
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.life -= dt;
            if (s.life <= 0 || s.y < -8 || s.x > W + 8) s.dead = true;
        }
        for (const q of G.eshots) {
            if (q.k === 'shell') {
                q.x -= scroll + 66 * dt;
                if (q.x < -10) q.dead = true;
            } else {
                q.vy += 95 * dt;
                q.y += q.vy * dt;
                if (q.y + q.h >= LANE) {
                    q.dead = true;
                    const big = q.k === 'cbomb', cx = q.x + q.w / 2;
                    boom(cx, LANE - 3, big ? 17 : 10, FIRE);
                    blast(cx, big ? 13 : 10);
                    if (big) addHole(Math.round(G.camX + cx - 12), 24);
                    A.sfx('boom');
                }
            }
        }

        for (const s of G.shots) {
            if (s.dead) continue;
            const r = s.up ? [s.x, s.y, s.x + 3, s.y + 7] : [s.x, s.y, s.x + 7, s.y + 3];
            if (!s.up) {
                for (const o of G.obs) {
                    if (o.k === 'mine' || o.dead) continue;
                    const ox = o.x - G.camX;
                    if (overlap(r, [ox + 1, LANE - o.h, ox + o.w - 1, LANE])) {
                        damageObs(o, s.x + 6, s.y + 1);
                        s.dead = true;
                        break;
                    }
                }
                if (s.dead) continue;
            }
            for (const e of G.en) {
                if (!hittable(e) || (EN[e.k].ground && s.up)) continue;
                if (overlap(r, [e.x + 1, e.y + 1, e.x + e.w - 1, e.y + e.h - 1])) {
                    damageEnemy(e, s.x + 2, s.y + 1);
                    s.dead = true;
                    break;
                }
            }
            if (s.dead) continue;
            for (const q of G.eshots) {
                if (q.dead || overlap(r, [q.x - 1, q.y - 1, q.x + q.w + 1, q.y + q.h + 1]) === false) continue;
                q.dead = true;
                s.dead = true;
                boom(q.x + q.w / 2, q.y + q.h / 2, 7, FIRE, false);
                A.sfx('hit');
                addScore(50, q.x, q.y - 6);
                break;
            }
        }
        G.shots = G.shots.filter(s => !s.dead);
        G.obs = G.obs.filter(o => !o.dead);
        G.en = G.en.filter(e => !e.dead);

        if (G.state === 'play') {
            const br = buggyRect(), bw = G.camX + b.sx;
            for (const o of G.obs) {
                const ox = o.x - G.camX;
                if (overlap(br, [ox + 2, LANE - o.h + 2, ox + o.w - 2, LANE + 1])) { kill(); break; }
                if (!o.passed && ox + o.w < b.sx + 4) {
                    o.passed = true;
                    if (!b.ground) addScore(o.k === 'mine' ? 100 : 50, b.sx + 20, LANE - 28 - b.y);
                }
            }
            for (const h of G.holes) {
                if (b.ground && G.inv <= 0) {
                    const p1 = bw + 10, p2 = bw + 26;
                    if ((p1 > h.x + 3 && p1 < h.x + h.w - 3) || (p2 > h.x + 3 && p2 < h.x + h.w - 3)) { kill(); break; }
                }
                if (!h.passed && h.x + h.w < bw + 6) {
                    h.passed = true;
                    if (!b.ground) addScore(50, b.sx + 20, LANE - 28 - b.y);
                }
            }
            for (const e of G.en) {
                if (e.k === 'boss' || !hittable(e)) continue;
                if (overlap(br, [e.x + 2, e.y + 2, e.x + e.w - 2, e.y + e.h - 1])) { kill(); break; }
            }
            for (const q of G.eshots) {
                if (!q.dead && overlap(br, [q.x, q.y, q.x + q.w, q.y + q.h])) {
                    q.dead = true;
                    boom(q.x + q.w / 2, q.y + q.h / 2, 8, FIRE, false);
                    kill();
                    break;
                }
            }
        }
        G.eshots = G.eshots.filter(q => !q.dead);
    }

    function updateParts(dt) {
        const scroll = G.speed * dt;
        for (const p of G.parts) {
            p.t += dt;
            if (p.g) p.vy += p.g * dt;
            p.x += (p.vx || 0) * dt - (p.w ? scroll : 0);
            p.y += (p.vy || 0) * dt;
            if (p.vr) { if (p.k === 'ring') p.r += p.vr * dt; else p.rot += p.vr * dt; }
            if (p.bounce && p.y > LANE - 1 && p.vy > 0) {
                p.y = LANE - 1;
                p.vy *= -0.45;
                p.vx *= 0.7;
                if (p.vr && p.k !== 'ring') p.vr *= 0.6;
            }
        }
        G.parts = G.parts.filter(p => p.t < p.life);
        for (const p of G.pops) { p.t += dt; p.y -= 16 * dt; }
        G.pops = G.pops.filter(p => p.t < 0.9);
    }

    function update(dt) {
        G.t += dt;
        G.st += dt;
        if (I.hit.mute) A.setMuted(!A.muted);
        if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 22);
        if (G.banner) { G.banner.t += dt; if (G.banner.t > G.banner.dur) G.banner = null; }

        if (G.fadeDir) {
            G.fade += G.fadeDir * dt * 3.2;
            if (G.fade >= 1 && G.fadeDir > 0) {
                G.fade = 1;
                G.fadeDir = -1;
                if (G.fadeFn) { const fn = G.fadeFn; G.fadeFn = null; fn(); }
            } else if (G.fade <= 0) {
                G.fade = 0;
                G.fadeDir = 0;
            }
        }
        const go = I.hit.start || I.hit.jump || I.hit.fire;

        switch (G.state) {
            case 'title':
                G.speed = 46;
                G.camX += G.speed * dt;
                G.b.rot += G.speed * dt / 4.5;
                if (go) {
                    A.init();
                    A.jingle('start');
                    fadeTo(newGame);
                }
                break;

            case 'play':
                G.levelTime += dt;
                if (G.inv > 0) G.inv -= dt;
                updateBuggy(dt, false);
                G.camX += G.speed * dt;
                spawnItems();
                updateWorldObjects(dt);
                if (G.state === 'play') {
                    const bw = G.camX + G.b.sx, cps = G.lv.cps;
                    while (G.cp < cps.length && bw > cps[G.cp]) {
                        G.cp++;
                        A.jingle('checkpoint');
                        addScore(500);
                        setBanner('CHECKPOINT ' + LETTERS[G.cp], '+500', 1.3);
                    }
                    if (!G.lv.def.boss && bw > G.lv.end) levelClear();
                }
                A.engine(G.state === 'play' ? 0.15 + (G.speed - SLOW) / (FAST - SLOW) : 0);
                break;

            case 'dying':
                updateWorldObjects(dt);
                if (G.st > 1.9 && !G.fadeDir) {
                    G.lives--;
                    if (G.lives <= 0) {
                        G.lives = 0;
                        G.state = 'gameover';
                        G.st = 0;
                        A.stopMusic();
                        A.jingle('over');
                    } else {
                        fadeTo(function () { resetStage(G.cp); setBanner('READY', G.lv.def.name, 1.4); });
                    }
                }
                break;

            case 'clear':
                updateBuggy(dt, true);
                G.camX += G.speed * dt;
                updateWorldObjects(dt);
                A.engine(0.4);
                if (G.st > 4.4) {
                    A.engine(0);
                    if (G.level + 1 < MP.LEVELS.length) fadeTo(function () { loadLevel(G.level + 1); });
                    else fadeTo(function () { G.state = 'win'; G.st = 0; clearStage(); A.jingle('win'); A.playMusic('title'); });
                }
                break;

            case 'win':
                G.speed = 60;
                G.camX += G.speed * dt;
                G.b.rot += G.speed * dt / 4.5;
                if (G.st > 2 && go) fadeTo(function () { G.loop++; loadLevel(0); });
                break;

            case 'gameover':
                if (G.st > 1.2 && go) fadeTo(toTitle);
                break;
        }
        updateParts(dt);
        world.update(dt, G.speed, G.t);
    }

    /* ---------- draw ---------- */

    function bumpAt(wx) {
        return MP.hash(Math.floor(wx / 9), 77, G.level) < 0.2 ? 1 : 0;
    }

    function drawBuggy() {
        const b = G.b, x = Math.round(b.sx), base = LANE - Math.round(b.y), wxw = G.camX + x;
        shadow(x + 19, LANE + 1, Math.round(Math.max(5, 18 - b.y * 0.25)));
        if (G.state === 'play' && G.inv > 0 && (Math.floor(G.t * 14) & 1)) return;

        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(art.headlight, x + 39, base - 17);
        ctx.globalCompositeOperation = 'source-over';

        const wf = (8 - (Math.floor(b.rot / (Math.PI / 8)) & 7)) & 7;
        let lift = 0;
        for (let i = 0; i < 3; i++) {
            const wx = wxw + WHEEL_X[i];
            let off = b.ground ? -bumpAt(wx) : 1;
            if (b.ground) for (const h of G.holes) if (wx > h.x + 2 && wx < h.x + h.w - 2) off = 2;
            if (off < 0) lift++;
            ctx.drawImage(art.wheels[wf], x + WHEEL_X[i] - 4, base - 9 + off);
        }
        const by = base - 19 - (lift >= 2 ? 1 : 0) + (b.sq > 0 ? 1 : 0);
        ctx.fillStyle = '#6b7390';
        ctx.fillRect(x + 4, by - 6, 1, 13);
        if (Math.floor(G.t * 3) & 1) {
            ctx.fillStyle = '#ff4050';
            ctx.fillRect(x + 4, by - 7, 1, 2);
            glow(x + 4, by - 6, 4, '#ff4050');
        }
        ctx.drawImage(art.buggy, x, by);
        if (b.mf > 0) { ctx.drawImage(art.muzzle, x + 38, base - 13); glow(x + 40, base - 11, 7, '#ffb03a'); }
        if (b.mu > 0) { ctx.drawImage(art.muzzle, x + 10, by - 4); glow(x + 12, by - 2, 7, '#ffb03a'); }
    }

    function drawGates(layer) {
        const cps = G.lv.cps, n = cps.length + (G.lv.def.boss ? 0 : 1);
        for (let i = 0; i < n; i++) {
            const wx = i < cps.length ? cps[i] : G.lv.end, x = Math.round(wx - G.camX + 14);
            if (x < -30 || x > W + 30) continue;
            const goal = i >= cps.length, passed = !goal && G.cp > i;
            const col = goal ? '#ff5ad8' : passed ? '#5affa0' : '#ffd24a';
            if (layer === 0) {
                ctx.fillStyle = '#2b2f45';
                ctx.fillRect(x + 4, LANE - 52, 4, 47);
                ctx.fillRect(x + 2, LANE - 6, 8, 2);
                ctx.fillStyle = '#6b7390';
                ctx.fillRect(x + 4, LANE - 52, 1, 47);
                for (let k = 0; k <= 10; k++) {
                    const fx = Math.round(lerp(x + 4, x - 7, k / 10)), fy = Math.round(lerp(LANE - 55, LANE - 46, k / 10));
                    ctx.fillStyle = '#2b2f45';
                    ctx.fillRect(fx, fy, 5, 3);
                    ctx.fillStyle = k % 2 ? col : '#6b7390';
                    ctx.fillRect(fx, fy, 5, 1);
                }
                const label = goal ? 'GOAL' : LETTERS[i + 1];
                glow(x, LANE - 64, 9, col);
                text(ctx, label, x + 1, LANE - 67, { align: 'center', color: col, shadow: SHADOW });
            } else {
                ctx.fillStyle = '#2b2f45';
                ctx.fillRect(x - 7, LANE - 46, 5, 56);
                ctx.fillRect(x - 9, LANE + 9, 9, 2);
                ctx.fillStyle = '#aab2c5';
                ctx.fillRect(x - 7, LANE - 46, 1, 56);
                ctx.fillStyle = (Math.floor(G.t * 4) & 1) || passed ? col : '#6b7390';
                ctx.fillRect(x - 5, LANE - 42, 2, 3);
            }
        }
    }

    function drawObstacles() {
        const tb = world.theme.b;
        for (const h of G.holes) {
            const s = world.hole(h.w), x = Math.round(h.x - G.camX);
            ctx.drawImage(s, x, LANE + 1 - s.cy);
            if (world.theme.holeGlow) glow(x + (h.w >> 1), LANE + 3, Math.round(h.w * 0.45), world.theme.holeGlow[0]);
        }
        drawGates(0);
        for (const o of G.obs) {
            const x = Math.round(o.x - G.camX);
            let s;
            if (o.k === 'rock') s = tb.rocks[o.s][o.v][clamp(o.max - o.hp, 0, o.max - 1)];
            else if (o.k === 'roller') s = tb.rollers[o.s][((Math.floor(o.rot / (Math.PI / 6)) % 12) + 12) % 12];
            else if (o.k === 'mine') s = art.mine[Math.floor(G.t * 5) & 1];
            else s = art.tank;
            shadow(x + (o.w >> 1) + 2, LANE + 1, (o.w >> 1) + 1);
            if (o.k === 'mine' && (Math.floor(G.t * 5) & 1)) glow(x + 5, LANE - 6, 5, '#ff3048');
            ctx.drawImage(o.flash > 0 ? MP.white(s) : s, x + (o.kick > 0 ? 1 : 0), LANE - o.h + 1);
        }
    }

    function drawActors() {
        for (const q of G.eshots) {
            if (q.k !== 'shell') continue;
            glow(Math.round(q.x) + 3, Math.round(q.y) + 1, 5, '#ff6a1a');
            ctx.drawImage(art.shell, Math.round(q.x), Math.round(q.y));
        }
        for (const e of G.en) if (e.on && EN[e.k].ground) EN[e.k].draw(e);
        if (G.state !== 'dying' && G.state !== 'gameover') drawBuggy();
        for (const s of G.shots) {
            const x = Math.round(s.x), y = Math.round(s.y);
            glow(x + (s.up ? 1 : 4), y + (s.up ? 3 : 1), 5, '#ff9a1e');
            ctx.drawImage(s.up ? art.shotU : art.shotF, x, y);
        }
        for (const e of G.en) {
            const d = EN[e.k];
            if (!e.on || d.ground) continue;
            if (d.draw) { d.draw(e); continue; }
            let s = d.sprite(e);
            if (e.flash > 0) s = MP.white(s);
            const x = Math.round(e.x), y = Math.round(e.y);
            if (e.z !== undefined && e.z < 1) {
                const w = Math.max(2, Math.round(s.width * e.z)), h = Math.max(1, Math.round(s.height * e.z));
                ctx.drawImage(s, x + ((s.width - w) >> 1), y + ((s.height - h) >> 1), w, h);
            } else {
                if (d.shadow) shadow(x + (e.w >> 1), LANE + 1, Math.round(clamp(3 + (e.y / LANE) * 8, 3, 10)));
                ctx.drawImage(s, x, y);
            }
        }
        for (const q of G.eshots) {
            if (q.k === 'shell') continue;
            const s = (q.k === 'cbomb' ? art.cbomb : art.bomb)[Math.floor(G.t * 8) & 1];
            ctx.drawImage(s, Math.round(q.x), Math.round(q.y));
        }
    }

    function drawParts() {
        for (const p of G.parts) {
            const f = p.t / p.life, x = Math.round(p.x), y = Math.round(p.y);
            switch (p.k) {
                case 'px':
                    if (f > 0.75 && (Math.floor(p.t * 30) & 1)) break;
                    ctx.fillStyle = p.c;
                    ctx.fillRect(x, y, p.s, p.s);
                    break;
                case 'flash': {
                    const r = Math.max(1, Math.round(p.r * (0.45 + f * 0.75)));
                    if (f < 0.6) {
                        glow(x, y, Math.min(40, (Math.round(p.r * 1.5 / 4) + 1) * 4), '#ff8a2a');
                        disc(x, y, r, f < 0.2 ? '#ffffff' : f < 0.4 ? '#fff0a0' : '#ffb03a');
                        if (f >= 0.2) disc(x, y, Math.round(r * 0.55), f < 0.4 ? '#ffffff' : '#fff0a0');
                    } else {
                        ell(x, y, r, r, '#ff7a2a');
                        if (f < 0.8) ell(x, y, r - 1, r - 1, '#ffb03a');
                    }
                    break;
                }
                case 'ring':
                    ell(x, y, p.r, p.r * 0.36, f < 0.5 ? '#ffffff' : world.theme.rock[3]);
                    if (f < 0.6) ell(x, y, p.r * 0.7, p.r * 0.25, world.theme.rock[4]);
                    break;
                case 'smoke':
                    disc(x, y, Math.max(1, Math.round(p.r * (1 - f * 0.7))), f < 0.3 ? '#c8c8d8' : f < 0.65 ? '#80809a' : '#4a4a62');
                    break;
                case 'chunk':
                    ctx.save();
                    ctx.translate(x, y);
                    ctx.rotate(p.rot);
                    ctx.drawImage(p.spr, p.sx, 0, p.sw, p.spr.height, -p.sw / 2, -p.spr.height / 2, p.sw, p.spr.height);
                    ctx.restore();
                    break;
                case 'spr':
                    ctx.drawImage(p.spr, x - (p.spr.width >> 1), y - (p.spr.height >> 1));
                    break;
            }
        }
    }

    function drawHUD() {
        const sh = { color: '#ffffff', shadow: SHADOW }, lv = G.lv;
        text(ctx, 'SCORE', 6, 5, { color: '#9fb0d8', shadow: SHADOW });
        text(ctx, pad(G.score, 6), 40, 5, sh);
        text(ctx, 'HI ' + pad(G.hi, 6), W - 6, 5, { align: 'right', color: '#9fb0d8', shadow: SHADOW });
        for (let i = 0; i < Math.min(G.lives, 8); i++) ctx.drawImage(art.life, 6 + i * 11, 13);

        text(ctx, 'STAGE ' + (G.level + 1) + (G.loop ? ' L' + (G.loop + 1) : ''), W / 2, 4, { align: 'center', color: '#ffd24a', shadow: SHADOW });
        const x0 = W / 2 - 60, y = 13, pr = clamp((G.camX + G.b.sx) / lv.end, 0, 1);
        ctx.fillStyle = SHADOW;
        ctx.fillRect(x0 - 1, y - 1, 122, 5);
        ctx.fillStyle = '#2b3558';
        ctx.fillRect(x0, y, 120, 3);
        ctx.fillStyle = '#ffd24a';
        ctx.fillRect(x0, y, Math.round(120 * pr), 3);
        for (let i = 0; i < lv.cps.length; i++) {
            ctx.fillStyle = G.cp > i ? '#5affa0' : '#ffffff';
            ctx.fillRect(x0 + Math.round(120 * lv.cps[i] / lv.end), y - 1, 1, 5);
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x0 + Math.round(120 * pr) - 1, y - 2, 2, 7);

        const sp = G.speed < CRUISE - 8 ? 1 : G.speed > CRUISE + 8 ? 3 : 2;
        for (let i = 0; i < 3; i++) text(ctx, '>', W - 20 + i * 5, 13, { color: i < sp ? '#5affa0' : '#3a4670', shadow: SHADOW });

        if (G.boss) {
            const bw = 110, bx = W / 2 - 55, k = clamp(G.boss.hp / G.boss.max, 0, 1);
            ctx.fillStyle = SHADOW;
            ctx.fillRect(bx - 1, 21, bw + 2, 5);
            ctx.fillStyle = '#4a1040';
            ctx.fillRect(bx, 22, bw, 3);
            ctx.fillStyle = k < 0.5 && (Math.floor(G.t * 8) & 1) ? '#ffffff' : '#ff5ad8';
            ctx.fillRect(bx, 22, Math.round(bw * k), 3);
        }
    }

    function drawBanner() {
        const bn = G.banner;
        if (!bn) return;
        const k = clamp(Math.min(bn.t, bn.dur - bn.t) * 5, 0, 1);
        ctx.fillStyle = art.fade[Math.round(k * 11)];
        ctx.fillRect(0, 70, W, 34);
        if (k < 0.5) return;
        text(ctx, bn.title, W / 2, 76, { align: 'center', scale: 2, color: bn.title === 'WARNING' ? '#ff4050' : '#ffd24a', shadow: SHADOW });
        if (bn.sub) text(ctx, bn.sub, W / 2, 92, { align: 'center', color: '#ffffff', shadow: SHADOW });
    }

    function drawTitle() {
        const bob = Math.round(Math.sin(G.t * 1.6) * 2), sh = { align: 'center', color: '#ffffff', shadow: SHADOW };
        ctx.drawImage(art.logo, Math.round((W - art.logo.width) / 2), 18 + bob);
        text(ctx, 'HI ' + pad(G.hi, 6), W / 2, 92, { align: 'center', color: '#9fb0d8', shadow: SHADOW });
        if (Math.floor(G.t * 2.2) % 2 === 0) text(ctx, 'PRESS ENTER OR TAP TO START', W / 2, 104, sh);
        text(ctx, 'SPACE JUMP    F FIRE    < > SPEED    P PAUSE    M MUTE', W / 2, 203, { align: 'center', color: '#c8d0de', shadow: SHADOW });
    }

    function drawCenter(lines) {
        ctx.fillStyle = art.fade[10];
        ctx.fillRect(0, 56, W, 22 + lines.length * 12);
        let y = 64;
        for (const l of lines) {
            text(ctx, l[0], W / 2, y, { align: 'center', scale: l[1] || 1, color: l[2] || '#ffffff', shadow: SHADOW });
            y += (l[1] || 1) * 5 + 7;
        }
    }

    function draw() {
        const playing = G.state !== 'title' && G.state !== 'win';
        ctx.save();
        if (G.shake > 0.5) ctx.translate(Math.round((rnd() - 0.5) * G.shake), Math.round((rnd() - 0.5) * G.shake));
        world.drawBack(ctx, G.camX, G.t);
        if (playing) {
            drawObstacles();
            drawActors();
            drawParts();
            drawGates(1);
        } else {
            drawBuggy();
        }
        world.drawFront(ctx, G.camX, G.t);
        ctx.restore();

        for (const p of G.pops) text(ctx, p.txt, p.x, p.y, { align: 'center', color: p.t > 0.6 && (Math.floor(p.t * 20) & 1) ? '#ffffff' : p.c, shadow: SHADOW });

        if (playing) {
            drawHUD();
            drawBanner();
        }
        switch (G.state) {
            case 'title': drawTitle(); break;
            case 'clear':
                if (G.st > 0.5) {
                    const lines = [['STAGE CLEAR', 2, '#5affa0']];
                    if (G.st > 1.2) lines.push(['CLEAR BONUS  ' + G.bonus.clear]);
                    if (G.st > 1.9) lines.push(['TIME BONUS  ' + G.bonus.time]);
                    drawCenter(lines);
                }
                break;
            case 'gameover':
                drawCenter([['GAME OVER', 2, '#ff4050'], ['SCORE  ' + pad(G.score, 6)], [G.st > 1.2 && Math.floor(G.t * 2.2) % 2 === 0 ? 'PRESS ENTER' : ' ', 1, '#ffd24a']]);
                break;
            case 'win':
                drawCenter([['MISSION COMPLETE', 2, '#5affa0'], ['THE MOTHERSHIP IS DESTROYED'], ['SCORE  ' + pad(G.score, 6), 1, '#ffd24a'],
                    [G.st > 2 && Math.floor(G.t * 2.2) % 2 === 0 ? 'PRESS ENTER TO PATROL AGAIN' : ' ']]);
                break;
        }
        if (G.paused) drawCenter([['PAUSED', 2, '#ffd24a'], ['PRESS P TO RESUME']]);
        if (A.muted) text(ctx, 'MUTED', W - 6, H - 9, { align: 'right', color: '#9fb0d8', shadow: SHADOW });
        if (G.fade > 0) {
            ctx.fillStyle = art.fade[Math.round(clamp(G.fade, 0, 1) * 16)];
            ctx.fillRect(0, 0, W, H);
        }
    }

    /* ---------- boot ---------- */

    function setPaused(p) {
        if (G.paused === p) return;
        G.paused = p;
        A.engine(0);
        A.suspend(p);
    }

    function frame(now) {
        requestAnimationFrame(frame);
        const dt = Math.min(0.034, (now - last) / 1000);
        last = now;
        if (I.hit.pause && (G.state === 'play' || G.paused)) setPaused(!G.paused);
        if (!G.paused) update(dt);
        else if (I.hit.mute) A.setMuted(!A.muted);
        draw();
        I.endFrame();
    }

    G.warp = function (idx) {
        G.fade = 0;
        G.fadeDir = 0;
        loadLevel(idx);
    };

    G.step = function (dt) {
        update(dt);
        draw();
        I.endFrame();
    };

    function resize() {
        const s = Math.min(window.innerWidth / W, window.innerHeight / H), f = Math.floor(s);
        const k = f >= 1 && f / s >= 0.86 ? f : s;
        cv.style.width = Math.round(W * k) + 'px';
        cv.style.height = Math.round(H * k) + 'px';
    }

    MP.boot = function () {
        cv = document.getElementById('game');
        cv.width = W;
        cv.height = H;
        ctx = cv.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        resize();
        window.addEventListener('resize', resize);

        art.build();
        world.load(0);
        G.b = newBuggy();
        A.playMusic('title');

        const wake = function () { if (!G.paused) A.init(); };
        window.addEventListener('keydown', wake);
        window.addEventListener('pointerdown', wake);
        cv.addEventListener('pointerdown', function () {
            I.press('start');
            I.release('start');
        });
        document.querySelectorAll('[data-act]').forEach(function (el) {
            const a = el.getAttribute('data-act');
            const on = function (e) { e.preventDefault(); I.press(a); };
            const off = function (e) { e.preventDefault(); I.release(a); };
            el.addEventListener('pointerdown', on);
            el.addEventListener('pointerup', off);
            el.addEventListener('pointercancel', off);
            el.addEventListener('pointerleave', off);
        });
        document.addEventListener('visibilitychange', function () {
            if (document.hidden && G.state === 'play') setPaused(true);
        });

        last = performance.now();
        requestAnimationFrame(frame);
    };
})();
