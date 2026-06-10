# MyBarber Indonesia - Backend API

Backend REST API untuk aplikasi MyBarber Indonesia menggunakan Node.js, Express, dan PostgreSQL.

## 🚀 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator
- **Security**: Helmet, CORS, bcryptjs

## 📋 Prerequisites

Sebelum memulai, pastikan sudah terinstall:

- Node.js (v16 atau lebih tinggi)
- PostgreSQL (v12 atau lebih tinggi)
- npm atau yarn

## 🛠️ Installation

### 1. Clone Repository

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

#### Buat Database PostgreSQL

```bash
# Login ke PostgreSQL
psql -U postgres

# Buat database
CREATE DATABASE mybarber_db;

# Keluar dari psql
\q
```

#### Jalankan Schema

```bash
psql -U postgres -d mybarber_db -f database/schema.sql
```

#### Jalankan Seed Data (Optional)

```bash
psql -U postgres -d mybarber_db -f database/seed.sql
```

### 4. Environment Configuration

Copy file `.env.example` menjadi `.env`:

```bash
copy .env.example .env
```

Edit file `.env` sesuai konfigurasi Anda:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=mybarber_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:8080
```

### 5. Run Server

#### Development Mode (dengan auto-reload)

```bash
npm run dev
```

#### Production Mode

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📚 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Authentication

Semua endpoint yang memerlukan autentikasi harus menyertakan JWT token di header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Auth Endpoints

### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+6281234567890",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+6281234567890",
    "role": "customer"
  }
}
```

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 👤 User Endpoints

### Get Profile

```http
GET /api/users/profile
Authorization: Bearer <token>
```

### Update Profile

```http
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "+6281234567891"
}
```

### Change Password

```http
PUT /api/users/password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword"
}
```

---

## 💈 Barber Endpoints

### Get All Barbers

```http
GET /api/barbers
```

**Query Parameters:**
- `isAvailable` (optional): true/false

### Get Barber by ID

```http
GET /api/barbers/:id
```

### Get Barber Services

```http
GET /api/barbers/:id/services
```

### Get Barber Availability

```http
GET /api/barbers/:id/availability?date=2026-05-22
```

---

## 🛎️ Service Endpoints

### Get All Services

```http
GET /api/services
```

**Query Parameters:**
- `category` (optional): Haircut, Shaving, Beard, etc.

### Get Service by ID

```http
GET /api/services/:id
```

---

## 📅 Booking Endpoints

### Create Booking

```http
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "barberId": "uuid",
  "serviceId": "uuid",
  "bookingDate": "2026-05-25",
  "bookingTime": "10:00",
  "paymentMethod": "Credit Card",
  "notes": "Optional notes"
}
```

### Get User Bookings

```http
GET /api/bookings
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): pending, confirmed, completed, cancelled

### Get Booking by ID

```http
GET /api/bookings/:id
Authorization: Bearer <token>
```

### Cancel Booking

```http
PUT /api/bookings/:id/cancel
Authorization: Bearer <token>
```

### Rate Booking

```http
PUT /api/bookings/:id/rate
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "review": "Excellent service!"
}
```

---

## 🛍️ Product Endpoints

### Get All Products

```http
GET /api/products
```

**Query Parameters:**
- `category` (optional): Pomade, Shave, Hair Care, etc.
- `search` (optional): Search by name
- `minPrice` (optional): Minimum price
- `maxPrice` (optional): Maximum price

### Get Featured Products

```http
GET /api/products/featured
```

### Get Products by Category

```http
GET /api/products/category/:category
```

### Get Product by ID

```http
GET /api/products/:id
```

---

## 📦 Order Endpoints

### Create Order

```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": "uuid",
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "street": "Jl. Sudirman No. 123",
    "city": "Jakarta",
    "province": "DKI Jakarta",
    "postalCode": "12345"
  },
  "paymentMethod": "Credit Card",
  "notes": "Optional notes"
}
```

### Get User Orders

```http
GET /api/orders
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): processing, shipped, delivered, cancelled

### Get Order by ID

```http
GET /api/orders/:id
Authorization: Bearer <token>
```

### Update Order Status (Admin)

```http
PUT /api/orders/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "shipped"
}
```

### Cancel Order

```http
PUT /api/orders/:id/cancel
Authorization: Bearer <token>
```

---

## 🗄️ Database Schema

### Tables

1. **users** - User accounts
2. **barbers** - Barber profiles
3. **services** - Available services
4. **bookings** - Booking appointments
5. **products** - Shop products
6. **orders** - Product orders
7. **order_items** - Order line items

### Relationships

- User → Bookings (One to Many)
- User → Orders (One to Many)
- Barber → Bookings (One to Many)
- Service → Bookings (One to Many)
- Order → OrderItems (One to Many)
- Product → OrderItems (One to Many)

---

## 🔒 Security Features

- ✅ Password hashing dengan bcrypt
- ✅ JWT authentication
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Input validation
- ✅ SQL injection prevention (Sequelize ORM)
- ✅ XSS protection

---

## 📝 Error Handling

API menggunakan standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

**Error Response Format:**
```json
{
  "error": "Error message",
  "details": []
}
```

---

## 🧪 Testing

### Health Check

```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2026-05-22T10:00:00.000Z",
  "environment": "development"
}
```

---

## 📦 Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   ├── auth.controller.js   # Authentication logic
│   ├── user.controller.js   # User management
│   ├── barber.controller.js # Barber management
│   ├── service.controller.js# Service management
│   ├── booking.controller.js# Booking logic
│   ├── product.controller.js# Product management
│   └── order.controller.js  # Order processing
├── database/
│   ├── schema.sql           # Database schema
│   └── seed.sql             # Seed data
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── validators.js        # Input validation
├── models/
│   ├── User.js              # User model
│   ├── Barber.js            # Barber model
│   ├── Service.js           # Service model
│   ├── Booking.js           # Booking model
│   ├── Product.js           # Product model
│   ├── Order.js             # Order model
│   └── index.js             # Model associations
├── routes/
│   ├── auth.routes.js       # Auth routes
│   ├── user.routes.js       # User routes
│   ├── barber.routes.js     # Barber routes
│   ├── service.routes.js    # Service routes
│   ├── booking.routes.js    # Booking routes
│   ├── product.routes.js    # Product routes
│   └── order.routes.js      # Order routes
├── .env.example             # Environment template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies
├── README.md                # This file
└── server.js                # Entry point
```

---

## 🚀 Deployment

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong `JWT_SECRET`
- [ ] Configure proper CORS origins
- [ ] Enable SSL/TLS
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Set up monitoring
- [ ] Use process manager (PM2)

### PM2 Deployment

```bash
npm install -g pm2
pm2 start server.js --name mybarber-api
pm2 save
pm2 startup
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

MIT License - MyBarber Indonesia

---

## 📞 Support

Untuk bantuan dan pertanyaan:
- Email: support@mybarber.id
- Website: https://mybarber.id

---

## 🎯 Roadmap

- [ ] WebSocket untuk real-time notifications
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Payment gateway integration
- [ ] Admin dashboard API
- [ ] Analytics endpoints
- [ ] File upload untuk avatar/images
- [ ] Rate limiting
- [ ] API versioning
- [ ] GraphQL support

---

**Made with ❤️ by MyBarber Indonesia Team**
