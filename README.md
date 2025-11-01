# Our Voice, Our Rights — MGNREGA District Insights (Madhya Pradesh)

This repository contains a production-ready web app to help any citizen view and understand MGNREGA performance for their district in Madhya Pradesh.

- Low-literacy friendly UI with Hindi/English, big numbers, icons, audio explanations.
- Caching and local database; serves even if data.gov.in API is down.
- Background ingestion job that refreshes data daily.
- Bonus: Detects user district from phone location.
- Dockerized for easy deployment on any VPS.

## Stack
- Frontend: Next.js 14 (App Router) + TailwindCSS + Recharts + PWA
- Backend: Node.js + Express + TypeScript + Prisma
- DB: PostgreSQL
- Reverse Geocoding: OpenStreetMap Nominatim (server-side with caching)

## Quick start (local with Docker)

1) Create a `.env` from the example and fill values (do not commit secrets):

```
copy .env.example .env
```

2) Start everything:

```
docker compose up -d --build
```

3) Open web:
- http://localhost:8080

Backend:
- http://localhost:8081/health

4) Seed historical data (one-time):

```
docker compose exec server node dist/cli/ingest-once.js
```

The server also runs a daily cron (02:00 IST) to refresh.

## Environment variables
See `.env.example`. Important:
- DATABASE_URL
- DATA_GOV_API_KEY
- STATE_NAME (default MADHYA PRADESH)
- NOMINATIM_BASE (default https://nominatim.openstreetmap.org)

## Deploy to a VPS (Ubuntu 22.04)

- Install Docker + Docker Compose plugin
- Set a firewall to allow 80/8080, or place behind Nginx
- Copy repo to server, set `.env`, then `docker compose up -d --build`
- Optional: Put Nginx in front on port 80 and proxy to `web:3000` and `server:3001`

## Notes on low-literacy design
- Simple tiles with icons, very large numbers, color-coded comparisons
- Tooltips explain every metric in simple Hindi/English
- “Play” button reads out the metric in Hindi using browser TTS
- “Use my location” to auto-select district

## License
MIT
