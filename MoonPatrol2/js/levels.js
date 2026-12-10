(function () {
    'use strict';

    const MP = window.MP;

    const ALL_GROUND = [['rock', 2], ['rockM', 3], ['rockL', 2], ['holeM', 3], ['holeW', 2], ['holes2', 2], ['mine', 2], ['mines2', 2],
        ['roller', 2], ['rollerB', 2], ['tank', 3], ['rammer', 2], ['rocks3', 2], ['holeRock', 2]];

    const LEVELS = MP.LEVELS = [
        {
            name: 'SEA OF TRANQUILITY', theme: 0, music: 'luna', segs: 5, segLen: 1500, gap: [250, 185],
            deck: [['rock', 5], ['hole', 4], ['holeM', 2], ['rockM', 1]],
            late: [['rockHole', 2], ['rocks2', 2]]
        },
        {
            name: 'CRIMSON DUNES', theme: 1, music: 'dunes', segs: 5, segLen: 1600, gap: [235, 170],
            deck: [['rock', 4], ['hole', 3], ['holeM', 3], ['rockM', 2], ['rockHole', 2], ['rocks2', 2]],
            late: [['holeW', 2], ['holes2', 2], ['rockL', 1]],
            air: { start: 700, every: [750, 1050], waves: [['saucer', 1, 3], ['saucer', 2, 2]] }
        },
        {
            name: 'CRYO SHELF', theme: 2, music: 'cryo', segs: 5, segLen: 1700, gap: [225, 160],
            deck: [['rock', 3], ['holeM', 3], ['mine', 3], ['rockM', 2], ['holeRock', 2], ['roller', 2], ['rocks2', 1]],
            late: [['mines2', 2], ['holeW', 2], ['rockL', 1], ['rollerB', 1]],
            air: { start: 600, every: [700, 950], waves: [['saucer', 2, 3], ['diver', 1, 2], ['diver', 2, 1]] }
        },
        {
            name: 'NEON RUINS', theme: 3, music: 'neon', segs: 5, segLen: 1800, gap: [220, 155],
            deck: [['rock', 2], ['rockM', 2], ['holeM', 3], ['tank', 3], ['mine', 2], ['rocks2', 2], ['holes2', 2]],
            late: [['rammer', 3], ['rockL', 2], ['holeW', 2], ['holeRock', 2]],
            air: { start: 600, every: [650, 900], waves: [['bomber', 1, 3], ['saucer', 2, 2], ['diver', 2, 1]] }
        },
        {
            name: 'MAGMA RIFT', theme: 4, music: 'magma', segs: 5, segLen: 1900, gap: [210, 150],
            deck: [['rockM', 3], ['rockL', 2], ['holeM', 3], ['holeW', 3], ['roller', 3], ['rollerB', 2], ['rocks3', 2], ['holes2', 2]],
            late: [['tank', 2], ['mines2', 2], ['rammer', 2]],
            air: { start: 500, every: [600, 850], waves: [['meteor', 2, 4], ['meteor', 3, 2], ['diver', 2, 2], ['bomber', 1, 1]] }
        },
        {
            name: 'THE HIVE', theme: 5, music: 'hive', segs: 4, segLen: 1900, gap: [205, 150], boss: true,
            deck: ALL_GROUND,
            air: { start: 500, every: [560, 800], waves: [['saucer', 2, 3], ['diver', 2, 3], ['bomber', 1, 2], ['meteor', 2, 2], ['saucer', 3, 1]] }
        }
    ];

    const rock = (x, s) => ({ x: x, k: 'rock', s: s });
    const hole = (x, w) => ({ x: x, k: 'hole', w: w });
    const PAT = {
        rock: x => [[rock(x, 0)], 14],
        rockM: x => [[rock(x, 1)], 20],
        rockL: x => [[rock(x, 2)], 28],
        rocks2: x => [[rock(x, 0), rock(x + 36, 0)], 50],
        rocks3: x => [[rock(x, 0), rock(x + 34, 1), rock(x + 74, 0)], 88],
        hole: x => [[hole(x, 22)], 22],
        holeM: x => [[hole(x, 30)], 30],
        holeW: x => [[hole(x, 44)], 44],
        holes2: x => [[hole(x, 22), hole(x + 78, 24)], 102],
        rockHole: x => [[rock(x, 0), hole(x + 64, 26)], 90],
        holeRock: x => [[hole(x, 24), rock(x + 96, 0)], 110],
        mine: x => [[{ x: x, k: 'mine' }], 11],
        mines2: x => [[{ x: x, k: 'mine' }, { x: x + 74, k: 'mine' }], 85],
        roller: x => [[{ x: x, k: 'roller', s: 0 }], 60],
        rollerB: x => [[{ x: x, k: 'roller', s: 1 }], 70],
        tank: x => [[{ x: x, k: 'tank' }], 28],
        rammer: x => [[{ x: x, k: 'rammer' }], 120]
    };

    MP.buildLevel = function (idx, loop) {
        const L = LEVELS[idx], r = MP.rng(1000 + idx * 97 + loop * 13), items = [], events = [], cps = [];
        const tight = Math.max(0.74, 1 - loop * 0.09), end = L.segs * L.segLen;
        for (let s = 0; s < L.segs; s++) {
            const x0 = s * L.segLen + (s === 0 ? 440 : 170), x1 = (s + 1) * L.segLen - (L.boss && s === L.segs - 1 ? 640 : 170);
            if (s > 0) cps.push(s * L.segLen);
            const deck = s >= 2 && L.late ? L.deck.concat(L.late) : L.deck;
            const t = L.segs > 1 ? s / (L.segs - 1) : 1;
            let x = x0, last = null;
            while (x < x1) {
                let name = MP.pickW(deck, r);
                if (name === last) name = MP.pickW(deck, r);
                last = name;
                const res = PAT[name](Math.round(x));
                if (x + res[1] > x1) break;
                for (const it of res[0]) (it.k === 'rammer' ? events : items).push(it);
                x += res[1] + MP.lerp(L.gap[0], L.gap[1], t) * tight * (0.85 + r() * 0.35);
            }
        }
        if (L.air) {
            let x = L.air.start;
            while (x < end - (L.boss ? 700 : 300)) {
                const w = MP.pickW(L.air.waves.map(e => [e, e[2]]), r);
                events.push({ x: Math.round(x), k: 'wave', kind: w[0], n: w[1] });
                x += MP.lerp(L.air.every[0], L.air.every[1], r()) * tight;
            }
        }
        if (L.boss) {
            cps.push(end - 520);
            events.push({ x: end - 440, k: 'boss' });
        }
        items.sort((a, b) => a.x - b.x);
        events.sort((a, b) => a.x - b.x);
        return { def: L, idx: idx, items: items, events: events, cps: cps, end: end };
    };
})();
