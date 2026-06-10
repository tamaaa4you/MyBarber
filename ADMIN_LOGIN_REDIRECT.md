# Admin Login Redirect Feature

## Overview
When an admin user logs in through the Flutter mobile app, they are automatically redirected to the Next.js Admin Dashboard instead of accessing the customer features.

## Implementation Details

### 1. Dependencies Added
- **url_launcher** (v6.3.2): Opens URLs in external browser
  - Added to `pubspec.yaml`
  - Installed successfully via `flutter pub get`

### 2. Login Flow

#### For Admin Users (role='admin'):
1. User enters credentials: `admin@mybarber.id` / `admin123`
2. Backend validates credentials and returns user data with `role: 'admin'`
3. Flutter app detects admin role
4. Shows success message: "Selamat datang Admin! Membuka dashboard..."
5. Opens Next.js dashboard at `http://localhost:3000` in external browser
6. Shows confirmation: "Dashboard admin telah dibuka di browser Anda"
7. Stays on login screen (doesn't navigate to Flutter home screen)

#### For Customer Users (role='customer'):
1. User enters credentials
2. Backend validates credentials and returns user data with `role: 'customer'`
3. Flutter app fetches user-specific data (bookings & orders)
4. Navigates to Flutter home screen (`/home`)
5. Shows success message: "Login berhasil!"

### 3. Modified Files

#### `pubspec.yaml`
```yaml
dependencies:
  url_launcher: ^6.2.5  # Added for opening admin dashboard
```

#### `lib/screens/login_screen.dart`
- **Import added**: `import 'package:url_launcher/url_launcher.dart';`
- **Modified `_login()` method**:
  - Checks `user['role']` after successful login
  - If `role == 'admin'`: Opens dashboard and returns early
  - If `role == 'customer'`: Continues with normal customer flow
- **Modified `_socialLogin()` method**:
  - Same role-based logic for Google Sign-In
  - Admins who sign in via Google are also redirected

### 4. Code Logic

```dart
// After successful login API call
if (result['user'] != null) {
  final user = result['user'];
  final userRole = user['role'] ?? 'customer';
  
  // Save user data
  UserData.saveUser(...);
  
  // Check if admin
  if (userRole == 'admin') {
    // Open dashboard in browser
    final Uri dashboardUrl = Uri.parse('http://localhost:3000');
    if (await canLaunchUrl(dashboardUrl)) {
      await launchUrl(dashboardUrl, mode: LaunchMode.externalApplication);
    }
    return; // Exit early - don't navigate to home
  }
}

// Continue normal flow for customers
await bookingService.fetchBookings();
await orderService.fetchOrders();
Navigator.pushReplacementNamed(context, '/home');
```

### 5. Error Handling

If the dashboard cannot be opened (Next.js not running):
- Shows error message: "Error: Tidak dapat membuka dashboard. Pastikan Next.js berjalan di localhost:3000"
- User remains on login screen
- Can try again after starting Next.js server

### 6. Prerequisites

For admin redirect to work:
1. ✅ Backend must be running on `http://localhost:3001`
2. ✅ Next.js admin dashboard must be running on `http://localhost:3000`
3. ✅ Admin user must exist in database with `role='admin'`
4. ✅ `url_launcher` package must be installed

## Testing Steps

### Test 1: Admin Login
1. Ensure backend is running: `cd backend && npm run dev`
2. Ensure Next.js is running: `cd mybarber-admin && npm run dev`
3. Run Flutter app: `flutter run`
4. Enter admin credentials:
   - Email: `admin@mybarber.id`
   - Password: `admin123`
5. Click "SIGN IN"
6. **Expected Result**:
   - Success message appears
   - Browser opens with admin dashboard at localhost:3000
   - User sees Next.js admin dashboard
   - Flutter app stays on login screen

### Test 2: Customer Login
1. Ensure backend is running
2. Run Flutter app
3. Enter customer credentials (any non-admin user)
4. Click "SIGN IN"
5. **Expected Result**:
   - Success message appears
   - Flutter app navigates to home screen
   - User can see home, shop, booking features
   - No browser redirect

### Test 3: Admin Google Sign-In
1. Ensure backend and Next.js are running
2. Run Flutter app
3. Click "Google" sign-in button
4. Sign in with Google account linked to admin role
5. **Expected Result**:
   - Success message appears
   - Browser opens with admin dashboard
   - Flutter app stays on login screen

### Test 4: Error Handling (Next.js Not Running)
1. Ensure backend is running
2. **Stop Next.js dashboard** (Ctrl+C in terminal)
3. Run Flutter app
4. Enter admin credentials
5. Click "SIGN IN"
6. **Expected Result**:
   - Error message: "Error: Tidak dapat membuka dashboard..."
   - User remains on login screen
   - Can start Next.js and try again

## Admin Credentials

```
Email: admin@mybarber.id
Password: admin123
```

## Dashboard URL

```
http://localhost:3000
```

## Benefits

1. **Security**: Admins don't access customer features in mobile app
2. **User Experience**: Admins use full-featured web dashboard
3. **Separation of Concerns**: Admin and customer interfaces completely separated
4. **Flexibility**: Easy to update dashboard URL in future (e.g., production URL)

## Future Enhancements

1. Make dashboard URL configurable via environment variable
2. Add option to remember admin preference (always open dashboard)
3. Support production dashboard URL (e.g., https://admin.mybarber.id)
4. Add deep linking to specific dashboard pages
5. Implement admin logout from Flutter app

## Notes

- Admin users cannot access Flutter customer features (home, shop, booking)
- If admin needs to test customer features, they should create a separate customer account
- Dashboard opens in **external browser** (not in-app browser) for full functionality
- Admin session is managed by Next.js (separate from Flutter session)

## Status

✅ **IMPLEMENTED AND READY TO TEST**

All changes have been made and the feature is ready for testing with the admin credentials provided above.
