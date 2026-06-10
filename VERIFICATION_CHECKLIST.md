# Verification Checklist - Admin Redirect Feature ✅

## 📋 Quick Verification Steps

Use this checklist to verify the admin redirect feature is working correctly.

---

## 1️⃣ Prerequisites Check

### Backend Server
```bash
cd backend
npm run dev
```
- [ ] Server starts without errors
- [ ] Console shows: "✅ Database connected"
- [ ] Console shows: "Server running on port 3001"

### Admin Dashboard
```bash
cd mybarber-admin
npm run dev
```
- [ ] Next.js compiles successfully
- [ ] Console shows: "ready - started server on 0.0.0.0:3000"
- [ ] Can access http://localhost:3000 in browser

### Flutter Dependencies
```bash
flutter pub get
```
- [ ] All dependencies resolve
- [ ] `url_launcher` package installed
- [ ] No error messages

---

## 2️⃣ Code Verification

### Check pubspec.yaml
```yaml
dependencies:
  url_launcher: ^6.2.5  ← Should be present
```
- [ ] url_launcher is listed in dependencies

### Check login_screen.dart
```dart
import 'package:url_launcher/url_launcher.dart';  ← Should be imported
```
- [ ] url_launcher import exists
- [ ] _login() method checks user role
- [ ] launchUrl() is called for admin users

### Check Backend User Model
```javascript
role: {
  type: DataTypes.ENUM('customer', 'admin'),
  defaultValue: 'customer'
}
```
- [ ] Role field exists in User model
- [ ] ENUM includes 'admin' value

---

## 3️⃣ Database Verification

### Check Admin User Exists
```sql
SELECT id, name, email, role, is_active 
FROM users 
WHERE role = 'admin';
```

Expected Result:
```
id: 2147483647
name: Admin MyBarber
email: admin@mybarber.id
role: admin
is_active: 1
```
- [ ] Admin user exists
- [ ] Role is set to 'admin'
- [ ] Account is active

---

## 4️⃣ API Test

### Run Test Script
```bash
cd backend
node scripts/test-admin-role.js
```

Expected Output:
```
🔐 Testing Admin Login Response
===================================

✓ Admin login successful
✓ User object exists
✓ Role field exists: "admin"
✓ Role is correctly set to "admin"

🎉 ALL TESTS PASSED (1/1)
✅ Admin redirect feature is ready!
```

- [ ] All tests pass
- [ ] Role field is returned
- [ ] Role value is "admin"

---

## 5️⃣ Manual Testing - Admin Flow

### Test 1: Admin Login (Email/Password)

**Steps:**
1. Run Flutter app: `flutter run`
2. On login screen, enter:
   - Email: `admin@mybarber.id`
   - Password: `admin123`
3. Click "SIGN IN"

**Expected Results:**
- [ ] Loading indicator appears briefly
- [ ] Success toast: "Selamat datang Admin! Membuka dashboard..."
- [ ] Browser opens automatically (Chrome/Edge/Safari)
- [ ] Dashboard loads at http://localhost:3000
- [ ] Second toast: "Dashboard admin telah dibuka di browser Anda"
- [ ] Flutter app stays on login screen (doesn't navigate to home)
- [ ] Console log: "✅ Admin dashboard opened successfully"

**If browser doesn't open:**
- [ ] Check error toast message
- [ ] Verify Next.js is running
- [ ] Check console for errors

### Test 2: Admin Login (Google Sign-In)

**Steps:**
1. On login screen, click "Google" button
2. Sign in with Google account linked to admin role
3. Complete Google authentication

**Expected Results:**
- [ ] Google sign-in popup appears
- [ ] Success authentication
- [ ] Browser opens with dashboard
- [ ] Flutter stays on login screen

---

## 6️⃣ Manual Testing - Customer Flow

### Test 3: Customer Login

**Steps:**
1. On login screen, enter customer credentials:
   - Email: (any customer email)
   - Password: (corresponding password)
2. Click "SIGN IN"

**Expected Results:**
- [ ] Loading indicator appears briefly
- [ ] Success toast: "Login berhasil!"
- [ ] **NO browser redirect** (this is critical!)
- [ ] Flutter navigates to home screen
- [ ] Bottom navigation bar visible
- [ ] Can see home content (services, products)
- [ ] Console log: "✅ User data fetched successfully"

---

## 7️⃣ Error Handling Tests

### Test 4: Dashboard Not Running

**Setup:**
1. Stop Next.js dashboard (Ctrl+C)
2. Keep backend running

**Steps:**
1. Login as admin: `admin@mybarber.id` / `admin123`
2. Click "SIGN IN"

**Expected Results:**
- [ ] Error toast appears
- [ ] Message: "Error: Tidak dapat membuka dashboard. Pastikan Next.js berjalan di localhost:3000"
- [ ] User stays on login screen
- [ ] Can try again after starting Next.js

### Test 5: Backend Not Running

**Setup:**
1. Stop backend server (Ctrl+C)

**Steps:**
1. Try to login with any credentials
2. Click "SIGN IN"

**Expected Results:**
- [ ] Error toast appears
- [ ] Message: "Tidak dapat terhubung ke server..."
- [ ] User stays on login screen

### Test 6: Invalid Credentials

**Steps:**
1. Enter: `admin@mybarber.id` / `wrongpassword`
2. Click "SIGN IN"

**Expected Results:**
- [ ] Error toast appears
- [ ] Message: "Email atau password salah. Silakan coba lagi."
- [ ] User stays on login screen

---

## 8️⃣ Console Log Verification

### Admin Login - Expected Logs
```
🔐 Login request received: { email: 'admin@mybarber.id' }
✅ Login successful: admin@mybarber.id
✅ User data saved to UserData: Admin MyBarber (Role: admin)
🔐 Admin detected - redirecting to dashboard...
✅ Admin dashboard opened successfully
```

### Customer Login - Expected Logs
```
🔐 Login request received: { email: 'customer@example.com' }
✅ Login successful: customer@example.com
✅ User data saved to UserData: John Doe (Role: customer)
📡 Fetching user-specific data...
✅ User data fetched successfully
```

- [ ] Admin logs show role detection
- [ ] Admin logs show dashboard redirect
- [ ] Customer logs show normal flow
- [ ] No error messages in console

---

## 9️⃣ Browser Verification

### After Admin Login

**In Browser (localhost:3000):**
- [ ] Admin dashboard loads successfully
- [ ] Can see navigation sidebar
- [ ] Can see dashboard statistics
- [ ] Can navigate to Users page
- [ ] Can navigate to Bookings page
- [ ] Can navigate to Orders page
- [ ] JWT token is stored (check localStorage)

**In Flutter App:**
- [ ] Still on login screen
- [ ] No customer features visible
- [ ] Can logout or close app

---

## 🔟 Role-Based Access Test

### Admin User
- [ ] ✅ Can access web dashboard
- [ ] ❌ Cannot access Flutter home screen
- [ ] ❌ Cannot make bookings in Flutter app
- [ ] ❌ Cannot shop in Flutter app

### Customer User
- [ ] ✅ Can access Flutter home screen
- [ ] ✅ Can make bookings
- [ ] ✅ Can shop products
- [ ] ❌ Cannot access admin dashboard
- [ ] ❌ Browser doesn't open on login

---

## 📊 Final Verification Checklist

### Code Changes
- [x] url_launcher added to pubspec.yaml
- [x] url_launcher imported in login_screen.dart
- [x] Role detection added to _login() method
- [x] Role detection added to _socialLogin() method
- [x] Browser redirect implemented
- [x] Error handling implemented

### Backend Verification
- [x] User model has role field
- [x] Auth controller returns user with role
- [x] Admin user exists in database
- [x] API test passes

### Functionality Tests
- [ ] Admin login opens dashboard ✅
- [ ] Customer login goes to home ✅
- [ ] Google Sign-In works for admin ✅
- [ ] Error handling works ✅
- [ ] Console logs are correct ✅

### Documentation
- [x] ADMIN_LOGIN_REDIRECT.md created
- [x] TASK_10_ADMIN_REDIRECT_COMPLETE.md created
- [x] QUICK_TEST_ADMIN_REDIRECT.md created
- [x] ADMIN_REDIRECT_FLOW.md created
- [x] IMPLEMENTATION_SUMMARY.md created
- [x] VERIFICATION_CHECKLIST.md created
- [x] Test script created

---

## ✅ Sign-Off

After completing all checks above:

**Feature Status**: 
- [ ] All prerequisites met
- [ ] Code verified
- [ ] Database verified
- [ ] API tests passed
- [ ] Manual tests passed
- [ ] Error handling verified
- [ ] Documentation complete

**Ready for Production**: ☐ YES  ☐ NO

**Tested By**: _________________

**Test Date**: _________________

**Notes**: 
_________________________________________
_________________________________________
_________________________________________

---

## 🆘 Troubleshooting Reference

| Problem | Solution |
|---------|----------|
| Browser doesn't open | Check Next.js is running on port 3000 |
| Network error | Check backend is running on port 3001 |
| Invalid credentials | Verify admin@mybarber.id / admin123 |
| url_launcher not found | Run `flutter pub get` |
| Role not detected | Check backend returns role field |
| Dashboard 404 | Verify Next.js built successfully |

---

## 📞 Quick Commands

```bash
# Start backend
cd backend && npm run dev

# Start dashboard
cd mybarber-admin && npm run dev

# Run Flutter
flutter run

# Test API
cd backend && node scripts/test-admin-role.js

# Clean Flutter
flutter clean && flutter pub get
```

---

**Use this checklist every time you test the feature! ✅**
