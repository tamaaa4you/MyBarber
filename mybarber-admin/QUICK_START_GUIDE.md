# MyBarber Admin Dashboard - Quick Start Guide 🚀

## Prerequisites

Sebelum memulai, pastikan Anda sudah install:
- ✅ Node.js (v18 atau lebih tinggi)
- ✅ XAMPP (untuk MySQL database)
- ✅ Git (optional)

---

## 🏃 Quick Start (3 Langkah)

### 1️⃣ Start Database
```bash
# Buka XAMPP Control Panel
# Start MySQL service
# Database: mybarber_db
# Port: 3306
```

### 2️⃣ Start Backend API
```bash
cd backend
npm install  # (jika belum pernah)
npm start
```
**Backend berjalan di:** `http://localhost:3001`

### 3️⃣ Start Admin Dashboard
```bash
cd mybarber-admin
npm install  # (jika belum pernah)
npm run dev
```
**Dashboard berjalan di:** `http://localhost:3000`

---

## 🔑 Login Credentials

### Admin Account
- **Email:** `admin@mybarber.id`
- **Password:** `admin123`

### Auto-Login dari Flutter
Admin bisa login melalui Flutter app, dan browser akan otomatis membuka dashboard dengan JWT token.

---

## 📱 Fitur Dashboard

### ✅ Yang Sudah Selesai

#### 1. **Dashboard Overview** (`/`)
- Total users, barbers, bookings, orders
- Statistik periode (30 hari)
- Status breakdown bookings
- MyBarber themed cards

#### 2. **User Management** (`/users`)
- ✅ Daftar semua users
- ✅ Search by name/email
- ✅ Filter by role (All/Admin/Customer)
- ✅ Pagination (10 items/page)
- ✅ Activate/Deactivate user
- ✅ Status badges

#### 3. **Barber Management** (`/barbers`)
- ✅ Card grid layout
- ✅ Search by name/specialty
- ✅ Photo/avatar display
- ✅ Rating & reviews
- ✅ Experience years
- ✅ Edit/View buttons (modal placeholder)

#### 4. **Booking Management** (`/bookings`)
- ✅ Filter by status tabs
- ✅ Customer & barber info
- ✅ Date & time display
- ✅ **Approve/Reject** buttons
- ✅ Status color coding

#### 5. **Order Management** (`/orders`)
- ✅ Filter by status tabs
- ✅ Order items preview
- ✅ **Approve/Reject** buttons
- ✅ Stock restoration on reject
- ✅ Status color coding

#### 6. **Product Management** (`/products`)
- ✅ Image preview
- ✅ Search by name/category
- ✅ Pagination
- ✅ **Low stock warnings**
- ✅ Category badges
- ✅ Edit button (modal placeholder)

#### 7. **Service Management** (`/services`)
- ✅ Card grid layout
- ✅ Filter tabs (All/Active/Inactive)
- ✅ Price & duration display
- ✅ Status toggle (backend needed)
- ✅ Edit button (modal placeholder)

#### 8. **Analytics** (`/analytics`)
- ✅ User growth chart (30 days)
- ✅ Revenue trend chart (30 days)
- ✅ Top selling products
- ✅ Barber performance metrics
- ✅ Empty states for no data

---

## 🎨 Design System

### Warna MyBarber
```css
Primary (Coffee Brown): #6F4E37
Background (Warm White): #FAF7F2
Secondary (Beige): #D9C3A5
Border: #E8E0D5
Success: #4CAF50
Warning: #FFB74D
Error: #E57373
```

### Status Colors
- **Pending** → Yellow
- **Active/Confirmed** → Green
- **Inactive/Cancelled** → Red
- **Completed** → Blue
- **Processing** → Purple

### Typography
- **Headings:** Oswald font
- **Body:** Poppins font

---

## 🛠️ Komponen Reusable

Semua komponen ada di `components/ui/`:

```tsx
// 1. Loading States
import { LoadingSkeleton, TableSkeleton, CardSkeleton } from '@/components/ui/loading-skeleton'

// 2. Empty States
import { EmptyState } from '@/components/ui/empty-state'

// 3. Status Badges
import { StatusBadge } from '@/components/ui/status-badge'

// 4. Modal
import { Modal } from '@/components/ui/modal'

// 5. Pagination
import { Pagination } from '@/components/ui/pagination'
```

### Contoh Penggunaan:

```tsx
// Loading skeleton
if (loading) return <LoadingSkeleton />

// Empty state
<EmptyState
  icon={Package}
  title="No products yet"
  description="Add your first product"
  action={{ label: 'Add Product', onClick: handleAdd }}
/>

// Status badge
<StatusBadge status="pending" type="booking" />

// Modal
<Modal isOpen={isOpen} onClose={onClose} title="Add Product" size="lg">
  {/* Form content */}
</Modal>

// Pagination
<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
  totalItems={items.length}
  itemsPerPage={10}
/>
```

---

## 📡 API Endpoints

### Analytics
```
GET /api/analytics/overview?period=30
GET /api/analytics/users/growth?days=30
GET /api/analytics/revenue/trend?days=30
GET /api/analytics/products/top-selling?limit=5
GET /api/analytics/barbers/performance
```

### Admin
```
GET  /api/admin/users
PUT  /api/admin/users/:id/activate
PUT  /api/admin/users/:id/deactivate

GET  /api/admin/barbers
GET  /api/admin/bookings
PUT  /api/admin/bookings/:id/approve
PUT  /api/admin/bookings/:id/reject

GET  /api/admin/orders
PUT  /api/admin/orders/:id/approve
PUT  /api/admin/orders/:id/reject

GET  /api/admin/products
```

### Public
```
GET  /api/services
```

---

## 🐛 Troubleshooting

### Dashboard tidak bisa load data
```bash
# 1. Cek backend berjalan
curl http://localhost:3001/api/analytics/overview?period=30

# 2. Cek MySQL berjalan
# Buka XAMPP, pastikan MySQL hijau

# 3. Cek console browser (F12)
# Lihat error di Network tab
```

### Port sudah digunakan
```bash
# Backend (port 3001)
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Frontend (port 3000)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Tailwind classes tidak bekerja
```bash
# Pastikan pakai Tailwind v3, bukan v4
cd mybarber-admin
npm list tailwindcss
# Harus: tailwindcss@3.4.1

# Rebuild jika perlu
npm run build
```

### Token expired / 401 error
```
# Clear localStorage dan login ulang
1. Buka DevTools (F12)
2. Application → Local Storage
3. Clear all
4. Login ulang
```

---

## 📝 Next Steps (Optional)

### Forms yang Perlu Dibuat
1. **Barber Form** - Add/Edit dengan photo upload
2. **Product Form** - Add/Edit dengan image upload
3. **Service Form** - Add/Edit dengan price/duration

### Backend Endpoints yang Perlu Ditambahkan
```
POST /api/admin/barbers
PUT  /api/admin/barbers/:id
POST /api/admin/products
PUT  /api/admin/products/:id
POST /api/admin/services
PUT  /api/admin/services/:id
PUT  /api/admin/services/:id/toggle
```

### Enhancement Ideas
- Bulk actions (approve multiple bookings)
- Export to CSV/PDF
- Advanced filters (date range)
- Push notifications
- Real-time updates (WebSocket)
- Mobile responsive improvements
- Dark mode

---

## 📚 Dokumentasi Lain

- `IMPLEMENTATION_COMPLETE.md` - Daftar lengkap fitur yang sudah selesai
- `IMPLEMENTATION_STATUS.md` - Status implementasi per halaman
- `FIX_IMPLEMENTATION_PLAN.md` - Rencana perbaikan (jika ada)
- `TROUBLESHOOTING_UI.md` - Panduan troubleshooting UI issues

---

## 🎉 Selamat!

Dashboard MyBarber sudah siap digunakan! Semua halaman sudah:
- ✅ Themed dengan warna MyBarber
- ✅ Memiliki loading states yang baik
- ✅ Memiliki empty states yang informatif
- ✅ Search & filter berfungsi
- ✅ Pagination di halaman yang perlu
- ✅ Action buttons (approve/reject/activate) berfungsi

**Enjoy managing your barbershop! ✂️💈**
