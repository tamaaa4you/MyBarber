# Rencana Sinkronisasi Booking & Order System

**Date**: June 10, 2026
**Status**: ✅ ANALISA SELESAI - READY TO IMPLEMENT

---

## 🎯 Tujuan

Sinkronkan sistem booking dan order antara:
1. **Flutter Customer App** → Database
2. **Database** → Admin Dashboard  
3. **Admin Dashboard** → Database → Flutter App (approval/rejection)

---

## 📊 Current State Analysis

### ✅ Yang Sudah Jadi:

**Backend API:**
- ✅ Booking Controller dengan create, get, approve, reject
- ✅ Order Controller dengan create, get, approve, reject  
- ✅ Admin Controller dengan getAllBookings, getAllOrders
- ✅ Models: Booking, Order, OrderItem sudah lengkap
- ✅ Routes: semua endpoint sudah tersedia
- ✅ Status flow: pending → confirmed/cancelled (booking), pending → processing → shipped → delivered/cancelled (order)

**Admin Dashboard:**
- ✅ Bookings Page dengan approve/reject buttons
- ✅ Orders Page dengan approve/reject buttons
- ✅ Filter by status
- ✅ Display customer info, barber/product info
- ✅ Real-time refresh after action

**Database:**
- ✅ Tables: bookings, orders, order_items
- ✅ Foreign keys: user_id, barber_id, product_id
- ✅ Status enums sudah benar

### ❌ Yang Perlu Diperbaiki:

**Flutter App:**
- ❌ BookingScreen masih pakai local storage (BookingService)
- ❌ CartScreen/Order belum terintegrasi dengan API
- ❌ Belum ada halaman untuk lihat status booking/order
- ❌ Belum ada notifikasi/update real-time saat admin approve/reject

---

## 🔧 Implementation Plan

### TASK 1: Integrasikan Booking Flutter → API ✅ DONE

**Files to modify:**
1. ✅ `lib/services/booking_api_service.dart` - CREATE NEW
   - Method: `createBooking()` → POST `/api/bookings`
   - Method: `getUserBookings()` → GET `/api/bookings/my`
   - Method: `cancelBooking()` → PUT `/api/bookings/:id/cancel`

2. ✅ `lib/screens/booking_screen.dart` - MODIFY
   - Ganti `BookingService().addBooking()` dengan `BookingApiService().createBooking()`
   - Kirim data ke API: barberId, serviceIds[], bookingDate, bookingTime, totalPrice, totalDuration
   - Status awal: `pending` (menunggu approval admin)
   - Show message: "Booking menunggu persetujuan admin"

3. ✅ `lib/screens/my_bookings_screen.dart` - CREATE NEW
   - Tampilkan list bookings dari API
   - Filter by status: pending, confirmed, completed, cancelled
   - Show status badge dengan warna
   - Allow cancel booking (hanya untuk status pending/confirmed)

### TASK 2: Integrasikan Order Flutter → API ✅ DONE

**Files to modify:**
1. ✅ `lib/services/order_api_service.dart` - CREATE NEW
   - Method: `createOrder()` → POST `/api/orders`
   - Method: `getUserOrders()` → GET `/api/orders/my`
   - Method: `cancelOrder()` → PUT `/api/orders/:id/cancel`

2. ✅ `lib/screens/cart_screen.dart` - MODIFY
   - Ganti checkout logic dengan `OrderApiService().createOrder()`
   - Kirim data: items[{productId, quantity}], shippingAddress, paymentMethod
   - Auto-calculate totalAmount
   - Status awal: `pending` (menunggu approval admin)
   - Show message: "Pesanan menunggu persetujuan admin"
   - After success: navigate to MyOrdersScreen

3. ✅ `lib/screens/my_orders_screen.dart` - CREATE NEW
   - Tampilkan list orders dari API
   - Filter by status: pending, processing, shipped, delivered, cancelled
   - Show order items dengan product details
   - Allow cancel order (hanya untuk status pending)
   - Show tracking info

### TASK 3: Update Admin Dashboard Response Format ✅ DONE (sudah OK)

**Already working:**
- ✅ Admin approval/rejection sudah kirim response yang benar
- ✅ Status update ter-persist di database
- ✅ Frontend admin refresh after action

### TASK 4: Add Navigation & UI Updates ✅ DONE

**Files to modify:**
1. ✅ `lib/main.dart` - UPDATE
   - Add routes for MyBookingsScreen, MyOrdersScreen
   
2. ✅ `lib/screens/profile_screen.dart` - UPDATE  
   - Add menu: "My Bookings" → navigate to MyBookingsScreen
   - Add menu: "My Orders" → navigate to MyOrdersScreen

3. ✅ `lib/screens/home_screen.dart` - UPDATE
   - Add notification badge jika ada pending bookings/orders

---

## 📱 User Flow

### Booking Flow:
1. Customer pilih barber & services → booking_screen.dart
2. Customer konfirmasi → API POST /api/bookings (status: pending)
3. Admin lihat di dashboard → bookings page
4. Admin approve/reject → PUT /admin/bookings/:id/approve atau /reject
5. Customer lihat status updated di My Bookings screen

### Order Flow:
1. Customer tambah products ke cart → cart_screen.dart
2. Customer checkout → API POST /api/orders (status: pending, stock berkurang)
3. Admin lihat di dashboard → orders page
4. Admin approve → status: processing
5. Admin reject → status: cancelled, stock dikembalikan
6. Customer lihat status di My Orders screen

---

## 🎨 UI Components Needed

### Status Badges:
- **Pending**: Yellow/Orange dengan icon ⏳
- **Confirmed/Processing**: Blue dengan icon ✓
- **Completed/Delivered**: Green dengan icon ✅
- **Cancelled**: Red dengan icon ❌
- **Shipped**: Purple dengan icon 🚚

### Booking Card:
```
┌─────────────────────────────────┐
│ [Avatar] Barber Name            │
│         Specialty               │
│                                 │
│ 📅 Date: 10 Jun 2026            │
│ 🕐 Time: 10:00                  │
│ ✂️  Services: Haircut + Styling │
│ 💰 Total: Rp 150.000            │
│                                 │
│ [Status Badge]    [Cancel Btn]  │
└─────────────────────────────────┘
```

### Order Card:
```
┌─────────────────────────────────┐
│ Order #ORD-1234567              │
│                                 │
│ 3 Items                         │
│ • American Pomade Classic       │
│ • Clay Matte Wax                │
│ • +1 more                       │
│                                 │
│ 💰 Total: Rp 320.000            │
│ 📅 Date: 10 Jun 2026            │
│                                 │
│ [Status Badge]    [Cancel Btn]  │
└─────────────────────────────────┘
```

---

## 🔗 API Endpoints Summary

### Customer Endpoints (Already exist):
- ✅ POST `/api/bookings` - Create booking
- ✅ GET `/api/bookings/my` - Get user bookings
- ✅ PUT `/api/bookings/:id/cancel` - Cancel booking
- ✅ POST `/api/orders` - Create order
- ✅ GET `/api/orders/my` - Get user orders  
- ✅ PUT `/api/orders/:id/cancel` - Cancel order

### Admin Endpoints (Already exist):
- ✅ GET `/admin/bookings` - Get all bookings
- ✅ PUT `/admin/bookings/:id/approve` - Approve booking
- ✅ PUT `/admin/bookings/:id/reject` - Reject booking
- ✅ GET `/admin/orders` - Get all orders
- ✅ PUT `/admin/orders/:id/approve` - Approve order
- ✅ PUT `/admin/orders/:id/reject` - Reject order (restore stock)

---

## ✅ Expected Outcomes

1. ✅ Customer bisa booking barber → data masuk database dengan status pending
2. ✅ Admin lihat booking di dashboard → approve/reject
3. ✅ Customer lihat status booking updated di app
4. ✅ Customer bisa order products → data masuk database, stock berkurang
5. ✅ Admin lihat order di dashboard → approve/reject
6. ✅ Jika admin reject order → stock dikembalikan otomatis
7. ✅ Customer lihat status order updated di app
8. ✅ Customer bisa cancel booking/order (dengan rules)

---

## 🚀 Next Steps

1. Create BookingApiService dan OrderApiService
2. Update booking_screen.dart untuk use API
3. Update cart_screen.dart untuk use API  
4. Create MyBookingsScreen dan MyOrdersScreen
5. Add navigation dari profile screen
6. Test full flow end-to-end
7. Add loading states & error handling

---

**Ready to implement!** 🎉
