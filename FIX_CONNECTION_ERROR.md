# 🔴 FIX: "Tidak dapat terhubung ke server"

## ⚠️ Masalah Saat Ini

1. **Database belum di-import** → Kolom `review_count` tidak ada
2. **Backend error** → Tidak bisa fetch barbers
3. **Flutter app error** → Tidak bisa connect ke backend

## ✅ SOLUSI LENGKAP (Ikuti Urutan!)

---

### STEP 1: Import Database via phpMyAdmin

**File:** `d:\Flutter\backend\database\seed-safe.sql`

#### Cara Import:

1. **Buka phpMyAdmin** di browser:
   - URL: `http://localhost/phpmyadmin`
   
2. **Pilih database `mybarber_db`** di sidebar kiri

3. **Klik tab "SQL"** di atas (bukan "Import")

4. **Buka file seed-safe.sql:**
   - Lokasi: `d:\Flutter\backend\database\seed-safe.sql`
   - Buka dengan Notepad atau VS Code
   - **Select All** (Ctrl+A)
   - **Copy** (Ctrl+C)

5. **Paste di text area** SQL di phpMyAdmin

6. **Scroll ke bawah** dan klik tombol **"Go"**

7. **Tunggu** sampai selesai (20-30 detik)

8. **Verifikasi:**
   ```sql
   SELECT COUNT(*) FROM barbers;
   -- Harus return: 8
   
   SELECT COUNT(*) FROM products;
   -- Harus return: 32
   
   DESCRIBE barbers;
   -- Check ada kolom: review_count, experience_years, portfolio_images
   ```

---

### STEP 2: Restart Backend

Backend saat ini sudah running tapi dengan schema lama.

#### Cara Restart:

**Option A: Via Terminal yang sudah ada**
1. Buka terminal backend (yang running `npm start`)
2. Tekan **Ctrl+C** untuk stop
3. Jalankan lagi: `npm start`

**Option B: Via Command Baru**
```bash
cd d:\Flutter\backend
npm start
```

#### Verifikasi Backend OK:

Setelah restart, Anda harus lihat:
```
✅ Database connected successfully
🚀 Server running on port 3001
```

**Test API:**
```bash
curl http://localhost:3001/api/barbers
```

Harus return JSON dengan 8 barbers (bukan error!)

---

### STEP 3: Fix Flutter API Configuration (PENTING!)

Flutter Web berjalan di `localhost:54411`  
Backend berjalan di `localhost:3001`

Ini **different port** dan bisa kena CORS issue!

#### Check API Service:

File: `d:\Flutter\lib\services\api_service.dart`

Pastikan base URL adalah:
```dart
static const String baseUrl = kIsWeb 
    ? 'http://localhost:3001/api'      // ✅ For Flutter Web
    : 'http://10.0.2.2:3001/api';
```

#### Check Backend CORS:

File: `d:\Flutter\backend\.env`

Pastikan:
```
CORS_ORIGIN=*
```

Ini mengizinkan semua origin (termasuk Flutter Web)

---

### STEP 4: Restart Flutter App

Setelah database di-import dan backend restart:

1. **Stop Flutter app** (Ctrl+C di terminal Flutter)

2. **Run ulang:**
   ```bash
   cd d:\Flutter
   flutter run -d chrome
   ```

3. **Atau jika sudah running**, cukup **refresh browser** (F5)

---

## 🧪 TESTING CHECKLIST

### Test 1: Backend Health
```bash
curl http://localhost:3001/health
```
**Expected:** `{"status":"OK","timestamp":"..."}`

### Test 2: Barbers API
```bash
curl http://localhost:3001/api/barbers
```
**Expected:** 
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Ryan Adi",
      "rating": 4.9,
      "reviewCount": 240,
      ...
    }
  ],
  "total": 8
}
```

### Test 3: Products API
```bash
curl http://localhost:3001/api/products
```
**Expected:** `{ "success": true, "data": [...], "total": 32 }`

### Test 4: Flutter App
1. Open `http://localhost:54411` (atau port Flutter Anda)
2. Home screen harus load 8 barbers ✅
3. Shop screen harus load 32 products ✅
4. Tidak ada error merah di bawah ✅

---

## ❌ TROUBLESHOOTING

### Error: "Unknown column 'review_count'"
**Cause:** Database belum di-import dengan file baru  
**Fix:** Ulangi STEP 1 (import database)

### Error: "Port 3001 already in use"
**Cause:** Backend masih running dari sebelumnya  
**Fix:**
```bash
netstat -ano | findstr :3001
taskkill /F /PID <PID_NUMBER>
```

### Error: "Tidak dapat terhubung ke server"
**Possible Causes:**
1. Backend belum running → Check terminal backend
2. Wrong API URL → Check `api_service.dart`
3. CORS issue → Check backend `.env` file
4. Database belum di-import → Check phpMyAdmin

**Fix:**
1. Pastikan backend running: `http://localhost:3001/health`
2. Test API manual: `curl http://localhost:3001/api/barbers`
3. Check backend terminal untuk error
4. Restart Flutter app

### Error: "Failed to fetch barbers/products"
**Cause:** Backend dapat data dari database tapi ada error  
**Fix:**
1. Check backend terminal logs
2. Pastikan database sudah di-import
3. Test query manual di phpMyAdmin:
   ```sql
   SELECT * FROM barbers LIMIT 1;
   SELECT * FROM products LIMIT 1;
   ```

---

## 📋 QUICK REFERENCE

### Files Locations:
- **Seed File:** `d:\Flutter\backend\database\seed-safe.sql`
- **API Service:** `d:\Flutter\lib\services\api_service.dart`
- **Backend Env:** `d:\Flutter\backend\.env`
- **Backend Server:** `d:\Flutter\backend\server.js`

### Commands:
```bash
# Start Backend
cd d:\Flutter\backend
npm start

# Start Flutter
cd d:\Flutter
flutter run -d chrome

# Test API
curl http://localhost:3001/api/barbers
curl http://localhost:3001/api/products

# Check Port
netstat -ano | findstr :3001
```

### URLs:
- **Backend API:** http://localhost:3001/api
- **Backend Health:** http://localhost:3001/health
- **phpMyAdmin:** http://localhost/phpmyadmin
- **Flutter Web:** http://localhost:54411 (atau port Anda)

---

## ✅ SUCCESS CRITERIA

Semuanya OK jika:
- ✅ Backend running tanpa error di port 3001
- ✅ `curl http://localhost:3001/api/barbers` return 8 barbers
- ✅ `curl http://localhost:3001/api/products` return 32 products
- ✅ Flutter app load data di Home & Shop screen
- ✅ Tidak ada error "Tidak dapat terhubung ke server"

---

**Priority:** STEP 1 (Import Database) adalah yang paling penting!  
Tanpa ini, backend akan terus error "Unknown column".
