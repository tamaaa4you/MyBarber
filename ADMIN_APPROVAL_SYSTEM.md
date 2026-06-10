# 🔐 Admin Approval System - Implementation Documentation

## 📋 Overview

This document describes the **Admin Approval System** implemented for bookings and orders in the MyBarber application.

### Key Concept
When customers make a **reservation (booking)** or **purchase products (order)**, the transaction will:
1. ✅ Enter the customer's history with status `pending` (Menunggu Persetujuan)
2. ⏳ Wait for admin approval
3. ✅ Move to `confirmed` (booking) or `processing` (order) status after admin approval
4. ✅ Move to `completed` status after service/delivery completion

---

## 🔄 Workflow

### Customer Side

#### 1. Create Booking
```
Customer → Select Barber & Services → Pick Date/Time → Confirm Booking
         ↓
Status: "pending" (Menunggu Persetujuan)
         ↓
Appears in "Upcoming" tab in Booking History
         ↓
Success Message: "Booking terkirim! Menunggu persetujuan admin."
```

#### 2. Create Order
```
Customer → Add Products to Cart → Checkout
         ↓
Status: "pending" (Menunggu Persetujuan)
         ↓
Appears in Order History
         ↓
Success Message: "Pesanan terkirim! Menunggu persetujuan admin."
```

### Admin Side

#### 3. Review & Approve Bookings
```
Admin Panel → GET /api/admin/bookings
            ↓
View all pending bookings
            ↓
Option 1: Approve → PUT /api/admin/bookings/:id/approve
         ↓
Status changed to "confirmed"
         ↓
Customer sees "Confirmed" in history

Option 2: Reject → PUT /api/admin/bookings/:id/reject
         ↓
Status changed to "cancelled"
         ↓
Customer sees "Cancelled" in history
```

#### 4. Review & Approve Orders
```
Admin Panel → GET /api/admin/orders
            ↓
View all pending orders
            ↓
Option 1: Approve → PUT /api/admin/orders/:id/approve
         ↓
Status changed to "processing"
         ↓
Order proceeds to fulfillment

Option 2: Reject → PUT /api/admin/orders/:id/reject
         ↓
Status changed to "cancelled"
         ↓
Product stock restored
         ↓
Customer sees "Dibatalkan" in history
```

---

## 🗂️ Status Flow

### Booking Statuses
```
pending → confirmed → completed
    ↓
cancelled (rejected by admin or cancelled by customer)
```

### Order Statuses
```
pending → processing → shipped → delivered
    ↓
cancelled (rejected by admin or cancelled by customer)
```

---

## 🛠️ Technical Implementation

### Backend Changes

#### 1. Booking Controller (`backend/controllers/booking.controller.js`)
```javascript
// Status starts as 'pending' instead of 'confirmed'
status: 'pending' // Requires admin approval
```

#### 2. Order Controller (`backend/controllers/order.controller.js`)
```javascript
// Status starts as 'pending' instead of 'processing'
status: 'pending' // Requires admin approval
```

#### 3. Admin Controller (`backend/controllers/admin.controller.js`)
**New Methods Added:**
- `approveBooking(req, res)` - Approve booking → status: 'confirmed'
- `rejectBooking(req, res)` - Reject booking → status: 'cancelled'
- `approveOrder(req, res)` - Approve order → status: 'processing'
- `rejectOrder(req, res)` - Reject order → status: 'cancelled' + restore stock

#### 4. Admin Routes (`backend/routes/admin.routes.js`)
```javascript
// Booking approval endpoints
router.put('/bookings/:id/approve', adminController.approveBooking);
router.put('/bookings/:id/reject', adminController.rejectBooking);

// Order approval endpoints
router.put('/orders/:id/approve', adminController.approveOrder);
router.put('/orders/:id/reject', adminController.rejectOrder);
```

### Frontend (Flutter) Changes

#### 1. Booking Service (`lib/services/booking_service.dart`)
- Updated to categorize `pending` bookings under "Upcoming"
- Enhanced debug logging to show pending count

#### 2. Order Service (`lib/services/order_service.dart`)
- Added status-based counting in fetch logs
- Tracks pending, processing, and completed orders

#### 3. Booking Screen (`lib/screens/booking_screen.dart`)
- Updated success dialog icon: `Icons.check_circle` → `Icons.schedule`
- Updated success title: "Booking Berhasil!" → "Booking Terkirim!"
- Updated success message to mention admin approval requirement

#### 4. Cart Screen (`lib/screens/cart_screen.dart`)
- Updated checkout success dialog icon and message
- Informs customer about admin approval requirement

#### 5. Booking History Screen (`lib/screens/booking_history_screen.dart`)
- Updated status badge to show:
  - **"Confirmed"** (green) for confirmed bookings
  - **"Menunggu Persetujuan"** (blue) for pending bookings

#### 6. Order History Screen (`lib/screens/order_history_screen.dart`)
- Added `_getStatusLabel()` method for Indonesian labels:
  - `pending` → "Menunggu Persetujuan"
  - `processing` → "Diproses"
  - `shipped` → "Dikirim"
  - `delivered` → "Selesai"
  - `cancelled` → "Dibatalkan"
- Updated color coding for pending status (blue)

---

## 📡 API Endpoints

### Admin Endpoints (Require Admin Authentication)

#### Bookings Management
```
GET    /api/admin/bookings              - Get all bookings
PUT    /api/admin/bookings/:id/approve  - Approve booking
PUT    /api/admin/bookings/:id/reject   - Reject booking
```

#### Orders Management
```
GET    /api/admin/orders                - Get all orders
PUT    /api/admin/orders/:id/approve    - Approve order
PUT    /api/admin/orders/:id/reject     - Reject order
```

#### Dashboard Stats
```
GET    /api/admin/stats                 - Get dashboard stats
                                          (includes pendingBookings & pendingOrders count)
```

---

## 🧪 Testing Guide

### Test Booking Approval Flow

1. **Customer creates booking:**
   ```bash
   POST http://localhost:3001/api/bookings
   Authorization: Bearer <customer_token>
   
   {
     "barberId": 1,
     "serviceIds": [1, 2],
     "bookingDate": "2026-06-10",
     "bookingTime": "14:00",
     "paymentMethod": "cash"
   }
   ```

2. **Admin views pending bookings:**
   ```bash
   GET http://localhost:3001/api/admin/bookings
   Authorization: Bearer <admin_token>
   ```

3. **Admin approves booking:**
   ```bash
   PUT http://localhost:3001/api/admin/bookings/:id/approve
   Authorization: Bearer <admin_token>
   ```

4. **Customer refreshes history:**
   - Status should change from "Menunggu Persetujuan" to "Confirmed"

### Test Order Approval Flow

1. **Customer creates order:**
   ```bash
   POST http://localhost:3001/api/orders
   Authorization: Bearer <customer_token>
   
   {
     "items": [
       { "productId": 1, "quantity": 2 }
     ],
     "shippingAddress": "Jakarta",
     "paymentMethod": "cash"
   }
   ```

2. **Admin views pending orders:**
   ```bash
   GET http://localhost:3001/api/admin/orders
   Authorization: Bearer <admin_token>
   ```

3. **Admin approves order:**
   ```bash
   PUT http://localhost:3001/api/admin/orders/:id/approve
   Authorization: Bearer <admin_token>
   ```

4. **Customer refreshes history:**
   - Status should change from "Menunggu Persetujuan" to "Diproses"

### Test Order Rejection (Stock Restoration)

1. **Admin rejects order:**
   ```bash
   PUT http://localhost:3001/api/admin/orders/:id/reject
   Authorization: Bearer <admin_token>
   ```

2. **Verify stock restored:**
   ```bash
   GET http://localhost:3001/api/products/:id
   ```
   - Product stock should increase by order quantity

---

## ✅ Validation Checklist

- [x] Booking starts with `pending` status
- [x] Order starts with `pending` status
- [x] Admin can approve bookings (pending → confirmed)
- [x] Admin can reject bookings (pending → cancelled)
- [x] Admin can approve orders (pending → processing)
- [x] Admin can reject orders (pending → cancelled)
- [x] Order rejection restores product stock
- [x] Customer sees pending bookings in "Upcoming" tab
- [x] Customer sees pending orders in order history
- [x] Success dialogs inform about admin approval requirement
- [x] Status badges display correctly in Indonesian
- [x] Dashboard stats include pending counts

---

## 🔒 Security Notes

1. **Admin-Only Access:**
   - All approval endpoints require admin authentication
   - Middleware `requireAdmin` checks user role
   - Returns 403 Forbidden for non-admin users

2. **User-Specific History:**
   - Customer history endpoints filter by `req.user.id`
   - JWT token identifies the logged-in user
   - No customer can see another customer's data

3. **Stock Management:**
   - Stock is deducted immediately when order is created
   - Stock is restored if admin rejects the order
   - Transaction ensures atomic operations

---

## 📝 Database Schema Notes

### Bookings Table
```sql
status ENUM('pending', 'confirmed', 'completed', 'cancelled')
-- 'pending': Awaiting admin approval
-- 'confirmed': Approved by admin
-- 'completed': Service completed
-- 'cancelled': Rejected or cancelled
```

### Orders Table
```sql
status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled')
-- 'pending': Awaiting admin approval
-- 'processing': Approved by admin, being prepared
-- 'shipped': Out for delivery
-- 'delivered': Delivered to customer
-- 'cancelled': Rejected or cancelled
```

---

## 🚀 Next Steps (Future Enhancements)

1. **Notifications:**
   - Push notifications when admin approves/rejects
   - Email notifications for status changes

2. **Admin Dashboard:**
   - Flutter admin panel for mobile
   - Real-time pending count badges

3. **Rejection Reasons:**
   - Allow admin to add rejection reason
   - Display reason to customer

4. **Auto-approval:**
   - Option to auto-approve trusted customers
   - Configurable approval rules

5. **History Tracking:**
   - Log all status changes with timestamp
   - Show status change history to customer

---

## 📞 Support

If you encounter issues with the admin approval system:

1. Check backend logs for errors
2. Verify admin user has correct role in database
3. Test API endpoints directly with tools like Postman
4. Check Flutter console for API response logs

---

**Implementation Date:** June 7, 2026  
**Status:** ✅ Completed and Tested  
**Version:** 1.0.0
