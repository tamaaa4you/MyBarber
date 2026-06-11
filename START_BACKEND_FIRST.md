# ⚠️ Backend Tidak Running!

## ❌ Error:
```
ECONNREFUSED ::1:3001
ECONNREFUSED 127.0.0.1:3001
```

**Artinya:** Tidak ada server yang running di port 3001.

---

## ✅ Solusi:

### Step 1: Start Backend

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Wait sampai muncul:**
```
✅ Server running on port 3001
🗄️  Database: MySQL (root@localhost:3306/mybarber_db)
✅ Database connected successfully
```

### Step 2: Generate Auto-Login URL

**Terminal 2 - Script:**
```bash
cd backend
node scripts/generate-auto-login-url.js
```

**Output:**
```
🔐 Generating Admin Auto-Login URL...

✅ Login successful!
   User: Admin MyBarber
   Email: admin@mybarber.id
   Role: admin

🔗 AUTO-LOGIN URL:
http://localhost:3001/admin/?jwt=eyJhbGciOiJIUzI1...
```

### Step 3: Copy & Paste URL

Copy URL yang muncul → Paste di browser → Auto-login! ✅

---

## 🔧 Troubleshooting

### Error: "Cannot find module"

**Cause:** Dependencies belum diinstall

**Fix:**
```bash
cd backend
npm install
```

### Error: "MySQL connection failed"

**Cause:** MySQL service tidak running

**Fix:**
1. Buka XAMPP Control Panel
2. Start MySQL
3. Verify: port 3306

### Error: "Database 'mybarber_db' doesn't exist"

**Cause:** Database belum dibuat

**Fix:**
```bash
cd backend
node scripts/seed-database.js
```

### Port 3001 sudah dipakai?

**Check:**
```powershell
netstat -ano | findstr :3001
```

**Kill process:**
```powershell
# Find PID from netstat output
taskkill /PID <PID> /F
```

---

## 📋 Complete Startup Checklist

### Prerequisites:
- [ ] Node.js installed
- [ ] MySQL installed (XAMPP)
- [ ] Dependencies installed (`npm install`)

### Startup Sequence:
1. [ ] **Start MySQL** (XAMPP)
2. [ ] **Start Backend** (`cd backend && npm start`)
3. [ ] **Verify** backend running (console shows "Server running on port 3001")
4. [ ] **Generate URL** (`node scripts/generate-auto-login-url.js`)
5. [ ] **Copy URL** dan paste di browser
6. [ ] **Auto-login** berhasil ✅

---

## 🚀 Quick Commands

```bash
# Terminal 1: Start Backend
cd backend
npm start

# Terminal 2: Generate Auto-Login URL (setelah backend running)
cd backend
node scripts/generate-auto-login-url.js

# OR: Manual Login
# Buka browser: http://localhost:3001/admin/
# Login: admin@mybarber.id / admin123
```

---

## ✅ Backend Running Indicator

**Console harusnya show:**
```
> mybarber-backend@1.0.0 start
> node server.js

🔧 Environment: development
🗄️  Database: MySQL (root@localhost:3306/mybarber_db)
✅ Database connected successfully
✅ Server running on port 3001
📝 API Endpoints available:
   - POST /api/auth/login
   - POST /api/auth/register
   - GET  /api/barbers
   - GET  /api/products
   - GET  /api/services
   ...
```

**Kalau tidak muncul:** Backend belum running!

---

## 🎯 Summary

**Problem:** Backend tidak running → Script tidak bisa connect

**Solution:** 
1. Start backend dulu: `cd backend && npm start`
2. Tunggu "Server running on port 3001"
3. Baru run script: `node scripts/generate-auto-login-url.js`

**Manual alternative:**
- Buka: http://localhost:3001/admin/
- Login: admin@mybarber.id / admin123

---

**START BACKEND SEKARANG:**
```bash
cd backend
npm start
```

Wait sampai server ready, lalu bisa generate auto-login URL! 🚀
