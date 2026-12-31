// pGAUNTLET: finding halls, hosting and joining. One browser hosts each hall, the rest connect to it.
import { CONFIG, PREFIX, HALLS } from './config.js';

const opts = () => ({ debug: 0, ...(CONFIG.broker || {}), ...(CONFIG.iceServers ? { config: { iceServers: CONFIG.iceServers } } : {}) });
const idOf = hall => PREFIX + hall;

export class Net {
   constructor(on) { this.on = on; this.halls = Array.from({ length: HALLS }, () => ({ state: 'checking' })); this.guests = new Set(); this.probes = []; this.anon = null; this.hostPeer = null; }

   // A connection to the broker. Rejects with the PeerJS error type.
   open(id) {
      return new Promise((ok, no) => {
         const p = id ? new window.Peer(id, opts()) : new window.Peer(opts());
         const t = setTimeout(() => { p.destroy(); no('timeout'); }, 9000);
         p.on('open', () => { clearTimeout(t); ok(p); });
         p.on('error', e => { clearTimeout(t); if (e.type === 'peer-unavailable') { const m = /peer (\S+)$/.exec(e.message); p.emit('missing', m && m[1]); } else if (!p.open) { p.destroy(); no(e.type); } });
         p.on('disconnected', () => { if (!p.destroyed) setTimeout(() => { if (!p.destroyed && p.disconnected) p.reconnect(); }, 2500); });
      });
   }
   async me() {
      if (this.anon && !this.anon.destroyed && this.anon.open) return this.anon;
      this.anon?.destroy(); return this.anon = await this.open();
   }

   // ---------- lobby ----------
   async scan() {
      this.scanning = true; this.scanAt = performance.now();
      let p; try { p = await this.me(); } catch (e) { this.offline = true; this.halls.forEach(h => h.state = 'offline'); this.on.halls(); if (this.scanning) this.timer = setTimeout(() => this.scan(), 15000); return; }
      if (!this.scanning) return;
      this.offline = false;
      this.halls.forEach((h, i) => { if (h.state !== 'open' && !(h.state === 'linking' && performance.now() - h.at < 20000)) this.probe(p, i); });
      clearTimeout(this.timer); this.timer = setTimeout(() => { if (this.scanning) this.scan(); }, 12000);
   }
   probe(p, i) {
      const h = this.halls[i], old = h.conn; h.conn = null; old?.close(); if (h.state === 'offline') h.state = 'checking'; h.at = performance.now();
      const c = h.conn = p.connect(idOf(i), { reliable: true, serialization: 'json', metadata: { probe: 1 } });
      const empty = () => { if (h.conn === c) { if (c.peerConnection?.remoteDescription && h.state !== 'open') { h.state = 'blocked'; this.on.halls(); return; } h.state = 'empty'; h.info = null; this.on.halls(); } };
      // The host's reply comes through the broker, so it proves a game is live even when the direct link
      // is slow (linking) or never forms (blocked, usually a strict network or a VPN).
      const t = setInterval(() => {
         if (h.conn !== c || h.state === 'open') return clearInterval(t);
         const age = performance.now() - h.at, live = !!c.peerConnection?.remoteDescription, was = h.state;
         if (live) h.state = age > 12000 || was === 'blocked' ? 'blocked' : 'linking'; else if (age > 3500 && was !== 'blocked') h.state = 'empty';
         if (h.state !== was) this.on.halls();
      }, 300);
      const miss = id => { if (id === idOf(i)) { clearInterval(t); p.off('missing', miss); if (h.conn === c) { h.state = 'empty'; h.info = null; this.on.halls(); } } }; p.on('missing', miss);
      c.on('data', d => { if (d?.t === 'info' && Array.isArray(d.slots) && h.conn === c) { clearInterval(t); h.state = 'open'; h.info = { slots: d.slots.slice(0, 4).map(n => n ? cleanName(n) : 0), floor: d.floor | 0 }; this.on.halls(); } });
      c.on('close', empty); c.on('error', empty);
   }
   stopScan() { this.scanning = false; clearTimeout(this.timer); for (const h of this.halls) { h.conn?.close(); h.conn = null; h.state = 'checking'; h.info = null; } }

   // ---------- guest ----------
   async join(hall, meta, wait = 15000) {
      const p = await this.me();
      return new Promise((ok, no) => {
         const c = p.connect(idOf(hall), { reliable: true, serialization: 'json', metadata: { join: 1, ...meta } });
         const t = setTimeout(() => fail('timeout'), wait), miss = id => { if (id === idOf(hall)) fail('empty'); };
         const fail = why => { clearTimeout(t); p.off('missing', miss); c.close(); no(why); };
         p.on('missing', miss); let inGame = false; c.on('close', () => inGame ? this.lost(c) : fail('closed')); c.on('error', () => inGame ? this.lost(c) : fail('error'));
         c.on('data', d => {
            if (inGame) { this.heard = performance.now(); if (this.host === c) this.on.fromHost(d); return; }
            if (d?.t === 'full') fail('full');
            if (d?.t === 'hi') { clearTimeout(t); p.off('missing', miss); inGame = true; this.host = c; this.heard = performance.now(); ok(d); }
         });
      });
   }
   lost(c) { if (this.host === c) { this.host = null; c.close(); this.on.hostLost(); } }
   toHost(d) { const c = this.host; if (c?.open && (c.dataChannel?.bufferedAmount || 0) < 60000) c.send(d); }

   // ---------- host ----------
   async claim(hall) {
      const p = await this.open(idOf(hall)); this.hostPeer = p;
      p.on('connection', c => {
         const meta = c.metadata || {}; c.g = { slot: -1, ev: [], ver: -1, heard: performance.now() };
         c.on('open', () => {
            if (meta.probe) { if (this.probes.length > 40) return c.close(); this.probes.push(c); c.send(this.on.info()); return; }
            const hi = this.on.arrive({ hero: meta.hero | 0, name: cleanName(meta.name), resume: !!meta.resume, meta: meta.meta });
            if (!hi) { c.send({ t: 'full' }); setTimeout(() => c.close(), 800); return; }
            c.g.slot = hi.slot; this.guests.add(c); c.send(hi);
         });
         c.on('data', d => { if (c.g.slot >= 0 && d && typeof d === 'object') { c.g.heard = performance.now(); this.on.fromGuest(c.g.slot, d); } });
         const bye = () => { this.probes = this.probes.filter(o => o !== c); if (this.guests.delete(c)) this.on.depart(c.g.slot); };
         c.on('close', bye); c.on('error', bye);
      });
   }
   // Slow links skip snapshots, but never lose events or map changes.
   broadcast(fast, ev, ver, slow) {
      const now = performance.now();
      for (const c of this.guests) {
         const g = c.g; g.ev.push(...ev); if (g.ev.length > 260) g.ev.splice(0, g.ev.length - 260);
         if (now - g.heard > 10000) { this.guests.delete(c); this.on.depart(g.slot); c.close(); continue; }
         if (!c.open || (c.dataChannel?.bufferedAmount || 0) > 40000) continue;
         const m = { t: 's', ...fast }; if (g.ver !== ver) { m.st = slow(); g.ver = ver; }
         m.ev = g.ev.splice(0, 90); c.send(m);
      }
   }
   announce() { if (this.probes.length) { const i = this.on.info(); for (const c of this.probes) if (c.open) c.send(i); } }
   leave() { this.stopScan(); const h = this.host; this.host = null; h?.close(); this.hostPeer?.destroy(); this.hostPeer = null; this.guests.clear(); this.probes = []; this.anon?.destroy(); this.anon = null; }
}
export const cleanName = n => String(n || '').replace(/[^\p{L}\p{N} _.'-]/gu, '').trim().slice(0, 16);
