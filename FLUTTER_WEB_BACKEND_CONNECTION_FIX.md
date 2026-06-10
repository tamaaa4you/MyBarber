# 🔧 Flutter Web Backend Connection Fix

## 🎯 Problem
Flutter Web menampilkan error:
```
❌ POST Error: ClientException: Failed to fetch, uri=http://localhost:3000/api/auth/login
❌ Login failed: Exception: Network error: ClientException: Failed to fetch
```

## ✅ Backend Status
Backend **SUDAH RUNNING** dengan baik:
- ✅ Server running on port 3000
- ✅ MySQL connected successfully
- ✅ Login endpoint tested with curl: **200 OK**
- ✅ CORS configured: `CORS_ORIGIN: *`

## 🔍 Root Cause
**Flutter Web** memiliki batasan keamanan browser yang berbeda dengan Flutter Mobile/Desktop:
1. **CORS Policy**: Browser memblokir request ke localhost dari web app
2. **Mixed Content**: HTTPS web app tidak bisa akses HTTP backend
3. **Browser Security**: Chrome/Edge memblokir localhost API calls dari web

## 🛠️ Solutions

### Solution 1: Run Flutter on Mobile/Desktop (RECOMMENDED) ✅

Flutter Web memiliki banyak batasan. Untuk development, gunakan:

#### **Android Emulator**:
```bash
flutter run -d emulator-5554
```

#### **Windows Desktop**:
```bash
flutter run -d windows
```

#### **Chrome with CORS Disabled** (temporary):
```bash
flutter run -d chrome --web-browser-flag "--disable-web-security"
```

---

### Solution 2: Use Flutter Web with Proxy

Jika harus menggunakan Flutter Web, tambahkan proxy di `pubspec.yaml`:

```yaml
# pubspec.yaml
dev_dependencies:
  flutter_test:
    sdk: flutter
  http_proxy: ^1.0.0  # Add this
```

Atau gunakan `flutter run` dengan flag:
```bash
flutter run -d chrome --web-port=8080
```

---

### Solution 3: Update Backend CORS (Already Done) ✅

Backend sudah dikonfigurasi dengan CORS yang benar:

**File**: `backend/server.js`
```javascript
// CORS configuration
app.use(cors({
  origin: '*',  // Allow all origins
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

---

### Solution 4: Test Backend Directly

Untuk memastikan backend berfungsi, test dengan curl:

```bash
# Test Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"mg@gmail.com","password":"mong123"}'

# Expected Response:
# {"success":true,"message":"Login successful","token":"...","user":{...}}
```

---

## 📱 Recommended Development Flow

### 1. **Use Android Emulator** (Best for Testing)
```bash
# Start Android emulator
flutter emulators --launch Pixel_5_API_30

# Run app
flutter run
```

### 2. **Use Windows Desktop** (Fast Development)
```bash
flutter run -d windows
```

### 3. **Use Chrome with Flags** (Web Testing)
```bash
flutter run -d chrome --web-browser-flag "--disable-web-security" --web-browser-flag "--user-data-dir=C:/temp/chrome-dev"
```

---

## 🧪 Testing Checklist

### Backend Test ✅
- [x] Backend running on port 3000
- [x] MySQL connected
- [x] Login endpoint returns 200 OK
- [x] CORS configured correctly

### Flutter Test
- [ ] Run on Android emulator
- [ ] Test login → should work ✅
- [ ] Test booking → should save to database ✅
- [ ] Test logout → should clear data ✅
- [ ] Test login again → should load data from database ✅

---

## 🔧 Quick Fix Commands

### Start Backend:
```bash
cd backend
node server.js
```

### Run Flutter on Android:
```bash
flutter run
# Select Android device when prompted
```

### Run Flutter on Windows:
```bash
flutter run -d windows
```

### Run Flutter Web (with CORS disabled):
```bash
flutter run -d chrome --web-browser-flag "--disable-web-security" --web-browser-flag "--user-data-dir=C:/temp/chrome-dev"
```

---

## 📝 Summary

**Problem**: Flutter Web tidak bisa connect ke localhost:3000  
**Cause**: Browser security policy (CORS, mixed content)  
**Solution**: Gunakan Android Emulator atau Windows Desktop untuk development  
**Status**: Backend ✅ Running | Flutter Web ❌ Blocked by browser  

**Recommendation**: **Gunakan Android Emulator atau Windows Desktop** untuk testing yang lebih akurat dan tanpa batasan browser.

---

**Date**: May 27, 2026  
**Backend Status**: ✅ RUNNING  
**Flutter Web**: ⚠️ Use with CORS flags or switch to mobile/desktop
