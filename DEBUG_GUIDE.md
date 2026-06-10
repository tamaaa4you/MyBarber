# 🔍 Debug Guide - Booking Display Issues

**Updated:** June 10, 2026  
**Status:** Debugging Tools Added

---

## 🐛 Current Issues

1. ✅ **Admin "Invalid time value" error** - FIXED
2. ⚠️ **Flutter "Rp 0" price display** - Added debugging

---

## ✅ Fixes Applied

### Fix 1: Admin Dashboard Error Handling

**File:** `mybarber-admin/lib/utils.ts`

**Problem:** `formatDate()` crashed on invalid date values

**Solution:** Added error handling and validation
```typescript
export function formatDate(date: string | Date): string {
  if (!date) return '-'
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    // Check if date is valid
    if (isNaN(dateObj.getTime())) return date.toString()
    
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(dateObj)
  } catch (error) {
    return date.toString()
  }
}
```

**Result:**
- ✅ No more "Invalid time value" errors
- ✅ Invalid dates display as-is instead of crashing
- ✅ Valid dates format correctly: "15 Juni 2026"

---

### Fix 2: Flutter Debug Logging

**File:** `lib/screens/my_bookings_screen.dart`

**Added:** Debug logging to inspect API response

```dart
Future<void> _fetchBookings() async {
  try {
    final bookings = await BookingApiService.getUserBookings();
    
    // Debug: print booking data
    if (bookings.isNotEmpty) {
      debugPrint('📊 Sample booking data:');
      debugPrint('   Keys: ${bookings[0].keys.toList()}');
      debugPrint('   total_price: ${bookings[0]['total_price']}');
      debugPrint('   totalPrice: ${bookings[0]['totalPrice']}');
      debugPrint('   booking_date: ${bookings[0]['booking_date']}');
      debugPrint('   booking_time: ${bookings[0]['booking_time']}');
    }
    
    setState(() {
      _bookings = bookings;
      _loading = false;
    });
  } catch (e) {
    debugPrint('❌ Error fetching bookings: $e');
    // ...
  }
}
```

**Purpose:**
- See exact field names from API
- Check if `total_price` or `totalPrice` is used
- Verify data is actually returned

---

### Fix 3: Enhanced Price Display

**File:** `lib/screens/my_bookings_screen.dart`

**Updated:** Handle both field name formats
```dart
Text(
  'Rp ${_formatPrice(double.tryParse((booking['total_price'] ?? booking['totalPrice'] ?? '0').toString()) ?? 0)}',
  // ...
)
```

**Handles:**
- ✅ `total_price` (snake_case from backend)
- ✅ `totalPrice` (camelCase if Sequelize converts)
- ✅ `null` or missing field → defaults to 0

---

## 🔍 How to Debug

### Step 1: Check Flutter Console

**Run the app and go to My Bookings:**
```bash
cd d:\Flutter
flutter run
```

**Look for this in console:**
```
📊 Sample booking data:
   Keys: [id, user_id, barber_id, booking_date, booking_time, total_price, ...]
   total_price: 145000.00
   totalPrice: null
   booking_date: 2026-06-15
   booking_time: 10:00:00
```

### Step 2: Identify the Issue

**Case A: total_price has value**
```
total_price: 145000.00
```
→ Price should display correctly ✅

**Case B: total_price is null**
```
total_price: null
totalPrice: null
```
→ Problem is in backend (not calculating price) ❌

**Case C: Field name is different**
```
Keys: [id, user_id, ..., price, ...]
total_price: null
```
→ Backend using different field name ❌

---

## 🛠️ Common Issues & Solutions

### Issue 1: Admin Dashboard Error

**Error:** "Invalid time value" in formatDate

**Cause:** Trying to format null or invalid date string

**Fix Applied:** ✅
```typescript
if (!date) return '-'
if (isNaN(dateObj.getTime())) return date.toString()
```

**Test:**
1. Open admin dashboard: http://localhost:3000/bookings
2. Should not show any errors
3. Dates should display: "15 Juni 2026"

---

### Issue 2: Price Shows "Rp 0"

**Possible Causes:**

#### Cause A: Field Name Mismatch
```dart
// Backend sends: total_price
// Code looks for: totalPrice
```

**Solution:** ✅ Already handled both
```dart
booking['total_price'] ?? booking['totalPrice'] ?? '0'
```

#### Cause B: Backend Not Calculating Price
```javascript
// In booking.controller.js
totalPrice = 0; // ← Problem: not calculated
```

**Solution:** Check backend calculates from services

#### Cause C: Response Format Issue
```json
{
  "total_price": null  // ← Backend returns null
}
```

**Solution:** Ensure backend saves totalPrice

---

## 📊 Backend Response Expected Format

**Correct format:**
```json
{
  "success": true,
  "bookings": [
    {
      "id": 2,
      "user_id": 5,
      "barber_id": 1,
      "service_ids": "1,2",
      "booking_date": "2026-06-15",
      "booking_time": "10:00:00",
      "status": "pending",
      "total_price": "145000.00",  ← Should have value
      "total_duration": 75,
      "barber": {
        "id": 1,
        "name": "Ryan Adi",
        "specialty": "Senior Master",
        "image_url": "https://...",
        ...
      }
    }
  ]
}
```

---

## 🧪 Testing Steps

### Test 1: Admin Dashboard

**Steps:**
1. Start admin dev server:
   ```bash
   cd d:\Flutter\mybarber-admin
   npm run dev
   ```

2. Open: http://localhost:3000/bookings

3. Check console for errors

**Expected:**
- ✅ No "Invalid time value" errors
- ✅ Dates display: "15 Juni 2026"
- ✅ Times display: "10:00"

### Test 2: Flutter App Debug

**Steps:**
1. Start Flutter app:
   ```bash
   cd d:\Flutter
   flutter run
   ```

2. Login: john@example.com / password123

3. Go to Profile → My Bookings

4. Check console output

**Expected:**
```
📊 Sample booking data:
   Keys: [id, user_id, barber_id, ...]
   total_price: 145000.00  ← Should have value
   booking_date: 2026-06-15
   booking_time: 10:00:00
```

### Test 3: Visual Check

**In My Bookings screen:**

**Before fix:**
```
┌─────────────────────────┐
│ Ryan Adi                │
│                         │
│ 📅 (empty)              │
│ 🕐 (empty)              │
│ Rp 0                    │ ← Problem
└─────────────────────────┘
```

**After fix (expected):**
```
┌─────────────────────────┐
│ Ryan Adi                │
│ Senior Master           │
│ 📅 15 Juni 2026         │
│ 🕐 10:00                │
│ Rp 145.000              │ ← Should show
└─────────────────────────┘
```

---

## 🔧 If Price Still Shows "Rp 0"

### Check 1: Console Debug Output

Look for:
```
📊 Sample booking data:
   total_price: ???
```

### Check 2: Backend Logs

Start backend and create a booking:
```bash
cd d:\Flutter\backend
node server.js
```

Look for:
```
📝 Creating booking with data: {
  barberId: 1,
  serviceIds: [ 1, 2 ],
  ...
}
```

Check if booking is saved with totalPrice:
```sql
SELECT id, total_price FROM bookings WHERE id = ?;
```

### Check 3: Backend Controller

**File:** `backend/controllers/booking.controller.js`

**Verify calculation:**
```javascript
// Calculate total price from services
let totalPrice = 0;
for (const serviceId of serviceIdArray) {
  const service = await Service.findByPk(serviceId);
  totalPrice += parseFloat(service.price);
}

// Save booking
const booking = await Booking.create({
  userId,
  barberId,
  totalPrice,  // ← This should have value
  ...
});
```

---

## 📝 Files Modified (This Update)

| File | Change | Status |
|------|--------|--------|
| `mybarber-admin/lib/utils.ts` | Enhanced formatDate error handling | ✅ Fixed |
| `mybarber-admin/lib/utils.ts` | Enhanced formatTime validation | ✅ Fixed |
| `lib/screens/my_bookings_screen.dart` | Added debug logging | ✅ Added |
| `lib/screens/my_bookings_screen.dart` | Handle both field names for price | ✅ Fixed |
| `lib/screens/my_bookings_screen.dart` | Enhanced _formatDate error handling | ✅ Fixed |
| `lib/screens/my_bookings_screen.dart` | Enhanced _formatTime validation | ✅ Fixed |

---

## 🚀 Next Steps

1. **Restart admin dashboard** (if running):
   ```bash
   cd d:\Flutter\mybarber-admin
   # Stop current process (Ctrl+C)
   npm run dev
   ```

2. **Restart Flutter app**:
   ```bash
   cd d:\Flutter
   flutter run
   ```

3. **Check console output** for debug logs

4. **Report findings:**
   - What does `total_price` show in console?
   - Are dates/times displaying correctly?
   - What error messages appear (if any)?

---

## 📖 Related Documentation

- **DATE_TIME_FORMAT_FIX.md** - Original fix documentation
- **FORMAT_EXCEPTION_FIX.md** - FormatException fixes
- **FIXES_SUMMARY.md** - Complete overview
- **This guide** - Debugging tools and steps

---

**Admin Error:** ✅ FIXED (Invalid time value)  
**Flutter Debug:** ✅ ADDED (Logging for price)  
**Ready to Test:** YES  
**Restart Required:** YES (Both admin & Flutter)
