# 🚀 Production Deployment Guide

Panduan lengkap untuk deploy MyBarber Backend ke production.

## 📋 Pre-Deployment Checklist

### Security
- [ ] Change all default passwords
- [ ] Generate strong JWT_SECRET (min 32 characters)
- [ ] Configure CORS with specific origins
- [ ] Enable HTTPS/SSL
- [ ] Set up firewall rules
- [ ] Configure rate limiting
- [ ] Review and update security headers

### Database
- [ ] Use managed database service (AWS RDS, Google Cloud SQL, etc.)
- [ ] Enable automated backups
- [ ] Set up replication (if needed)
- [ ] Configure connection pooling
- [ ] Create database indexes
- [ ] Test database performance

### Application
- [ ] Set NODE_ENV=production
- [ ] Remove development dependencies
- [ ] Configure logging
- [ ] Set up monitoring
- [ ] Configure error tracking (Sentry, etc.)
- [ ] Test all API endpoints
- [ ] Load testing

### Infrastructure
- [ ] Choose hosting provider
- [ ] Set up CI/CD pipeline
- [ ] Configure domain and DNS
- [ ] Set up SSL certificates
- [ ] Configure reverse proxy (Nginx)
- [ ] Set up process manager (PM2)

---

## 🌐 Deployment Options

### Option 1: VPS (DigitalOcean, Linode, AWS EC2)

#### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx
sudo apt install -y nginx

# Install PM2
sudo npm install -g pm2

# Install Git
sudo apt install -y git
```

#### 2. Clone Repository

```bash
cd /var/www
sudo git clone https://github.com/yourusername/mybarber-backend.git
cd mybarber-backend
sudo npm install --production
```

#### 3. Configure Environment

```bash
sudo nano .env
```

```env
NODE_ENV=production
PORT=3000
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=mybarber_prod
DB_USER=prod_user
DB_PASSWORD=strong_password_here
JWT_SECRET=your_super_secret_production_key_min_32_chars
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://yourdomain.com
```

#### 4. Setup Database

```bash
# Create database
sudo -u postgres psql
CREATE DATABASE mybarber_prod;
CREATE USER prod_user WITH PASSWORD 'strong_password';
GRANT ALL PRIVILEGES ON DATABASE mybarber_prod TO prod_user;
\q

# Run migrations
npm run migrate

# Seed data (optional)
npm run seed
```

#### 5. Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/mybarber-api
```

Copy content from `nginx.conf` file, then:

```bash
sudo ln -s /etc/nginx/sites-available/mybarber-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. Setup SSL with Let's Encrypt

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

#### 7. Start Application with PM2

```bash
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup
```

#### 8. Configure Firewall

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

---

### Option 2: Docker Deployment

#### 1. Build and Push Image

```bash
# Build image
docker build -t yourusername/mybarber-api:latest .

# Login to Docker Hub
docker login

# Push image
docker push yourusername/mybarber-api:latest
```

#### 2. Deploy on Server

```bash
# Pull image
docker pull yourusername/mybarber-api:latest

# Run container
docker run -d \
  --name mybarber-api \
  --restart unless-stopped \
  -p 3000:3000 \
  --env-file .env \
  yourusername/mybarber-api:latest
```

#### 3. Or use Docker Compose

```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

### Option 3: Platform as a Service

#### Heroku

```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create mybarber-api

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_key

# Deploy
git push heroku main

# Run migrations
heroku run npm run migrate
```

#### Railway

1. Connect GitHub repository
2. Add PostgreSQL database
3. Set environment variables
4. Deploy automatically on push

#### Render

1. Connect GitHub repository
2. Choose "Web Service"
3. Add PostgreSQL database
4. Set environment variables
5. Deploy

---

## 🔐 Security Hardening

### 1. Environment Variables

Never commit `.env` file. Use secrets management:

```bash
# AWS Secrets Manager
# Google Cloud Secret Manager
# Azure Key Vault
# HashiCorp Vault
```

### 2. Database Security

```sql
-- Create dedicated user
CREATE USER mybarber_app WITH PASSWORD 'strong_password';

-- Grant minimal permissions
GRANT CONNECT ON DATABASE mybarber_prod TO mybarber_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO mybarber_app;

-- Revoke unnecessary permissions
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
```

### 3. Rate Limiting

Already configured in `middleware/rateLimiter.js`

### 4. HTTPS Only

```javascript
// In server.js
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
      res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
      next();
    }
  });
}
```

### 5. Security Headers

Already configured with Helmet.js

---

## 📊 Monitoring & Logging

### 1. PM2 Monitoring

```bash
# View logs
pm2 logs mybarber-api

# Monitor resources
pm2 monit

# Web dashboard
pm2 plus
```

### 2. Application Monitoring

**Recommended Tools:**
- New Relic
- Datadog
- AppDynamics
- Prometheus + Grafana

### 3. Error Tracking

**Sentry Integration:**

```bash
npm install @sentry/node
```

```javascript
// In server.js
const Sentry = require('@sentry/node');

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());
```

### 4. Log Management

**Options:**
- ELK Stack (Elasticsearch, Logstash, Kibana)
- Papertrail
- Loggly
- CloudWatch (AWS)

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Already configured in `.github/workflows/ci.yml`

**Setup Secrets:**
1. Go to GitHub repository → Settings → Secrets
2. Add:
   - `DOCKER_USERNAME`
   - `DOCKER_PASSWORD`
   - `SERVER_HOST`
   - `SERVER_USER`
   - `SSH_PRIVATE_KEY`

### GitLab CI

```yaml
# .gitlab-ci.yml
stages:
  - test
  - build
  - deploy

test:
  stage: test
  script:
    - npm install
    - npm test

build:
  stage: build
  script:
    - docker build -t mybarber-api .
    - docker push mybarber-api

deploy:
  stage: deploy
  script:
    - ssh user@server "cd /var/www/mybarber-api && git pull && pm2 reload"
  only:
    - main
```

---

## 📈 Performance Optimization

### 1. Database Optimization

```sql
-- Add indexes
CREATE INDEX idx_bookings_user_date ON bookings(user_id, booking_date);
CREATE INDEX idx_orders_user_status ON orders(user_id, status);

-- Analyze queries
EXPLAIN ANALYZE SELECT * FROM bookings WHERE user_id = 'xxx';
```

### 2. Caching

**Redis Integration:**

```bash
npm install redis
```

```javascript
const redis = require('redis');
const client = redis.createClient({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});

// Cache barbers list
app.get('/api/barbers', async (req, res) => {
  const cached = await client.get('barbers');
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  const barbers = await Barber.findAll();
  await client.setex('barbers', 3600, JSON.stringify(barbers));
  res.json(barbers);
});
```

### 3. Load Balancing

**Nginx Configuration:**

```nginx
upstream mybarber_backend {
    least_conn;
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}
```

**PM2 Cluster Mode:**

```javascript
// ecosystem.config.js
instances: 'max', // Use all CPU cores
exec_mode: 'cluster'
```

---

## 🔧 Maintenance

### Database Backup

```bash
# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U prod_user mybarber_prod > backup_$DATE.sql
aws s3 cp backup_$DATE.sql s3://mybarber-backups/
```

### Update Application

```bash
# Pull latest code
git pull origin main

# Install dependencies
npm install --production

# Run migrations
npm run migrate

# Reload PM2
pm2 reload ecosystem.config.js
```

### Health Checks

```bash
# Automated health check
#!/bin/bash
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/health)
if [ $RESPONSE != "200" ]; then
    pm2 restart mybarber-api
    echo "API restarted at $(date)" >> /var/log/mybarber-health.log
fi
```

---

## 🆘 Troubleshooting

### High Memory Usage

```bash
# Check memory
pm2 monit

# Restart with memory limit
pm2 start ecosystem.config.js --max-memory-restart 500M
```

### Database Connection Issues

```bash
# Check connections
SELECT count(*) FROM pg_stat_activity;

# Kill idle connections
SELECT pg_terminate_backend(pid) 
FROM pg_stat_activity 
WHERE state = 'idle' AND state_change < current_timestamp - INTERVAL '5 minutes';
```

### Slow Queries

```sql
-- Enable slow query log
ALTER SYSTEM SET log_min_duration_statement = 1000;
SELECT pg_reload_conf();

-- View slow queries
SELECT query, calls, total_time, mean_time
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;
```

---

## 📞 Support

**Documentation:**
- API Docs: `/backend/README.md`
- Setup Guide: `/backend/SETUP_GUIDE.md`
- Docker Guide: `/backend/DOCKER_GUIDE.md`

**Monitoring:**
- Server logs: `pm2 logs`
- Nginx logs: `/var/log/nginx/`
- Application logs: `/var/www/mybarber-api/logs/`

---

**Production Deployment Complete! 🎉**

Your MyBarber Backend is now running in production!
