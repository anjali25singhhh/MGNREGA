# Deployment Guide

This document explains how to deploy the MGNREGA web app on a VPS running Ubuntu 22.04.

## Prerequisites

- A VPS with at least 2GB RAM and 20GB storage
- Ubuntu 22.04 LTS
- Domain name (optional but recommended)
- SSH access to the server

## 1. Install Docker and Docker Compose

```bash
# Update packages
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add your user to docker group
sudo usermod -aG docker $USER

# Install Docker Compose plugin
sudo apt-get install docker-compose-plugin -y

# Verify installation
docker --version
docker compose version
```

Log out and log back in for group changes to take effect.

## 2. Clone the Repository

```bash
cd ~
git clone <your-repo-url> mgnrega-app
cd mgnrega-app
```

## 3. Configure Environment

```bash
cp .env.example .env
nano .env
```

Set your API key and other variables:

```
DATA_GOV_API_KEY=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b
STATE_NAME=MADHYA PRADESH
NOMINATIM_BASE=https://nominatim.openstreetmap.org
```

Save and exit.

## 4. Build and Start Services

```bash
docker compose up -d --build
```

This will:
- Pull the PostgreSQL image
- Build backend and frontend Docker images
- Start all services
- Run database migrations

## 5. Seed Initial Data

After services are running, seed historical data:

```bash
docker compose exec server node dist/cli/ingest-once.js
```

This will fetch all available years (2018-2019 to 2024-2025) for Madhya Pradesh and populate the database. It may take 10-20 minutes.

## 6. Verify Services

Check logs:

```bash
docker compose logs -f
```

Visit:
- Web app: http://your-ip:8080
- Backend API: http://your-ip:8081/health

## 7. (Optional) Set Up Nginx Reverse Proxy

Install Nginx:

```bash
sudo apt install nginx -y
```

Create a new site config:

```bash
sudo nano /etc/nginx/sites-available/mgnrega
```

Add:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location /api {
        proxy_pass http://localhost:8081;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

Enable and restart:

```bash
sudo ln -s /etc/nginx/sites-available/mgnrega /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 8. (Optional) Set Up SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

## 9. Firewall Configuration

```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 22/tcp
sudo ufw enable
```

## 10. Maintenance

View logs:

```bash
docker compose logs -f server
docker compose logs -f web
```

Restart services:

```bash
docker compose restart
```

Stop services:

```bash
docker compose down
```

Rebuild after code changes:

```bash
git pull
docker compose up -d --build
```

## Backup Database

```bash
docker compose exec db pg_dump -U postgres mgnrega > backup.sql
```

## Restore Database

```bash
cat backup.sql | docker compose exec -T db psql -U postgres mgnrega
```

## Troubleshooting

1. **Services not starting:** Check logs with `docker compose logs`
2. **Database connection errors:** Ensure PostgreSQL is running: `docker compose ps`
3. **Data not loading:** Re-run ingestion: `docker compose exec server node dist/cli/ingest-once.js`
4. **Location detection not working:** Ensure HTTPS is enabled for geolocation API

## Production Checklist

- [ ] Set strong database password
- [ ] Enable SSL/HTTPS
- [ ] Configure firewall
- [ ] Set up automated backups
- [ ] Monitor disk space
- [ ] Set up logging and monitoring
- [ ] Test location detection feature
- [ ] Test Hindi/English language toggle
- [ ] Verify all charts render correctly
- [ ] Test on mobile devices
