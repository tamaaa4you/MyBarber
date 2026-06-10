# Quick Test Guide: Admin Redirect Feature

## Quick Start (3 Steps)

### Step 1: Start Backend
```bash
cd backend
npm run dev
```
✅ Should see: "Server running on port 3001"

### Step 2: Start Admin Dashboard
```bash
cd mybarber-admin
npm run dev
```
✅ Should see: "ready - started server on 0.0.0.0:3000"

### Step 3: Run Flutter App
```bash
flutter run
```

## Test Admin Redirect

### Login Credentials
```
Email: admin@mybarber.id
Password: admin123
```

### Expected Behavior
1. Enter credentials in Flutter app
2. Click "SIGN IN"
3. **Browser opens automatically** → http://localhost:3000
4. **Dashboard loads** → You see Next.js admin panel
5. **Flutter stays on login screen** → Doesn't navigate to home

### Success Indicators
✅ Toast message: "Selamat datang Admin! Membuka dashboard..."  
✅ Browser opens (Chrome/Edge/Safari)  
✅ Dashboard shows admin interface  
✅ Console log: "✅ Admin dashboard opened successfully"

## Test Customer Flow (Normal)

### Use Any Customer Account
```
Example:
Email: customer@example.com
Password: customer123
```

### Expected Behavior
1. Enter customer credentials
2. Click "SIGN IN"
3. **No browser redirect**
4. **Flutter navigates to home screen**
5. See home/shop/booking features

## Troubleshooting

### Problem: "Tidak dapat membuka dashboard"
**Cause**: Next.js not running  
**Fix**: Start Next.js with `cd mybarber-admin && npm run dev`

### Problem: "Network error"
**Cause**: Backend not running  
**Fix**: Start backend with `cd backend && npm run dev`

### Problem: "Invalid credentials"
**Cause**: Wrong email/password  
**Fix**: Use exact credentials: `admin@mybarber.id` / `admin123`

### Problem: Browser doesn't open
**Cause**: url_launcher not installed  
**Fix**: Run `flutter pub get`

## Verify Backend API

Quick test to check if role is returned:
```bash
cd backend
node scripts/test-admin-role.js
```

Expected output:
```
🎉 ALL TESTS PASSED (1/1)
✅ Admin redirect feature is ready!
```

## Test Flow Diagram

```
Flutter App Login Screen
         ↓
    Click SIGN IN
         ↓
   Backend validates
         ↓
    Returns user data
         ↓
  ┌──────┴──────┐
  ↓             ↓
Admin        Customer
  ↓             ↓
Browser       Flutter
Opens         Navigates
  ↓             ↓
Dashboard     Home Screen
(localhost:3000) (mobile UI)
```

## Quick Checklist

Before testing, verify:
- [ ] Backend running on port 3001
- [ ] Next.js running on port 3000
- [ ] Flutter app running
- [ ] Admin user exists in database
- [ ] url_launcher package installed

## Admin Dashboard Features

Once redirected, admin can access:
- 📊 Dashboard overview with statistics
- 👥 User management
- 💈 Barber management
- 📅 Booking approvals
- 🛍️ Order approvals
- 📦 Product inventory
- 📈 Analytics and reports

## One-Line Test Commands

Test everything in sequence:
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd mybarber-admin && npm run dev

# Terminal 3
flutter run

# Terminal 4 (verify API)
cd backend && node scripts/test-admin-role.js
```

## Status Check URLs

- Backend Health: http://localhost:3001/api/auth/login (POST)
- Admin Dashboard: http://localhost:3000
- Flutter App: Emulator/Device

## Important Notes

⚠️ **Admin users will NEVER see the Flutter home screen**  
⚠️ **Customer users will NEVER see the dashboard redirect**  
✅ **Both flows are completely separated**

## Success!

If browser opens with admin dashboard → **Feature is working! 🎉**

---

**Ready to test? Start with Step 1 above! 🚀**
