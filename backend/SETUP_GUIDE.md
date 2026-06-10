# 🚀 Setup Guide - MyBarber Backend

Panduan lengkap untuk setup backend MyBarber Indonesia dari awal.

## 📋 Prerequisites

### 1. Install Node.js

Download dan install Node.js dari [nodejs.org](https://nodejs.org/)

Verifikasi instalasi:
```bash
node --version
npm --version
```

### 2. Install PostgreSQL

#### Windows:
1. Download PostgreSQL dari [postgresql.org](https://www.postgresql.org/download/windows/)
2. Jalankan installer
3. Set password untuk user `postgres`
4. Port default: 5432

#### Verifikasi instalasi:
```bash
psql --version
```

---

## 🛠️ Step-by-Step Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

**Dependencies yang akan terinstall:**
- express - Web framework
- pg & sequelize - PostgreSQL ORM
- jsonwebtoken - JWT authentication
- bcryptjs - Password hashing
- cors - CORS middleware
- helmet - Security headers
- morgan - HTTP logger
- dotenv - Environment variables
- express-validator - Input validation

### Step 2: Setup Database

#### A. Buat Database

**Cara 1: Menggunakan psql command line**

```bash
# Login ke PostgreSQL
psql -U postgres

# Masukkan password postgres Anda
# Kemudian jalankan:
CREATE DATABASE mybarber_db;

# Verifikasi database sudah dibuat
\l

# Keluar
\q
```

**Cara 2: Menggunakan pgAdmin**

1. Buka pgAdmin
2. Connect ke PostgreSQL server
3. Klik kanan pada "Databases" → Create → Database
4. Nama: `mybarber_db`
5. Klik Save

#### B. Jalankan Schema

```bash
# Dari folder backend
psql -U postgres -d mybarber_db -f database/schema.sql
```

Masukkan password postgres Anda.

**Schema akan membuat:**
- 7 tables (users, barbers, services, bookings, products, orders, order_items)
- Indexes untuk performa
- Triggers untuk auto-update timestamps
- Constraints dan validations

#### C. Jalankan Seed Data (Optional)

```bash
psql -U postgres -d mybarber_db -f database/seed.sql
```

**Seed data akan menambahkan:**
- 4 barbers
- 8 services
- 8 products
- 2 sample users (admin & customer)

### Step 3: Configure Environment

```bash
# Copy template
copy .env.example .env
```

Edit file `.env`:

```env
# Server
PORT=3000
NODE_ENV=development

# Database - SESUAIKAN DENGAN KONFIGURASI ANDA
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mybarber_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password_here

# JWT - GANTI DENGAN SECRET KEY YANG KUAT
JWT_SECRET=mybarber_super_secret_key_2026_change_this
JWT_EXPIRES_IN=7d

# CORS - Tambahkan origin Flutter app Anda
CORS_ORIGIN=http://localhost:8080,http://localhost:3000
```

**⚠️ PENTING:**
- Ganti `DB_PASSWORD` dengan password postgres Anda
- Ganti `JWT_SECRET` dengan string random yang kuat
- Untuk production, gunakan secret key yang lebih kompleks

### Step 4: Generate Password Hash untuk Seed Users

Seed data memiliki placeholder password. Untuk membuat hash yang benar:

**Cara 1: Menggunakan Node.js REPL**

```bash
node
```

```javascript
const bcrypt = require('bcryptjs');

// Hash untuk admin (password: admin123)
bcrypt.hash('admin123', 10).then(hash => console.log('Admin hash:', hash));

// Hash untuk customer (password: customer123)
bcrypt.hash('customer123', 10).then(hash => console.log('Customer hash:', hash));

// Ctrl+C untuk keluar
```

**Cara 2: Update manual di database**

Setelah server berjalan, gunakan endpoint register untuk membuat user baru.

### Step 5: Run Server

#### Development Mode (dengan auto-reload)

```bash
npm run dev
```

#### Production Mode

```bash
npm start
```

**Output yang diharapkan:**
```
✅ Database connected successfully
✅ Database synchronized
🚀 Server running on port 3000
📍 Environment: development
🔗 API: http://localhost:3000/api
```

### Step 6: Test API

#### Test Health Check

```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2026-05-22T10:00:00.000Z",
  "environment": "development"
}
```

#### Test Register

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"phone\":\"+6281234567890\",\"password\":\"test123\"}"
```

#### Test Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"test123\"}"
```

Simpan token yang didapat untuk request selanjutnya.

#### Test Get Barbers

```bash
curl http://localhost:3000/api/barbers
```

---

## 🔧 Troubleshooting

### Error: "password authentication failed"

**Solusi:**
- Pastikan password di `.env` sesuai dengan password postgres Anda
- Coba reset password postgres:
  ```bash
  psql -U postgres
  ALTER USER postgres PASSWORD 'new_password';
  ```

### Error: "database does not exist"

**Solusi:**
```bash
psql -U postgres
CREATE DATABASE mybarber_db;
\q
```

### Error: "port 3000 already in use"

**Solusi:**
- Ganti PORT di `.env` menjadi port lain (misal 3001)
- Atau stop aplikasi yang menggunakan port 3000

### Error: "Cannot find module"

**Solusi:**
```bash
rm -rf node_modules
npm install
```

### Database connection timeout

**Solusi:**
- Pastikan PostgreSQL service berjalan
- Windows: Services → PostgreSQL → Start
- Cek port PostgreSQL: default 5432

---

## 📊 Verify Database

### Check Tables

```bash
psql -U postgres -d mybarber_db
```

```sql
-- List all tables
\dt

-- Check barbers
SELECT * FROM barbers;

-- Check services
SELECT * FROM services;

-- Check products
SELECT * FROM products;

-- Exit
\q
```

---

## 🔐 Security Checklist

- [x] Password hashing dengan bcrypt
- [x] JWT authentication
- [x] Input validation
- [x] SQL injection protection (Sequelize)
- [x] CORS configuration
- [x] Helmet security headers
- [ ] Rate limiting (TODO)
- [ ] HTTPS/SSL (Production)

---

## 📱 Next Steps

Setelah backend berjalan:

1. **Test semua endpoints** menggunakan Postman atau curl
2. **Integrate dengan Flutter app** - lihat `FLUTTER_INTEGRATION.md`
3. **Setup monitoring** untuk production
4. **Configure backup** untuk database
5. **Deploy** ke server production

---

## 🎯 Quick Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run production server
npm start

# Create database
psql -U postgres -c "CREATE DATABASE mybarber_db;"

# Run schema
psql -U postgres -d mybarber_db -f database/schema.sql

# Run seeds
psql -U postgres -d mybarber_db -f database/seed.sql

# Check database
psql -U postgres -d mybarber_db -c "\dt"
```

---

## 📞 Need Help?

Jika mengalami masalah:

1. Cek log error di terminal
2. Verifikasi semua prerequisites terinstall
3. Pastikan PostgreSQL service berjalan
4. Cek konfigurasi `.env`
5. Restart server setelah perubahan

---

**Setup Complete! 🎉**

Backend API siap digunakan di `http://localhost:3000/api`
