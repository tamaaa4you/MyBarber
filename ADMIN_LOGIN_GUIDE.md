# 🔐 Admin Login - Complete Guide

## 🚨 Masalah Sekarang

Dari screenshot, browser akses URL yang **SALAH**:
```
❌ http://localhost:3000/auto-login?jwt=...
```

**2 Masalah:**
1. Port salah: **3000** (backend di **3001**)
2. URL salah: `/auto-login` (harusnya `/admin/`)

---

## ✅ Step-by-Step Login Admin

### Step 1: Pastikan Backend Running
```bash
cd backend
npm start
```

**Console harusnya show:**
```
✅ Server running on port 3001
🗄️  Database: MySQL (root@localhost:3306/mybarber_db)
✅ Database connected successfully
```

### Step 2: Pastikan Database Ada Data
Kalau fresh install, jalankan seeder:
```bash
cd backend
node scripts/seed-database.js
```

**Output:**
```
✅ Database seeded successfully!
📊 Created:
   - 2 Users (1 Admin, 1 Customer)
   - 8 Barbers
   - 32 Products
   - 16 Services

🔐 Login credentials:
   Admin: admin@mybarber.id / admin123
   Customer: john@example.com / customer123
```

### Step 3: Buka Admin Panel
**URL yang BENAR:**
```
http://localhost:3001/admin/
```

### Step 4: Login
```
Email: admin@mybarber.id
Password: admin123
```

### Step 5: Verify Login Success
Setelah login berhasil:
- ✅ Dashboard terbuka
- ✅ Ada menu sidebar:
  - Dashboard
  - Users
  - Barbers
  - Bookings
  - Orders
  - Products
  - Services
  - Analytics

---

## 🔍 Troubleshooting

### Error: "This site can't be reached"

**Penyebab:**
- Backend tidak running
- Port salah
- MySQL tidak connect

**Fix:**
```bash
# 1. Check backend running
cd backend
npm start

# 2. Check MySQL service
# XAMPP Control Panel → MySQL → Start

# 3. Access correct URL
http://localhost:3001/admin/
```

---

### Error: "Invalid credentials"

**Penyebab:**
- Admin user belum di-create di database
- Password salah

**Fix:**
```bash
# Run seeder to create admin user
cd backend
node scripts/seed-database.js
```

**Credentials:**
```
Email: admin@mybarber.id
Password: admin123
```

---

### Error: "No token provided"

**Penyebab:**
- Login form tidak submit dengan benar
- JavaScript error di admin panel

**Fix:**
1. Buka DevTools (F12)
2. Check Console tab untuk errors
3. Check Network tab untuk failed requests
4. Clear browser cache & cookies
5. Refresh page

---

## 📋 Complete Checklist

### Backend:
- [ ] MySQL service running (XAMPP)
- [ ] Backend server running (`npm start`)
- [ ] Console show "Server running on port 3001"
- [ ] Database connected successfully
- [ ] Admin user exists in database

### Frontend:
- [ ] Browser opened to: `http://localhost:3001/admin/`
- [ ] Login form visible
- [ ] Enter: admin@mybarber.id
- [ ] Enter: admin123
- [ ] Click "Login"
- [ ] Dashboard opens successfully

---

## 🎯 Quick Summary

| Item | Correct Value |
|------|---------------|
| **Backend Port** | 3001 |
| **Admin URL** | http://localhost:3001/admin/ |
| **Admin Email** | admin@mybarber.id |
| **Admin Password** | admin123 |
| **Database** | mybarber_db |
| **MySQL Port** | 3306 |

---

## 🔑 Default Credentials

### Admin Account:
```
Email: admin@mybarber.id
Password: admin123
Role: admin
```

### Customer Account (for testing):
```
Email: john@example.com
Password: customer123
Role: customer
```

---

## 🚀 After Login

Setelah berhasil login, kamu bisa:

1. **Dashboard** - View statistics
2. **Users** - Manage customer accounts
3. **Barbers** - Add/Edit/Delete barbers
4. **Bookings** - View & approve bookings
5. **Orders** - View & process orders
6. **Products** - Add/Edit/Delete products
7. **Services** - Add/Edit/Delete services
8. **Analytics** - View charts & reports

---

## ⚠️ Important Notes

1. **Port 3001** - Backend HARUS di port 3001
2. **MySQL** - Database service HARUS running
3. **Seeder** - Run seeder kalau fresh install
4. **Credentials** - Default: admin@mybarber.id / admin123
5. **URL** - Always use `/admin/` NOT `/auto-login`

---

**Buka sekarang:** http://localhost:3001/admin/ 🚀
