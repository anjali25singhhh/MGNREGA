# 🇮🇳 MGNREGA District Portal — Our Voice, Our Rights

> **A comprehensive web application to empower Indian citizens with transparent access to MGNREGA performance data across all 28 states and 619 districts.**

[![GitHub](https://img.shields.io/github/license/anjali25singhhh/MGNREGA)](LICENSE)
[![States](https://img.shields.io/badge/States-28-green)]()
[![Districts](https://img.shields.io/badge/Districts-619-blue)]()
[![Records](https://img.shields.io/badge/Records-1919-orange)]()

## 🌟 Features

### 🗺️ **All India Coverage**
- **28 Indian States** supported
- **619 Districts** with complete MGNREGA data
- **7 Years** of historical performance (2018-2025)
- **1,919+ Performance Records** across all states

### 👥 **Low-Literacy Friendly Design**
- 🔊 **Audio Explanations** — Click to hear metrics in Hindi/English
- ℹ️ **Simple Tooltips** — Plain language explanations for every metric
- 🎨 **Visual Design** — Large icons, color-coded cards, big numbers
- 🌐 **Hindi + English** — Full bilingual support
- 📱 **Mobile First** — Works perfectly on low-end devices

### 📊 **17 Key MGNREGA Metrics**
1. Total Households Worked
2. Total Individuals Worked  
3. Average Wage Rate (₹/day)
4. Average Days Employed
5. Active Job Cards
6. Active Workers
7. Completed Works
8. Ongoing Works
9. Total Expenditure
10. Women Person-days
11. SC Person-days
12. ST Person-days
13. Differently Abled Workers
14. Households Completed 100 Days
15. Payments within 15 Days (%)
16. NRM Expenditure (%)
17. Agriculture Expenditure (%)

### 🚀 **Advanced Features**
- 📈 **Historical Trend Charts** — Visualize performance over 7 years
- 📍 **Auto Location Detection** — GPS-based district selection
- 💾 **Remembers Your Selection** — localStorage persistence
- 🔌 **Works Offline** — PWA with service worker
- 📱 **Installable** — Add to home screen like native app
- ⏱️ **Data Freshness** — Shows "last updated" timestamp
- 🔄 **Daily Updates** — Auto-refresh at 2 AM IST

## 🛠️ Tech Stack

**Frontend:**
- Next.js 15 (App Router)
- React 19
- TailwindCSS
- Recharts (data visualization)
- Zustand (state management)
- PWA with Service Worker

**Backend:**
- Node.js + Express + TypeScript
- Prisma ORM
- PostgreSQL database
- Node-cron (scheduled jobs)
- Axios with retry logic

**Infrastructure:**
- Docker + Docker Compose
- Nginx-ready (reverse proxy)
- OpenStreetMap Nominatim (geocoding)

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
