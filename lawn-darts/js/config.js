// Lawn Darts '88: multiplayer settings. Same set-up as pGAUNTLET: browsers talk directly, a broker introduces them.
// broker: null uses PeerJS's free public broker. iceServers: null uses its defaults.
// Everything here is public, so never put a long-lived TURN password in this file.
export const CONFIG = { broker: null, iceServers: null };
// Bump the version when the network format changes, so old tabs don't mix with new ones.
export const PREFIX = 'y0h-lawndarts-v1-';
// Public yards that Quick Play looks through.
export const YARD_COUNT = 8;
// For testing on this computer only: ?broker=9000
const port = new URLSearchParams(globalThis.location?.search || '').get('broker');
if (port && ['localhost', '127.0.0.1'].includes(location.hostname)) CONFIG.broker = { host: location.hostname, port: +port, path: '/', secure: false };
