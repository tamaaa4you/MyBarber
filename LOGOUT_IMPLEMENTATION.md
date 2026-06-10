# 🚪 LOGOUT IMPLEMENTATION - Complete Guide

## 📝 LANGKAH IMPLEMENTASI

### 1. Update main.dart

```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize SessionManager
  await SessionManager().init();
  
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    ),
  );
  
  runApp(const MyBarberApp());
}
```

### 2. Update profile_screen.dart - Logout Function

Ganti fungsi `_showLogoutDialog()` dengan:

```dart
void _showLogoutDialog() {
  showDialog(
    context: context,
    builder: (context) => AlertDialog(
      backgroundColor: AppColors.cardBackground,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      title: Row(
        children: [
          const Icon(Icons.logout, color: AppColors.error, size: 24),
          const SizedBox(width: 12),
          Text(
            'Logout',
            style: GoogleFonts.oswald(
              fontSize: 20,
              fontWeight: FontWeight.w700,
              color: AppColors.textPrimary,
            ),
          ),
        ],
      ),
      content: Text(
        'Apakah Anda yakin ingin keluar dari akun Anda?',
        style: GoogleFonts.poppins(
          fontSize: 13,
          color: AppColors.textSecondary,
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: Text(
            'Batal',
            style: GoogleFonts.poppins(
              fontSize: 13,
              color: AppColors.textSecondary,
            ),
          ),
        ),
        ElevatedButton(
          onPressed: () async {
            Navigator.pop(context); // Close dialog
            await _performLogout();
          },
          style: ElevatedButton.styleFrom(
            backgroundColor: AppColors.error,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
          ),
          child: Text(
            'Logout',
            style: GoogleFonts.poppins(
              fontSize: 13,
              fontWeight: FontWeight.w600,
              color: Colors.white,
            ),
          ),
        ),
      ],
    ),
  );
}

Future<void> _performLogout() async {
  try {
    // Show loading
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (context) => const Center(
        child: CircularProgressIndicator(color: AppColors.primary),
      ),
    );
    
    // Get services
    final bookingService = Provider.of<BookingService>(context, listen: false);
    final orderService = Provider.of<OrderService>(context, listen: false);
    final cartProvider = Provider.of<CartProvider>(context, listen: false);
    final notificationService = Provider.of<NotificationService>(context, listen: false);
    
    // Logout from API & clear session
    await AuthApiService.logout();
    
    // Clear all data
    bookingService.clearBookings();
    orderService.clearOrders();
    cartProvider.clearCart();
    notificationService.clearAll();
    
    debugPrint('✅ All data cleared');
    
    // Close loading dialog
    if (mounted) Navigator.pop(context);
    
    // Navigate to login and clear navigation stack
    if (mounted) {
      Navigator.pushNamedAndRemoveUntil(
        context,
        '/login',
        (route) => false, // Remove all previous routes
      );
      
      // Show success message
      Future.delayed(const Duration(milliseconds: 500), () {
        if (context.mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Logout berhasil'),
              backgroundColor: AppColors.success,
              duration: Duration(seconds: 2),
            ),
          );
        }
      });
    }
  } catch (e) {
    debugPrint('❌ Logout error: $e');
    
    // Close loading dialog
    if (mounted) Navigator.pop(context);
    
    // Show error message
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('Logout gagal: $e'),
          backgroundColor: AppColors.error,
        ),
      );
    }
  }
}
```

### 3. Add Imports to profile_screen.dart

```dart
import 'package:provider/provider.dart';
import '../services/auth_api_service.dart';
import '../services/booking_service.dart';
import '../services/order_service.dart';
import '../services/notification_service.dart';
import '../providers/cart_provider.dart';
```

---

## 🧪 TESTING STEPS

### Test 1: Basic Logout

```
1. Login dengan akun A
2. Klik Profile → Logout
3. Dialog muncul: "Apakah Anda yakin ingin keluar?"
4. Klik "Logout"
5. Loading indicator muncul
6. ✅ Navigate ke login screen
7. ✅ Tidak bisa back ke home (navigation stack cleared)
8. ✅ SnackBar: "Logout berhasil"
```

### Test 2: Data Cleared After Logout

```
1. Login dengan akun A
2. Buat 2 booking
3. Checkout 1 order
4. Add 3 items to cart
5. Cek ada 3 notifikasi
6. Logout
7. Login lagi dengan akun A
8. ✅ Booking history: Fetch dari API (data masih ada)
9. ✅ Order history: Fetch dari API (data masih ada)
10. ✅ Cart: KOSONG (cleared)
11. ✅ Notifications: KOSONG (cleared)
```

### Test 3: Login Akun Lain

```
1. Login dengan akun A (userA@gmail.com)
2. Buat 2 booking untuk akun A
3. Logout
4. Login dengan akun B (userB@gmail.com)
5. Cek Booking History
6. ✅ KOSONG (tidak ada booking akun A)
7. Buat 1 booking untuk akun B
8. Cek Booking History
9. ✅ Ada 1 booking (milik akun B)
10. Logout
11. Login lagi dengan akun A
12. Cek Booking History
13. ✅ Ada 2 booking (milik akun A, bukan akun B)
```

---

## 🔍 DEBUGGING

### Console Logs Saat Logout:

```
👋 Logging out user: John Doe
🔑 Token cleared
🗑️ Session cleared for user: John Doe
🗑️ Clearing all bookings
🗑️ Clearing all orders
🗑️ Cart cleared
🗑️ All notifications cleared
✅ All data cleared
```

### Console Logs Saat Login Lagi:

```
🔐 Logging in user: john@gmail.com
✅ User logged in successfully
📦 Session Info:
   Token: eyJhbGciOiJIUzI1NiIsInR5...
   User ID: 1
   User Name: John Doe
   User Email: john@gmail.com
   Is Logged In: true
📡 Fetching bookings for user ID: 1
✅ Fetched 2 upcoming, 1 completed bookings
📡 Fetching orders for user ID: 1
✅ Fetched 1 orders
✅ User data fetched successfully
```

---

## ✅ CHECKLIST IMPLEMENTASI

- [ ] Update main.dart: Initialize SessionManager
- [ ] Update profile_screen.dart: Add imports
- [ ] Update profile_screen.dart: Replace _showLogoutDialog()
- [ ] Update profile_screen.dart: Add _performLogout()
- [ ] Run: flutter pub get
- [ ] Test: Basic logout
- [ ] Test: Data cleared after logout
- [ ] Test: Login akun lain
- [ ] Test: Session persistence

---

## 🚀 QUICK START

```bash
# 1. Install dependencies
flutter pub get

# 2. Run app
flutter run -d chrome

# 3. Test logout flow
# - Login → Logout → Login lagi
# - Login akun A → Logout → Login akun B
```

---

**Status**: ✅ Ready to implement  
**Next**: Copy code ke profile_screen.dart & main.dart, lalu test

