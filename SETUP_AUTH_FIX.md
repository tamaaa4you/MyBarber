# 🔧 Fix Auth & Database Connection - MyBarber

## ✅ MASALAH YANG DIPERBAIKI

1. ✅ Backend sekarang menggunakan **MySQL** (bukan PostgreSQL)
2. ✅ Flutter sekarang terhubung ke **Backend API** (bukan in-memory storage)
3. ✅ Register menyimpan data ke **database MySQL**
4. ✅ Login membaca data dari **database MySQL**
5. ✅ Logout **tidak menghapus** akun dari database
6. ✅ User bisa **login ulang** setelah logout
7. ✅ Password di-hash dengan **bcrypt**
8. ✅ JWT token untuk authentication
9. ✅ Debug logging lengkap
10. ✅ Error handling yang jelas

---

## 🚀 CARA SETUP (STEP-BY-STEP)

### STEP 1: Install MySQL (Jika Belum Ada)

**Opsi A: Install XAMPP (Recommended untuk Windows)**
```
1. Download XAMPP: https://www.apachefriends.org/
2. Install XAMPP
3. Buka XAMPP Control Panel
4. Start Apache dan MySQL
```

**Opsi B: Install MySQL Standalone**
```
1. Download MySQL: https://dev.mysql.com/downloads/installer/
2. Install dengan default settings
3. Password root: kosongkan (atau buat password)
```

---

### STEP 2: Buat Database

**Cara 1: Menggunakan phpMyAdmin (XAMPP)**
```
1. Buka browser: http://localhost/phpmyadmin
2. Klik tab "SQL"
3. Copy-paste isi file: backend/database/setup-mysql.sql
4. Klik "Go"
5. Database "mybarber_db" dan semua tabel akan dibuat
```

**Cara 2: Menggunakan MySQL Command Line**
```bash
# Masuk ke MySQL
mysql -u root -p
# (Tekan Enter jika password kosong)

# Jalankan script
source d:/Flutter/backend/database/setup-mysql.sql

# Atau copy-paste manual:
CREATE DATABASE IF NOT EXISTS mybarber_db;
USE mybarber_db;
# ... (copy semua query dari setup-mysql.sql)
```

**Cara 3: Menggunakan MySQL Workbench**
```
1. Buka MySQL Workbench
2. Connect ke localhost
3. File → Open SQL Script → Pilih setup-mysql.sql
4. Execute (⚡ icon)
```

---

### STEP 3: Verifikasi Database

```sql
-- Cek database sudah dibuat
SHOW DATABASES;

-- Gunakan database
USE mybarber_db;

-- Cek tabel sudah dibuat
SHOW TABLES;

-- Harusnya muncul 7 tabel:
-- users, barbers, services, products, bookings, orders, order_items
```

---

### STEP 4: Setup Backend

```bash
# 1. Masuk ke folder backend
cd d:\Flutter\backend

# 2. Install dependencies (jika belum)
npm install

# 3. Install MySQL driver
npm install mysql2

# 4. File .env sudah dibuat otomatis dengan konfigurasi:
# DB_HOST=localhost
# DB_PORT=3306
# DB_NAME=mybarber_db
# DB_USER=root
# DB_PASSWORD=
# DB_DIALECT=mysql

# 5. Jalankan backend server
npm start
```

**Output yang diharapkan:**
```
==================================================
✅ Database connected successfully
✅ Database synchronized
✅ Server running on port 3000
==================================================
📡 API: http://localhost:3000/api
🏥 Health: http://localhost:3000/health
==================================================
```

---

### STEP 5: Test Backend API

**Test 1: Health Check**
```
Buka browser: http://localhost:3000/health

Response:
{
  "status": "OK",
  "timestamp": "2026-05-25T...",
  "environment": "development",
  "uptime": 123.456
}
```

**Test 2: Register User (Postman/Browser Console)**
```javascript
// Buka browser console (F12) di http://localhost:3000
fetch('http://localhost:3000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    phone: '081234567890',
    password: 'password123'
  })
})
.then(r => r.json())
.then(console.log)

// Response:
// {
//   "success": true,
//   "message": "User registered successfully",
//   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
//   "user": { "id": 1, "name": "Test User", "email": "test@example.com", ... }
// }
```

**Test 3: Cek Database**
```sql
USE mybarber_db;
SELECT * FROM users;

-- Harusnya muncul user yang baru didaftarkan
-- Password sudah di-hash dengan bcrypt
```

---

### STEP 6: Setup Flutter

```bash
# 1. Install dependencies
flutter pub get

# 2. File sudah dibuat:
# - lib/services/api_service.dart
# - lib/services/auth_api_service.dart
# - register_screen.dart sudah diupdate
# - login_screen.dart sudah diupdate
# - profile_screen.dart sudah diupdate

# 3. Run Flutter Web
flutter run -d chrome
```

---

### STEP 7: Test Flutter App

**Test Register:**
```
1. Buka app di browser
2. Klik "Sign Up"
3. Isi form:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 081234567890
   - Password: password123
   - Confirm Password: password123
4. Centang "I agree to terms"
5. Klik "SIGN UP"
6. Cek console browser (F12) untuk debug log
7. Cek database: SELECT * FROM users;
```

**Test Login:**
```
1. Logout dari app
2. Klik "Sign In"
3. Isi form:
   - Email: john@example.com
   - Password: password123
4. Klik "SIGN IN"
5. Harusnya berhasil login dan masuk ke home
```

**Test Logout:**
```
1. Klik Profile
2. Scroll ke bawah
3. Klik "Logout"
4. Konfirmasi logout
5. Harusnya kembali ke login screen
6. Cek database: SELECT * FROM users;
   (User masih ada di database)
```

**Test Login Ulang:**
```
1. Login lagi dengan email & password yang sama
2. Harusnya berhasil login
3. Data user masih ada
```

---

## 🔍 TROUBLESHOOTING

### ❌ Backend Error: "Unable to connect to database"

**Solusi:**
```bash
# 1. Pastikan MySQL running
# Cek di XAMPP Control Panel atau Task Manager

# 2. Cek kredensial di .env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mybarber_db
DB_USER=root
DB_PASSWORD=

# 3. Test koneksi MySQL
mysql -u root -p
# Jika berhasil connect, MySQL OK

# 4. Pastikan database sudah dibuat
SHOW DATABASES;
# Harusnya ada "mybarber_db"
```

---

### ❌ Flutter Error: "Network error: Connection refused"

**Solusi:**
```dart
// 1. Pastikan backend running di localhost:3000

// 2. Untuk Flutter Web, gunakan:
static const String baseUrl = 'http://localhost:3000/api';

// 3. Cek CORS di backend (.env):
CORS_ORIGIN=http://localhost:*,http://127.0.0.1:*

// 4. Restart backend setelah ubah .env
npm start
```

---

### ❌ Register Error: "Email already registered"

**Solusi:**
```sql
-- User sudah terdaftar, gunakan email lain atau hapus user:
USE mybarber_db;
DELETE FROM users WHERE email = 'test@example.com';

-- Atau login dengan email yang sudah ada
```

---

### ❌ Login Error: "Invalid credentials"

**Solusi:**
```
1. Pastikan email dan password benar
2. Cek apakah user sudah register
3. Cek console backend untuk error log
4. Cek console Flutter untuk request/response
```

---

### ❌ Password tidak cocok saat login

**Solusi:**
```
Password di-hash dengan bcrypt, jadi:
1. Pastikan password yang diinput sama dengan saat register
2. Jangan edit password langsung di database
3. Jika lupa password, register ulang dengan email baru
```

---

## 📊 STRUKTUR DATABASE

### Tabel: users
```sql
id              INT (Primary Key, Auto Increment)
name            VARCHAR(100)
email           VARCHAR(100) UNIQUE
phone           VARCHAR(20)
password        VARCHAR(255) -- Hashed dengan bcrypt
avatar          TEXT
role            ENUM('customer', 'admin')
is_active       BOOLEAN
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

---

## 🔐 SECURITY FEATURES

✅ **Password Hashing**: bcrypt dengan salt rounds 10
✅ **JWT Token**: Expires in 7 days
✅ **Input Validation**: express-validator
✅ **Rate Limiting**: Max 100 requests per 15 minutes
✅ **CORS Protection**: Only allow specified origins
✅ **SQL Injection Protection**: Sequelize ORM
✅ **XSS Protection**: Helmet middleware

---

## 📡 API ENDPOINTS

### Authentication
```
POST   /api/auth/register    - Register user baru
POST   /api/auth/login       - Login user
POST   /api/auth/refresh     - Refresh JWT token
```

### Request Body - Register
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "081234567890",
  "password": "password123"
}
```

### Response - Register Success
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
    "created_at": "2026-05-25T...",
    "updated_at": "2026-05-25T..."
  }
}
```

### Request Body - Login
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Response - Login Success
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    ...
  }
}
```

---

## 🧪 DEBUG LOGGING

### Backend Console
```
📝 Register request received: { body: {...}, headers: {...} }
✅ Creating new user: { name: 'John Doe', email: 'john@example.com', ... }
🔒 Hashing password for new user
✅ User created successfully: 1
✅ User registered successfully

🔐 Login request received: { email: 'john@example.com', ... }
✅ Login successful: john@example.com

❌ User not found: wrong@example.com
❌ Invalid password for: john@example.com
```

### Flutter Console
```
📡 POST Request: http://localhost:3000/api/auth/register
📡 Request Body: {"name":"John Doe","email":"john@example.com",...}
📡 Response Status: 201
📡 Response Body: {"success":true,"message":"User registered successfully",...}
✅ Request successful
🔑 Token saved: eyJhbGciOiJIUzI1NiIsInR5...

📡 POST Request: http://localhost:3000/api/auth/login
📡 Request Body: {"email":"john@example.com","password":"password123"}
📡 Response Status: 200
✅ Request successful
🔑 Token saved: eyJhbGciOiJIUzI1NiIsInR5...

👋 Logging out user
🔑 Token cleared
```

---

## ✅ CHECKLIST VERIFIKASI

- [ ] MySQL installed dan running
- [ ] Database "mybarber_db" sudah dibuat
- [ ] Tabel users sudah dibuat
- [ ] Backend dependencies installed (npm install)
- [ ] Backend .env file sudah dikonfigurasi
- [ ] Backend server running (npm start)
- [ ] Backend health check OK (http://localhost:3000/health)
- [ ] Flutter dependencies installed (flutter pub get)
- [ ] Flutter app running (flutter run -d chrome)
- [ ] Register berhasil (data masuk ke database)
- [ ] Login berhasil (bisa login dengan akun yang didaftarkan)
- [ ] Logout berhasil (token cleared, tapi akun tetap di database)
- [ ] Login ulang berhasil (bisa login lagi setelah logout)

---

## 📝 FILE YANG DIUBAH/DIBUAT

### Backend:
- ✅ `backend/config/database.js` - Changed to MySQL
- ✅ `backend/models/User.js` - Updated for MySQL (INT id, not UUID)
- ✅ `backend/controllers/auth.controller.js` - Added debug logging
- ✅ `backend/.env` - Created with MySQL config
- ✅ `backend/database/setup-mysql.sql` - Created MySQL schema

### Flutter:
- ✅ `lib/services/api_service.dart` - Created API service
- ✅ `lib/services/auth_api_service.dart` - Created auth API service
- ✅ `lib/screens/register_screen.dart` - Updated to use API
- ✅ `lib/screens/login_screen.dart` - Updated to use API
- ✅ `lib/screens/profile_screen.dart` - Updated logout to use API
- ✅ `pubspec.yaml` - Added http package

### Documentation:
- ✅ `SETUP_AUTH_FIX.md` - This file

---

## 🎯 HASIL AKHIR

✅ **Register**: Data tersimpan ke MySQL database
✅ **Login**: Membaca data dari MySQL database
✅ **Logout**: Token dihapus, tapi akun tetap di database
✅ **Login Ulang**: Bisa login lagi dengan akun yang sama
✅ **Password**: Di-hash dengan bcrypt (aman)
✅ **Token**: JWT token untuk authentication
✅ **Debug**: Console log lengkap untuk debugging
✅ **Error Handling**: Error message yang jelas

---

## 📞 SUPPORT

Jika masih ada error:
1. Cek console backend untuk error log
2. Cek console Flutter (F12) untuk request/response
3. Cek database: `SELECT * FROM users;`
4. Pastikan backend running di port 3000
5. Pastikan MySQL running
6. Restart backend dan Flutter app

---

**Dibuat**: 25 Mei 2026  
**Status**: ✅ READY TO USE  
**Tested**: Flutter Web + Node.js + MySQL  
**Security**: bcrypt + JWT + Rate Limiting
