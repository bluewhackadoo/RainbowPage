// Multiplayer settings.
// Players' browsers talk to each other directly. A "broker" only introduces them.
//
// broker: null uses PeerJS's free public broker. To use your own (npm package "peer"), set for example:
//   broker: { host: 'broker.example.com', port: 443, path: '/', secure: true }
// iceServers: null uses PeerJS's defaults. Add your own TURN relay here for players on strict networks.
//   Everything in this file is public, so never put a long-lived TURN password here.
export const CONFIG = { broker: null, iceServers: null };

// Halls are the shared rooms. Bump the version when the network format changes, so old tabs don't mix with new ones.
export const PREFIX = 'y0h-pnightfall-v1-';
export const HALLS = ['Gnomon', 'Knell', 'Wraith', 'Psyche', 'Tmesis', 'Czar'];

// For testing on this computer only: ?broker=9000
const port = new URLSearchParams(location.search).get('broker');
if (port && ['localhost', '127.0.0.1'].includes(location.hostname)) CONFIG.broker = { host: location.hostname, port: +port, path: '/', secure: false };
