# 📦 Panduan Instalasi MySQL untuk MyBarber Backend

## 🎯 Langkah-Langkah Instalasi MySQL di Windows

### Opsi 1: Download Installer (Recommended)

1. **Download MySQL Installer**
   - Kunjungi: https://dev.mysql.com/downloads/installer/
   - Pilih: **Windows (x86, 32-bit), MSI Installer** (mysql-installer-community)
   - Ukuran: ~400MB (full installer) atau ~20MB (web installer)
   - Klik **Download** (tidak perlu login Oracle)

2. **Jalankan Installer**
   - Double-click file `mysql-installer-community-x.x.x.msi`
   - Pilih **Custom** atau **Developer Default**
   - Komponen yang diperlukan:
     - ✅ MySQL Server
     - ✅ MySQL Workbench (optional, untuk GUI)
     - ✅ MySQL Shell (optional)

3. **Konfigurasi MySQL Server**
   - **Type and Networking**:
     - Config Type: `Development Computer`
     - Port: `3306` (default)
     - ✅ Open Windows Firewall ports
   
   - **Authentication Method**:
     - Pilih: `Use Strong Password Encryption`
   
   - **Accounts and Roles**:
     - Root Password: **Kosongkan** (atau buat password)
     - ⚠️ **PENTING**: Jika kosong, sesuai dengan `.env` file
     - Atau buat password dan update `.env`

4. **Apply Configuration**
   - Klik **Execute** untuk apply semua konfigurasi
   - Tunggu hingga selesai (✅ semua hijau)
   - Klik **Finish**

5. **Verifikasi Instalasi**
   ```powershell
   # Cek MySQL service
   Get-Service MySQL*
   
   # Atau cek dengan mysql command
   mysql --version
   ```

### Opsi 2: Install via Chocolatey (Cepat)

Jika sudah punya Chocolatey:

```powershell
# Install MySQL
choco install mysql

# Start MySQL service
net start mysql
```

### Opsi 3: Install XAMPP (Paling Mudah)

1. Download XAMPP: https://www.apachefriends.org/download.html
2. Install XAMPP
3. Buka XAMPP Control Panel
4. Start **MySQL** service
5. MySQL akan berjalan di port 3306

---

## 🗄️ Setup Database MyBarber

### 1. Buat Database

**Via MySQL Command Line:**
```sql
mysql -u root -p
CREATE DATABASE mybarber_db;
USE mybarber_db;
exit;
```

**Via MySQL Workbench:**
1. Buka MySQL Workbench
2. Connect ke localhost
3. Klik kanan di **Schemas** → **Create Schema**
4. Nama: `mybarber_db`
5. Klik **Apply**

**Via XAMPP phpMyAdmin:**
1. Buka browser: http://localhost/phpmyadmin
2. Klik **New** di sidebar
3. Database name: `mybarber_db`
4. Klik **Create**

### 2. Import Schema (Optional)

Jika ingin menggunakan schema SQL:

```powershell
cd backend
mysql -u root mybarber_db < database/setup-mysql.sql
```

Atau biarkan Sequelize auto-sync (recommended untuk development).

---

## ⚙️ Konfigurasi Backend

### 1. Update .env File

File: `backend/.env`

```env
# Database Configuration (MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mybarber_db
DB_USER=root
DB_PASSWORD=
```

⚠️ **Penting**: 
- Jika MySQL root password **kosong**, biarkan `DB_PASSWORD=`
- Jika ada password, isi: `DB_PASSWORD=your_password`

### 2. Restart Backend Server

```powershell
cd backend

# Stop server yang sedang berjalan (Ctrl+C)

# Start ulang
npm run dev
```

### 3. Seed Default Users

```powershell
npm run seed:users
```

Ini akan membuat user default:
- `mg@gmail.com` / `mong123`
- `tama@gmail.com` / `tama123`
- `admin@mybarber.com` / `admin123`

---

## ✅ Verifikasi

### 1. Cek MySQL Service

```powershell
# Windows
Get-Service MySQL*

# Atau
net start | findstr MySQL
```

Output yang diharapkan:
```
Status   Name               DisplayName
------   ----               -----------
Running  MySQL              MySQL
```

### 2. Cek Koneksi Database

```powershell
mysql -u root -p
# Enter password (atau tekan Enter jika kosong)

# Di MySQL prompt:
SHOW DATABASES;
USE mybarber_db;
SHOW TABLES;
```

### 3. Test Backend API

```powershell
# Health check
curl http://localhost:3001/health

# Test register
curl -X POST http://localhost:3001/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{"email":"test@test.com","password":"test123","name":"Test","phone":"+62123"}'
```

---

## 🔧 Troubleshooting

### Problem: MySQL service tidak start

**Solution 1**: Cek port conflict
```powershell
netstat -ano | findstr :3306
```

**Solution 2**: Restart service
```powershell
net stop MySQL
net start MySQL
```

**Solution 3**: Reinstall MySQL

### Problem: Access denied for user 'root'

**Solution**: Reset root password
```powershell
# Stop MySQL
net stop MySQL

# Start MySQL dengan skip-grant-tables
mysqld --skip-grant-tables

# Di terminal baru:
mysql -u root
USE mysql;
UPDATE user SET authentication_string=PASSWORD('') WHERE User='root';
FLUSH PRIVILEGES;
exit;

# Restart MySQL normal
net start MySQL
```

### Problem: Can't connect to MySQL server

**Solution 1**: Cek MySQL service running
```powershell
Get-Service MySQL*
```

**Solution 2**: Cek firewall
- Windows Firewall → Allow MySQL port 3306

**Solution 3**: Cek .env configuration
- Pastikan `DB_HOST=localhost`
- Pastikan `DB_PORT=3306`
- Pastikan `DB_PASSWORD` sesuai

### Problem: Backend error "ER_NOT_SUPPORTED_AUTH_MODE"

**Solution**: Update MySQL authentication
```sql
mysql -u root -p
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '';
FLUSH PRIVILEGES;
```

---

## 📚 Resources

- **MySQL Documentation**: https://dev.mysql.com/doc/
- **MySQL Workbench**: https://dev.mysql.com/downloads/workbench/
- **XAMPP**: https://www.apachefriends.org/
- **Sequelize Docs**: https://sequelize.org/docs/v6/

---

## 🆘 Butuh Bantuan?

Jika masih ada masalah:

1. Cek log backend: `backend/logs/`
2. Cek MySQL error log: `C:\ProgramData\MySQL\MySQL Server X.X\Data\*.err`
3. Restart semua services
4. Reinstall MySQL jika perlu

---

**Last Updated**: 2026-05-29
**MySQL Version**: 8.0+ recommended
**Backend Port**: 3001
