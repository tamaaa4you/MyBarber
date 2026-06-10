# Testing Admin Auto-Login

## Summary of Changes

### ✅ What Was Fixed
1. **Middleware Issue**: `/auto-login` was being redirected to `/login` because it wasn't marked as a public path
2. **Cookie Setting**: Auto-login page now sets cookie properly for middleware
3. **Enhanced Logging**: Added comprehensive logging to track the entire flow

### 📁 Files Modified
1. `mybarber-admin/middleware.ts` - Added `/auto-login` to public paths
2. `mybarber-admin/app/auto-login/page.tsx` - Enhanced with logging and cookie setting
3. `lib/screens/login_screen.dart` - Enhanced Flutter logging

## How to Test

### Step 1: Ensure Servers Are Running

**Backend (Port 3001):**
```bash
cd backend
npm run dev
```

**Next.js Dashboard (Port 3000):**
```bash
cd mybarber-admin
npm run dev
```

### Step 2: Restart Flutter App
**Important**: Hot reload (`r`) may not be enough. Do a full restart:
- Press `R` (capital R) in Flutter terminal, or
- Stop and restart the Flutter app completely

### Step 3: Test Admin Login

1. Open Flutter app
2. Go to Login screen
3. Enter admin credentials:
   - **Email**: `admin@mybarber.id`
   - **Password**: `admin123`
4. Press "SIGN IN"

### Expected Behavior

#### In Flutter Console:
```
🔐 Admin detected - opening dashboard with token...
📦 JWT Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
🔗 Dashboard URL: http://localhost:3000/auto-login?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
✅ Admin dashboard opened with JWT token
```

#### In Flutter App:
- Green snackbar: "Selamat datang Admin! Membuka dashboard..."
- Browser should open automatically
- Another snackbar: "Dashboard admin telah dibuka. Anda akan login otomatis."

#### In Browser:
1. **Auto-Login Page** (shows for ~2 seconds):
   - Loading spinner with "Memverifikasi Token"
   - Then checkmark with "Login Berhasil!"

2. **Dashboard** (redirects automatically):
   - Full admin dashboard with sidebar
   - Shows stats, graphs, and data
   - User info in top-right corner

#### In Browser Console (F12):
```javascript
🔍 Auto-login started
📦 JWT Token: Present
🔐 Verifying JWT token with backend...
✅ Backend response: {success: true, user: {...}}
👤 User data: {id: 1, email: "admin@mybarber.id", role: "admin"}
🎭 User role: admin
✅ Admin verified, logging in...
✅ Login successful, redirecting to dashboard...
```

#### In Backend Console:
```
🔐 Login request received: { email: 'admin@mybarber.id' }
✅ Login successful: admin@mybarber.id
```

## Troubleshooting

### Issue 1: Still Redirecting to Login Page

**Solution**:
1. Make sure you **restarted** Next.js server (not just saved files)
2. Clear browser cache and cookies:
   - Chrome: Ctrl+Shift+Del → Check "Cookies" → Clear data
   - Or use Incognito/Private mode
3. Check middleware.ts was saved correctly with `isAutoLoginPage` variable

**Verify**:
```bash
# Test auto-login page is accessible
curl http://localhost:3000/auto-login
# Should return 200 OK with HTML content
```

### Issue 2: "Token tidak valid" Error

**Possible Causes**:
- Backend not running on port 3001
- JWT_SECRET mismatch between login and verification
- Token expired (check JWT expiration in backend/.env)

**Solutions**:
1. Check backend is running:
   ```bash
   curl http://localhost:3001/api/auth/me -H "Authorization: Bearer YOUR_TOKEN"
   ```

2. Check `.env` file:
   ```
   JWT_SECRET=your-secret-key-here
   JWT_EXPIRES_IN=7d
   ```

3. Generate a test token and verify:
   ```bash
   cd backend
   node scripts/quick-test-jwt.js
   ```

### Issue 3: Browser Doesn't Open

**Solutions**:
1. Check Flutter app was fully restarted (not just hot reloaded)
2. Verify `url_launcher` package is installed:
   ```bash
   flutter pub get
   ```
3. Try manually opening the URL from Flutter console output

### Issue 4: Dashboard Shows But No Data

**Solutions**:
1. Check cookie was set - in Browser Console:
   ```javascript
   document.cookie
   // Should include: token=eyJhbGc...
   ```

2. Check localStorage - in Browser Console:
   ```javascript
   localStorage.getItem('token')
   localStorage.getItem('user')
   // Both should have values
   ```

3. Check Network tab (F12) for failed API requests

### Issue 5: Console Shows "Access Denied"

**Possible Cause**: User is not admin role

**Solutions**:
1. Check user role in database:
   ```sql
   SELECT id, email, role FROM users WHERE email = 'admin@mybarber.id';
   ```

2. If role is not 'admin', update it:
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'admin@mybarber.id';
   ```

## Manual Testing of Individual Components

### Test 1: Backend /me Endpoint
```bash
# First, login to get token
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mybarber.id","password":"admin123"}'

# Copy the token from response, then:
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Should return:
# {"success":true,"user":{"id":1,"email":"admin@mybarber.id","role":"admin",...}}
```

### Test 2: Auto-Login Page Accessibility
```bash
# Should return 200 OK
curl -I http://localhost:3000/auto-login
```

### Test 3: Full Auto-Login Flow
```bash
# Get token
TOKEN=$(curl -s -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mybarber.id","password":"admin123"}' \
  | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

echo "Token: $TOKEN"

# Open in browser
start http://localhost:3000/auto-login?jwt=$TOKEN
```

## Success Criteria

✅ Flutter app detects admin login
✅ Browser opens automatically
✅ Auto-login page loads (not redirected to /login)
✅ Token is verified with backend
✅ User role is checked (admin only)
✅ Cookie is set
✅ Store is updated
✅ Redirects to dashboard
✅ Dashboard loads with data
✅ User can navigate admin pages

## Next Steps After Success

1. **Remove Debug Logs**: Clean up excessive console.logs for production
2. **Add Error Tracking**: Implement Sentry or similar for production errors
3. **Token Refresh**: Add automatic token refresh mechanism
4. **Session Timeout**: Implement auto-logout after inactivity
5. **Security Audit**: Review token passing via URL (consider alternatives)

## Contact

If issues persist, check:
1. All log files mentioned above
2. Network tab in browser DevTools
3. Flutter app console output
4. Backend server logs

Provide all logs when reporting issues.
