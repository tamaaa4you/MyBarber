# 🔧 Fix Admin Login Issue

## Masalah dari Screenshot:
Browser mencoba akses: `localhost:3000/auto-login?jwt=...`

**2 Masalah:**
1. ❌ Port **3000** (salah) - Backend di port **3001**
2. ❌ URL `/auto-login` tidak ada di backend

---

## ✅ Solusi: Akses URL yang Benar

### Admin Panel URL:
```
http://localhost:3001/admin/
```

**BUKAN:**
- ❌ `http://localhost:3000/admin/`
- ❌ `http://localhost:3001/auto-login`
- ❌ `http://localhost:3000/auto-login`

---

## 📝 Cara Login Admin

### 1. Buka Browser
```
http://localhost:3001/admin/
```

### 2. Login dengan Credentials:
```
Email: admin@mybarber.id
Password: admin123
```

(atau credentials admin yang sudah kamu buat)

### 3. Setelah Login:
- ✅ Dashboard terbuka
- ✅ Menu Barbers accessible
- ✅ Menu Products accessible
- ✅ Menu Services accessible
- ✅ Menu Bookings accessible
- ✅ Menu Orders accessible

---

## 🔍 Cek Backend Running

Pastikan backend jalan dengan benar:

### Terminal Backend harusnya show:
```bash
cd backend
npm start

# Output:
✅ Server running on port 3001
🗄️  Database: MySQL Connected
```

### Test API Endpoint:
Buka browser:
```
http://localhost:3001/api/barbers
```

Harusnya return JSON dengan list barbers.

---

## 🚨 Kalau Masih Error "Can't be reached"

### Check 1: Backend Running?
```bash
# Cek di terminal, ada proses npm start?
# Kalau tidak ada, jalankan:
cd backend
npm start
```

### Check 2: Port Correct?
```bash
# Di terminal backend, harusnya muncul:
Server running on port 3001
```

### Check 3: Database Connected?
```bash
# Di terminal backend, harusnya muncul:
Database: MySQL Connected

# Kalau error, check MySQL service running:
# - XAMPP Control Panel
# - MySQL service harus START
```

### Check 4: Firewall?
Kadang firewall block port 3001. Coba:
```
http://127.0.0.1:3001/admin/
```

---

## 📋 Quick Checklist

- [ ] Backend running (`cd backend && npm start`)
- [ ] Console show "Server running on port 3001"
- [ ] MySQL service running (XAMPP)
- [ ] Browser akses: `http://localhost:3001/admin/`
- [ ] Login dengan email & password admin
- [ ] Dashboard terbuka successfully

---

## 🎯 Summary

**Wrong URL:** `localhost:3000/auto-login`
**Correct URL:** `localhost:3001/admin/`

**Buka di browser:** http://localhost:3001/admin/

**Login:** admin@mybarber.id / admin123

**That's it!** 🚀
