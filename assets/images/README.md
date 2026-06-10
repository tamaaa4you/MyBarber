# Assets Images

Folder ini untuk menyimpan gambar lokal aplikasi.

## Struktur yang Disarankan

```
assets/images/
├── logo/
│   ├── logo.png
│   └── logo_white.png
├── onboarding/
│   ├── onboarding_1.jpg
│   ├── onboarding_2.jpg
│   └── onboarding_3.jpg
├── icons/
│   └── custom_icons.png
└── placeholders/
    ├── barber_placeholder.png
    └── product_placeholder.png
```

## Catatan

Saat ini aplikasi menggunakan image dari Unsplash sebagai placeholder.
Untuk production, ganti dengan asset lokal atau dari CDN Anda sendiri.

## Cara Menambah Asset

1. Letakkan file gambar di folder ini
2. Update `pubspec.yaml`:
   ```yaml
   flutter:
     assets:
       - assets/images/
       - assets/images/logo/
       - assets/images/onboarding/
   ```
3. Gunakan di code:
   ```dart
   Image.asset('assets/images/logo/logo.png')
   ```
