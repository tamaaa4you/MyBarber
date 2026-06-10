# 🚀 MyBarber - Quick Start Guide

**Last Updated**: June 10, 2026

---

## ⚡ Quick Start (3 Steps)

### 1️⃣ Start Backend
```bash
cd d:\Flutter\backend
node server.js
```
✅ Backend running on **http://localhost:3001**

### 2️⃣ Start Admin Dashboard
```bash
cd d:\Flutter\mybarber-admin
npm run dev
```
✅ Admin panel running on **http://localhost:3000**

### 3️⃣ Run Flutter App
```bash
cd d:\Flutter
flutter run
```
✅ Choose device (Chrome/Windows/Android)

---

## 🔐 Login Credentials

**Admin Dashboard:**
- URL: http://localhost:3000
- Email: `admin@mybarber.id`
- Password: `admin123`

**Flutter App:**
- Register new account OR
- Use test account if available

---

## 📋 What's Working

### ✅ Backend API (Port 3001)
- Authentication (Login/Register)
- Barbers API
- Products API  
- Services API
- **Bookings API** (Create, View, Cancel)
- **Orders API** (Create, View, Cancel)
- **Admin API** (Approve/Reject Bookings & Orders)

### ✅ Admin Dashboard (Port 3000)
- Dashboard with stats
- Users Management
- **Barbers Management (CRUD)**
- **Products Management (CRUD)**
- **Bookings Management** (View, Approve, Reject)
- **Orders Management** (View, Approve, Reject)
- Services Management
- Analytics

### ✅ Flutter App
- Login/Register
- Browse Barbers (from database)
- Browse Products (from database)
- **Create Booking** (sends to API)
- **My Bookings** (view status, cancel)
- Add to Cart
- **Checkout** (sends order to API)
- **My Orders** (view status, track, cancel)
- Profile & Settings

---

## 🔄 Complete Flow Example

### Booking Flow:
1. **Flutter**: User books barber → API
2. **Database**: Booking saved (status: pending)
3. **Admin**: Opens Bookings → Sees pending booking
4. **Admin**: Clicks "Approve" button
5. **Database**: Status changed to confirmed
6. **Flutter**: User opens My Bookings → Sees "Dikonfirmasi"

### Order Flow:
1. **Flutter**: User checkout cart → API
2. **Database**: Order saved (status: pending), stock reduced
3. **Admin**: Opens Orders → Sees pending order
4. **Admin**: Clicks "Approve" button  
5. **Database**: Status changed to processing
6. **Flutter**: User opens My Orders → Sees "Diproses"

---

## 🛠️ Troubleshooting

### Backend won't start?
```bash
# Check if port 3001 is in use
netstat -ano | findstr :3001

# Kill process if needed
taskkill /F /PID <PID_NUMBER>
```

### Admin panel won't load?
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Restart admin panel
cd d:\Flutter\mybarber-admin
npm run dev
```

### Database connection failed?
1. Start XAMPP
2. Start MySQL service
3. Verify database `mybarber_db` exists
4. Check `.env` file in backend folder

### Flutter app can't connect to API?
1. Check `lib/config/api_config.dart`
2. Use correct URL for your device:
   - Web/Windows: `http://localhost:3001/api`
   - Android Emulator: `http://10.0.2.2:3001/api`
   - Physical Device: `http://YOUR_IP:3001/api`

---

## 📁 Important Files

### Configuration:
- `d:\Flutter\backend\.env` - Backend config
- `d:\Flutter\mybarber-admin\.env.local` - Admin config
- `d:\Flutter\lib\config\api_config.dart` - Flutter API config

### Database:
- `d:\Flutter\backend\database\seed-safe.sql` - Sample data
- Use via: MySQL Workbench or phpMyAdmin

### Documentation:
- `FINAL_INTEGRATION_SUMMARY.md` - Complete documentation
- `FLUTTER_INTEGRATION_COMPLETE.md` - Flutter integration details
- `DATABASE_SYNC_COMPLETE.md` - Database structure

---

## ✅ Status

**Backend**: ✅ Running
**Admin Dashboard**: ✅ Running
**Flutter App**: ✅ Ready
**Database**: ✅ Synchronized
**Integration**: ✅ Working End-to-End

---

## 🎯 Test Checklist

- [ ] Backend starts without errors
- [ ] Admin dashboard loads
- [ ] Admin can login
- [ ] Admin can view bookings
- [ ] Admin can view orders
- [ ] Admin can approve/reject
- [ ] Flutter app runs
- [ ] User can create booking
- [ ] User can view My Bookings
- [ ] User can checkout cart
- [ ] User can view My Orders
- [ ] Status updates sync correctly

---

## 📞 Need Help?

1. Check console logs (Backend, Admin, Flutter)
2. Verify all services are running
3. Check database connection
4. Review documentation files
5. Test with provided credentials

---

**Everything is ready! Start all 3 services and test the complete flow.** 🎉

**Quick Command:**
```bash
# Terminal 1: Backend
cd d:\Flutter\backend && node server.js

# Terminal 2: Admin
cd d:\Flutter\mybarber-admin && npm run dev

# Terminal 3: Flutter
cd d:\Flutter && flutter run
```
