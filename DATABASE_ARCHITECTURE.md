# 🏗️ Arsitektur Database MyBarber

## 📊 DIAGRAM ARSITEKTUR

```
┌─────────────────────────────────────────────────────────────┐
│                     FLUTTER APP (Frontend)                  │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Home    │  │  Shop    │  │ Booking  │  │ Profile  │  │
│  │  Screen  │  │  Screen  │  │  Screen  │  │  Screen  │  │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘  │
│       │             │              │             │         │
│       └─────────────┴──────────────┴─────────────┘         │
│                          │                                  │
│                   ┌──────▼──────┐                          │
│                   │ API Service │                          │
│                   └──────┬──────┘                          │
└──────────────────────────┼─────────────────────────────────┘
                           │
                    HTTP Requests
                           │
┌──────────────────────────▼─────────────────────────────────┐
│                  NODE.JS BACKEND (API)                     │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │                    Routes Layer                       │ │
│  │  /barbers  /services  /bookings  /orders  /products  │ │
│  └────────────────────┬─────────────────────────────────┘ │
│                       │                                    │
│  ┌────────────────────▼─────────────────────────────────┐ │
│  │                Controllers Layer                      │ │
│  │  Business Logic & Request Handling                    │ │
│  └────────────────────┬─────────────────────────────────┘ │
│                       │                                    │
│  ┌────────────────────▼─────────────────────────────────┐ │
│  │                  Models Layer                         │ │
│  │  Sequelize ORM - Database Abstraction                │ │
│  └────────────────────┬─────────────────────────────────┘ │
└───────────────────────┼───────────────────────────────────┘
                        │
                   SQL Queries
                        │
┌───────────────────────▼───────────────────────────────────┐
│              DATABASE (PostgreSQL/MySQL)                  │
│                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  users   │  │ barbers  │  │ services │  │ products │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
│                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐               │
│  │ bookings │  │  orders  │  │order_items│              │
│  └──────────┘  └──────────┘  └──────────┘               │
└────────────────────────────────────────────────────────────┘
```

---

## 🗄️ STRUKTUR DATABASE

### 1. **users** (Tabel User/Customer)
```sql
┌─────────────────────────────────────────┐
│ id (PK)          │ INTEGER             │
│ name             │ VARCHAR(100)        │
│ email            │ VARCHAR(100) UNIQUE │
│ password         │ VARCHAR(255)        │
│ phone            │ VARCHAR(20)         │
│ avatar_url       │ TEXT                │
│ created_at       │ TIMESTAMP           │
│ updated_at       │ TIMESTAMP           │
└─────────────────────────────────────────┘
```

### 2. **barbers** (Tabel Barber)
```sql
┌─────────────────────────────────────────┐
│ id (PK)          │ INTEGER             │
│ name             │ VARCHAR(100)        │
│ specialty        │ VARCHAR(100)        │
│ image_url        │ TEXT                │
│ rating           │ DECIMAL(2,1)        │
│ review_count     │ INTEGER             │
│ experience_years │ INTEGER             │
│ location         │ VARCHAR(100)        │
│ portfolio_images │ JSON/TEXT           │
│ is_active        │ BOOLEAN             │
│ created_at       │ TIMESTAMP           │
│ updated_at       │ TIMESTAMP           │
└─────────────────────────────────────────┘
```

### 3. **services** (Tabel Layanan)
```sql
┌─────────────────────────────────────────┐
│ id (PK)          │ INTEGER             │
│ barber_id (FK)   │ INTEGER             │ → barbers.id
│ name             │ VARCHAR(100)        │
│ duration_minutes │ INTEGER             │
│ price            │ DECIMAL(10,2)       │
│ is_active        │ BOOLEAN             │
│ created_at       │ TIMESTAMP           │
│ updated_at       │ TIMESTAMP           │
└─────────────────────────────────────────┘
```

### 4. **products** (Tabel Produk)
```sql
┌─────────────────────────────────────────┐
│ id (PK)          │ INTEGER             │
│ name             │ VARCHAR(100)        │
│ category         │ VARCHAR(50)         │
│ image_url        │ TEXT                │
│ price            │ DECIMAL(10,2)       │
│ original_price   │ DECIMAL(10,2)       │
│ rating           │ DECIMAL(2,1)        │
│ stock            │ INTEGER             │
│ is_featured      │ BOOLEAN             │
│ description      │ TEXT                │
│ created_at       │ TIMESTAMP           │
│ updated_at       │ TIMESTAMP           │
└─────────────────────────────────────────┘
```

### 5. **bookings** (Tabel Booking)
```sql
┌─────────────────────────────────────────┐
│ id (PK)          │ INTEGER             │
│ user_id (FK)     │ INTEGER             │ → users.id
│ barber_id (FK)   │ INTEGER             │ → barbers.id
│ service_ids      │ TEXT                │ (comma-separated)
│ booking_date     │ DATE                │
│ booking_time     │ TIME                │
│ total_price      │ DECIMAL(10,2)       │
│ total_duration   │ INTEGER             │
│ status           │ ENUM                │ (pending/confirmed/completed/cancelled)
│ payment_method   │ VARCHAR(50)         │
│ notes            │ TEXT                │
│ created_at       │ TIMESTAMP           │
│ updated_at       │ TIMESTAMP           │
└─────────────────────────────────────────┘
```

### 6. **orders** (Tabel Order)
```sql
┌─────────────────────────────────────────┐
│ id (PK)          │ INTEGER             │
│ user_id (FK)     │ INTEGER             │ → users.id
│ order_number     │ VARCHAR(50) UNIQUE  │
│ total_amount     │ DECIMAL(10,2)       │
│ status           │ ENUM                │ (pending/processing/shipped/delivered/cancelled)
│ payment_method   │ VARCHAR(50)         │
│ payment_status   │ ENUM                │ (pending/paid/failed)
│ shipping_address │ TEXT                │
│ notes            │ TEXT                │
│ created_at       │ TIMESTAMP           │
│ updated_at       │ TIMESTAMP           │
└─────────────────────────────────────────┘
```

### 7. **order_items** (Tabel Detail Order)
```sql
┌─────────────────────────────────────────┐
│ id (PK)          │ INTEGER             │
│ order_id (FK)    │ INTEGER             │ → orders.id
│ product_id (FK)  │ INTEGER             │ → products.id
│ quantity         │ INTEGER             │
│ price            │ DECIMAL(10,2)       │
│ subtotal         │ DECIMAL(10,2)       │
│ created_at       │ TIMESTAMP           │
│ updated_at       │ TIMESTAMP           │
└─────────────────────────────────────────┘
```

---

## 🔗 RELATIONSHIPS

```
users (1) ──────< (N) bookings
users (1) ──────< (N) orders

barbers (1) ─────< (N) services
barbers (1) ─────< (N) bookings

orders (1) ──────< (N) order_items
products (1) ────< (N) order_items
```

**Penjelasan:**
- 1 user bisa punya banyak bookings
- 1 user bisa punya banyak orders
- 1 barber bisa punya banyak services
- 1 barber bisa punya banyak bookings
- 1 order bisa punya banyak order_items
- 1 product bisa ada di banyak order_items

---

## 📡 API ENDPOINTS

### Authentication
```
POST   /api/v1/auth/register      - Register user baru
POST   /api/v1/auth/login         - Login user
GET    /api/v1/auth/me            - Get user profile
PUT    /api/v1/auth/profile       - Update profile
```

### Barbers
```
GET    /api/v1/barbers            - Get all barbers
GET    /api/v1/barbers/:id        - Get barber by ID
GET    /api/v1/barbers/search     - Search barbers
```

### Services
```
GET    /api/v1/services           - Get all services
GET    /api/v1/services/:id       - Get service by ID
GET    /api/v1/barbers/:id/services - Get services by barber
```

### Products
```
GET    /api/v1/products           - Get all products
GET    /api/v1/products/:id       - Get product by ID
GET    /api/v1/products/featured  - Get featured products
GET    /api/v1/products/category/:category - Get by category
```

### Bookings
```
GET    /api/v1/bookings           - Get user bookings
POST   /api/v1/bookings           - Create booking
GET    /api/v1/bookings/:id       - Get booking by ID
PUT    /api/v1/bookings/:id       - Update booking
DELETE /api/v1/bookings/:id       - Cancel booking
```

### Orders
```
GET    /api/v1/orders             - Get user orders
POST   /api/v1/orders             - Create order
GET    /api/v1/orders/:id         - Get order by ID
PUT    /api/v1/orders/:id         - Update order status
```

---

## 🔄 DATA FLOW

### Contoh: User Booking Appointment

```
1. User buka app
   ↓
2. Flutter load barbers dari API
   GET /api/v1/barbers
   ↓
3. User pilih barber & services
   ↓
4. User pilih tanggal & waktu
   ↓
5. User confirm booking
   ↓
6. Flutter kirim data ke API
   POST /api/v1/bookings
   {
     "barber_id": 1,
     "service_ids": "1,2,3",
     "booking_date": "2026-05-26",
     "booking_time": "14:00",
     "total_price": 120000,
     "total_duration": 80
   }
   ↓
7. Backend simpan ke database
   INSERT INTO bookings ...
   ↓
8. Backend return response
   {
     "status": "success",
     "data": { booking details }
   }
   ↓
9. Flutter tampilkan success message
   ↓
10. Booking muncul di Booking History
```

---

## 🔐 SECURITY

### Authentication Flow
```
1. User login
   ↓
2. Backend verify credentials
   ↓
3. Backend generate JWT token
   ↓
4. Flutter simpan token
   ↓
5. Setiap request, Flutter kirim token di header:
   Authorization: Bearer <token>
   ↓
6. Backend verify token
   ↓
7. Jika valid, process request
   Jika invalid, return 401 Unauthorized
```

### Password Security
- Password di-hash dengan **bcrypt**
- Tidak pernah simpan plain text password
- Minimum 6 karakter

### API Security
- **Rate Limiting**: Max 100 requests per 15 menit
- **CORS**: Hanya allow origin yang ditentukan
- **Input Validation**: Semua input di-validate
- **SQL Injection Protection**: Menggunakan Sequelize ORM

---

## 📈 SCALABILITY

### Untuk Production:
1. **Database Indexing**: Index pada kolom yang sering di-query
2. **Caching**: Redis untuk cache data yang sering diakses
3. **Load Balancing**: Multiple backend instances
4. **CDN**: Untuk serve images
5. **Database Replication**: Master-slave setup

---

## 🎯 MIGRATION CHECKLIST

- [ ] Setup database (PostgreSQL/MySQL)
- [ ] Import schema
- [ ] Import seed data
- [ ] Setup backend (.env)
- [ ] Test API endpoints
- [ ] Install http package di Flutter
- [ ] Buat API service layer
- [ ] Update models dengan fromJson
- [ ] Update screens untuk fetch dari API
- [ ] Test end-to-end flow
- [ ] Deploy to production

---

**Dokumentasi Lengkap**: Lihat `DATABASE_MIGRATION_GUIDE.md`  
**Quick Start**: Lihat `QUICK_START_DATABASE.md`
