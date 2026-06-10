# 🔐 MyBarber Backend - Auth API

## 📋 Overview

Backend API untuk MyBarber Indonesia dengan fitur authentication menggunakan JWT dan MySQL database.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Buka MySQL dan jalankan:
mysql -u root -p < database/setup-mysql.sql
```

### 3. Configure Environment
```bash
# File .env sudah dibuat dengan konfigurasi default:
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mybarber_db
DB_USER=root
DB_PASSWORD=
```

### 4. Start Server
```bash
npm start
```

Server akan berjalan di: `http://localhost:3000`

---

## 🧪 Testing

### Test dengan Script
```bash
node test-auth.js
```

### Test Manual dengan curl

**Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "081234567890",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Health Check:**
```bash
curl http://localhost:3000/health
```

---

## 📡 API Endpoints

### Authentication

#### POST /api/auth/register
Register user baru.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "081234567890",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "081234567890",
    "role": "customer",
    "is_active": true,
    "created_at": "2026-05-25T10:30:00.000Z",
    "updated_at": "2026-05-25T10:30:00.000Z"
  }
}
```

**Error (400):**
```json
{
  "success": false,
  "error": "Email already registered"
}
```

#### POST /api/auth/login
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

**Error (401):**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

#### POST /api/auth/refresh
Refresh JWT token.

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 🗄️ Database Schema

### users table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar TEXT,
  role ENUM('customer', 'admin') DEFAULT 'customer',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## 🔐 Security Features

- ✅ **Password Hashing**: bcrypt with 10 salt rounds
- ✅ **JWT Token**: Expires in 7 days
- ✅ **Input Validation**: express-validator
- ✅ **Rate Limiting**: Max 100 requests per 15 minutes
- ✅ **CORS Protection**: Configurable origins
- ✅ **SQL Injection Protection**: Sequelize ORM
- ✅ **XSS Protection**: Helmet middleware
- ✅ **Password Never Exposed**: toJSON() removes password field

---

## 🐛 Debug Logging

Backend console akan menampilkan:

```
📝 Register request received: { body: {...}, headers: {...} }
✅ Creating new user: { name: 'John Doe', email: 'john@example.com', ... }
🔒 Hashing password for new user
✅ User created successfully: 1

🔐 Login request received: { email: 'john@example.com', ... }
✅ Login successful: john@example.com

❌ User not found: wrong@example.com
❌ Invalid password for: john@example.com
```

---

## 📦 Dependencies

### Production:
- express - Web framework
- sequelize - ORM
- mysql2 - MySQL driver
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- express-validator - Input validation
- express-rate-limit - Rate limiting
- helmet - Security headers
- cors - CORS middleware
- morgan - HTTP logger
- compression - Response compression
- dotenv - Environment variables

### Development:
- nodemon - Auto-restart server

---

## 🔧 Configuration

### Environment Variables (.env)
```env
# Server
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mybarber_db
DB_USER=root
DB_PASSWORD=

# JWT
JWT_SECRET=mybarber_secret_key_change_in_production_2026
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:*,http://127.0.0.1:*

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

---

## 📝 Scripts

```bash
npm start          # Start server
npm run dev        # Start with nodemon (auto-restart)
npm run test       # Run test script
node test-auth.js  # Test auth endpoints
```

---

## ⚠️ Troubleshooting

### Error: "Unable to connect to database"
```bash
# 1. Pastikan MySQL running
# 2. Cek kredensial di .env
# 3. Cek database sudah dibuat:
mysql -u root -p
SHOW DATABASES;
USE mybarber_db;
SHOW TABLES;
```

### Error: "Port 3000 already in use"
```bash
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Atau ubah PORT di .env
PORT=3001
```

### Error: "Module not found"
```bash
npm install
```

---

## 📚 Documentation

- `SETUP_AUTH_FIX.md` - Setup guide lengkap
- `QUICK_FIX_GUIDE.md` - Quick start 5 menit
- `AUTH_FIX_SUMMARY.md` - Summary perubahan
- `README_AUTH.md` - Dokumentasi ini

---

## 🎯 Status

✅ **Production Ready**  
✅ **Tested**  
✅ **Documented**  
✅ **Secure**  

---

**Version**: 1.0.0  
**Last Updated**: 25 Mei 2026  
**Author**: MyBarber Indonesia Team
