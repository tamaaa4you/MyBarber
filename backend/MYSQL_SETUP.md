# 🐬 MySQL Setup Guide - MyBarber Backend

Panduan lengkap untuk setup backend MyBarber dengan MySQL database.

## 📋 Prerequisites

### 1. Install Node.js

Download dan install Node.js dari [nodejs.org](https://nodejs.org/)

Verifikasi instalasi:
```bash
node --version
npm --version
```

### 2. Install MySQL

#### Windows:
1. Download MySQL dari [mysql.com](https://dev.mysql.com/downloads/installer/)
2. Pilih "MySQL Installer for Windows"
3. Jalankan installer
4. Pilih "Developer Default" atau "Server only"
5. Set password untuk user `root`
6. Port default: 3306

#### Verifikasi instalasi:
```bash
mysql --version
```

---

## 🛠️ Step-by-Step Setup

### Step 1: Install Dependencies (MySQL Version)

```bash
cd backend
npm install mysql2 sequelize express dotenv cors bcryptjs jsonwebtoken express-validator helmet morgan compression
npm install --save-dev nodemon
```

**Atau gunakan package.json yang sudah disediakan:**

```bash
# Backup package.json original
copy package.json package-postgres.json

# Gunakan MySQL version
copy package-mysql.json package.json

# Install
npm install
```

### Step 2: Setup MySQL Database

#### A. Login ke MySQL

```bash
mysql -u root -p
```

Masukkan password root MySQL Anda.

#### B. Buat Database

```sql
CREATE DATABASE mybarber_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Verifikasi database sudah dibuat
SHOW DATABASES;

-- Gunakan database
USE mybarber_db;
```

#### C. Jalankan Schema

**Cara 1: Dari MySQL command line**

```sql
SOURCE d:/Flutter/backend/database/schema-mysql.sql;

-- Atau jika di Linux/Mac
SOURCE /path/to/backend/database/schema-mysql.sql;
```

**Cara 2: Dari terminal/command prompt**

```bash
mysql -u root -p mybarber_db < database/schema-mysql.sql
```

**Verifikasi tables:**

```sql
USE mybarber_db;
SHOW TABLES;
DESCRIBE users;
```

#### D. Jalankan Seed Data (Optional)

```bash
mysql -u root -p mybarber_db < database/seed-mysql.sql
```

**Verifikasi data:**

```sql
USE mybarber_db;
SELECT * FROM barbers;
SELECT * FROM services;
SELECT * FROM products;
```

### Step 3: Configure Environment

```bash
# Copy MySQL template
copy .env-mysql.example .env
```

Edit file `.env`:

```env
# Server
PORT=3000
NODE_ENV=development

# MySQL Database - SESUAIKAN DENGAN KONFIGURASI ANDA
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mybarber_db
DB_USER=root
DB_PASSWORD=your_mysql_root_password_here

# JWT - GANTI DENGAN SECRET KEY YANG KUAT
JWT_SECRET=mybarber_super_secret_key_2026_change_this
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:8080,http://localhost:3000
```

### Step 4: Update Database Config

**Cara 1: Ganti file database.js**

```bash
# Backup original
copy config\database.js config\database-postgres.js

# Gunakan MySQL version
copy config\database-mysql.js config\database.js
```

**Cara 2: Edit config/database.js secara manual**

Ganti `dialect: 'postgres'` menjadi `dialect: 'mysql'` dan sesuaikan konfigurasi.

### Step 5: Generate Password Hash

Untuk seed users, generate password hash:

```bash
node
```

```javascript
const bcrypt = require('bcryptjs');

// Hash untuk admin (password: admin123)
bcrypt.hash('admin123', 10).then(hash => {
  console.log('Admin hash:', hash);
});

// Hash untuk customer (password: customer123)
bcrypt.hash('customer123', 10).then(hash => {
  console.log('Customer hash:', hash);
});

// Ctrl+C untuk keluar
```

Update hash di `database/seed-mysql.sql` atau buat user baru via API.

### Step 6: Run Server

```bash
# Development mode
npm run dev

# Production mode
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

### Step 7: Test API

#### Test Health Check

```bash
curl http://localhost:3000/health
```

#### Test Register

```bash
curl -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"phone\":\"+6281234567890\",\"password\":\"test123\"}"
```

#### Test Get Barbers

```bash
curl http://localhost:3000/api/barbers
```

---

## 🔧 Troubleshooting

### Error: "Access denied for user"

**Solusi:**
- Pastikan password di `.env` sesuai dengan password MySQL root
- Coba reset password MySQL:
  ```sql
  ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
  FLUSH PRIVILEGES;
  ```

### Error: "Unknown database"

**Solusi:**
```bash
mysql -u root -p
CREATE DATABASE mybarber_db;
exit
```

### Error: "Client does not support authentication protocol"

**Solusi (MySQL 8.0+):**
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

### Error: "ER_NOT_SUPPORTED_AUTH_MODE"

**Solusi:**
Tambahkan di `config/database.js`:
```javascript
dialectOptions: {
  authPlugins: {
    mysql_native_password: () => require('mysql2/lib/auth_plugins/mysql_native_password')
  }
}
```

### Error: "port 3306 already in use"

**Solusi:**
- Cek apakah MySQL service berjalan
- Windows: Services → MySQL → Start
- Atau ganti port di MySQL config

---

## 📊 Verify Database

### Check Tables

```bash
mysql -u root -p mybarber_db
```

```sql
-- List all tables
SHOW TABLES;

-- Check structure
DESCRIBE users;
DESCRIBE barbers;
DESCRIBE bookings;

-- Check data
SELECT * FROM barbers;
SELECT * FROM services;
SELECT * FROM products;

-- Check relationships
SHOW CREATE TABLE bookings;

-- Exit
exit;
```

---

## 🔄 PostgreSQL vs MySQL Differences

### 1. **Data Types**

| PostgreSQL | MySQL |
|------------|-------|
| UUID (native) | CHAR(36) |
| JSONB | JSON |
| SERIAL | AUTO_INCREMENT |
| BOOLEAN | BOOLEAN/TINYINT(1) |

### 2. **UUID Generation**

**PostgreSQL:**
```sql
id UUID PRIMARY KEY DEFAULT uuid_generate_v4()
```

**MySQL:**
```sql
id CHAR(36) PRIMARY KEY DEFAULT (UUID())
```

### 3. **JSON Fields**

**PostgreSQL:**
```sql
working_hours JSONB DEFAULT '{"start":"09:00"}'
```

**MySQL:**
```sql
working_hours JSON DEFAULT NULL
-- Insert: '{"start":"09:00"}'
```

### 4. **ENUM Types**

**PostgreSQL:**
```sql
role VARCHAR(20) DEFAULT 'customer' CHECK (role IN ('customer', 'admin'))
```

**MySQL:**
```sql
role ENUM('customer', 'admin') DEFAULT 'customer'
```

### 5. **Auto Timestamps**

**PostgreSQL:**
```sql
-- Requires trigger function
CREATE TRIGGER update_users_updated_at...
```

**MySQL:**
```sql
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

### 6. **Case Sensitivity**

**PostgreSQL:**
- Case-sensitive by default
- Use `ILIKE` for case-insensitive search

**MySQL:**
- Case-insensitive by default (depends on collation)
- Use `LIKE` for search

---

## 📦 Dependencies Comparison

### PostgreSQL Version:
```json
{
  "pg": "^8.11.3",
  "pg-hstore": "^2.3.4"
}
```

### MySQL Version:
```json
{
  "mysql2": "^3.6.5"
}
```

---

## 🎯 Quick Commands (MySQL)

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Create database
mysql -u root -p -e "CREATE DATABASE mybarber_db;"

# Run schema
mysql -u root -p mybarber_db < database/schema-mysql.sql

# Run seeds
mysql -u root -p mybarber_db < database/seed-mysql.sql

# Check database
mysql -u root -p mybarber_db -e "SHOW TABLES;"

# Backup database
mysqldump -u root -p mybarber_db > backup.sql

# Restore database
mysql -u root -p mybarber_db < backup.sql
```

---

## 🔐 MySQL Security Best Practices

1. **Create dedicated user** (jangan gunakan root untuk app):
```sql
CREATE USER 'mybarber_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON mybarber_db.* TO 'mybarber_user'@'localhost';
FLUSH PRIVILEGES;
```

2. **Update .env**:
```env
DB_USER=mybarber_user
DB_PASSWORD=strong_password
```

3. **Disable remote root access**:
```sql
DELETE FROM mysql.user WHERE User='root' AND Host NOT IN ('localhost', '127.0.0.1', '::1');
FLUSH PRIVILEGES;
```

---

## 📱 Flutter Integration

Tidak ada perubahan di Flutter app! API endpoints tetap sama.

Yang berbeda hanya:
- Backend database (PostgreSQL → MySQL)
- Database connection config
- SQL schema syntax

Flutter app tetap menggunakan HTTP requests yang sama.

---

## 🚀 Production Deployment

### MySQL Cloud Options:

1. **AWS RDS MySQL**
   - Managed MySQL service
   - Auto backups
   - High availability

2. **Google Cloud SQL**
   - Fully managed MySQL
   - Automatic replication

3. **Azure Database for MySQL**
   - Enterprise-grade MySQL
   - Built-in security

4. **DigitalOcean Managed MySQL**
   - Simple setup
   - Affordable pricing

### Connection String Format:
```
mysql://username:password@host:port/database
```

---

## 📞 Need Help?

**MySQL Specific Issues:**
- Check MySQL error log: `C:\ProgramData\MySQL\MySQL Server 8.0\Data\*.err`
- Verify MySQL service: `services.msc` → MySQL80
- Test connection: `mysql -u root -p`

**General Issues:**
- Lihat `SETUP_GUIDE.md` untuk troubleshooting umum
- Lihat `README.md` untuk API documentation

---

## ✅ Checklist

- [ ] MySQL installed dan running
- [ ] Database `mybarber_db` created
- [ ] Schema executed (7 tables created)
- [ ] Seed data loaded (optional)
- [ ] `.env` configured dengan MySQL credentials
- [ ] `config/database.js` menggunakan MySQL dialect
- [ ] Dependencies installed (`mysql2`)
- [ ] Server running successfully
- [ ] API endpoints tested

---

**MySQL Setup Complete! 🎉**

Backend API dengan MySQL siap digunakan di `http://localhost:3000/api`
