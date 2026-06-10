# MyBarber - Premium Barbershop App

<div align="center">
  <img src="assets/images/logo.svg" alt="MyBarber Logo" width="200"/>
  
  **Premium Mens Grooming Experience**
  
  [![Flutter](https://img.shields.io/badge/Flutter-3.0+-02569B?logo=flutter)](https://flutter.dev)
  [![Dart](https://img.shields.io/badge/Dart-3.0+-0175C2?logo=dart)](https://dart.dev)
  [![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
</div>

---

## 📱 Tentang Aplikasi

MyBarber adalah aplikasi mobile premium untuk booking layanan barbershop dengan desain modern minimalist. Aplikasi ini menyediakan pengalaman booking yang mudah, cepat, dan profesional untuk pria modern.

### ✨ Fitur Utama

- 🎬 **Onboarding Slideshow** - Auto-play slideshow dengan animasi smooth
- 👤 **User Authentication** - Register, Login, dan Profile Management
- 💈 **Booking System** - 3-step booking process yang mudah
- 🛍️ **Shop Products** - Katalog produk grooming premium
- 📍 **Address Management** - Kelola alamat pengiriman
- ⭐ **Rating & Review** - Sistem rating untuk barber dan produk
- 🔔 **Notifications** - Pengaturan notifikasi lengkap
- 📊 **History** - Riwayat booking dan order

---

## 🎨 Design System

### Color Palette
- **Primary**: `#6F4E37` (Coffee Brown) - Warm, professional
- **Accent**: `#D9C3A5` (Beige) - Soft, elegant
- **Background**: `#FAF7F2` (Putih Tulang) - Clean, warm white
- **Text**: `#2B2B2B` (Abu Gelap) - Strong readability

### Typography
- **Headings**: Oswald - Bold, impactful
- **Body**: Poppins - Clean, readable

---

## 📁 Struktur Project

```
Flutter/
├── lib/
│   ├── main.dart                 # App entry point & theme
│   ├── models/
│   │   └── barber_model.dart     # Data models
│   ├── screens/
│   │   ├── onboarding_screen.dart
│   │   ├── login_screen.dart
│   │   ├── register_screen.dart
│   │   ├── home_screen.dart
│   │   ├── barber_detail_screen.dart
│   │   ├── booking_screen.dart
│   │   ├── shop_screen.dart
│   │   ├── profile_screen.dart
│   │   ├── booking_history_screen.dart
│   │   └── order_history_screen.dart
│   └── widgets/
│       └── common_widgets.dart   # Reusable widgets
│
├── assets/
│   └── images/
│       └── logo.svg              # App logo
│
├── docs/                         # 📚 Documentation
│   ├── features/                 # Feature documentation
│   ├── guides/                   # Setup & implementation guides
│   └── design/                   # Design & theme documentation
│
├── test/                         # Unit & widget tests
├── android/                      # Android platform files
├── ios/                          # iOS platform files
├── web/                          # Web platform files
│
├── pubspec.yaml                  # Dependencies
├── README.md                     # This file
├── CHANGELOG.md                  # Version history
├── FEATURES.md                   # Complete features list
└── PROJECT_STRUCTURE.txt         # Detailed structure
```

---

## 🚀 Quick Start

### Prerequisites
- Flutter SDK 3.0+
- Dart SDK 3.0+
- Android Studio / VS Code
- Git

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/mybarber.git
   cd mybarber
   ```

2. **Install dependencies**
   ```bash
   flutter pub get
   ```

3. **Run the app**
   ```bash
   # Chrome (Web)
   flutter run -d chrome
   
   # Android Emulator
   flutter run -d android
   
   # iOS Simulator
   flutter run -d ios
   ```

### Build for Production

```bash
# Android APK
flutter build apk --release

# Android App Bundle
flutter build appbundle --release

# iOS
flutter build ios --release

# Web
flutter build web --release
```

---

## 📚 Documentation

### Features Documentation
- [Slideshow Features](docs/features/SLIDESHOW_FEATURES.md)
- [Address Management](docs/features/ADDRESS_FEATURE.md)
- [Notifications & Settings](docs/features/NOTIFICATIONS_SETTINGS_HELP.md)
- [Profile Sync](docs/features/PROFILE_SYNC.md)
- [Login System](docs/features/STRICT_LOGIN_REQUIREMENT.md)

### Design Documentation
- [Theme System](docs/design/THEME_UPDATE_MINIMALIST.md)
- [Logo Design](docs/design/LOGO_README.md)
- [UI/UX Guidelines](docs/design/UI_UX_REDESIGN.md)

### Guides
- [Setup Guide](docs/guides/SETUP_GUIDE.md)
- [Quick Start](docs/guides/QUICK_START.md)
- [Implementation Guide](docs/guides/IMPLEMENTATION_COMPLETE.md)

---

## 🛠️ Tech Stack

### Framework & Language
- **Flutter** 3.0+ - UI Framework
- **Dart** 3.0+ - Programming Language

### Dependencies
```yaml
dependencies:
  google_fonts: ^6.1.0           # Typography
  smooth_page_indicator: ^1.1.0  # Onboarding indicators
  cached_network_image: ^3.3.1   # Image caching
  flutter_rating_bar: ^4.0.1     # Rating widget
```

### Architecture
- **State Management**: StatefulWidget (Simple & Effective)
- **Navigation**: Named Routes
- **Data Storage**: In-memory (UserData class)
- **Design Pattern**: Widget Composition

---

## 📱 Screenshots

### Onboarding
Auto-play slideshow dengan 3 screens yang menampilkan value proposition

### Home
Hero section, quick actions, services showcase, dan master barbers listing

### Booking
3-step booking process: Service Selection → Schedule → Confirmation

### Shop
Product catalog dengan category filtering dan shopping cart

### Profile
User profile, address management, settings, dan help & support

---

## 🎯 Roadmap

### Phase 1: MVP ✅ (Completed)
- [x] UI/UX Design Implementation
- [x] Authentication Flow
- [x] Booking System
- [x] Shop & Products
- [x] Profile Management

### Phase 2: Backend Integration (Next)
- [ ] REST API Integration
- [ ] Real Authentication (JWT/OAuth)
- [ ] Database Integration
- [ ] Real-time Booking Availability
- [ ] Payment Gateway

### Phase 3: Advanced Features
- [ ] Push Notifications
- [ ] Maps Integration
- [ ] Live Chat
- [ ] Loyalty Program
- [ ] Social Features

### Phase 4: Optimization
- [ ] Performance Optimization
- [ ] Analytics Integration
- [ ] A/B Testing
- [ ] SEO Optimization (Web)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

**Design & Development**: Kiro AI Assistant  
**Client**: MyBarber Indonesia  
**Framework**: Flutter 3.0+

---

## 📞 Contact & Support

- **Email**: support@mybarber.id
- **Website**: https://mybarber.id
- **Instagram**: @mybarber.id
- **Phone**: +62 812-3456-7890

---

## 🙏 Acknowledgments

- [Flutter](https://flutter.dev) - Amazing UI framework
- [Google Fonts](https://fonts.google.com) - Beautiful typography
- [Unsplash](https://unsplash.com) - High-quality images
- [Material Design](https://material.io) - Design guidelines

---

<div align="center">
  <p><strong>MyBarber</strong> - Premium Mens Grooming</p>
  <p>Made with ❤️ using Flutter</p>
  <p>Version 1.0.0 - May 2026</p>
</div>
