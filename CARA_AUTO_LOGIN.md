# 🔐 Cara Auto-Login Admin

## ✅ Auto-Login Sudah Diperbaiki!

Sekarang kamu bisa auto-login ke admin panel dengan JWT token.

---

## 🚀 Cara Pakai:

### 1. Pastikan Backend Running
```bash
cd backend
npm start
```

### 2. Generate Auto-Login URL
```bash
cd backend
node scripts/generate-auto-login-url.js
```

### 3. Copy & Paste URL

Script akan show URL seperti:
```
http://localhost:3001/admin/?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Copy URL itu dan paste di browser** → Langsung masuk! ✅

---

## 📋 Step-by-Step

```bash
# Di terminal, jalankan:
cd backend
node scripts/generate-auto-login-url.js

# Output:
# 🔗 AUTO-LOGIN URL:
# http://localhost:3001/admin/?jwt=eyJhbGciOiJI...
# 
# Copy URL di atas → Paste di browser → Dashboard terbuka!
```

---

## 🔍 Yang Diperbaiki:

1. ✅ Port: **3000** → **3001**
2. ✅ URL: `/auto-login` → `/admin/?jwt=...`
3. ✅ Admin.js: Detect JWT di URL
4. ✅ Script: Generate auto-login URL

---

## 🎯 Cara Kerja:

1. Script generate URL dengan JWT token
2. Kamu copy & paste URL ke browser
3. Admin.js detect token di URL
4. Token disimpan ke localStorage
5. Dashboard langsung terbuka
6. URL dibersihkan (token dihapus dari address bar)

---

## ⚡ Quick Test:

```bash
# 1 command untuk test:
cd backend && node scripts/generate-auto-login-url.js
```

Output:
```
✅ Login successful!
   User: Admin MyBarber
   Email: admin@mybarber.id
   Role: admin

🔗 AUTO-LOGIN URL:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
http://localhost:3001/admin/?jwt=...
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 Instructions:
   1. Copy the URL above
   2. Paste it in your browser
   3. Admin dashboard will open automatically ✅
```

---

## 🔒 Security:

- JWT token valid 7 hari
- Hanya admin yang bisa akses
- Token disimpan secure di localStorage
- URL auto-cleaned setelah login

---

## 🎉 Summary

**Sebelumnya:** Port salah, auto-login tidak jalan ❌

**Sekarang:**
- ✅ Port 3001 (benar)
- ✅ Auto-login jalan
- ✅ Script generate URL
- ✅ Copy-paste → Langsung masuk!

---

**Jalankan sekarang:**
```bash
cd backend
node scripts/generate-auto-login-url.js
```

**Copy URL → Paste di browser → Done!** 🚀
