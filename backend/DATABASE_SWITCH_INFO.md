# 🔄 Database Switch Information

## ⚠️ Important Notice

Backend telah beralih dari **MySQL** ke **SQLite** untuk kemudahan development.

### 📊 Perubahan Database

- **Sebelumnya**: MySQL (memerlukan instalasi terpisah)
- **Sekarang**: SQLite (file-based, tidak perlu instalasi)
- **File Database**: `backend/database.sqlite`

### 🔐 User Accounts

Karena database baru, semua user perlu **didaftarkan ulang**. Berikut adalah user default yang sudah dibuat:

#### Default Users:

1. **Customer 1**
   - Email: `mg@gmail.com`
   - Password: `mong123`
   - Role: Customer

2. **Customer 2**
   - Email: `tama@gmail.com`
   - Password: `tama123`
   - Role: Customer

3. **Admin**
   - Email: `admin@mybarber.com`
   - Password: `admin123`
   - Role: Admin

### 🚀 Cara Membuat User Baru

#### Opsi 1: Menggunakan Seed Script
```bash
cd backend
npm run seed:users
```

#### Opsi 2: Register Manual via API
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "User Name",
    "phone": "+6281234567890"
  }'
```

#### Opsi 3: Register via Flutter App
Gunakan fitur Sign Up di aplikasi Flutter.

### 🔧 Konfigurasi

**Port Server**: `3001` (berubah dari 3000)

**API Base URL**:
- Flutter Web: `http://localhost:3001/api`
- Android Emulator: `http://10.0.2.2:3001/api`

### 📝 Catatan Penting

1. **Data Lama Hilang**: Semua data dari MySQL tidak ter-migrate ke SQLite
2. **Development Only**: SQLite hanya untuk development, production tetap gunakan MySQL
3. **Auto-Sync**: Database tables dibuat otomatis saat server start
4. **Persistent**: Data tersimpan di file `database.sqlite`

### 🔄 Kembali ke MySQL

Jika ingin kembali menggunakan MySQL:

1. Install MySQL Server
2. Buat database: `CREATE DATABASE mybarber_db;`
3. Import schema: `mysql -u root mybarber_db < backend/database/setup-mysql.sql`
4. Restart backend server (akan otomatis detect MySQL)

### 🆘 Troubleshooting

**Problem**: Login gagal dengan "Invalid credentials"
**Solution**: User belum terdaftar di database baru. Gunakan seed script atau register ulang.

**Problem**: Port 3001 sudah digunakan
**Solution**: 
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3001 | xargs kill -9
```

**Problem**: Database error
**Solution**: Hapus file `database.sqlite` dan restart server untuk membuat database baru.

---

**Last Updated**: 2026-05-29
**Backend Version**: 1.0.0
**Database**: SQLite (Development)
