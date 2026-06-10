# ✅ Testing Checklist - Booking & Order Fix

## Pre-Testing Setup

- [ ] Backend server is running on port 3001
  ```bash
  cd backend
  npm start
  ```

- [ ] XAMPP MySQL is running

- [ ] Database `mybarber_db` exists with seed data
  ```sql
  USE mybarber_db;
  SELECT COUNT(*) FROM bookings;
  SELECT COUNT(*) FROM orders;
  ```

- [ ] Admin dashboard is accessible at http://localhost:3000

- [ ] **Flutter app has been RESTARTED** (press 'R' or stop/start)

---

## Test 1: Authentication ✅

- [ ] Open Flutter app
- [ ] Go to Login screen
- [ ] Login with: `john@example.com` / `password123`
- [ ] Should see: Success message
- [ ] Should redirect to: Home screen
- [ ] Check console for: `✅ User logged in successfully`

**If failed**: Check backend logs and verify user exists in database

---

## Test 2: Booking Creation 📅

- [ ] From Home screen, select any barber
- [ ] Tap "Book Now" button
- [ ] **Step 1 - Select Services**:
  - [ ] Select at least 1 service (can select multiple)
  - [ ] Tap "Lanjut" button
- [ ] **Step 2 - Select Schedule**:
  - [ ] Pick a future date
  - [ ] Select a time slot (avoid red ones)
  - [ ] Tap "Lanjut" button
- [ ] **Step 3 - Confirmation**:
  - [ ] Review booking details
  - [ ] Tap "Konfirmasi Booking"
- [ ] Should see: Loading indicator
- [ ] Should see: Success dialog "Booking Terkirim!"
- [ ] Message should say: "Menunggu persetujuan admin"

### Verify Booking:

#### In Flutter App:
- [ ] Go to Profile → "My Bookings"
- [ ] New booking appears in list
- [ ] Status shows "Pending" (yellow/orange badge)
- [ ] Can see barber name, services, date, time

#### In Backend Console:
```
Check for these logs:
✅ POST /api/bookings 201
✅ 📡 Fetching bookings for user ID: 3
✅ ✅ Found X bookings for user 3
```

#### In Database:
```sql
SELECT b.*, u.name as user_name, br.name as barber_name 
FROM bookings b
LEFT JOIN users u ON b.user_id = u.id
LEFT JOIN barbers br ON b.barber_id = br.id
ORDER BY b.created_at DESC 
LIMIT 1;
```
- [ ] New booking exists
- [ ] user_id matches logged in user
- [ ] status = 'pending'
- [ ] service_ids contains service IDs
- [ ] booking_date and booking_time are correct

#### In Admin Dashboard:
- [ ] Open http://localhost:3000/bookings
- [ ] Login if needed: admin@mybarber.id / admin123
- [ ] New booking appears in list
- [ ] Shows correct customer name
- [ ] Shows correct barber name
- [ ] Status is "Pending"
- [ ] Can see "Approve" and "Reject" buttons

---

## Test 3: Order Creation 🛒

- [ ] From Flutter app, go to "Shop" tab
- [ ] Add at least 2 products to cart (tap + button)
- [ ] Verify cart badge shows correct count
- [ ] Tap cart icon (top right)
- [ ] Cart screen shows:
  - [ ] All added products
  - [ ] Correct quantities
  - [ ] Correct prices
  - [ ] Total amount
- [ ] Tap "Checkout" button
- [ ] Should see: Loading indicator
- [ ] Should see: Success dialog "Pesanan Terkirim!"
- [ ] Message should say: "Menunggu persetujuan admin"
- [ ] Cart should be cleared (empty)

### Verify Order:

#### In Flutter App:
- [ ] Go to Profile → "My Orders"
- [ ] New order appears in list
- [ ] Status shows "Pending" (yellow/orange badge)
- [ ] Can see order number (ORD-XXXXXXX)
- [ ] Can see total amount
- [ ] Can see product images and quantities

#### In Backend Console:
```
Check for these logs:
✅ POST /api/orders 201
✅ 📡 Fetching orders for user ID: 3
✅ ✅ Found X orders for user 3
```

#### In Database:
```sql
-- Check order
SELECT o.*, u.name as customer_name 
FROM orders o
LEFT JOIN users u ON o.user_id = u.id
ORDER BY o.created_at DESC 
LIMIT 1;

-- Check order items
SELECT oi.*, p.name as product_name, p.price as current_price
FROM order_items oi
LEFT JOIN products p ON oi.product_id = p.id
WHERE oi.order_id = (SELECT id FROM orders ORDER BY created_at DESC LIMIT 1);
```
- [ ] New order exists
- [ ] user_id matches logged in user
- [ ] status = 'pending'
- [ ] total_amount is correct
- [ ] order_number is unique (ORD-XXXXXXX format)
- [ ] order_items exist with correct products and quantities
- [ ] product stock has been decreased

#### In Admin Dashboard:
- [ ] Open http://localhost:3000/orders
- [ ] New order appears in list
- [ ] Shows correct customer name
- [ ] Shows order number
- [ ] Shows total amount
- [ ] Status is "Pending"
- [ ] Can see "Approve" and "Reject" buttons
- [ ] Can click to view order details with items

---

## Test 4: Admin Approval Workflow 👨‍💼

### Approve Booking:
- [ ] From admin dashboard, go to Bookings
- [ ] Find the test booking (pending status)
- [ ] Click "Approve" button
- [ ] Status changes to "Confirmed" (green)
- [ ] Refresh Flutter app "My Bookings"
- [ ] Booking status should be "Confirmed" (green badge)

### Approve Order:
- [ ] From admin dashboard, go to Orders
- [ ] Find the test order (pending status)
- [ ] Click "Approve" button
- [ ] Status changes to "Processing" (blue)
- [ ] Refresh Flutter app "My Orders"
- [ ] Order status should be "Processing" (blue badge)

### Reject Booking:
- [ ] Create another test booking
- [ ] In admin dashboard, click "Reject"
- [ ] Status changes to "Rejected" (red)
- [ ] In Flutter app, booking shows as "Cancelled"

### Reject Order:
- [ ] Create another test order
- [ ] In admin dashboard, click "Reject"
- [ ] Status changes to "Cancelled" (red)
- [ ] Product stock is restored
- [ ] In Flutter app, order shows as "Cancelled"

---

## Test 5: Filtering & Status Changes 🔍

### My Bookings Filters:
- [ ] Go to "My Bookings"
- [ ] Filter: All → Shows all bookings
- [ ] Filter: Pending → Shows only pending bookings
- [ ] Filter: Confirmed → Shows only confirmed bookings
- [ ] Filter: Completed → Shows only completed bookings
- [ ] Filter: Cancelled → Shows only cancelled bookings

### My Orders Filters:
- [ ] Go to "My Orders"
- [ ] Filter: All → Shows all orders
- [ ] Filter: Pending → Shows only pending orders
- [ ] Filter: Processing → Shows only processing orders
- [ ] Filter: Shipped → Shows only shipped orders
- [ ] Filter: Delivered → Shows only delivered orders
- [ ] Filter: Cancelled → Shows only cancelled orders

### Cancel Operations:
- [ ] Create a confirmed booking
- [ ] In "My Bookings", tap the booking
- [ ] Should see "Cancel" button
- [ ] Tap "Cancel" → Confirm
- [ ] Booking status changes to "Cancelled"

- [ ] Create a processing order
- [ ] In "My Orders", tap the order
- [ ] Should see "Cancel" button
- [ ] Tap "Cancel" → Confirm
- [ ] Order status changes to "Cancelled"
- [ ] Product stock is restored

---

## Test 6: Edge Cases & Error Handling ⚠️

### Booking Edge Cases:
- [ ] Try booking without selecting service
  - Should show: "Pilih minimal 1 layanan"
- [ ] Try booking without selecting time
  - Should show: "Pilih waktu terlebih dahulu"
- [ ] Try booking an unavailable time slot (red)
  - Should be disabled (can't select)

### Order Edge Cases:
- [ ] Try checkout with empty cart
  - Should show: Empty cart message
  - "Checkout" button should not be visible
- [ ] Add product to cart
- [ ] In MySQL, set product stock = 0
- [ ] Try checkout
  - Should show: "Insufficient stock" error

### Network Error Handling:
- [ ] Stop backend server
- [ ] Try creating booking
  - Should show: Connection error message
- [ ] Try creating order
  - Should show: Connection error message
- [ ] Start backend server
- [ ] Try again → Should work

---

## Test 7: Multiple Users 👥

### User 1 (john@example.com):
- [ ] Login as john@example.com
- [ ] Create 2 bookings
- [ ] Create 1 order
- [ ] Logout

### User 2 (jane@example.com):
- [ ] Login as jane@example.com
- [ ] Create 1 booking
- [ ] Create 2 orders
- [ ] Go to "My Bookings" → Should see only 1 booking (Jane's)
- [ ] Go to "My Orders" → Should see only 2 orders (Jane's)
- [ ] Should NOT see John's data

### Admin Check:
- [ ] Open admin dashboard
- [ ] Bookings page should show:
  - [ ] 2 bookings for John
  - [ ] 1 booking for Jane
  - [ ] Total: 3 bookings
- [ ] Orders page should show:
  - [ ] 1 order for John
  - [ ] 2 orders for Jane
  - [ ] Total: 3 orders

---

## Performance Check ⚡

- [ ] Creating booking takes < 2 seconds
- [ ] Creating order takes < 2 seconds
- [ ] Loading "My Bookings" takes < 1 second
- [ ] Loading "My Orders" takes < 1 second
- [ ] Admin dashboard loads data < 1 second
- [ ] No console errors in Flutter
- [ ] No console errors in backend
- [ ] No console errors in browser (admin dashboard)

---

## Final Verification ✅

### Database Integrity:
```sql
-- Check for orphaned records
SELECT COUNT(*) FROM bookings WHERE user_id NOT IN (SELECT id FROM users);
SELECT COUNT(*) FROM bookings WHERE barber_id NOT IN (SELECT id FROM barbers);
SELECT COUNT(*) FROM orders WHERE user_id NOT IN (SELECT id FROM users);
SELECT COUNT(*) FROM order_items WHERE order_id NOT IN (SELECT id FROM orders);
SELECT COUNT(*) FROM order_items WHERE product_id NOT IN (SELECT id FROM products);
```
All counts should be 0 (no orphaned records)

### API Endpoints Working:
- [ ] POST /api/bookings → 201 Created
- [ ] GET /api/bookings → 200 OK
- [ ] PUT /api/bookings/:id/cancel → 200 OK
- [ ] POST /api/orders → 201 Created
- [ ] GET /api/orders → 200 OK
- [ ] PUT /api/orders/:id/cancel → 200 OK

### Admin Operations:
- [ ] Approve booking → Status updates
- [ ] Reject booking → Status updates
- [ ] Approve order → Status updates
- [ ] Reject order → Status updates + stock restored

---

## Test Results Summary

**Date Tested**: ______________

**Tester**: ______________

| Test | Status | Notes |
|------|--------|-------|
| 1. Authentication | ⬜ Pass / ⬜ Fail | |
| 2. Booking Creation | ⬜ Pass / ⬜ Fail | |
| 3. Order Creation | ⬜ Pass / ⬜ Fail | |
| 4. Admin Approval | ⬜ Pass / ⬜ Fail | |
| 5. Filtering & Status | ⬜ Pass / ⬜ Fail | |
| 6. Edge Cases | ⬜ Pass / ⬜ Fail | |
| 7. Multiple Users | ⬜ Pass / ⬜ Fail | |
| 8. Performance | ⬜ Pass / ⬜ Fail | |
| 9. Database Integrity | ⬜ Pass / ⬜ Fail | |

**Overall Result**: ⬜ All Tests Passed ✅ / ⬜ Some Tests Failed ❌

**Issues Found**:
```
(List any issues here)
```

**Additional Notes**:
```
(Any additional observations)
```

---

## Quick Debug Commands

### Check Backend Logs:
```bash
cd backend
npm start
# Watch for POST /api/bookings and POST /api/orders
```

### Check Database:
```sql
-- Latest bookings
SELECT * FROM bookings ORDER BY created_at DESC LIMIT 5;

-- Latest orders
SELECT * FROM orders ORDER BY created_at DESC LIMIT 5;

-- Count by status
SELECT status, COUNT(*) FROM bookings GROUP BY status;
SELECT status, COUNT(*) FROM orders GROUP BY status;
```

### Check Flutter Logs:
```
Look for:
✅ 🔐 Using token: eyJhbGc...
✅ 📡 Creating booking to: http://localhost:3001/api/bookings
✅ 📥 Response status: 201
✅ 📥 Response body: {"success":true,...}
```

---

## ✅ READY TO TEST!

Start with **Test 1** (Authentication) and work through each test sequentially.

**Good luck!** 🚀
