# Google Sign-In Setup Guide

## 📱 Flutter Setup

### 1. Install Dependencies

Dependency sudah ditambahkan di `pubspec.yaml`:
```yaml
dependencies:
  google_sign_in: ^6.2.1
```

Jalankan:
```bash
flutter pub get
```

### 2. Konfigurasi Android

#### A. Buat OAuth 2.0 Client ID di Google Cloud Console

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang ada
3. Enable **Google+ API**
4. Pergi ke **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Pilih **Android** sebagai application type
6. Masukkan:
   - **Name**: MyBarber Android
   - **Package name**: `com.example.barberking_indonesia`
   - **SHA-1 certificate fingerprint**: Dapatkan dengan command:
     ```bash
     keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
     ```

#### B. Update `android/app/build.gradle`

Pastikan `applicationId` sesuai:
```gradle
android {
    defaultConfig {
        applicationId "com.example.barberking_indonesia"
        // ...
    }
}
```

### 3. Konfigurasi iOS (Optional)

#### A. Buat OAuth 2.0 Client ID untuk iOS

1. Di Google Cloud Console, buat OAuth Client ID baru
2. Pilih **iOS** sebagai application type
3. Masukkan **Bundle ID**: `com.example.barbeркingIndonesia`

#### B. Update `ios/Runner/Info.plist`

Tambahkan:
```xml
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleTypeRole</key>
        <string>Editor</string>
        <key>CFBundleURLSchemes</key>
        <array>
            <string>com.googleusercontent.apps.YOUR_REVERSED_CLIENT_ID</string>
        </array>
    </dict>
</array>
```

### 4. Konfigurasi Web (Optional)

Tambahkan di `web/index.html`:
```html
<meta name="google-signin-client_id" content="YOUR_WEB_CLIENT_ID.apps.googleusercontent.com">
```

---

## 🖥️ Backend Setup

### 1. Update User Model

File `backend/models/User.js` sudah diupdate dengan field:
- `googleId` - Google user ID
- `profilePicture` - URL foto profil dari Google

### 2. Database Migration

Jalankan migration untuk menambahkan kolom baru:

```sql
ALTER TABLE users 
ADD COLUMN google_id VARCHAR(255) UNIQUE,
ADD COLUMN profile_picture TEXT;
```

Atau restart backend dengan sync enabled (development only):
```javascript
// backend/server.js
await sequelize.sync({ alter: true });
```

### 3. Environment Variables

Pastikan `.env` memiliki:
```env
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
```

---

## 🧪 Testing

### 1. Test Google Sign-In di Flutter

```dart
// Di login screen, klik tombol "Google"
// Akan membuka Google Sign-In dialog
// Pilih akun Google
// Akan otomatis login dan redirect ke home
```

### 2. Test Forgot Password

```dart
// Di login screen, klik "Forgot Password?"
// Masukkan email
// Klik "Kirim"
// Check console untuk reset token (development only)
```

### 3. Test Backend Endpoints

#### A. Google Sign-In
```bash
curl -X POST http://localhost:3001/api/auth/google-signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@gmail.com",
    "name": "John Doe",
    "googleId": "1234567890",
    "photoUrl": "https://example.com/photo.jpg"
  }'
```

#### B. Forgot Password
```bash
curl -X POST http://localhost:3001/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "mg@gmail.com"
  }'
```

#### C. Reset Password
```bash
curl -X POST http://localhost:3001/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "token": "YOUR_RESET_TOKEN_HERE",
    "newPassword": "newpassword123"
  }'
```

---

## 🔧 Troubleshooting

### Error: "PlatformException(sign_in_failed)"

**Solusi**:
1. Pastikan SHA-1 fingerprint sudah benar
2. Pastikan package name di `build.gradle` sama dengan di Google Cloud Console
3. Tunggu 5-10 menit setelah membuat OAuth Client ID
4. Rebuild aplikasi: `flutter clean && flutter run`

### Error: "Google Sign-In cancelled"

**Solusi**: User membatalkan proses sign-in. Ini normal.

### Error: "Invalid credentials" saat reset password

**Solusi**: Token expired (valid 1 jam). Request token baru.

---

## 📝 Production Checklist

### Google Sign-In
- [ ] Buat OAuth Client ID untuk production
- [ ] Update SHA-1 dengan release keystore
- [ ] Simpan Client ID di environment variables
- [ ] Test di production build

### Forgot Password
- [ ] Setup email service (SendGrid, AWS SES, dll)
- [ ] Buat email template untuk reset password
- [ ] Hapus `resetToken` dari response (security)
- [ ] Setup frontend untuk reset password page
- [ ] Add rate limiting untuk prevent abuse

---

## 🔐 Security Notes

### Development
- Reset token dikirim di response untuk testing
- Token valid 1 jam
- Password minimal 6 karakter

### Production
- **JANGAN** kirim reset token di response
- Kirim link reset via email
- Buat halaman reset password di frontend
- Add CAPTCHA untuk prevent bot attacks
- Add rate limiting (max 3 requests per 15 minutes)
- Log semua reset password attempts

---

## 📚 Resources

- [Google Sign-In Flutter Plugin](https://pub.dev/packages/google_sign_in)
- [Google Cloud Console](https://console.cloud.google.com/)
- [OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
