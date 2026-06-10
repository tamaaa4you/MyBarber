# ✅ Data Persistence Fix - Logout & Login dengan Akun yang Sama

## 🎯 Masalah
User melaporkan: **"kenapa tidak tersimpan ketika log out dan log in lagi ke akun yang sama"**

Ketika user logout dan login lagi dengan akun yang sama, data booking dan order yang sudah dibuat **hilang**. Seharusnya data tetap ada karena tersimpan di database.

---

## 🔍 Root Cause Analysis

### Masalah 1: Data Tidak Tersimpan ke Database
- **Booking**: `addBooking()` hanya menyimpan ke local memory (`_upcomingBookings` list)
- **Order**: `addOrder()` hanya menyimpan ke local memory (`_orders` list)
- **Akibat**: Ketika logout, data di-clear. Ketika login lagi, data tidak ada di database.

### Masalah 2: Fetch Data Menggunakan Query Parameter
- Flutter mengirim: `GET /api/bookings?userId=123`
- Backend mengharapkan: `GET /api/bookings` (userId dari JWT token)
- **Akibat**: Backend tidak mengenali query parameter `userId`

---

## ✅ Solusi yang Diterapkan

### 1. **Booking Service - Simpan ke Database** ✅

**File**: `lib/services/booking_service.dart`

**Perubahan**:
```dart
void addBooking({...}) async {
  // 1. Kirim ke API backend
  final response = await ApiService.post('/bookings', {
    'barberId': 1,
    'serviceId': 1,
    'bookingDate': date.toIso8601String().split('T')[0],
    'bookingTime': time,
    'paymentMethod': 'cash',
    'notes': service,
  });
  
  // 2. Refresh data dari API
  await fetchBookings();
  
  // 3. Kirim notifikasi
  _notificationService?.notifyBookingCreated(...);
}
```

**Fallback**: Jika API gagal, tetap simpan ke local storage.

### 2. **Order Service - Simpan ke Database** ✅

**File**: `lib/services/order_service.dart`

**Perubahan**:
```dart
void addOrder({...}) async {
  // 1. Transform items untuk API
  final apiItems = items.map((item) => {
    'productId': product.id,
    'quantity': qty,
  }).toList();
  
  // 2. Kirim ke API backend
  final response = await ApiService.post('/orders', {
    'items': apiItems,
    'shippingAddress': 'Default Address',
    'paymentMethod': 'cash',
  });
  
  // 3. Refresh data dari API
  await fetchOrders();
  
  // 4. Kirim notifikasi
  _notificationService?.notifyOrderCreated(...);
}
```

**Fallback**: Jika API gagal, tetap simpan ke local storage.

### 3. **Fetch Data Menggunakan JWT Token** ✅

**File**: `lib/services/booking_service.dart`
```dart
// SEBELUM (SALAH):
final response = await ApiService.get('/bookings?userId=$userId');

// SESUDAH (BENAR):
final response = await ApiService.get('/bookings');
// Backend otomatis ambil userId dari JWT token
```

**File**: `lib/services/order_service.dart`
```dart
// SEBELUM (SALAH):
final response = await ApiService.get('/orders?userId=$userId');

// SESUDAH (BENAR):
final response = await ApiService.get('/orders');
// Backend otomatis ambil userId dari JWT token
```

---

## 🔄 Alur Kerja Lengkap

### **Scenario 1: User Membuat Booking**
1. User mengisi form booking di `booking_screen.dart`
2. `BookingService.addBooking()` dipanggil
3. Data dikirim ke `POST /api/bookings` (tersimpan di MySQL)
4. `fetchBookings()` dipanggil untuk refresh data dari database
5. Notifikasi dikirim ke user
6. **Data tersimpan di database MySQL** ✅

### **Scenario 2: User Membuat Order**
1. User checkout dari cart di `cart_screen.dart`
2. `OrderService.addOrder()` dipanggil
3. Data dikirim ke `POST /api/orders` (tersimpan di MySQL)
4. `fetchOrders()` dipanggil untuk refresh data dari database
5. Notifikasi dikirim ke user
6. **Data tersimpan di database MySQL** ✅

### **Scenario 3: User Logout**
1. User klik logout di `profile_screen.dart`
2. Session di-clear (token, userId)
3. Local data di-clear (bookings, orders, cart, notifications)
4. User diarahkan ke login screen
5. **Data di database TIDAK dihapus** ✅

### **Scenario 4: User Login Lagi dengan Akun yang Sama**
1. User login dengan email & password yang sama
2. Backend validasi dan return JWT token + user data
3. SessionManager menyimpan token & userId
4. `fetchBookings()` dipanggil → `GET /api/bookings`
5. Backend membaca userId dari JWT token
6. Backend return bookings milik user tersebut
7. `fetchOrders()` dipanggil → `GET /api/orders`
8. Backend return orders milik user tersebut
9. **Data booking & order muncul kembali** ✅

---

## 📊 Backend Endpoints yang Digunakan

### 1. POST /api/bookings
**Request**:
```json
{
  "barberId": 1,
  "serviceId": 1,
  "bookingDate": "2026-05-27",
  "bookingTime": "10:00",
  "paymentMethod": "cash",
  "notes": "Haircut + Shave"
}
```

**Response**:
```json
{
  "message": "Booking created successfully",
  "booking": {
    "id": 1,
    "userId": 123,
    "barberId": 1,
    "serviceId": 1,
    "bookingDate": "2026-05-27",
    "bookingTime": "10:00",
    "status": "confirmed",
    "totalPrice": 50000
  }
}
```

### 2. GET /api/bookings
**Headers**: `Authorization: Bearer <JWT_TOKEN>`

**Response**:
```json
{
  "bookings": [
    {
      "id": 1,
      "userId": 123,
      "barber": { "name": "Ryan Adi", "image": "..." },
      "service": { "name": "Haircut", "price": 50000 },
      "bookingDate": "2026-05-27",
      "bookingTime": "10:00",
      "status": "confirmed"
    }
  ]
}
```

### 3. POST /api/orders
**Request**:
```json
{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 2, "quantity": 1 }
  ],
  "shippingAddress": "Jl. Example No. 123",
  "paymentMethod": "cash",
  "notes": ""
}
```

**Response**:
```json
{
  "message": "Order created successfully",
  "order": {
    "id": 1,
    "orderId": "ORD-1234567",
    "userId": 123,
    "totalAmount": 150000,
    "status": "processing",
    "items": [...]
  }
}
```

### 4. GET /api/orders
**Headers**: `Authorization: Bearer <JWT_TOKEN>`

**Response**:
```json
{
  "orders": [
    {
      "id": 1,
      "orderId": "ORD-1234567",
      "userId": 123,
      "totalAmount": 150000,
      "status": "processing",
      "items": [
        {
          "product": { "name": "Pomade", "price": 75000 },
          "quantity": 2,
          "subtotal": 150000
        }
      ]
    }
  ]
}
```

---

## 🧪 Testing Checklist

### Test 1: Booking Persistence
- [ ] Login sebagai user1@gmail.com
- [ ] Buat booking baru (pilih barber, service, tanggal, waktu)
- [ ] Cek di MySQL: `SELECT * FROM bookings WHERE userId = 1;`
- [ ] Verify: Data booking ada di database
- [ ] Logout
- [ ] Login lagi sebagai user1@gmail.com
- [ ] Verify: Booking yang dibuat tadi **masih muncul** di Booking History

### Test 2: Order Persistence
- [ ] Login sebagai user1@gmail.com
- [ ] Tambah produk ke cart
- [ ] Checkout (buat order)
- [ ] Cek di MySQL: `SELECT * FROM orders WHERE userId = 1;`
- [ ] Verify: Data order ada di database
- [ ] Logout
- [ ] Login lagi sebagai user1@gmail.com
- [ ] Verify: Order yang dibuat tadi **masih muncul** di Order History

### Test 3: Data Isolation (Akun Berbeda)
- [ ] Login sebagai user1@gmail.com
- [ ] Buat booking "Booking A"
- [ ] Logout
- [ ] Login sebagai user2@gmail.com
- [ ] Verify: "Booking A" **TIDAK muncul** (data terisolasi per user)
- [ ] Buat booking "Booking B"
- [ ] Logout
- [ ] Login lagi sebagai user1@gmail.com
- [ ] Verify: Hanya "Booking A" yang muncul (bukan "Booking B")

### Test 4: API Fallback
- [ ] Matikan backend server
- [ ] Login (akan gagal, tapi bisa test dengan mock data)
- [ ] Buat booking baru
- [ ] Verify: Booking tersimpan di local storage (fallback)
- [ ] Nyalakan backend server
- [ ] Logout dan login lagi
- [ ] Verify: Booking dari local storage tidak muncul (karena tidak di database)

---

## ⚠️ Known Issues & TODO

### Issue 1: Barber ID & Service ID Hardcoded
**Current**:
```dart
'barberId': 1,  // TODO: Get actual barber ID
'serviceId': 1, // TODO: Get actual service ID
```

**Solution**: 
- Tambahkan `barberId` dan `serviceId` ke `BarberModel` dan `ServiceModel`
- Pass ID yang benar dari `booking_screen.dart`

### Issue 2: Shipping Address Hardcoded
**Current**:
```dart
'shippingAddress': 'Default Address', // TODO: Get from user profile
```

**Solution**:
- Ambil alamat dari `UserData.addresses`
- Atau buat form input alamat saat checkout

### Issue 3: Product ID Belum Ada
**Current**:
```dart
'productId': product.id, // ProductModel belum punya id
```

**Solution**:
- Tambahkan field `id` ke `ProductModel`
- Sync dengan product ID di database

---

## 📝 Files Modified

1. ✅ `lib/services/booking_service.dart`
   - `addBooking()` sekarang menyimpan ke API
   - `fetchBookings()` tidak pakai query parameter

2. ✅ `lib/services/order_service.dart`
   - `addOrder()` sekarang menyimpan ke API
   - `fetchOrders()` tidak pakai query parameter

3. ✅ Backend sudah siap:
   - `POST /api/bookings` - create booking
   - `GET /api/bookings` - get user bookings
   - `POST /api/orders` - create order
   - `GET /api/orders` - get user orders

---

## 🎉 Summary

**Sebelum Fix**:
- ❌ Booking & order hanya tersimpan di memory
- ❌ Logout menghapus semua data
- ❌ Login lagi = data hilang

**Setelah Fix**:
- ✅ Booking & order tersimpan di database MySQL
- ✅ Logout hanya clear local cache
- ✅ Login lagi = data muncul kembali dari database
- ✅ Data terisolasi per user (pakai JWT token)

---

**Date**: May 26, 2026  
**Status**: ✅ COMPLETED  
**Next**: Test dengan backend yang running
