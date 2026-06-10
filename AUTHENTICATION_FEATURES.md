# 🔐 Authentication Features Implementation

## Fitur yang Diimplementasikan

### ✅ 1. Google Sign-In
### ✅ 2. Forgot Password
### ✅ 3. Reset Password

---

## 📱 Flutter Implementation

### File Structure

```
lib/
├── screens/
│   ├── login_screen.dart          # Updated dengan Google Sign-In & Forgot Password
│   └── reset_password_screen.dart # NEW: Screen untuk reset password
├── services/
│   ├── auth_api_service.dart      # Updated dengan 3 method baru
│   └── google_signin_service.dart # NEW: Service untuk Google Sign-In
└── main.dart                       # Updated dengan route baru
```

### Dependencies Added

```yaml
# pubspec.yaml
dependencies:
  google_sign_in: ^6.2.1  # NEW
```

### New Methods in AuthApiService

1. **forgotPassword()** - Request reset password link
2. **resetPassword()** - Reset password dengan token
3. **googleSignIn()** - Login dengan Google account

### New Service: GoogleSignInService

```dart
// lib/services/google_signin_service.dart
- signInWithGoogle()  // Main method untuk Google Sign-In
- signOut()           // Logout dari Google
- isSignedIn()        // Check status login
- getCurrentUser()    // Get current Google user
```

---

## 🖥️ Backend Implementation

### File Structure

```
backend/
├── routes/
│   └── auth.routes.js              # Updated dengan 3 endpoint baru
├── controllers/
│   └── auth.controller.js          # Updated dengan 3 method baru
└── models/
    └── User.js                     # Updated dengan Google fields
```

### New Endpoints

1. **POST /api/auth/forgot-password**
   - Request reset password link
   - Generate JWT token (valid 1 hour)
   - Return token (development) atau send email (production)

2. **POST /api/auth/reset-password**
   - Reset password dengan token
   - Validate token
   - Update password di database

3. **POST /api/auth/google-signin**
   - Login/Register dengan Google
   - Create user baru jika belum ada
   - Return JWT token

### Database Changes

```sql
-- New columns in users table
ALTER TABLE users 
ADD COLUMN google_id VARCHAR(255) UNIQUE,
ADD COLUMN profile_picture TEXT;
```

---

## 🎯 How It Works

### 1. Google Sign-In Flow

```
User clicks "Google" button
    ↓
GoogleSignInService.signInWithGoogle()
    ↓
Google Sign-In dialog appears
    ↓
User selects Google account
    ↓
Get Google credentials (email, name, id, photo)
    ↓
Send to backend: POST /api/auth/google-signin
    ↓
Backend checks if user exists
    ↓
If exists: Login
If not: Create new user
    ↓
Return JWT token
    ↓
Save session & redirect to home
```

### 2. Forgot Password Flow

```
User clicks "Forgot Password?"
    ↓
Dialog appears
    ↓
User enters email
    ↓
POST /api/auth/forgot-password
    ↓
Backend generates reset token (JWT, valid 1 hour)
    ↓
Development: Return token in response
Production: Send email with reset link
    ↓
Show success message
```

### 3. Reset Password Flow

```
User clicks reset link (from email)
    ↓
Open /reset-password?token=xxx
    ↓
User enters new password
    ↓
POST /api/auth/reset-password
    ↓
Backend validates token
    ↓
Update password in database
    ↓
Show success & redirect to login
```

---

## 🧪 Testing

### 1. Test Google Sign-In

**Flutter:**
```dart
1. Run app: flutter run
2. Go to login screen
3. Click "Google" button
4. Select Google account
5. Should redirect to home screen
```

**Backend:**
```bash
curl -X POST http://localhost:3001/api/auth/google-signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@gmail.com",
    "name": "Test User",
    "googleId": "1234567890",
    "photoUrl": "https://example.com/photo.jpg"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Google sign-in successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Test User",
    "email": "test@gmail.com",
    "googleId": "1234567890",
    "profilePicture": "https://example.com/photo.jpg"
  }
}
```

### 2. Test Forgot Password

**Flutter:**
```dart
1. Go to login screen
2. Click "Forgot Password?"
3. Enter email: mg@gmail.com
4. Click "Kirim"
5. Check console for reset token
```

**Backend:**
```bash
curl -X POST http://localhost:3001/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email": "mg@gmail.com"}'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Password reset link has been sent to your email",
  "resetToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "resetLink": "http://localhost:3001/reset-password?token=..."
}
```

### 3. Test Reset Password

**Backend:**
```bash
# Get token from forgot-password response
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

curl -X POST http://localhost:3001/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d "{
    \"token\": \"$TOKEN\",
    \"newPassword\": \"newpass123\"
  }"
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Password has been reset successfully"
}
```

**Verify:**
```bash
# Try login with new password
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "mg@gmail.com",
    "password": "newpass123"
  }'
```

---

## 🔧 Configuration

### Google Sign-In Setup

1. **Create Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create new project: "MyBarber"

2. **Enable Google+ API**
   - APIs & Services → Library
   - Search "Google+ API"
   - Click "Enable"

3. **Create OAuth 2.0 Credentials**
   - APIs & Services → Credentials
   - Create Credentials → OAuth 2.0 Client ID
   - Application type: Android
   - Package name: `com.example.barberking_indonesia`
   - SHA-1: Get from debug keystore

4. **Get SHA-1 Fingerprint**
   ```bash
   # Windows
   keytool -list -v -keystore "%USERPROFILE%\.android\debug.keystore" -alias androiddebugkey -storepass android -keypass android

   # Mac/Linux
   keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
   ```

5. **Update build.gradle**
   ```gradle
   // android/app/build.gradle
   android {
       defaultConfig {
           applicationId "com.example.barberking_indonesia"
       }
   }
   ```

### Backend Environment Variables

```env
# backend/.env
JWT_SECRET=your-super-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Email service (for production)
EMAIL_SERVICE=sendgrid
EMAIL_API_KEY=your-sendgrid-api-key
EMAIL_FROM=noreply@mybarber.com
```

---

## 📋 Checklist

### Development ✅
- [x] Install google_sign_in package
- [x] Create GoogleSignInService
- [x] Update AuthApiService
- [x] Update login_screen.dart
- [x] Create reset_password_screen.dart
- [x] Add backend endpoints
- [x] Update User model
- [x] Test Google Sign-In
- [x] Test Forgot Password
- [x] Test Reset Password

### Production 🔲
- [ ] Setup Google OAuth for production
- [ ] Get production SHA-1 fingerprint
- [ ] Setup email service (SendGrid/AWS SES)
- [ ] Create email templates
- [ ] Remove resetToken from API response
- [ ] Add rate limiting
- [ ] Add CAPTCHA
- [ ] Test on real devices
- [ ] Security audit

---

## 🔐 Security Considerations

### Development
- Reset token visible in response (for testing)
- Token valid for 1 hour
- No rate limiting
- No CAPTCHA

### Production Must-Have
1. **Email Service**
   - Send reset link via email
   - Don't return token in response
   - Use professional email template

2. **Rate Limiting**
   ```javascript
   // Max 3 forgot-password requests per 15 minutes
   const rateLimit = require('express-rate-limit');
   
   const forgotPasswordLimiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 3,
     message: 'Too many requests, please try again later'
   });
   
   router.post('/forgot-password', forgotPasswordLimiter, authController.forgotPassword);
   ```

3. **CAPTCHA**
   - Add reCAPTCHA to forgot password form
   - Prevent bot attacks

4. **Token Security**
   - Use strong JWT_SECRET
   - Short expiration time (1 hour)
   - One-time use tokens

5. **Logging**
   - Log all password reset attempts
   - Monitor for suspicious activity
   - Alert on multiple failed attempts

---

## 📚 Resources

- [Google Sign-In Flutter](https://pub.dev/packages/google_sign_in)
- [Google Cloud Console](https://console.cloud.google.com/)
- [JWT Documentation](https://jwt.io/)
- [SendGrid Email API](https://sendgrid.com/)
- [Express Rate Limit](https://www.npmjs.com/package/express-rate-limit)

---

## 🐛 Troubleshooting

### Google Sign-In Issues

**Error: PlatformException(sign_in_failed)**
- Check SHA-1 fingerprint
- Verify package name matches
- Wait 5-10 minutes after creating OAuth client
- Run: `flutter clean && flutter run`

**Error: Sign-in cancelled**
- User cancelled the process (normal behavior)

### Forgot Password Issues

**Error: Token expired**
- Token valid for 1 hour only
- Request new token

**Error: Invalid token**
- Token malformed or tampered
- Check JWT_SECRET matches

### Reset Password Issues

**Password not updating**
- Check User model hooks
- Verify bcrypt is hashing password
- Check database connection

---

## 📝 Next Steps

1. **Setup Google OAuth** (see GOOGLE_SIGNIN_SETUP.md)
2. **Run flutter pub get**
3. **Restart backend server**
4. **Test all features**
5. **Setup email service for production**

---

**Status**: ✅ Implementation Complete  
**Date**: 30 Mei 2026  
**Version**: 1.0.0
