// Kurtlar Konseyi - single-room WebRTC signaling server
// Maximum connected players: 20
// Install: npm install ws
// Run:     node server.js
const WebSocket = require('ws');
const { randomUUID } = require('crypto');

const PORT = Number(process.env.PORT || 8080);
const MAX_PLAYERS = 20;
const wss = new WebSocket.Server({ port: PORT, maxPayload: 64 * 1024 });
const players = new Map();

function send(ws, data) {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(data));
}
function broadcast(data, except = null) {
  for (const p of players.values()) if (p.ws !== except) send(p.ws, data);
}

wss.on('connection', (ws) => {
  // Reject connections beyond the single room's hard capacity.
  if (players.size >= MAX_PLAYERS) {
    send(ws, { type: 'full', message: 'Server doludur. Maksimum 20 oyunçu.' });
    ws.close(1013, 'Room full');
    return;
  }

  let playerId = null;
  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }

    if (msg.type === 'join') {
      if (playerId) return;
      if (players.size >= MAX_PLAYERS) {
        send(ws, { type: 'full', message: 'Server doludur. Maksimum 20 oyunçu.' });
        ws.close(1013, 'Room full');
        return;
      }
      playerId = randomUUID();
      const peers = [...players.keys()];
      players.set(playerId, { ws, name: String(msg.name || 'Oyunçu').slice(0, 24) });
      send(ws, { type: 'welcome', id: playerId, peers, count: players.size, max: MAX_PLAYERS });
      broadcast({ type: 'peer-joined', id: playerId, count: players.size }, ws);
      broadcast({ type: 'count', count: players.size });
      return;
    }

    if (!playerId || !players.has(playerId)) return;

    if (msg.type === 'signal') {
      const target = players.get(String(msg.to || ''));
      if (!target || !msg.data || typeof msg.data !== 'object') return;
      send(target.ws, { type: 'signal', from: playerId, data: msg.data });
    }
  });

  ws.on('close', () => {
    if (!playerId || !players.has(playerId)) return;
    players.delete(playerId);
    broadcast({ type: 'peer-left', id: playerId, count: players.size });
    broadcast({ type: 'count', count: players.size });
  });

  ws.on('error', () => {});
});

wss.on('listening', () => {
  console.log(`Kurtlar Konseyi signaling server: ws://0.0.0.0:${PORT}`);
  console.log(`Single room capacity: ${MAX_PLAYERS} players`);
});
