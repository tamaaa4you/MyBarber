# 🚀 MyBarber - Setup & Installation Guide

Panduan lengkap untuk setup dan menjalankan aplikasi MyBarber.

## 📋 Prerequisites

Sebelum memulai, pastikan Anda sudah menginstall:

### 1. Flutter SDK
- Download dari: https://flutter.dev/docs/get-started/install
- Versi minimum: Flutter 3.0.0
- Dart SDK akan otomatis terinstall bersama Flutter

### 2. IDE / Editor
Pilih salah satu:
- **Android Studio** (Recommended) - https://developer.android.com/studio
- **VS Code** dengan Flutter extension - https://code.visualstudio.com/

### 3. Platform Tools

#### Untuk Android:
- Android Studio
- Android SDK (API Level 21 atau lebih tinggi)
- Android Emulator atau Physical Device

#### Untuk iOS (Mac only):
- Xcode (dari App Store)
- CocoaPods: `sudo gem install cocoapods`
- iOS Simulator atau Physical Device

## 🔧 Setup Project

### Step 1: Verifikasi Flutter Installation

Buka terminal/command prompt dan jalankan:

```bash
flutter doctor
```

Pastikan semua checklist ✓ hijau. Jika ada yang merah (✗), ikuti instruksi untuk memperbaikinya.

### Step 2: Clone/Extract Project

```bash
cd d:\Flutter
```

### Step 3: Install Dependencies

```bash
flutter pub get
```

Perintah ini akan menginstall semua package yang dibutuhkan:
- google_fonts
- smooth_page_indicator
- cached_network_image
- flutter_rating_bar
- carousel_slider

### Step 4: Enable Developer Mode (Windows)

Jika Anda menggunakan Windows, enable Developer Mode:

1. Tekan `Win + I` untuk membuka Settings
2. Pilih **Update & Security** → **For developers**
3. Aktifkan **Developer Mode**

Atau jalankan:
```bash
start ms-settings:developers
```

## ▶️ Menjalankan Aplikasi

### Opsi 1: Menggunakan Android Emulator

1. **Buka Android Studio**
2. **Tools** → **AVD Manager**
3. **Create Virtual Device** (jika belum ada)
4. **Start** emulator

Kemudian di terminal:
```bash
flutter run
```

### Opsi 2: Menggunakan Physical Device (Android)

1. **Enable Developer Options** di HP:
   - Settings → About Phone
   - Tap "Build Number" 7 kali
   
2. **Enable USB Debugging**:
   - Settings → Developer Options
   - Aktifkan "USB Debugging"

3. **Hubungkan HP ke komputer via USB**

4. **Verifikasi device terdeteksi**:
   ```bash
   flutter devices
   ```

5. **Run aplikasi**:
   ```bash
   flutter run
   ```

### Opsi 3: Menggunakan iOS Simulator (Mac only)

```bash
open -a Simulator
flutter run
```

### Opsi 4: Hot Reload Development

Setelah aplikasi running, Anda bisa:
- Tekan `r` untuk hot reload
- Tekan `R` untuk hot restart
- Tekan `q` untuk quit

## 🏗️ Build APK/IPA

### Build APK (Android)

**Debug APK:**
```bash
flutter build apk --debug
```

**Release APK:**
```bash
flutter build apk --release
```

APK akan tersimpan di: `build/app/outputs/flutter-apk/app-release.apk`

**Split APK per ABI (ukuran lebih kecil):**
```bash
flutter build apk --split-per-abi
```

### Build App Bundle (untuk Google Play Store)

```bash
flutter build appbundle --release
```

### Build iOS (Mac only)

```bash
flutter build ios --release
```

## 🐛 Troubleshooting

### Error: "Gradle build failed"

```bash
cd android
./gradlew clean
cd ..
flutter clean
flutter pub get
flutter run
```

### Error: "CocoaPods not installed" (iOS)

```bash
sudo gem install cocoapods
cd ios
pod install
cd ..
flutter run
```

### Error: "Unable to locate Android SDK"

1. Buka Android Studio
2. **Tools** → **SDK Manager**
3. Install Android SDK
4. Set ANDROID_HOME environment variable

### Error: "Waiting for another flutter command to release the startup lock"

```bash
flutter clean
rm -rf ~/.pub-cache/
flutter pub get
```

### Warning: "A new version of Flutter is available"

```bash
flutter upgrade
```

## 📱 Testing

### Run Tests

```bash
flutter test
```

### Run Specific Test

```bash
flutter test test/widget_test.dart
```

### Code Analysis

```bash
flutter analyze
```

## 🎨 Customization

### 1. Ganti App Name

Edit `android/app/src/main/AndroidManifest.xml`:
```xml
<application
    android:label="MyBarber"
    ...>
```

Edit `ios/Runner/Info.plist`:
```xml
<key>CFBundleName</key>
<string>MyBarber</string>
```

### 2. Ganti App Icon

Gunakan tool: https://appicon.co/

Atau manual:
- Android: `android/app/src/main/res/mipmap-*/ic_launcher.png`
- iOS: `ios/Runner/Assets.xcassets/AppIcon.appiconset/`

### 3. Ganti Package Name

Gunakan package: `change_app_package_name`

```bash
flutter pub global activate change_app_package_name
flutter pub global run change_app_package_name:main com.yourcompany.mybarber
```

## 🔐 Production Checklist

Sebelum release ke production:

- [ ] Ganti semua sample data dengan data real
- [ ] Integrasikan dengan backend API
- [ ] Setup Firebase Authentication
- [ ] Implementasi payment gateway
- [ ] Setup crash reporting (Firebase Crashlytics)
- [ ] Setup analytics (Firebase Analytics)
- [ ] Optimize images dan assets
- [ ] Test di berbagai device
- [ ] Setup CI/CD pipeline
- [ ] Prepare privacy policy & terms of service
- [ ] Setup app signing (Android)
- [ ] Setup provisioning profile (iOS)

## 📚 Resources

- **Flutter Documentation**: https://flutter.dev/docs
- **Dart Documentation**: https://dart.dev/guides
- **Flutter Packages**: https://pub.dev/
- **Flutter Community**: https://flutter.dev/community

## 💡 Tips

1. **Hot Reload**: Gunakan `r` untuk melihat perubahan instantly
2. **DevTools**: Jalankan `flutter pub global activate devtools` untuk debugging tools
3. **Performance**: Gunakan `flutter run --profile` untuk test performance
4. **Logs**: Gunakan `flutter logs` untuk melihat logs real-time

## 🆘 Need Help?

Jika mengalami masalah:

1. Check dokumentasi Flutter: https://flutter.dev/docs
2. Search di Stack Overflow: https://stackoverflow.com/questions/tagged/flutter
3. Flutter Discord: https://discord.gg/flutter
4. GitHub Issues: https://github.com/flutter/flutter/issues

## 📞 Support

Untuk pertanyaan atau bantuan, hubungi:
- Email: support@mybarber.com
- Website: https://mybarber.com

---

**Happy Coding! 🚀**

Developed with ❤️ using Flutter
