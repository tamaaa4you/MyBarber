# 🔧 Fix Next.js Admin Dashboard Error

## 🔍 Problem Identified

Dari screenshot error di analytics page:
```
Call Stack:
- settle
- XMLHttpRequest.onLoadend
- Axios.request
- async fetchAnalytics
```

Error terjadi saat fetch data analytics dari backend.

## 📋 System Architecture

Kamu punya **2 Admin Dashboards**:

### 1. **HTML Admin Panel** (Simple)
- Location: `backend/public/admin/`
- URL: http://localhost:3001/admin/
- Tech: Vanilla JavaScript + HTML
- ✅ Working dengan auto-login

### 2. **Next.js Admin Dashboard** (Advanced)
- Location: `mybarber-admin/`
- URL: http://localhost:3000
- Tech: Next.js + TypeScript + Tailwind + Redux
- ❌ Error di analytics page

---

## ✅ Solution

### Step 1: Verify Environment Variables

File: `mybarber-admin/.env.local`

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# App Config
NEXT_PUBLIC_APP_NAME=MyBarber Admin Dashboard
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

✅ Sudah benar!

### Step 2: Restart Next.js Dev Server

**PENTING:** Next.js perlu restart setelah `.env` changes!

```bash
# Stop Next.js (Ctrl+C di terminal)
# Lalu start lagi:

cd mybarber-admin
npm run dev
```

### Step 3: Verify Backend Running

```bash
# Di terminal terpisah:
cd backend
npm start

# Harusnya show:
# ✅ Server running on port 3001
```

### Step 4: Clear Browser Cache

```
1. Buka DevTools (F12)
2. Right-click Reload button
3. Pilih "Empty Cache and Hard Reload"
```

### Step 5: Test Analytics Page

```
1. Open: http://localhost:3000
2. Login
3. Navigate to Analytics
4. Should load without errors ✅
```

---

## 🔍 Troubleshooting

### Error: "Network Error" / "Connection Refused"

**Cause:** Backend tidak running

**Fix:**
```bash
cd backend
npm start
```

### Error: "401 Unauthorized"

**Cause:** Token expired atau tidak ada

**Fix:**
1. Logout
2. Login lagi
3. Token baru akan tersimpan

### Error: "CORS Policy"

**Cause:** CORS not configured

**Fix:** Check `backend/server.js`:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
```

### Error: Still shows port 3000 in requests

**Cause:** Environment variable not loaded

**Fix:**
1. **Completely stop** Next.js dev server (Ctrl+C)
2. **Delete** `.next/` folder: `rm -rf mybarber-admin/.next`
3. **Restart:** `npm run dev`

---

## 📊 Check If It's Working

### 1. Check Backend API:
```bash
# In browser or curl:
curl http://localhost:3001/api/admin/stats
```

Should return:
```json
{
  "success": true,
  "stats": {
    "totalBookings": 0,
    "totalOrders": 2,
    "totalUsers": 2,
    ...
  }
}
```

### 2. Check Next.js Build:
```bash
cd mybarber-admin
npm run build

# Should build successfully
```

### 3. Check Console:
Open DevTools → Console tab

Should see requests to:
```
http://localhost:3001/api/analytics/...
                  ^^^^
                  Port 3001 ✅
```

NOT:
```
http://localhost:3000/api/...
                  ^^^^
                  Port 3000 ❌
```

---

## 🎯 Which Admin Dashboard to Use?

### HTML Admin Panel (Simple)
**URL:** http://localhost:3001/admin/
**Pros:**
- ✅ Simple & lightweight
- ✅ Auto-login working
- ✅ Fast load time
- ✅ No build required

**Cons:**
- ❌ Basic UI
- ❌ Limited features
- ❌ No TypeScript

**Use for:** Quick admin tasks, testing

---

### Next.js Admin Dashboard (Advanced)
**URL:** http://localhost:3000
**Pros:**
- ✅ Modern UI (Tailwind + shadcn)
- ✅ TypeScript
- ✅ Advanced features (charts, analytics)
- ✅ Better UX
- ✅ Redux state management

**Cons:**
- ❌ Requires build/dev server
- ❌ Slower initial load
- ❌ More complex

**Use for:** Production, advanced features

---

## 🚀 Quick Fix Commands

```bash
# Terminal 1: Backend
cd backend
npm start

# Terminal 2: Next.js Admin
cd mybarber-admin
rm -rf .next
npm run dev

# Terminal 3: Flutter App (optional)
flutter run -d chrome
```

---

## ✅ Final Checklist

- [ ] Backend running on port 3001
- [ ] `.env.local` has correct API_URL
- [ ] Next.js dev server restarted
- [ ] Browser cache cleared
- [ ] Analytics page loads without errors
- [ ] All API requests go to port 3001

---

## 💡 Recommendation

**For Now:** Use **HTML Admin Panel** (http://localhost:3001/admin/)
- Sudah working
- Auto-login functional
- All CRUD operations work
- Lighter & faster

**Later:** Fix & use **Next.js Dashboard** when needed for:
- Advanced analytics
- Better UI/UX
- Production deployment

---

**Restart Next.js sekarang:**
```bash
cd mybarber-admin
npm run dev
```

Lalu test analytics page lagi! 🚀
