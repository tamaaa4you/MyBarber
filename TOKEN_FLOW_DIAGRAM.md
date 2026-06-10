# 🔐 Token Flow - Before & After Fix

## ❌ BEFORE FIX (Broken Flow)

```
┌─────────────────────────────────────────────────────────────┐
│                         USER LOGIN                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌────────────────┐
                    │  AuthApiService │
                    │  .login()      │
                    └────────────────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
        ┌──────────────────┐   ┌──────────────┐
        │ SessionManager   │   │  ApiService  │
        │ .saveSession()   │   │ .setToken()  │
        │ ✅ Token saved   │   │ ✅ Token set │
        └──────────────────┘   └──────────────┘
                    │                   │
              [SharedPrefs]       [Memory: _token]
              Persistent ✅        Volatile ⚠️

┌─────────────────────────────────────────────────────────────┐
│                       APP RESTART                           │
└─────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
        ┌──────────────────┐   ┌──────────────┐
        │ SessionManager   │   │  ApiService  │
        │ .getToken()      │   │ ._token      │
        │ ✅ Has token     │   │ ❌ null      │
        └──────────────────┘   └──────────────┘
              │                         │
              │                         │
              │                         ▼
              │              ┌──────────────────┐
              │              │ All API Calls    │
              │              │ ❌ No Auth Header│
              │              │ ❌ 401 Error     │
              │              └──────────────────┘
              │
              ▼
     [Token exists but          RESULT:
      NOT restored to      Bookings "disappear"
      ApiService]          Orders "disappear"
                          Must re-login ❌
```

---

## ✅ AFTER FIX (Working Flow)

```
┌─────────────────────────────────────────────────────────────┐
│                         USER LOGIN                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌────────────────┐
                    │  AuthApiService │
                    │  .login()      │
                    └────────────────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
        ┌──────────────────┐   ┌──────────────┐
        │ SessionManager   │   │  ApiService  │
        │ .saveSession()   │   │ .setToken()  │
        │ ✅ Token saved   │   │ ✅ Token set │
        └──────────────────┘   └──────────────┘
                    │                   │
              [SharedPrefs]       [Memory: _token]
              Persistent ✅        Volatile ⚠️

┌─────────────────────────────────────────────────────────────┐
│                       APP RESTART                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌────────────────┐
                    │   main()       │
                    │   🔧 FIX HERE  │
                    └────────────────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
        ┌──────────────────┐   ┌──────────────┐
        │ SessionManager   │   │  ApiService  │
        │ .getToken()      │   │ .setToken()  │
        │ ✅ Has token     │   │ ✅ Restored! │
        └──────────────────┘   └──────────────┘
              │                         │
              └────────►────────────────┘
                   Token Restored
                              │
                              ▼
                    ┌────────────────┐
                    │ All API Calls  │
                    │ ✅ Auth Header │
                    │ ✅ Success     │
                    └────────────────┘
                              │
                              ▼
                    ┌────────────────┐
                    │   RESULT:      │
                    │ ✅ Bookings OK │
                    │ ✅ Orders OK   │
                    │ ✅ No re-login │
                    └────────────────┘
```

---

## 🔑 The Fix (3 Lines of Code)

### Location: `lib/main.dart`

```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize SessionManager
  await SessionManager().init();
  
  // ✨ THE FIX (3 lines) ✨
  final token = SessionManager().getToken();
  if (token != null) {
    ApiService.setToken(token);
  }
  
  SystemChrome.setSystemUIOverlayStyle(...);
  runApp(const MyBarberApp());
}
```

---

## 📊 Data Flow: Creating a Booking

```
┌────────────────┐
│  User taps     │
│  "Book Now"    │
└────────────────┘
        │
        ▼
┌────────────────────────────┐
│  booking_screen.dart       │
│  - User selects services   │
│  - User picks date/time    │
│  - User confirms           │
└────────────────────────────┘
        │
        ▼
┌────────────────────────────┐
│  BookingApiService         │
│  .createBooking()          │
│                            │
│  Calls:                    │
│  ApiService.post(          │
│    '/bookings',            │
│    {                       │
│      barberId: 1,          │
│      serviceIds: [1, 2], ◄─── Array format
│      bookingDate: '...',   │
│      bookingTime: '...'    │
│    }                       │
│  )                         │
└────────────────────────────┘
        │
        ▼ ✅ Token included in header
┌────────────────────────────┐
│  ApiService                │
│  ._getHeaders()            │
│                            │
│  Returns:                  │
│  {                         │
│    'Content-Type': '...',  │
│    'Authorization':        │
│      'Bearer <token>' ◄────── From _token (restored!)
│  }                         │
└────────────────────────────┘
        │
        ▼
┌────────────────────────────┐
│  HTTP POST                 │
│  http://localhost:3001     │
│    /api/bookings           │
│                            │
│  Headers: ✅               │
│  Body: ✅                  │
└────────────────────────────┘
        │
        ▼
┌────────────────────────────┐
│  Backend                   │
│  booking.controller.js     │
│                            │
│  1. Verify token ✅        │
│  2. Check serviceIds ✅    │
│     (now has null check)   │
│  3. Validate services ✅   │
│  4. Check time slot ✅     │
│  5. Create booking ✅      │
│  6. Save to DB ✅          │
└────────────────────────────┘
        │
        ▼
┌────────────────────────────┐
│  Database                  │
│  bookings table            │
│                            │
│  INSERT INTO bookings (    │
│    user_id: 5,             │
│    barber_id: 1,           │
│    service_ids: '1,2', ◄─── Stored as string
│    status: 'pending',      │
│    ...                     │
│  )                         │
└────────────────────────────┘
        │
        ▼
┌────────────────────────────┐
│  Response to Flutter       │
│                            │
│  {                         │
│    success: true,          │
│    message: '...',         │
│    booking: {              │
│      id: 3,                │
│      status: 'pending',    │
│      ...                   │
│    }                       │
│  }                         │
└────────────────────────────┘
        │
        ▼
┌────────────────────────────┐
│  Flutter shows success     │
│  dialog and updates UI     │
│                            │
│  ✅ Booking created!       │
└────────────────────────────┘
```

---

## 🔄 Complete Architecture

```
┌────────────────────────────────────────────────────────────┐
│                      FLUTTER APP                           │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐         ┌──────────────┐               │
│  │ UI Screens   │────────►│ API Services │               │
│  │              │         │              │               │
│  │ - Home       │         │ - Booking    │               │
│  │ - Booking    │         │ - Order      │               │
│  │ - Shop       │         │ - Auth       │               │
│  │ - Cart       │         │ - Barber     │               │
│  └──────────────┘         │ - Product    │               │
│                           └──────┬───────┘               │
│                                  │                        │
│                                  ▼                        │
│                         ┌─────────────────┐              │
│                         │   ApiService    │              │
│                         │ (Centralized)   │              │
│                         │                 │              │
│                         │ - setToken()    │              │
│                         │ - getToken()    │              │
│                         │ - get()         │              │
│                         │ - post()        │              │
│                         │ - put()         │              │
│                         │ - delete()      │              │
│                         └────────┬────────┘              │
│                                  │                        │
│  ┌──────────────┐                │                        │
│  │SessionManager│◄───────────────┘                        │
│  │(Persistent)  │  Token restored on app start            │
│  │              │                                         │
│  │ SharedPrefs: │                                         │
│  │ - auth_token │                                         │
│  │ - user_id    │                                         │
│  │ - user_name  │                                         │
│  └──────────────┘                                         │
│                                                            │
└────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Requests
                              │ with Auth Header
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js)                       │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐         ┌──────────────┐               │
│  │   Routes     │────────►│ Controllers  │               │
│  │              │         │              │               │
│  │ - /bookings  │         │ - booking    │               │
│  │ - /orders    │         │ - order      │               │
│  │ - /barbers   │         │ - admin      │               │
│  │ - /products  │         │ - barber     │               │
│  └──────────────┘         │ - product    │               │
│                           └──────┬───────┘               │
│                                  │                        │
│  ┌──────────────┐                │                        │
│  │ Middleware   │◄───────────────┘                        │
│  │              │                                         │
│  │ - auth       │  Verify JWT token                       │
│  │ - validator  │                                         │
│  └──────────────┘                                         │
│                                                            │
└────────────────────────────────────────────────────────────┘
                              │
                              │ SQL Queries
                              │
                              ▼
┌────────────────────────────────────────────────────────────┐
│                    DATABASE (MySQL)                        │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Tables:                                                   │
│  - users                                                   │
│  - barbers                                                 │
│  - services                                                │
│  - bookings         ◄── service_ids TEXT (comma-sep)      │
│  - orders                                                  │
│  - order_items                                             │
│  - products                                                │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## 🎯 Key Takeaway

**The Problem:**
- Token was in persistent storage (SharedPreferences)
- But NOT restored to runtime memory (ApiService._token)
- Like having a key in your drawer but not in your pocket

**The Solution:**
- On app start, take token from drawer (SessionManager)
- Put it in your pocket (ApiService)
- Now you can open doors (make API calls)

**The Result:**
- ✅ Bookings persist across app restarts
- ✅ Orders persist across app restarts
- ✅ No need to re-login
- ✅ Seamless user experience
