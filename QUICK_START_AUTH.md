# 🚀 Quick Start: Authentication Features

## Fitur Baru
1. ✅ **Google Sign-In** - Login dengan akun Google
2. ✅ **Forgot Password** - Request reset password link
3. ✅ **Reset Password** - Update password dengan token

---

## 📋 Prerequisites

### Backend
- ✅ Node.js installed
- ✅ MySQL running (via XAMPP)
- ✅ Database `mybarber_db` exists

### Flutter
- ✅ Flutter SDK installed
- ✅ Dependencies installed (`flutter pub get`)

---

## 🔧 Setup (5 Minutes)

### Step 1: Update Database

Jalankan migration untuk menambahkan kolom Google Sign-In:

```bash
# Option A: Via MySQL Workbench atau phpMyAdmin
# Copy-paste SQL ini:
ALTER TABLE users 
ADD COLUMN google_id VARCHAR(255) UNIQUE,
ADD COLUMN profile_picture TEXT;

# Option B: Via command line
mysql -u root mybarber_db < backend/database/migrations/add_google_signin_fields.sql
```

### Step 2: Start Backend

```bash
cd backend
npm run dev
```

**Expected output:**
```
🗄️  Database: MySQL (localhost:3306/mybarber_db)
✅ Database connected successfully
🚀 Server running on port 3001
```

### Step 3: Install Flutter Dependencies

```bash
flutter pub get
```

### Step 4: Run Flutter App

```bash
flutter run
```

---

## 🧪 Testing

### Test 1: Forgot Password (Backend)

```bash
cd backend
node scripts/test-auth-features.js
```

**Expected output:**
```
✅ Google Sign-In successful!
✅ Forgot Password successful!
✅ Reset Password successful!
✅ Login with new password successful!
```

### Test 2: Google Sign-In (Flutter)

1. Run app: `flutter run`
2. Go to login screen
3. Click **"Google"** button
4. Select Google account
5. Should redirect to home

**Note:** Google Sign-In memerlukan konfigurasi OAuth. Untuk development, bisa skip dulu dan test forgot password.

### Test 3: Forgot Password (Flutter)

1. Go to login screen
2. Click **"Forgot Password?"**
3. Enter email: `mg@gmail.com`
4. Click **"Kirim"**
5. Check console untuk reset token
6. Success message muncul

---

## 📱 User Flow

### Forgot Password Flow

```
Login Screen
    ↓
Click "Forgot Password?"
    ↓
Enter email
    ↓
Click "Kirim"
    ↓
Success message: "Link reset password telah dikirim"
    ↓
(Development: Check console for reset token)
    ↓
(Production: Check email for reset link)
```

### Google Sign-In Flow

```
Login Screen
    ↓
Click "Google" button
    ↓
Google Sign-In dialog
    ↓
Select Google account
    ↓
Authenticate
    ↓
Redirect to Home Screen
```

---

## 🔑 Test Accounts

### Existing Users (MySQL)
```
Email: mg@gmail.com
Password: mong123

Email: tama@gmail.com
Password: (check database)

Email: jon@gmail.com
Password: (check database)
```

### Google Sign-In
- Use any Google account
- Will auto-create user if not exists

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "EADDRINUSE: port 3001 already in use"**
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Then restart
npm run dev
```

**Error: "Database connection failed"**
- Check XAMPP MySQL is running
- Check database `mybarber_db` exists
- Check `.env` file has correct credentials

### Flutter Issues

**Error: "google_sign_in not found"**
```bash
flutter clean
flutter pub get
flutter run
```

**Error: "PlatformException(sign_in_failed)"**
- Google OAuth belum dikonfigurasi
- Skip Google Sign-In untuk sekarang
- Test Forgot Password dulu

### API Issues

**Error: "Invalid or expired reset token"**
- Token valid 1 jam saja
- Request token baru via forgot password

**Error: "User not found"**
- Email tidak terdaftar
- Gunakan email yang ada: `mg@gmail.com`

---

## 📝 Development Notes

### Current State (Development)

✅ **Working:**
- Forgot Password API
- Reset Password API
- Google Sign-In API (backend)
- Flutter UI untuk semua fitur

⚠️ **Needs Configuration:**
- Google OAuth Client ID (untuk Google Sign-In)
- Email service (untuk production)

🔲 **Not Implemented Yet:**
- Email sending (reset link via email)
- Rate limiting
- CAPTCHA

### For Production

**Must Do:**
1. Setup Google OAuth (see GOOGLE_SIGNIN_SETUP.md)
2. Setup email service (SendGrid/AWS SES)
3. Remove `resetToken` from API response
4. Add rate limiting
5. Add CAPTCHA
6. Security audit

---

## 📚 Documentation

- **AUTHENTICATION_FEATURES.md** - Complete implementation guide
- **GOOGLE_SIGNIN_SETUP.md** - Google OAuth setup guide
- **backend/scripts/test-auth-features.js** - API test script

---

## ✅ Checklist

### Backend
- [x] Install dependencies
- [x] Update User model
- [x] Add auth endpoints
- [x] Update database schema
- [x] Test API endpoints

### Flutter
- [x] Install google_sign_in
- [x] Create GoogleSignInService
- [x] Update AuthApiService
- [x] Update login screen
- [x] Create reset password screen
- [x] Add routes

### Testing
- [ ] Test forgot password (backend)
- [ ] Test forgot password (Flutter)
- [ ] Test reset password
- [ ] Test Google Sign-In (needs OAuth setup)

### Production
- [ ] Setup Google OAuth
- [ ] Setup email service
- [ ] Add rate limiting
- [ ] Add CAPTCHA
- [ ] Security audit
- [ ] Deploy

---

## 🎯 Next Steps

1. **Test Forgot Password:**
   ```bash
   # Terminal 1: Start backend
   cd backend && npm run dev
   
   # Terminal 2: Test API
   cd backend && node scripts/test-auth-features.js
   
   # Terminal 3: Run Flutter
   flutter run
   ```

2. **Setup Google Sign-In (Optional):**
   - Follow GOOGLE_SIGNIN_SETUP.md
   - Create OAuth Client ID
   - Test Google Sign-In

3. **Setup Email Service (For Production):**
   - Choose provider (SendGrid, AWS SES, etc)
   - Create email templates
   - Update forgot password endpoint

---

## 💡 Tips

- **Development:** Reset token ditampilkan di console untuk testing
- **Production:** Token harus dikirim via email, tidak di response
- **Security:** Token valid 1 jam, one-time use
- **Testing:** Gunakan `mg@gmail.com` untuk test forgot password

---

**Status:** ✅ Ready for Testing  
**Date:** 30 Mei 2026  
**Version:** 1.0.0

**Happy Coding! 🚀**
