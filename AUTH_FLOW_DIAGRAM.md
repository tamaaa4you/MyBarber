# 🔄 Auth Flow Diagram - MyBarber

## 📊 ARSITEKTUR SISTEM

```
┌─────────────────────────────────────────────────────────────────┐
│                        FLUTTER WEB APP                          │
│                     (http://localhost:port)                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Requests
                              │ (JSON)
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND API SERVER                         │
│                   (http://localhost:3000)                       │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Express.js                            │  │
│  │  • CORS Middleware                                       │  │
│  │  • Rate Limiting (100 req/15min)                        │  │
│  │  • Helmet (Security Headers)                            │  │
│  │  • Body Parser (JSON)                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  Auth Routes                             │  │
│  │  POST /api/auth/register                                │  │
│  │  POST /api/auth/login                                   │  │
│  │  POST /api/auth/refresh                                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Input Validation                            │  │
│  │  • express-validator                                     │  │
│  │  • Email format check                                    │  │
│  │  • Password length check                                 │  │
│  │  • Required fields check                                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Auth Controller                             │  │
│  │  • Register logic                                        │  │
│  │  • Login logic                                           │  │
│  │  • Password comparison                                   │  │
│  │  • JWT token generation                                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                 Sequelize ORM                            │  │
│  │  • User Model                                            │  │
│  │  • Password hashing (bcrypt)                            │  │
│  │  • SQL query builder                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ SQL Queries
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                       MySQL DATABASE                            │
│                    (localhost:3306)                             │
│                                                                 │
│  Database: mybarber_db                                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Table: users                                            │  │
│  │  • id (INT, PRIMARY KEY, AUTO_INCREMENT)                │  │
│  │  • name (VARCHAR)                                        │  │
│  │  • email (VARCHAR, UNIQUE)                              │  │
│  │  • phone (VARCHAR)                                       │  │
│  │  • password (VARCHAR) - bcrypt hashed                   │  │
│  │  • avatar (TEXT)                                         │  │
│  │  • role (ENUM: customer, admin)                         │  │
│  │  • is_active (BOOLEAN)                                   │  │
│  │  • created_at (TIMESTAMP)                                │  │
│  │  • updated_at (TIMESTAMP)                                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 REGISTER FLOW

```
┌──────────────┐
│   Flutter    │
│  Web App     │
└──────┬───────┘
       │
       │ 1. User mengisi form register
       │    - Name: John Doe
       │    - Email: john@example.com
       │    - Phone: 081234567890
       │    - Password: password123
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  AuthApiService.register()                               │
│  📡 POST http://localhost:3000/api/auth/register         │
│  Body: { name, email, phone, password }                  │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 2. HTTP Request
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  Backend: /api/auth/register                             │
│  ✓ CORS check                                            │
│  ✓ Rate limit check                                      │
│  ✓ Body parser                                           │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 3. Validation
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  express-validator                                       │
│  ✓ Email format valid?                                   │
│  ✓ Password length >= 6?                                 │
│  ✓ All required fields present?                          │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 4. Controller
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  auth.controller.register()                              │
│  📝 Log: Register request received                       │
│  ✓ Check if email exists                                 │
│  ✓ If exists → return error                              │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 5. Create User
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  User.create({ name, email, phone, password })           │
│  🔒 beforeCreate hook:                                   │
│     password = bcrypt.hash(password, 10)                 │
│     "password123" → "$2a$10$abc..."                      │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 6. Save to Database
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  MySQL: INSERT INTO users                                │
│  VALUES (name, email, phone, hashed_password, ...)       │
│  ✅ User saved with id = 1                               │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 7. Generate Token
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  jwt.sign({ userId: 1 }, JWT_SECRET, { expiresIn: 7d }) │
│  Token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."       │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 8. Response
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  Response (201):                                         │
│  {                                                       │
│    "success": true,                                      │
│    "message": "User registered successfully",            │
│    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",  │
│    "user": { id, name, email, phone, role, ... }         │
│  }                                                       │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 9. Save Token
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  Flutter: ApiService.setToken(token)                     │
│  🔑 Token saved in memory                                │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 10. Navigate
       │
       ↓
┌──────────────┐
│  Home Screen │
│  ✅ Logged In│
└──────────────┘
```

---

## 🔓 LOGIN FLOW

```
┌──────────────┐
│   Flutter    │
│  Web App     │
└──────┬───────┘
       │
       │ 1. User mengisi form login
       │    - Email: john@example.com
       │    - Password: password123
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  AuthApiService.login()                                  │
│  📡 POST http://localhost:3000/api/auth/login            │
│  Body: { email, password }                               │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 2. HTTP Request
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  Backend: /api/auth/login                                │
│  ✓ CORS check                                            │
│  ✓ Rate limit check                                      │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 3. Validation
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  express-validator                                       │
│  ✓ Email format valid?                                   │
│  ✓ Password present?                                     │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 4. Find User
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  User.findOne({ where: { email } })                      │
│  MySQL: SELECT * FROM users WHERE email = ?              │
│  ✓ User found? → Continue                                │
│  ✗ Not found? → Return 401 error                         │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 5. Compare Password
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  user.comparePassword(password)                          │
│  bcrypt.compare("password123", "$2a$10$abc...")          │
│  ✓ Match? → Continue                                     │
│  ✗ No match? → Return 401 error                          │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 6. Check Active Status
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  if (!user.isActive) → Return 403 error                  │
│  ✓ Active → Continue                                     │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 7. Generate Token
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  jwt.sign({ userId: 1 }, JWT_SECRET, { expiresIn: 7d }) │
│  Token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."       │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 8. Response
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  Response (200):                                         │
│  {                                                       │
│    "success": true,                                      │
│    "message": "Login successful",                        │
│    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",  │
│    "user": { id, name, email, phone, role, ... }         │
│  }                                                       │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 9. Save Token
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  Flutter: ApiService.setToken(token)                     │
│  🔑 Token saved in memory                                │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 10. Navigate
       │
       ↓
┌──────────────┐
│  Home Screen │
│  ✅ Logged In│
└──────────────┘
```

---

## 👋 LOGOUT FLOW

```
┌──────────────┐
│   Flutter    │
│  Web App     │
└──────┬───────┘
       │
       │ 1. User klik "Logout"
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  AuthApiService.logout()                                 │
│  👋 Log: Logging out user                                │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 2. Clear Token
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  ApiService.clearToken()                                 │
│  🔑 Token = null                                         │
│  🔑 Log: Token cleared                                   │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 3. Clear Local Data
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  UserData.name = null                                    │
│  UserData.email = null                                   │
│  UserData.phone = null                                   │
│  (Clear in-memory data only)                             │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 4. Navigate
       │
       ↓
┌──────────────┐
│ Login Screen │
│ ✅ Logged Out│
└──────────────┘
       │
       │ ⚠️ IMPORTANT:
       │ User data TETAP ADA di database MySQL!
       │ Hanya token yang dihapus dari memory.
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  MySQL Database                                          │
│  users table:                                            │
│  ✅ User masih ada                                       │
│  ✅ Password masih ada (hashed)                          │
│  ✅ Semua data tetap tersimpan                           │
└──────────────────────────────────────────────────────────┘
```

---

## 🔄 LOGIN ULANG FLOW

```
┌──────────────┐
│   Flutter    │
│  Web App     │
└──────┬───────┘
       │
       │ 1. User sudah logout sebelumnya
       │    Token = null
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  User mengisi form login lagi                            │
│  - Email: john@example.com (sama seperti sebelumnya)     │
│  - Password: password123 (sama seperti sebelumnya)       │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 2. Call Login API
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  AuthApiService.login()                                  │
│  📡 POST http://localhost:3000/api/auth/login            │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 3. Backend Query Database
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  MySQL: SELECT * FROM users WHERE email = ?              │
│  ✅ User ditemukan (masih ada di database)               │
│  ✅ Password match (bcrypt compare)                      │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 4. Generate New Token
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  jwt.sign({ userId: 1 }, JWT_SECRET, { expiresIn: 7d }) │
│  Token baru: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."  │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 5. Save New Token
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  ApiService.setToken(newToken)                           │
│  🔑 Token baru saved in memory                           │
└──────┬───────────────────────────────────────────────────┘
       │
       │ 6. Navigate
       │
       ↓
┌──────────────┐
│  Home Screen │
│  ✅ Logged In│
│  ✅ BERHASIL!│
└──────────────┘
```

---

## 🔒 PASSWORD SECURITY

```
┌─────────────────────────────────────────────────────────┐
│  REGISTER: Password Hashing                             │
└─────────────────────────────────────────────────────────┘

User Input:
"password123"
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  bcrypt.hash("password123", 10)                          │
│  • Salt rounds: 10                                       │
│  • Random salt generated                                 │
│  • Hash algorithm: bcrypt                                │
└──────┬───────────────────────────────────────────────────┘
       │
       ↓
Hashed Password:
"$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  MySQL: INSERT INTO users                                │
│  password = "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZ..."       │
│  ✅ Stored in database (HASHED, NOT PLAIN TEXT)         │
└──────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  LOGIN: Password Verification                           │
└─────────────────────────────────────────────────────────┘

User Input:
"password123"
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  Get hashed password from database:                      │
│  "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZ..."                  │
└──────┬───────────────────────────────────────────────────┘
       │
       ↓
┌──────────────────────────────────────────────────────────┐
│  bcrypt.compare("password123", hashedPassword)           │
│  • Extract salt from hash                                │
│  • Hash input with same salt                             │
│  • Compare hashes                                        │
└──────┬───────────────────────────────────────────────────┘
       │
       ↓
Result:
✅ true  → Password match → Login success
❌ false → Password wrong → Login failed
```

---

## 📊 DATA PERSISTENCE

```
┌─────────────────────────────────────────────────────────┐
│  BEFORE (In-Memory Storage)                             │
└─────────────────────────────────────────────────────────┘

Register → UserData.saveUser() → Memory
                                    │
                                    ↓
                            ┌───────────────┐
                            │  UserData     │
                            │  name: "..."  │
                            │  email: "..." │
                            └───────────────┘
                                    │
                                    ↓
Logout → UserData.clear() → Memory cleared
                                    │
                                    ↓
                            ┌───────────────┐
                            │  UserData     │
                            │  name: null   │
                            │  email: null  │
                            └───────────────┘
                                    │
                                    ↓
Login ulang → ❌ GAGAL (data hilang)


┌─────────────────────────────────────────────────────────┐
│  AFTER (MySQL Database)                                 │
└─────────────────────────────────────────────────────────┘

Register → API → MySQL Database
                        │
                        ↓
                ┌───────────────────┐
                │  users table      │
                │  id: 1            │
                │  name: "..."      │
                │  email: "..."     │
                │  password: hash   │
                └───────────────────┘
                        │
                        ↓
Logout → Clear token only (data tetap di database)
                        │
                        ↓
                ┌───────────────────┐
                │  users table      │
                │  id: 1            │
                │  name: "..."      │ ← MASIH ADA
                │  email: "..."     │ ← MASIH ADA
                │  password: hash   │ ← MASIH ADA
                └───────────────────┘
                        │
                        ↓
Login ulang → API → Query database → ✅ BERHASIL!
```

---

**Dokumentasi**: AUTH_FLOW_DIAGRAM.md  
**Created**: 25 Mei 2026  
**Status**: ✅ Complete
