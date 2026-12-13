const express = require('express');
const cors = require('cors');
const http = require('http');
const { WebSocketServer, WebSocket } = require('ws');

const app = express();
app.use(cors());
app.use(express.json());
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/stream' });
const PORT = process.env.PORT || 4100;
const sources = ['edge-gateway-01', 'identity-cloud', 'endpoint-fleet-07', 'mail-defense', 'cloud-audit'];
const indicators = [
  { type: 'IP address', value: '185.220.101.42', label: 'Tor exit node observed', category: 'Network' },
  { type: 'Domain', value: 'auth-check-secure.net', label: 'Credential harvesting domain', category: 'Phishing' },
  { type: 'File hash', value: 'a3c4f891…e27b', label: 'Ransomware behavior match', category: 'Malware' },
  { type: 'IP address', value: '91.214.124.18', label: 'Repeated service probing', category: 'Network' },
  { type: 'Domain', value: 'cdn-update-center.co', label: 'Suspicious lookalike domain', category: 'Phishing' },
  { type: 'File hash', value: '74bd2a10…9f31', label: 'Known loader signature', category: 'Malware' },
  { type: 'URL', value: 'hxxps://portal-verify[.]site/login', label: 'Credential collection page', category: 'Phishing' },
  { type: 'IP address', value: '45.83.64.201', label: 'Command-and-control beacon', category: 'Network' }
];
let seq = 0;
const events = Array.from({ length: 14 }, (_, i) => makeEvent(Date.now() - (13 - i) * 38000));
function makeEvent(timestamp = Date.now()) {
  const item = indicators[Math.floor(Math.random() * indicators.length)];
  const severities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
  const roll = Math.random();
  const severity = roll > .88 ? severities[0] : roll > .58 ? severities[1] : roll > .22 ? severities[2] : severities[3];
  return { id: `evt-${++seq}`, ...item, severity, source: sources[Math.floor(Math.random() * sources.length)], timestamp: new Date(timestamp).toISOString(), confidence: Math.floor(78 + Math.random() * 22), status: 'MONITORING' };
}
app.get('/api/health', (_req, res) => res.json({ status: 'ok', mode: 'demo', uptime: Math.floor(process.uptime()), connectedClients: wss.clients.size }));
app.get('/api/summary', (_req, res) => res.json({ blockedToday: 1284 + seq, activeIndicators: 342, monitoredSources: 5, riskScore: 92, updatedAt: new Date().toISOString(), mode: 'demo' }));
app.get('/api/indicators', (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 40, 200);
  const severity = String(req.query.severity || '').toUpperCase();
  const result = [...events].reverse().filter(e => !severity || e.severity === severity).slice(0, limit);
  res.json({ data: result, total: result.length, mode: 'demo' });
});
app.post('/api/indicators', (req, res) => {
  const { type, value, label, category, severity = 'MEDIUM' } = req.body || {};
  if (![type, value, label, category].every(v => typeof v === 'string' && v.trim())) return res.status(400).json({ error: 'type, value, label, and category are required strings' });
  const event = { id: `ioc-${Date.now()}`, type: type.slice(0, 40), value: value.slice(0, 180), label: label.slice(0, 120), category: category.slice(0, 40), severity: ['CRITICAL','HIGH','MEDIUM','LOW'].includes(severity) ? severity : 'MEDIUM', source: 'manual-ingest', timestamp: new Date().toISOString(), confidence: 100, status: 'NEW' };
  publish(event); res.status(201).json(event);
});
function publish(event) { events.push(event); if (events.length > 200) events.shift(); for (const client of wss.clients) if (client.readyState === WebSocket.OPEN) client.send(JSON.stringify({ type: 'indicator', data: event })); }
wss.on('connection', socket => { socket.send(JSON.stringify({ type: 'snapshot', data: events.slice(-30).reverse() })); });
setInterval(() => publish(makeEvent()), 5000);
server.listen(PORT, '0.0.0.0', () => console.log(`Threat intelligence demo API on http://localhost:${PORT}`));
