// Lawn Darts '88: finding, hosting and joining a yard. One browser runs the game, up to three others connect to it.
import { CONFIG, PREFIX, YARD_COUNT } from './config.js';
const opts = () => ({ debug: 0, ...(CONFIG.broker || {}), ...(CONFIG.iceServers ? { config: { iceServers: CONFIG.iceServers } } : {}) });
export const cleanName = n => String(n || '').replace(/[^\p{L}\p{N} _.'-]/gu, '').trim().slice(0, 14);
export const cleanCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
export const newCode = () => Array.from({ length: 5 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random() * 32 | 0]).join('');
const publicCode = i => 'PUB' + i;

export class Net {
   constructor(on) { this.on = on; this.guests = new Map(); this.host = null; this.peer = null; this.code = ''; this.last = 0; }
   open(id) { return new Promise((ok, no) => { if (!window.Peer) return no('offline'); const p = id ? new window.Peer(id, opts()) : new window.Peer(opts()), t = setTimeout(() => { p.destroy(); no('timeout'); }, 9000); p.on('open', () => { clearTimeout(t); ok(p); }); p.on('error', e => { clearTimeout(t); if (e.type === 'peer-unavailable') p.emit('missing'); else if (!p.open) { p.destroy(); no(e.type); } }); p.on('disconnected', () => { if (!p.destroyed) setTimeout(() => { if (!p.destroyed && p.disconnected) p.reconnect(); }, 2500); }); }); }
   // Look through the public yards. Join the first live one, or open the first empty one.
   async quick(me, status) {
      const start = this.token = {}; let p; try { p = await this.open(); } catch { throw 'offline'; } if (this.token !== start) { p.destroy(); throw 'cancelled'; }
      for (let i = 0; i < YARD_COUNT; i++) { status?.(`Checking yard ${i + 1} of ${YARD_COUNT}`); const r = await this.dial(p, publicCode(i), me, 7000); if (this.token !== start) { p.destroy(); throw 'cancelled'; } if (r.hi) { this.peer = p; this.code = publicCode(i); return { role: 'guest', hi: r.hi }; } if (r.why === 'missing') { try { await this.claim(publicCode(i)); p.destroy(); return { role: 'host' }; } catch (e) { if (e !== 'unavailable-id') { p.destroy(); throw 'offline'; } const again = await this.dial(p, publicCode(i), me, 7000); if (again.hi) { this.peer = p; this.code = publicCode(i); return { role: 'guest', hi: again.hi }; } } } }
      p.destroy(); throw 'full';
   }
   async join(code, me) { const start = this.token = {}; let p; try { p = await this.open(); } catch { throw 'offline'; } const r = await this.dial(p, code, me, 14000); if (this.token !== start) { p.destroy(); throw 'cancelled'; } if (!r.hi) { p.destroy(); throw r.why; } this.peer = p; this.code = code; return { role: 'guest', hi: r.hi }; }
   dial(p, code, me, wait) {
      return new Promise(ok => { const c = p.connect(PREFIX + code, { reliable: true, serialization: 'json', metadata: me }); let live = false, over = false; const t = setTimeout(() => done({ why: 'timeout' }), wait), miss = () => done({ why: 'missing' }), done = r => { if (over) return; over = true; clearTimeout(t); p.off('missing', miss); if (!r.hi) c.close(); ok(r); }; p.on('missing', miss);
         c.on('data', d => { if (live) { this.last = performance.now(); if (this.host === c) this.on.fromHost(d); return; } if (d?.t === 'full') done({ why: 'full' }); if (d?.t === 'hi') { live = true; this.host = c; this.last = performance.now(); done({ hi: d }); } }); const bye = () => live ? this.lost(c) : done({ why: 'closed' }); c.on('close', bye); c.on('error', bye); });
   }
   lost(c) { if (c && this.host === c) { this.host = null; this.peer?.destroy(); this.peer = null; this.on.hostLost(); } }
   async claim(code) {
      const p = await this.open(PREFIX + code); this.peer = p; this.code = code;
      p.on('connection', c => { let id = 0; c.on('open', () => { const m = c.metadata || {}, hi = this.on.arrive({ who: Math.max(0, Math.min(5, m.who | 0)), name: cleanName(m.name) }); if (!hi) { c.send({ t: 'full' }); setTimeout(() => c.close(), 800); return; } id = hi.you; this.guests.set(c, { id, ev: [], heard: performance.now() }); c.send(hi); });
         c.on('data', d => { const g = this.guests.get(c); if (g && d && typeof d === 'object') { g.heard = performance.now(); this.on.fromGuest(g.id, d); } }); const bye = () => { if (this.guests.delete(c)) this.on.depart(id); }; c.on('close', bye); c.on('error', bye); });
   }
   // Slow links skip a picture, but never lose an event
   broadcast(state, ev) { const now = performance.now(); for (const [c, g] of this.guests) { g.ev.push(...ev); if (now - g.heard > 12000) { this.guests.delete(c); c.close(); this.on.depart(g.id); continue; } if (!c.open || (c.dataChannel?.bufferedAmount || 0) > 60000) continue; c.send({ t: 's', s: state, ev: g.ev.splice(0, 80) }); } }
   send(d) { const c = this.host; if (c?.open && (c.dataChannel?.bufferedAmount || 0) < 60000) c.send(d); }
   watch() { if (this.host && performance.now() - this.last > 9000) { const c = this.host; this.lost(c); c.close(); } }
   leave() { this.token = null; const h = this.host; this.host = null; h?.close(); for (const c of this.guests.keys()) c.close(); this.guests.clear(); this.peer?.destroy(); this.peer = null; this.code = ''; }
}
