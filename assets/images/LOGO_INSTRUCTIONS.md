# Logo Asset Instructions

## ⚠️ IMPORTANT: Save Logo Image

Anda perlu menyimpan gambar logo yang diberikan ke file ini:

```
assets/images/logo.png
```

## 📥 Cara Menyimpan Logo:

### Option 1: Manual Save
1. Buka gambar logo yang Anda berikan (gambar M dengan gunting)
2. Save As → `logo.png`
3. Copy file ke folder: `D:\Flutter\assets\images\logo.png`

### Option 2: Download dari Chat
1. Klik kanan pada gambar logo di chat
2. Save Image As → `logo.png`
3. Copy ke: `D:\Flutter\assets\images\logo.png`

## 📋 Spesifikasi Logo:

- **Filename**: `logo.png`
- **Format**: PNG (dengan transparent background)
- **Location**: `assets/images/logo.png`
- **Design**: Huruf M dengan gunting di kiri dan kanan (EXACT original image)
- **Color**: Putih (akan di-filter sesuai theme)

## ✅ Verifikasi:

Setelah menyimpan logo, pastikan file ada di:
```
D:\Flutter\assets\images\logo.png
```

Kemudian jalankan:
```bash
flutter clean
flutter pub get
flutter run -d chrome
```

## 🎨 Cara Kerja:

Widget `MyBarberLogo` akan:
1. Load image dari `assets/images/logo.png`
2. Apply color filter sesuai theme (putih/hitam)
3. Tampilkan text "MYBARBER" di sebelah kanan
4. Jika image tidak ditemukan, akan fallback ke custom painted logo

## 📐 Layout:

```
[Logo Image]  MYBARBER
```

- Logo: Original asset image (no modification)
- Text: "MYBARBER" dengan font Oswald bold
- Gap: 0.5x fontSize

## 🔧 Technical Details:

### Widget Code:
```dart
MyBarberLogo(
  fontSize: 20,
  color: Colors.white,      // Text color
  iconColor: Colors.white,  // Logo color filter
)
```

### Image Loading:
- Uses `Image.asset()` to load original image
- Uses `ColorFiltered` to apply theme color
- Has `errorBuilder` fallback to custom painted logo

### Color Filter:
- BlendMode: `srcIn` (replaces image color with theme color)
- Preserves image shape and details
- Works with transparent PNG

## ⚡ Next Steps:

1. ✅ Save logo image to `assets/images/logo.png`
2. ✅ Run `flutter clean`
3. ✅ Run `flutter pub get`
4. ✅ Run `flutter run -d chrome`
5. ✅ Verify logo appears in all screens

## 🎯 Expected Result:

Logo akan muncul di:
- Onboarding screen (putih)
- Home screen (putih)
- Shop screen navbar (hitam)
- Barber detail navbar (hitam)
- Profile screen (hitam)

Dengan text "MYBARBER" di sebelah kanan logo.
