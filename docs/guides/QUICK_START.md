# ⚡ MyBarber - Quick Start Guide

Panduan cepat untuk langsung menjalankan aplikasi MyBarber.

---

## 🚀 3 Langkah Cepat

### 1️⃣ Install Dependencies
```bash
cd d:\Flutter
flutter pub get
```

### 2️⃣ Run Aplikasi
```bash
flutter run
```

### 3️⃣ Done! 🎉
Aplikasi akan berjalan di emulator/device Anda.

---

## 📱 Login Credentials (Demo)

Gunakan kredensial apapun untuk login (demo mode):

```
Email: demo@mybarber.com
Password: 123456
```

Atau klik **Sign Up** untuk register.

---

## 🎯 Navigasi Cepat

### Bottom Navigation
- **Home** 🏠 - Dashboard, promo, barbers, products
- **Shop** 🛍️ - Product catalog & shopping cart
- **Profile** 👤 - User profile & settings

### Main Features
1. **Book Barber** - Home → Pilih Barber → Book Appointment
2. **Shop Products** - Shop → Pilih Product → Add to Cart → Checkout
3. **View History** - Profile → Booking History / Order History

---

## 🎨 Sample Data

### Barbers (3)
- Ryan Adi - Senior Master & Creative Director
- Anggiena - Senior Specialist
- Dimas Pratama - Color Specialist

### Products (6)
- American Pomade
- Precision Shave Gel
- Revitalizing Hair Tonic
- Sandalwood Pocket Comb
- Beard Oil Premium
- Clay Matte Wax

### Services
- Executive Signature Cut (Rp 80.000)
- Traditional Hot Towel Shave (Rp 60.000)
- Beard Sculpting & Lining (Rp 40.000)
- Hair Coloring (Rp 150.000)

---

## 🔧 Troubleshooting Cepat

### Error: "Gradle build failed"
```bash
flutter clean
flutter pub get
flutter run
```

### Error: "No devices found"
- Pastikan emulator sudah running
- Atau hubungkan physical device dengan USB debugging enabled

### Error: "Waiting for another flutter command"
```bash
flutter clean
flutter pub get
```

---

## 📂 File Penting

| File | Deskripsi |
|------|-----------|
| `lib/main.dart` | Entry point aplikasi |
| `lib/screens/` | Semua screens (10 files) |
| `lib/models/barber_model.dart` | Sample data |
| `lib/widgets/common_widgets.dart` | Reusable components |
| `pubspec.yaml` | Dependencies |

---

## 🎯 User Flow Testing

### Test Booking Flow
1. Login/Register
2. Home → Tap barber card
3. Barber Detail → Book Appointment
4. Pilih layanan → Next
5. Pilih tanggal & waktu → Next
6. Konfirmasi → Confirm Booking
7. Success! ✅

### Test Shopping Flow
1. Login/Register
2. Shop tab
3. Tap product card
4. Product detail → Add to Cart
5. Cart icon → View cart
6. Checkout
7. Success! ✅

### Test Profile Flow
1. Login/Register
2. Profile tab
3. Edit Profile → Update info
4. Booking History → View bookings
5. Order History → View orders

---

## 🎨 Customization Quick Tips

### Ganti Warna Primary
`lib/main.dart` line 42:
```dart
static const Color primary = Color(0xFFD4A843); // Ganti hex code
```

### Ganti Sample Data
`lib/models/barber_model.dart`:
```dart
class AppData {
  static const List<BarberModel> barbers = [
    // Edit atau tambah barber di sini
  ];
}
```

### Ganti Logo Text
`lib/widgets/common_widgets.dart`:
```dart
Text('MYBARBER', ...) // Ganti text
```

---

## 📱 Build APK Cepat

### Debug APK (untuk testing)
```bash
flutter build apk --debug
```
Output: `build/app/outputs/flutter-apk/app-debug.apk`

### Release APK (untuk production)
```bash
flutter build apk --release
```
Output: `build/app/outputs/flutter-apk/app-release.apk`

---

## 🔍 Explore Features

### Onboarding
- Swipe 3 screens
- Auto-play carousel
- Skip atau Get Started

### Home
- Banner promo (auto-play)
- 4 service categories
- 3 master stylists
- 6 barber goods
- Search & notifications

### Barber Detail
- Hero image
- Portfolio gallery (tap untuk fullscreen)
- Services & pricing
- Reviews
- Book appointment

### Booking
- 3 steps: Service → Schedule → Confirm
- Calendar picker
- Time slots
- Payment methods

### Shop
- 6 categories
- Product grid
- Shopping cart
- Checkout

### Profile
- Edit profile
- Booking history (Upcoming & Completed)
- Order history
- Payment methods
- Logout

---

## 📚 Dokumentasi Lengkap

Untuk informasi lebih detail, baca:

1. **README.md** - Overview & features
2. **SETUP_GUIDE.md** - Instalasi lengkap
3. **FEATURES.md** - 43+ fitur detail
4. **PROJECT_SUMMARY.md** - Ringkasan project

---

## 💡 Tips

- Gunakan **Hot Reload** (tekan `r`) untuk melihat perubahan instantly
- Gunakan **Hot Restart** (tekan `R`) untuk restart app
- Tekan `q` untuk quit
- Check `flutter doctor` jika ada masalah

---

## 🎉 Selamat Mencoba!

Aplikasi MyBarber siap digunakan. Explore semua fitur dan customize sesuai kebutuhan Anda!

**Happy Coding! 🚀**

---

**MyBarber** - Premium Barbershop App 💈✨

Need help? Check **SETUP_GUIDE.md** atau **FEATURES.md**
