// Multiplayer settings.
// Players' browsers talk to each other directly. A "broker" only introduces them.
//
// broker: null uses PeerJS's free public broker. To use your own (npm package "peer"), set for example:
//   broker: { host: 'broker.example.com', port: 443, path: '/', secure: true }
// iceServers: null uses PeerJS's defaults. Add your own TURN relay here for players on strict networks.
//   Everything in this file is public, so never put a long-lived TURN password here.
export const CONFIG = { broker: null, iceServers: null };

// Shown faintly in the corner, in the player's own time zone. Set it to the current UTC time with every change.
export const VERSION = '2026-12-31T05:39Z';

// Halls are the shared rooms. Bump the version when the network format changes, so old tabs don't mix with new ones.
export const PREFIX = 'y0h-pgauntlet-v5-';
// How many games can be open at once. Every open menu checks each one.
export const HALLS = 12;

// For testing on this computer only: ?broker=9000
const port = new URLSearchParams(location.search).get('broker');
if (port && ['localhost', '127.0.0.1'].includes(location.hostname)) CONFIG.broker = { host: location.hostname, port: +port, path: '/', secure: false };
