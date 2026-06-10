# 🐳 Docker Deployment Guide

Panduan lengkap untuk menjalankan MyBarber Backend menggunakan Docker.

## 📋 Prerequisites

- Docker Desktop installed
- Docker Compose installed (included in Docker Desktop)

Download Docker Desktop: https://www.docker.com/products/docker-desktop

## 🚀 Quick Start

### 1. Start with PostgreSQL (Default)

```bash
cd backend
docker-compose up -d
```

Ini akan menjalankan:
- PostgreSQL database (port 5432)
- Backend API (port 3000)

### 2. Start with MySQL

```bash
docker-compose --profile mysql up -d
```

Ini akan menjalankan:
- MySQL database (port 3306)
- Backend API (port 3000)

### 3. Start with Management Tools

```bash
# PostgreSQL + pgAdmin
docker-compose --profile tools up -d

# MySQL + phpMyAdmin
docker-compose --profile mysql --profile tools up -d
```

## 📊 Access Services

### Backend API
- URL: http://localhost:3000
- Health Check: http://localhost:3000/health
- API Docs: http://localhost:3000/api

### PostgreSQL
- Host: localhost
- Port: 5432
- Database: mybarber_db
- User: postgres
- Password: postgres123

### MySQL
- Host: localhost
- Port: 3306
- Database: mybarber_db
- User: root
- Password: mysql123

### pgAdmin (PostgreSQL Management)
- URL: http://localhost:5050
- Email: admin@mybarber.id
- Password: admin123

### phpMyAdmin (MySQL Management)
- URL: http://localhost:8080
- Server: mysql
- User: root
- Password: mysql123

## 🔧 Docker Commands

### View Running Containers
```bash
docker-compose ps
```

### View Logs
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs api
docker-compose logs postgres
docker-compose logs mysql

# Follow logs
docker-compose logs -f api
```

### Stop Services
```bash
docker-compose stop
```

### Start Services
```bash
docker-compose start
```

### Restart Services
```bash
docker-compose restart
```

### Stop and Remove Containers
```bash
docker-compose down
```

### Stop and Remove Everything (including volumes)
```bash
docker-compose down -v
```

### Rebuild Containers
```bash
docker-compose up -d --build
```

## 🗄️ Database Management

### Access PostgreSQL CLI
```bash
docker-compose exec postgres psql -U postgres -d mybarber_db
```

### Access MySQL CLI
```bash
docker-compose exec mysql mysql -u root -p mybarber_db
# Password: mysql123
```

### Backup Database

**PostgreSQL:**
```bash
docker-compose exec postgres pg_dump -U postgres mybarber_db > backup.sql
```

**MySQL:**
```bash
docker-compose exec mysql mysqldump -u root -pmysql123 mybarber_db > backup.sql
```

### Restore Database

**PostgreSQL:**
```bash
docker-compose exec -T postgres psql -U postgres mybarber_db < backup.sql
```

**MySQL:**
```bash
docker-compose exec -T mysql mysql -u root -pmysql123 mybarber_db < backup.sql
```

## 🔄 Update Application

### 1. Pull Latest Code
```bash
git pull origin main
```

### 2. Rebuild and Restart
```bash
docker-compose up -d --build
```

## 🐛 Troubleshooting

### Port Already in Use

**Error:** "port is already allocated"

**Solution:**
```bash
# Stop conflicting services
docker-compose down

# Or change ports in docker-compose.yml
ports:
  - "3001:3000"  # Change 3000 to 3001
```

### Database Connection Error

**Solution:**
```bash
# Check if database is running
docker-compose ps

# Restart database
docker-compose restart postgres
# or
docker-compose restart mysql

# Check logs
docker-compose logs postgres
docker-compose logs mysql
```

### Container Won't Start

**Solution:**
```bash
# Remove and recreate
docker-compose down
docker-compose up -d

# Check logs for errors
docker-compose logs api
```

### Reset Everything

```bash
# Stop and remove all containers, networks, and volumes
docker-compose down -v

# Remove images
docker-compose down --rmi all

# Start fresh
docker-compose up -d
```

## 📦 Production Deployment

### 1. Update Environment Variables

Edit `docker-compose.yml`:

```yaml
environment:
  NODE_ENV: production
  JWT_SECRET: your_super_secret_production_key
  DB_PASSWORD: strong_production_password
  CORS_ORIGIN: https://yourdomain.com
```

### 2. Use External Database

For production, use managed database services:

```yaml
environment:
  DB_HOST: your-db-host.amazonaws.com
  DB_PORT: 5432
  DB_NAME: mybarber_prod
  DB_USER: prod_user
  DB_PASSWORD: ${DB_PASSWORD}  # Use secrets
```

### 3. Enable HTTPS

Use reverse proxy (Nginx/Traefik) with SSL certificates.

### 4. Set Resource Limits

```yaml
services:
  api:
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

## 🔐 Security Best Practices

1. **Change Default Passwords**
   - Update all passwords in docker-compose.yml
   - Use environment variables for secrets

2. **Use Docker Secrets**
   ```yaml
   secrets:
     db_password:
       file: ./secrets/db_password.txt
   ```

3. **Limit Network Exposure**
   - Don't expose database ports in production
   - Use internal networks

4. **Regular Updates**
   ```bash
   docker-compose pull
   docker-compose up -d
   ```

5. **Monitor Logs**
   ```bash
   docker-compose logs -f --tail=100
   ```

## 📊 Monitoring

### Check Container Health
```bash
docker-compose ps
```

### View Resource Usage
```bash
docker stats
```

### Check Disk Usage
```bash
docker system df
```

### Clean Up Unused Resources
```bash
docker system prune -a
```

## 🎯 Common Workflows

### Development Workflow
```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f api

# Make code changes (auto-reload with nodemon)

# Restart if needed
docker-compose restart api

# Stop when done
docker-compose stop
```

### Testing Workflow
```bash
# Start services
docker-compose up -d

# Run tests
docker-compose exec api npm test

# Or run test script
docker-compose exec api node scripts/test-api.js

# Stop services
docker-compose down
```

### Database Migration Workflow
```bash
# Start database only
docker-compose up -d postgres

# Run migrations
docker-compose exec api npm run migrate

# Seed data
docker-compose exec api node scripts/seed-database.js

# Start API
docker-compose up -d api
```

## 📝 Docker Compose Profiles

### Available Profiles:

1. **Default** (no profile)
   - PostgreSQL + API

2. **mysql**
   - MySQL + API
   ```bash
   docker-compose --profile mysql up -d
   ```

3. **tools**
   - Adds pgAdmin or phpMyAdmin
   ```bash
   docker-compose --profile tools up -d
   ```

4. **Combined**
   ```bash
   docker-compose --profile mysql --profile tools up -d
   ```

## 🔗 Useful Links

- Docker Documentation: https://docs.docker.com
- Docker Compose: https://docs.docker.com/compose
- PostgreSQL Docker: https://hub.docker.com/_/postgres
- MySQL Docker: https://hub.docker.com/_/mysql
- Node.js Docker: https://hub.docker.com/_/node

---

**Docker Setup Complete! 🎉**

Your MyBarber Backend is now running in containers!
