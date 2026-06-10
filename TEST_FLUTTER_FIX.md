# 🧪 Flutter App - Test Instructions

## ✅ Fixes Applied

1. **Token Restoration on App Start** - Token now restored from SessionManager to ApiService
2. **Booking Controller Null Check** - Backend no longer crashes on invalid serviceIds
3. **Backend Running** - Server is active on port 3001

---

## 📱 How to Test in Flutter App

### Step 1: Restart Flutter App
**Important:** You MUST restart the Flutter app for the fix to take effect!

```bash
# Stop current Flutter app (press 'q' in terminal or stop from IDE)
# Then restart:
flutter run
```

Or if using hot reload, use:
```bash
# Full restart
Press 'R' in Flutter terminal
```

### Step 2: Login
Use the test account:
- **Email:** `john@example.com`
- **Password:** `password123`

This account (User ID: 5) already has 2 bookings in the system.

### Step 3: Check Existing Bookings
1. Navigate to Profile → **My Bookings**
2. You should see **2 existing bookings**
3. One of them:
   - Barber: Ryan Adi
   - Date: June 15, 2026
   - Time: 14:30
   - Status: Pending

### Step 4: Create New Booking
1. Go to Home screen
2. Select any barber
3. Click "Book Now"
4. Select services (you can select multiple)
5. Choose date and time
6. Complete the booking

**Expected Result:**
- ✅ Success dialog: "Booking Terkirim!"
- ✅ Message: "Booking berhasil dibuat. Menunggu persetujuan admin."
- ✅ Booking appears in "My Bookings" immediately

### Step 5: Restart App (Critical Test!)
1. **Close the Flutter app completely**
2. **Restart the app**
3. You should be **automatically logged in** (no login screen)
4. Go to Profile → **My Bookings**
5. Your booking should **still be there**

### Step 6: Create Order (Optional)
1. Go to Shop tab
2. Add products to cart
3. Go to cart and checkout
4. Go to Profile → **My Orders**
5. Verify order appears

---

## 🔍 What to Look For

### ✅ Success Indicators

**In Flutter Debug Console:**
```
📦 SessionManager initialized
🔄 Token restored from SessionManager        ← This is the fix!
🔑 Token saved: eyJhbGciOiJIUzI1NiIs...
📅 Creating booking...
   Barber ID: 1
   Service IDs: [1, 2]
✅ Booking created successfully
📡 Fetching bookings for user ID: 5
✅ Fetched 2 upcoming, 0 completed bookings
```

**In Backend Console:**
```
📝 Creating booking with data: {
  barberId: 1,
  serviceIds: [ 1, 2 ],
  bookingDate: '2026-06-15',
  bookingTime: '14:30:00',
  userId: 5
}
✅ Found 2 bookings for user 5
```

### ❌ Error Indicators (Should NOT appear)

**Token Missing:**
```
❌ No token found - API call will fail
❌ 401 Unauthorized
```

**Backend Crash:**
```
❌ TypeError: Cannot read properties of undefined (reading 'split')
```

**Empty Bookings After Restart:**
```
📡 Response Body: {"success":true,"bookings":[]}
✅ Fetched 0 upcoming
```

---

## 🐛 Troubleshooting

### Issue: Bookings disappear after restart

**Cause:** Flutter app not restarted properly, still using old code

**Solution:**
1. Stop Flutter app completely
2. Run `flutter clean` (optional, but recommended)
3. Run `flutter run` again

### Issue: "Failed to create booking"

**Check 1 - Backend running?**
```bash
# Check if backend is running
curl http://localhost:3001/health
```

**Check 2 - User logged in?**
Look for this in Flutter console:
```
🔑 Token saved: ...
```

**Check 3 - Backend logs**
Look for error in backend terminal

### Issue: 401 Unauthorized

**Cause:** Token not being sent or expired

**Solution:**
1. Logout from app
2. Login again
3. Try booking again

### Issue: Bookings show in admin but not in app

**Cause:** User ID mismatch - you're logged in as different user

**Check:** 
- Backend log shows: "Fetching bookings for user ID: X"
- Admin shows booking for "User ID: Y"
- If X ≠ Y, then login as the correct user

---

## 🎯 Test Checklist

Use this checklist to verify everything works:

- [ ] Backend running on port 3001
- [ ] Flutter app restarted (not just hot reload)
- [ ] Login successful with john@example.com
- [ ] See 2 existing bookings in "My Bookings"
- [ ] Create new booking successfully
- [ ] New booking appears in "My Bookings"
- [ ] **Close app completely**
- [ ] **Restart app**
- [ ] Automatically logged in (no login screen)
- [ ] All bookings still visible in "My Bookings"
- [ ] Can create another booking without re-login
- [ ] Booking visible in admin dashboard

---

## 📞 Test Accounts

### Customer Accounts
```
Email: john@example.com
Password: password123
User ID: 5
Status: Has 2 existing bookings
```

```
Email: jane.smith@example.com
Password: password123
User ID: 1
Status: Fresh account
```

### Admin Account
```
Email: admin@mybarber.id
Password: admin123
URL: http://localhost:3001/admin
```

---

## 🚀 Quick Start Commands

### Start Backend (if not running)
```bash
cd d:\Flutter\backend
node server.js
```

### Start Flutter App
```bash
cd d:\Flutter
flutter run
```

### Check Backend Health
```bash
curl http://localhost:3001/health
```

### View Backend Logs
Look for:
- ✅ Login successful
- 📝 Creating booking with data
- ✅ Found X bookings for user Y

---

## ✨ Expected User Experience

### Before Fix ❌
1. User creates booking ✅
2. Booking visible ✅
3. **App restarted** ❌
4. Bookings disappeared ❌
5. Must login again ❌

### After Fix ✅
1. User creates booking ✅
2. Booking visible ✅
3. **App restarted** ✅
4. **Bookings still visible** ✅
5. **No re-login needed** ✅

---

**Last Updated:** June 10, 2026  
**Backend Status:** ✅ Running on port 3001  
**Test Account:** john@example.com / password123  
**User ID:** 5 (has 2 existing bookings)
