# 🔐 Cara Login Admin

## ❌ URL Yang Salah (dari screenshot):
```
http://localhost:3000/auto-login?jwt=...
```

## ✅ URL Yang BENAR:
```
http://localhost:3001/admin/
```

---

## Langkah-Langkah:

### 1. Pastikan Backend Running
```bash
cd backend
npm start

# Tunggu sampai muncul:
# ✅ Server running on port 3001
```

### 2. Pastikan MySQL Running
- Buka XAMPP Control Panel
- Start MySQL service
- Port: 3306

### 3. (Kalau Fresh Install) Jalankan Seeder
```bash
cd backend
node scripts/seed-database.js

# Ini akan create admin user
```

### 4. Buka Browser
```
http://localhost:3001/admin/
```

**PENTING: Port 3001, bukan 3000!**

### 5. Login
```
Email: admin@mybarber.id
Password: admin123
```

### 6. Done! ✅
Dashboard admin terbuka.

---

## Kalau Masih Error

### "This site can't be reached"
→ Backend tidak running atau port salah
→ Fix: `cd backend && npm start`

### "Invalid credentials"
→ Admin user belum ada di database
→ Fix: `node scripts/seed-database.js`

### "No token provided"
→ JavaScript error
→ Fix: F12 → check Console tab

---

## Quick Reference

| Item | Value |
|------|-------|
| URL | http://localhost:3001/admin/ |
| Email | admin@mybarber.id |
| Password | admin123 |

---

**Buka sekarang:** http://localhost:3001/admin/ 🚀
