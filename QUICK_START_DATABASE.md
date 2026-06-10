# 🚀 Quick Start - Database Migration

## Cara Tercepat Setup Database (5 Menit)

### 1️⃣ Install PostgreSQL
```bash
# Download dan install dari:
https://www.postgresql.org/download/windows/

# Password: buat password untuk user postgres
```

### 2️⃣ Buat Database
```bash
# Buka Command Prompt
psql -U postgres

# Di psql:
CREATE DATABASE mybarber_db;
\q
```

### 3️⃣ Import Data
```bash
cd d:\Flutter\backend
psql -U postgres -d mybarber_db -f database/schema.sql
psql -U postgres -d mybarber_db -f database/seed.sql
```

### 4️⃣ Setup Backend
```bash
# Install dependencies
npm install

# Buat file .env
copy .env.example .env

# Edit .env, ganti:
DB_PASSWORD=your_postgres_password

# Jalankan server
npm start
```

### 5️⃣ Test API
Buka browser:
```
http://localhost:3000/api/v1/barbers
```

Jika muncul data JSON → **BERHASIL!** ✅

---

## 🔗 Integrasi ke Flutter (10 Menit)

### 1. Install Package
Edit `pubspec.yaml`:
```yaml
dependencies:
  http: ^1.2.0
```

Run:
```bash
flutter pub get
```

### 2. Buat API Service
Buat file `lib/services/api_service.dart` - copy dari `DATABASE_MIGRATION_GUIDE.md`

### 3. Update Model
Tambahkan `fromJson` ke `BarberModel` - lihat contoh di guide lengkap

### 4. Update Screen
Load data dari API, bukan dari `AppData.barbers`

### 5. Test
```bash
flutter run
```

---

## ⚠️ Troubleshooting

**Backend tidak jalan?**
```bash
# Cek apakah PostgreSQL running
# Cek .env file sudah benar
# Cek password database
```

**Flutter tidak bisa connect?**
```dart
// Untuk Android Emulator gunakan:
static const String baseUrl = 'http://10.0.2.2:3000/api/v1';

// Untuk device fisik, cek IP komputer:
ipconfig
// Gunakan IP yang muncul di "IPv4 Address"
static const String baseUrl = 'http://192.168.1.100:3000/api/v1';
```

---

## 📚 Dokumentasi Lengkap

Lihat `DATABASE_MIGRATION_GUIDE.md` untuk:
- Penjelasan detail setiap step
- Pilihan MySQL sebagai alternatif
- Cara deploy ke production
- Error handling lengkap
- Best practices

---

**Butuh bantuan?** Tanya aku! 😊
