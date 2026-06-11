# ⚠️ Backend Belum Jalan!

## Error Yang Kamu Dapat:
```
ECONNREFUSED 127.0.0.1:3001
```

**Artinya:** Backend server tidak running di port 3001.

---

## ✅ Cara Fix (2 Langkah):

### 1. START BACKEND DULU

Buka terminal baru dan jalankan:

```bash
cd backend
npm start
```

**Tunggu sampai muncul:**
```
✅ Server running on port 3001
✅ Database connected successfully
```

**JANGAN CLOSE terminal ini!** Backend harus tetap running.

---

### 2. GENERATE AUTO-LOGIN URL

**Setelah backend running**, buka terminal BARU lagi:

```bash
cd backend
node scripts/generate-auto-login-url.js
```

**Harusnya muncul:**
```
✅ Login successful!
🔗 AUTO-LOGIN URL:
http://localhost:3001/admin/?jwt=...
```

Copy URL tersebut → Paste di browser → Done! ✅

---

## 🔧 Kalau Ada Error Lain:

### "Cannot find module"
```bash
cd backend
npm install
```

### "MySQL connection failed"
1. Buka XAMPP
2. Start MySQL
3. Port: 3306

### "Database doesn't exist"
```bash
cd backend
node scripts/seed-database.js
```

---

## 📋 Checklist:

- [ ] MySQL running (XAMPP)
- [ ] Backend running (`npm start`)
- [ ] Console show "Server running on port 3001"
- [ ] Generate auto-login URL
- [ ] Copy & paste URL di browser

---

## 🎯 Atau Cara Manual (Lebih Simple):

Kalau auto-login ribet, pakai cara manual:

1. **Start backend:**
   ```bash
   cd backend
   npm start
   ```

2. **Buka browser:**
   ```
   http://localhost:3001/admin/
   ```

3. **Login:**
   ```
   Email: admin@mybarber.id
   Password: admin123
   ```

Done! ✅

---

## ✅ Quick Start (Copy-Paste):

```bash
# Terminal 1: Backend
cd backend
npm start

# Tunggu "Server running on port 3001"
# JANGAN CLOSE!

# Terminal 2: Auto-Login URL
cd backend
node scripts/generate-auto-login-url.js

# Copy URL → Paste di browser
```

---

**START BACKEND SEKARANG!** Backend harus running dulu sebelum bisa generate auto-login URL. 🚀
