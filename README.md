<div align="center">

# ◈ SENTINEL / INTEL
### REAL-TIME THREAT INTELLIGENCE ENGINE

**Turn noisy signals into a clearer threat picture.**

Node.js API · WebSocket stream · React Native mobile dashboard

<br />

![Node.js](https://img.shields.io/badge/Node.js-API-43853d?style=flat-square&logo=node.js&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-Expo-20232a?style=flat-square&logo=react&logoColor=61dafb)
![WebSockets](https://img.shields.io/badge/stream-WebSocket-7b61ff?style=flat-square)
![Demo](https://img.shields.io/badge/intelligence-demo%20mode-f1c76b?style=flat-square)

<br /><br />

**A clean, dark operations interface for monitoring indicators, severity, confidence, and source health.**

</div>

---
<img
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3iIfVJwWmLGrLuvR_lOiP0ffOAvM4IxS8MrC3A7ZSdg&s=10"
  alt="Threat intelligence preview"
  width="600"
/>

## ✦ Project overview

Sentinel / Intel is a full-stack starter for a mobile threat intelligence experience. The Node.js service exposes a REST API and broadcasts new indicator events over WebSockets. The Expo React Native app presents an at-a-glance overview and live signal feed.

> **Demo mode:** the included indicator stream is generated locally for demonstration. No external threat feeds are connected, and the app does not block attacks or make a security determination. Connect vetted sources and validate detections before operational use.

## ◈ What’s inside

| Capability | Included |
|:--|:--|
| **Mobile intelligence dashboard** | Risk score, blocked count, active indicators, source count |
| **Live event stream** | WebSocket snapshots and pushed indicator updates |
| **REST endpoints** | Health, summary, indicator list, and manual indicator ingestion |
| **Signal triage** | Severity filters, category, source, confidence, and relative time |
| **Resilient preview** | Mobile app has sample indicators when the API is unavailable |
| **Expo workflow** | Start on a simulator, device, or web preview |

<img
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ22Xq3frthpj6u68c3ObPdf4WzWOk9isyM5DphZlrWqw&s=10"
  alt="Threat intelligence preview"
  width="600"
/>

## 🖥 Interface preview

The app opens to a compact command view: status first, signal feed next, with severity colors and confidence visible on every indicator.

```text
┌─────────────────────────────────────┐
│  SENTINEL / INTEL       ● JD         │
│  THREAT INTELLIGENCE ENGINE          │
│                                     │
│  Threat landscape.                  │
│  Your signal, in real time.         │
│  ● LIVE INTELLIGENCE STREAM         │
│                                     │
│  BLOCKED TODAY    ACTIVE INDICATORS  │
│     1,284              342          │
│                                     │
│  SIGNAL FEED        Latest indicators│
│  [ALL] [CRITICAL] [HIGH] [MEDIUM]   │
│  ● HIGH  Tor exit node observed     │
│          185.220.101.42       97%   │
└─────────────────────────────────────┘
```

## 🚀 Quick start

### Requirements

- Node.js 18 or newer
- npm
- Expo Go on a phone, or an Android/iOS simulator (optional; web preview is available)

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Start the API

In terminal one:

```bash
npm run dev:server
```

The API listens on **http://localhost:4100**. Check **http://localhost:4100/api/health** for its status.

### 3. Start the React Native app

In terminal two:

```bash
npm run start:mobile
```

Use the Expo terminal to open an emulator, scan the QR code with Expo Go, or press `w` for web preview.

### Device network setup

When using Expo Go on a physical phone, `localhost` refers to the phone itself. Set the API URL to your development computer’s LAN address (same Wi-Fi network), for example:

```bash
EXPO_PUBLIC_API_URL=http://192.168.1.20:4100 npm run start:mobile
```

On Windows PowerShell:

```powershell
$env:EXPO_PUBLIC_API_URL = "http://192.168.1.20:4100"
npm run start:mobile
```

Replace the example address with your computer’s local IP. Android emulator uses `http://10.0.2.2:4100`; iOS simulator and web use `http://localhost:4100` by default.

## 🔌 API reference

| Method | Endpoint | Purpose |
|:--|:--|:--|
| `GET` | `/api/health` | API health, demo mode, uptime, connected clients |
| `GET` | `/api/summary` | Dashboard summary metrics |
| `GET` | `/api/indicators?limit=40` | Recent indicators; optional `severity=HIGH` filter |
| `POST` | `/api/indicators` | Add an indicator and broadcast it to connected clients |
| `WS` | `/stream` | Snapshot on connect, then real-time indicator events |

Example ingest payload:

```json
{
  "type": "Domain",
  "value": "suspicious-example.test",
  "label": "Example indicator from an approved source",
  "category": "Phishing",
  "severity": "HIGH"
}
```

The POST endpoint is intentionally unauthenticated for local demonstration only. Add authentication and authorization before exposing it beyond a trusted development environment.

## 🧱 Architecture

```text
┌──────────────────┐       REST + WebSocket       ┌──────────────────┐
│ React Native app │ ◀──────────────────────────▶ │ Node.js / Express│
│ Expo             │                              │ API + ws stream  │
└──────────────────┘                              └────────┬─────────┘
                                                           │
                                                   Demo event generator
                                                   Replace with vetted
                                                   feed adapters
```

## 📁 Repository map

```text
threat-intelligence-engine/
├── server/
│   ├── package.json
│   └── src/index.js          # REST API, demo indicators, WebSocket stream
├── mobile/
│   ├── App.js                # React Native dashboard and live feed
│   ├── app.json              # Expo app configuration
│   └── package.json
├── package.json              # npm workspace commands
└── README.md
```

## 🛡 Connecting real threat feeds

Replace the interval-based demo generator in `server/src/index.js` with server-side adapters for sources your organization is authorized to use, such as a TIP, SIEM, EDR, or vendor feed API. Normalize incoming records to a documented schema, validate and enrich indicators, and publish only approved fields to clients.

For production, add:

- SSO or token-based authentication, RBAC, and tenant isolation.
- Signed webhook validation, input validation, rate limiting, and audit trails.
- A durable queue and database instead of in-memory event storage.
- Secrets management and TLS; never ship feed credentials in the mobile app.
- Feed attribution, confidence provenance, expiration, and false-positive workflows.

## ⚙️ Configuration

| Variable | Default | Use |
|:--|:--|:--|
| `PORT` | `4100` | API listening port |
| `EXPO_PUBLIC_API_URL` | platform-aware local URL | API base URL for the mobile client |

## 📜 License

Use and adapt this starter for your project. Review the terms of any external feeds, libraries, and services you connect.

<div align="center">

**SENTINEL / INTEL** · Intelligence that moves with you.

</div>
