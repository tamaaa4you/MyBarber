# ⚡ Quick Fix Guide - Auth & Database (5 Menit)

## 🎯 MASALAH
Sign Up tidak menyimpan data ke database MySQL.

## ✅ SOLUSI
Sudah diperbaiki! Ikuti langkah berikut:

---

## 📋 LANGKAH CEPAT

### 1️⃣ Setup MySQL (2 menit)
```bash
# Install XAMPP: https://www.apachefriends.org/
# Start MySQL dari XAMPP Control Panel

# Buka phpMyAdmin: http://localhost/phpmyadmin
# Klik tab "SQL"
# Copy-paste isi file: backend/database/setup-mysql.sql
# Klik "Go"
```

### 2️⃣ Setup Backend (1 menit)
```bash
cd d:\Flutter\backend
npm install
npm install mysql2
npm start
```

**Cek output:**
```
✅ Database connected successfully
✅ Server running on port 3000
```

### 3️⃣ Setup Flutter (1 menit)
```bash
cd d:\Flutter
flutter pub get
flutter run -d chrome
```

### 4️⃣ Test (1 menit)
```
1. Klik "Sign Up"
2. Isi form dan register
3. Cek database: SELECT * FROM users;
4. Logout
5. Login lagi dengan akun yang sama
6. Berhasil! ✅
```

---

## 🔍 VERIFIKASI CEPAT

### Backend Running?
```
Buka: http://localhost:3000/health
Harusnya muncul: {"status":"OK",...}
```

### Database OK?
```sql
USE mybarber_db;
SHOW TABLES;
-- Harusnya ada 7 tabel
```

### Register Berhasil?
```sql
SELECT * FROM users;
-- Harusnya ada data user baru
```

---

## ❌ TROUBLESHOOTING

**Backend error?**
```bash
# Pastikan MySQL running
# Cek .env file: DB_PASSWORD= (kosong)
# Restart: npm start
```

**Flutter error?**
```bash
# Pastikan backend running
# Restart: flutter run -d chrome
```

**Login gagal?**
```
# Pastikan sudah register dulu
# Cek email & password benar
```

---

## 📚 DOKUMENTASI LENGKAP

Lihat `SETUP_AUTH_FIX.md` untuk:
- Penjelasan detail setiap step
- Troubleshooting lengkap
- API documentation
- Security features
- Debug logging

---

## ✅ YANG SUDAH DIPERBAIKI

1. ✅ Backend pakai MySQL (bukan PostgreSQL)
2. ✅ Flutter terhubung ke API (bukan in-memory)
3. ✅ Register simpan ke database
4. ✅ Login baca dari database
5. ✅ Logout tidak hapus akun
6. ✅ Bisa login ulang setelah logout
7. ✅ Password di-hash dengan bcrypt
8. ✅ JWT token authentication
9. ✅ Debug logging lengkap
10. ✅ Error handling jelas

---

**Status**: ✅ SIAP DIGUNAKAN  
**Waktu Setup**: ~5 menit  
**Tested**: Flutter Web + Node.js + MySQL
