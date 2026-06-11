# 🔄 RESTART APPS - IMPORTANT!

## Masalah
Customer app masih connect ke **localhost:3000** (port lama), tapi backend jalan di **localhost:3001**.

Ini terjadi karena Flutter app yang sedang running adalah **versi lama** sebelum code di-update.

---

## ✅ SOLUSI: Restart Semua Apps

### 1. Stop Flutter App
```bash
# Di terminal Flutter, tekan Ctrl+C
# Atau di VS Code, klik Stop button (kotak merah)
```

### 2. Restart Backend (Optional tapi recommended)
```bash
# Stop backend (Ctrl+C di terminal backend)
cd backend
npm start
```

Backend harusnya show:
```
✅ Server running on port 3001
🗄️  Database: MySQL Connected
```

### 3. Restart Flutter App
```bash
# Hot reload TIDAK cukup untuk config changes!
# Harus full restart:

flutter run
```

Atau di VS Code:
- Press F5 (Start Debugging)
- Atau Run > Start Debugging

### 4. Verify Port di Console
Cek Flutter console, harusnya muncul:
```
📡 GET Request: http://localhost:3001/api/barbers
                                ^^^^
                                Port 3001 (CORRECT!)
```

Kalau masih `localhost:3000` → app belum di-restart dengan benar.

---

## 🔍 Kenapa Ini Terjadi?

Flutter **hot reload** (⚡) hanya reload UI changes, **TIDAK reload**:
- Constant values (seperti `baseUrl`)
- Static configuration
- Platform detection (`kIsWeb`)

Untuk config changes, **HARUS full restart** app!

---

## ✅ Checklist Setelah Restart

- [ ] Backend running di port **3001**
- [ ] Flutter app di-stop completely (Ctrl+C)
- [ ] Flutter app di-start lagi (`flutter run`)
- [ ] Console show port **3001** di API requests
- [ ] App bisa load barbers & products
- [ ] Admin panel bisa access services

---

## 🚨 Kalau Masih Error

### Check 1: Backend Port
```bash
# Di browser, buka:
http://localhost:3001/api/barbers
```
Harusnya return JSON dengan barbers list.

### Check 2: Flutter Configuration
Cek `lib/services/api_service.dart`:
```dart
static const String baseUrl = kIsWeb 
    ? 'http://localhost:3001/api'  // ← Harus 3001!
    : 'http://10.0.2.2:3001/api';
```

### Check 3: Admin Panel
```bash
# Di browser, buka:
http://localhost:3001/admin/
```
Harusnya admin panel load dengan benar.

---

## 📱 Platform-Specific Notes

### Flutter Web (Chrome)
- Use: `http://localhost:3001/api`
- No special config needed

### Android Emulator
- Use: `http://10.0.2.2:3001/api`
- 10.0.2.2 = localhost dari emulator perspective

### iOS Simulator
- Use: `http://localhost:3001/api`
- Same as web

### Physical Device
- Use: `http://YOUR_IP:3001/api`
- Replace YOUR_IP dengan IP komputer (e.g., 192.168.1.100)
- Komputer & device harus di network yang sama

---

## 🎯 Summary

**Problem:** App masih connect ke port 3000 (old version)
**Solution:** Full restart Flutter app (Ctrl+C → flutter run)
**Why:** Hot reload tidak update static configuration

**RESTART SEKARANG!** 🚀
