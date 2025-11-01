# MGNREGA District Portal - Troubleshooting Guide

## ✅ Current Status
- **Backend API:** http://localhost:8081
- **Frontend Web:** http://localhost:8080
- **Database:** PostgreSQL on port 5432

---

## 🔧 Common Issues & Fixes

### 1. District/Year Selectors Not Working

**Problem:** Cannot select districts or financial years in the UI.

**Root Cause:** Frontend trying to connect to wrong backend URL.

**Solution:** ✅ FIXED
- Updated `web/Dockerfile` to use `NEXT_PUBLIC_API_BASE` build arg
- Rebuilt web container with correct environment variable

**Verify Fix:**
```powershell
# Check environment variable in container
docker compose exec web printenv | Select-String "NEXT_PUBLIC"

# Should show: NEXT_PUBLIC_API_BASE=http://localhost:8081
```

---

### 2. "No data available" After Selecting District

**Problem:** Selected district but no metrics appear.

**Possible Causes:**
1. Database not seeded
2. API connection issue

**Solution:**
```powershell
# Re-seed database
docker compose exec server node dist/cli/ingest-once.js

# Check if data exists
Invoke-RestMethod -Uri "http://localhost:8081/api/districts?stateCode=17"
```

---

### 3. Onboarding Modal Not Appearing

**Problem:** First-time users don't see welcome modal.

**Cause:** localStorage already has onboarding flag.

**Solution:**
```javascript
// Open browser console (F12) and run:
localStorage.removeItem('mgnrega_onboarding_seen');
// Then refresh page
```

---

### 4. Service Worker Not Registering

**Problem:** PWA not working offline.

**Verify:**
1. Open DevTools → Application → Service Workers
2. Should see `/sw.js` registered

**Fix:**
```javascript
// Console: Unregister and re-register
navigator.serviceWorker.getRegistrations().then(function(registrations) {
  for(let registration of registrations) {
    registration.unregister()
  }
});
// Refresh page
```

---

### 5. Docker Containers Not Starting

**Problem:** `docker compose up` fails.

**Check:**
```powershell
# Is Docker Desktop running?
Get-Process "Docker Desktop"

# If not, start it:
Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"

# Wait 30 seconds, then retry:
docker compose up -d --build
```

---

## 🚀 Rebuild Everything from Scratch

If nothing works, nuclear option:

```powershell
# Stop and remove all containers & volumes
docker compose down -v

# Rebuild and start
docker compose up -d --build

# Wait for containers to start
Start-Sleep -Seconds 10

# Seed database
docker compose exec server node dist/cli/ingest-once.js

# Open app
Start-Process "http://localhost:8080"
```

---

## 📊 Verify Everything is Working

### Backend Health Check
```powershell
Invoke-RestMethod -Uri "http://localhost:8081/health"
# Expected: status: ok, timestamp: <current time>
```

### States API
```powershell
Invoke-RestMethod -Uri "http://localhost:8081/api/states"
# Expected: [{ stateCode: "17", stateName: "MADHYA PRADESH" }]
```

### Districts API
```powershell
Invoke-RestMethod -Uri "http://localhost:8081/api/districts?stateCode=17"
# Expected: Array of 37 districts
```

### Financial Years API
```powershell
Invoke-RestMethod -Uri "http://localhost:8081/api/financial-years"
# Expected: Array of years from 2018-2019 to 2024-2025
```

### Frontend
```powershell
Invoke-WebRequest -Uri "http://localhost:8080" | Select-Object -ExpandProperty StatusCode
# Expected: 200
```

---

## 🌐 Production Deployment (VPS/Cloud)

### Prerequisites
- Ubuntu 22.04 or similar
- Docker & Docker Compose installed
- Domain name (optional but recommended)
- SSL certificate (Let's Encrypt)

### Steps

#### 1. Copy Project to Server
```bash
# From your local machine
scp -r C:\Users\ASUS\Desktop\mnrega user@your-server-ip:/home/user/
```

#### 2. Install Docker on Server
```bash
# On the server
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

#### 3. Set Environment Variables
```bash
cd /home/user/mnrega
cp .env.example .env
nano .env  # Edit with your API key
```

#### 4. Update docker-compose for Production
```yaml
# In docker-compose.yml, change:
web:
  environment:
    NEXT_PUBLIC_API_BASE: http://YOUR_SERVER_IP:8081
```

#### 5. Start Application
```bash
docker compose up -d --build
docker compose exec server node dist/cli/ingest-once.js
```

#### 6. Configure Nginx (Recommended)
```nginx
# /etc/nginx/sites-available/mgnrega
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api {
        proxy_pass http://localhost:8081/api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### 7. Enable HTTPS with Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 🔍 Logs & Debugging

### View Container Logs
```powershell
# All services
docker compose logs

# Specific service
docker compose logs web
docker compose logs server
docker compose logs db

# Follow logs (live)
docker compose logs -f server
```

### Check Container Status
```powershell
docker compose ps
```

### Exec into Container
```powershell
# Web container
docker compose exec web sh

# Server container
docker compose exec server sh

# Database
docker compose exec db psql -U postgres -d mgnrega
```

---

## 📝 Performance Tips

### 1. Database Queries
```sql
-- Check slow queries
SELECT * FROM pg_stat_activity WHERE state = 'active';

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM district_records WHERE district_code = '1728';
```

### 2. Monitor Resource Usage
```powershell
docker stats
```

### 3. Clear Browser Cache
- Hard refresh: Ctrl + Shift + R
- Clear localStorage: F12 → Application → Local Storage → Clear All

---

## 🆘 Still Having Issues?

1. Check all containers are running: `docker compose ps`
2. Verify environment variables: `docker compose config`
3. Check logs for errors: `docker compose logs`
4. Ensure ports 8080 and 8081 are not in use by other apps
5. Try rebuilding: `docker compose up -d --build --force-recreate`

---

## ✨ Features Implemented (78/100 Compliance)

✅ District selection (auto-detect + manual)
✅ Financial year filtering
✅ Hindi/English translations
✅ Audio explanations (TTS)
✅ Tooltips for all metrics
✅ Historical trend charts
✅ PWA support (offline-ready)
✅ localStorage persistence
✅ "Last Updated" timestamp
✅ Retry logic for API calls
✅ Security headers
✅ Response compression
✅ Structured logging
✅ Onboarding modal for first-time users
✅ Scheduled daily data refresh (2 AM IST)
✅ Reverse geocoding with caching

---

**For more help, check:**
- README.md - Quick start guide
- DEPLOY.md - Detailed deployment instructions
- .env.example - Environment variable reference
