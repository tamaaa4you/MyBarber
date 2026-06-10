# Complete API Documentation - MyBarber Backend

## ✅ Status: ALL ENDPOINTS READY

**Backend URL**: `http://localhost:3001/api`  
**Frontend URL**: `http://localhost:3000`  
**Database**: MySQL (mybarber_db)

---

## 🔐 Authentication

### POST /api/auth/login
Login for admin users
```json
Request:
{
  "email": "admin@mybarber.id",
  "password": "admin123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2147483647,
    "name": "Admin MyBarber",
    "email": "admin@mybarber.id",
    "role": "admin",
    "isActive": true
  }
}
```

### POST /api/auth/register
Register new user (customer)

### POST /api/auth/forgot-password
Send password reset token

### POST /api/auth/reset-password
Reset password with token

### POST /api/auth/google-signin
Sign in with Google

---

## 📊 Analytics Endpoints

### GET /api/analytics/overview
Dashboard overview statistics
```
Query Params:
- period: 7 | 30 | 90 (days)

Response:
{
  "success": true,
  "data": {
    "totals": {
      "total_users": 150,
      "total_barbers": 10,
      "total_bookings": 500,
      "total_orders": 250
    },
    "period": {
      "total_revenue": 50000000,
      "new_bookings": 25,
      "new_orders": 15
    },
    "status": {
      "bookings": {
        "pending": 5,
        "confirmed": 10,
        "completed": 8,
        "cancelled": 2
      },
      "orders": {
        "pending": 3,
        "processing": 5,
        "completed": 7
      }
    }
  }
}
```

### GET /api/analytics/revenue
Revenue analytics with period filter

### GET /api/analytics/revenue/trend
Revenue trend data for charts
```
Query Params:
- days: 7 | 14 | 30

Response:
{
  "success": true,
  "data": [
    { "date": "2026-06-04", "revenue": 2500000 },
    { "date": "2026-06-05", "revenue": 3200000 },
    ...
  ]
}
```

### GET /api/analytics/users/growth
User growth over time

### GET /api/analytics/users/demographics
User demographics data

### GET /api/analytics/bookings/stats
Booking statistics

### GET /api/analytics/bookings/trend
Booking trend for charts

### GET /api/analytics/bookings/by-barber
Bookings grouped by barber

### GET /api/analytics/bookings/by-service
Bookings grouped by service

### GET /api/analytics/orders/stats
Order statistics

### GET /api/analytics/orders/trend
Order trend data

### GET /api/analytics/orders/by-product
Orders grouped by product

### GET /api/analytics/products/top-selling
Top 5 selling products

### GET /api/analytics/products/low-stock
Products with low stock (<10)

### GET /api/analytics/barbers/performance
Barber performance rankings

---

## 👥 Users Endpoints

### GET /api/users
List all users
```
Query Params:
- page: 1
- limit: 10
- search: "john"
- role: customer | admin
- status: active | inactive

Response:
{
  "success": true,
  "data": {
    "users": [ ... ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 150,
      "pages": 15
    }
  }
}
```

### GET /api/users/:id
Get user detail by ID

### POST /api/users
Create new user (admin only)

### PUT /api/users/:id
Update user data

### PATCH /api/users/:id/status
Toggle user active/inactive status

### DELETE /api/users/:id
Soft delete user

### GET /api/users/:id/bookings
Get user's booking history

### GET /api/users/:id/orders
Get user's order history

---

## 💈 Barbers Endpoints

### GET /api/barbers
List all barbers
```
Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "specialty": "Classic Cut",
      "experience_years": 5,
      "rating": 4.8,
      "photo": "uploads/barbers/john.jpg",
      "is_available": true
    },
    ...
  ]
}
```

### GET /api/barbers/:id
Get barber detail with statistics

### POST /api/barbers
Add new barber (with photo upload)

### PUT /api/barbers/:id
Update barber data

### PATCH /api/barbers/:id/status
Toggle barber availability

### DELETE /api/barbers/:id
Delete barber

### GET /api/barbers/:id/stats
Get barber performance stats
```
Response:
{
  "success": true,
  "data": {
    "total_bookings": 150,
    "total_revenue": 15000000,
    "avg_rating": 4.8,
    "completion_rate": 95
  }
}
```

---

## 📅 Bookings Endpoints

### GET /api/bookings
List all bookings
```
Query Params:
- status: pending | confirmed | completed | cancelled
- barber_id: 1
- service_id: 2
- date_from: 2026-06-01
- date_to: 2026-06-30
- page: 1
- limit: 10

Response:
{
  "success": true,
  "data": {
    "bookings": [
      {
        "id": 1,
        "user_id": 10,
        "user_name": "John Customer",
        "barber_id": 1,
        "barber_name": "John Barber",
        "service_id": 2,
        "service_name": "Premium Cut",
        "booking_date": "2026-06-15",
        "booking_time": "10:00",
        "status": "pending",
        "total_price": 150000
      },
      ...
    ],
    "pagination": { ... }
  }
}
```

### GET /api/bookings/:id
Get booking detail

### POST /api/bookings
Create new booking

### PUT /api/bookings/:id
Update booking

### PATCH /api/bookings/:id/confirm
Approve booking (pending → confirmed)

### PATCH /api/bookings/:id/complete
Complete booking (confirmed → completed)

### PATCH /api/bookings/:id/cancel
Cancel booking with reason

---

## 🛍️ Orders Endpoints

### GET /api/orders
List all orders
```
Query Params:
- status: pending | processing | shipped | completed | cancelled
- date_from: 2026-06-01
- date_to: 2026-06-30
- page: 1
- limit: 10

Response:
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": 1,
        "user_id": 10,
        "user_name": "John Customer",
        "order_number": "ORD-20260610-001",
        "total_amount": 500000,
        "status": "pending",
        "payment_method": "Bayar di Tempat",
        "created_at": "2026-06-10T10:00:00Z"
      },
      ...
    ],
    "pagination": { ... }
  }
}
```

### GET /api/orders/:id
Get order detail with items

### POST /api/orders
Create new order

### PUT /api/orders/:id
Update order

### PATCH /api/orders/:id/confirm-payment
Confirm payment for order

### PATCH /api/orders/:id/status
Update order status
```json
Request:
{
  "status": "processing",
  "tracking_number": "JNE123456789"
}
```

### PATCH /api/orders/:id/cancel
Cancel order

---

## 📦 Products Endpoints

### GET /api/products
List all products
```
Query Params:
- category: pomade | wax | spray | oil
- status: active | inactive
- stock_alert: true (untuk produk stok < 10)
- page: 1
- limit: 10

Response:
{
  "success": true,
  "data": {
    "products": [
      {
        "id": 1,
        "name": "Premium Pomade",
        "description": "Strong hold pomade",
        "price": 150000,
        "stock": 50,
        "category": "pomade",
        "is_on_sale": false,
        "sale_price": null,
        "image": "uploads/products/pomade.jpg",
        "is_active": true
      },
      ...
    ],
    "pagination": { ... }
  }
}
```

### GET /api/products/:id
Get product detail

### POST /api/products
Add new product (with image upload)

### PUT /api/products/:id
Update product

### PATCH /api/products/:id/toggle-sale
Toggle sale badge on/off

### PATCH /api/products/:id/status
Toggle product active/inactive

### DELETE /api/products/:id
Delete product

---

## ✂️ Services Endpoints

### GET /api/services
List all services
```
Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Classic Cut",
      "description": "Basic haircut service",
      "price": 50000,
      "duration": 30,
      "is_active": true
    },
    ...
  ]
}
```

### GET /api/services/:id
Get service detail

### POST /api/services
Add new service

### PUT /api/services/:id
Update service

### PATCH /api/services/:id/status
Toggle service active/inactive

### DELETE /api/services/:id
Delete service

---

## 🔧 Admin Endpoints

### POST /api/admin/bookings/:id/approve
Approve pending booking

### POST /api/admin/bookings/:id/reject
Reject pending booking

### POST /api/admin/orders/:id/approve
Approve pending order

### POST /api/admin/orders/:id/reject
Reject pending order

---

## 🔑 Authentication Requirements

All endpoints except `/api/auth/*` require JWT token in header:

```
Authorization: Bearer <token>
```

Admin-only endpoints (analytics, admin actions) also require:
```
user.role === 'admin'
```

---

## 📋 Standard Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "details": "Additional error information"
}
```

---

## 🧪 Testing

### Test with curl
```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mybarber.id","password":"admin123"}'

# Get analytics (with token)
curl -X GET http://localhost:3001/api/analytics/overview?period=30 \
  -H "Authorization: Bearer <your-token>"
```

### Test with Postman
Import collection from: `backend/postman/MyBarber-API.postman_collection.json`

### Test with Frontend
1. Open http://localhost:3000
2. Login with `admin@mybarber.id` / `admin123`
3. Navigate dashboard pages
4. Check browser DevTools Network tab

---

## ✅ Implementation Status

| Category | Endpoints | Status | Frontend Connected |
|----------|-----------|--------|-------------------|
| Auth | 5 endpoints | ✅ Complete | ✅ Yes |
| Analytics | 15+ endpoints | ✅ Complete | ✅ Yes |
| Users | 8 endpoints | ✅ Complete | ✅ Yes |
| Barbers | 7 endpoints | ✅ Complete | ✅ Yes |
| Bookings | 7 endpoints | ✅ Complete | ✅ Yes |
| Orders | 7 endpoints | ✅ Complete | ✅ Yes |
| Products | 7 endpoints | ✅ Complete | ✅ Yes |
| Services | 5 endpoints | ✅ Complete | ✅ Yes |
| Admin | 4 endpoints | ✅ Complete | ✅ Yes |

**Total**: 65+ API endpoints ready and functional

---

## 🚀 Quick Start

### Start Backend
```bash
cd backend
npm run dev
# Running on http://localhost:3001
```

### Start Frontend
```bash
cd mybarber-admin
npm run dev
# Running on http://localhost:3000
```

### Test Dashboard
1. Open http://localhost:3000
2. Login: `admin@mybarber.id` / `admin123`
3. Dashboard loads with real data from API
4. Navigate to different pages (Users, Bookings, Orders, etc.)

---

## 📚 Additional Resources

- Backend README: `backend/README.md`
- Flutter Integration: `backend/FLUTTER_INTEGRATION.md`
- Database Setup: `backend/MYSQL_SETUP.md`
- Admin Dashboard Setup: `ADMIN_DASHBOARD_COMPLETE_SETUP.md`

---

**Last Updated**: June 10, 2026  
**API Version**: 1.0  
**Status**: ✅ PRODUCTION READY
