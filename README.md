# LogMaster

Production-ready Log Analysis Dashboard – Demo MVP für Vercel.

Vite + React, statische Single-Page-App. 200 Fake-Logs mit simulierter KI-Auswertung sind zur Build-Time eingebettet.

## Features

- Dashboard mit KPIs, Area-Chart, Bar-Chart, Donut-Chart
- Logs-Tabelle mit Filter (Server, Level, Kategorie), Suche, Sortierung
- Detail-Modal mit KI-Analyse (Ursache, Lösung, Confidence, Severity)
- Alerts-Seite (Critical/Error sortiert nach Severity)
- Insights-Seite (wiederkehrende Muster, Impact-sortiert)
- Servers-Seite (Health-Score, Stats, Meta)
- Settings-Seite (Demo)
- Dark Mode, responsive, keine externe API
- React Router, Code-Splitting via manualChunks

## Stack

- Vite 5
- React 18 + React Router 6
- Recharts 2
- Inter Font (rsms.me CDN)

## Lokal entwickeln

```bash
npm install
npm run dev
```

Dev-Server: `http://localhost:5173`

## Build

```bash
npm run build
npm run preview
```

## Deployment auf Vercel

### Variante A: CLI

```bash
npm i -g vercel
vercel
```

Vercel erkennt das Projekt automatisch (`vite` Framework Preset).

### Variante B: GitHub Integration

1. Repository auf GitHub pushen
2. Auf vercel.com einloggen
3. "Add New Project" → Repository auswählen
4. Framework Preset: **Vite** (automatisch erkannt)
5. Build Command: `npm run build` (Default)
6. Output Directory: `dist` (Default)
7. Deploy

`vercel.json` enthält bereits:
- SPA-Rewrite (alle Routes → `index.html`)
- Security Headers (X-Frame-Options, CSP-Headers, HSTS)
- Cache-Control für `/assets/*` (immutable)

## Ordnerstruktur

```
logmaster-vite/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # Sidebar, Topbar, Modal, Icons
│   ├── data/logs.json     # 200 Fake-Logs mit KI-Analyse
│   ├── lib/               # data.js, format.js
│   ├── pages/             # Dashboard, Logs, Servers, Alerts, Insights, Settings
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Erweiterung auf echte Claude API

Die `analysis`-Felder in `src/data/logs.json` durch dynamische Aufrufe ersetzen:

```js
import Anthropic from '@anthropic-ai/sdk';
// In Backend / Edge Function – nicht im Client
```

API-Key per Environment Variable, niemals im Client-Code.

## Lizenz

MIT
