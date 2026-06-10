# MyBarber Admin Dashboard 💈

<div align="center">

![MyBarber Logo](https://via.placeholder.com/200x100/6F4E37/FFFFFF?text=MyBarber)

**Professional Barbershop Management System**

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Documentation](#-documentation)
- [API Reference](#-api-reference)
- [Design System](#-design-system)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

MyBarber Admin Dashboard adalah platform manajemen komprehensif untuk bisnis barbershop. Dibangun dengan Next.js 14, TypeScript, dan Tailwind CSS, dashboard ini menyediakan interface yang modern dan user-friendly untuk mengelola semua aspek operasional barbershop.

### Kenapa MyBarber?

- ✅ **Modern & Fast** - Built with Next.js 14 App Router
- ✅ **Type-Safe** - Full TypeScript support
- ✅ **Beautiful UI** - Custom MyBarber brand theme
- ✅ **Mobile Friendly** - Responsive design
- ✅ **Real-time Updates** - Live data synchronization
- ✅ **Easy to Use** - Intuitive interface

---

## ✨ Features

### 📊 Dashboard Analytics
- Real-time business metrics
- User growth tracking (30-day trends)
- Revenue analytics with charts
- Top products & barber performance
- Booking status breakdown

### 👥 User Management
- Complete user list with search & filters
- Role-based filtering (Admin/Customer)
- Activate/deactivate users
- Pagination support
- User profile viewing

### ✂️ Barber Management
- Barber profiles with photos
- Ratings & reviews display
- Experience tracking
- Specialty management
- Performance metrics

### 📅 Booking Management
- Multi-status booking tracking
- Approve/reject workflows
- Customer & barber information
- Date & time scheduling
- Booking history

### 📦 Order Management
- Order processing pipeline
- Item & inventory tracking
- Approve/reject with stock management
- Payment & shipping info
- Order history & analytics

### 🛍️ Product Management
- Product catalog with images
- Category organization
- Low stock warnings
- Price & inventory management
- Search & pagination

### 🛠️ Service Management
- Service catalog
- Duration & pricing
- Active/inactive toggling
- Category grouping

---

## 🚀 Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4.1
- **UI Components:** Custom components + Lucide Icons
- **Charts:** Recharts
- **HTTP Client:** Axios
- **State Management:** React Hooks
- **Notifications:** Sonner (Toast)

### Backend Integration
- **API:** RESTful API (Node.js/Express)
- **Database:** MySQL (via XAMPP)
- **Authentication:** JWT tokens
- **Port:** Backend (3001), Frontend (3000)

### Development Tools
- **Package Manager:** npm
- **Linting:** ESLint
- **Formatting:** Prettier (optional)
- **Version Control:** Git

---

## 🏃 Getting Started

### Prerequisites

```bash
# Required
Node.js >= 18.0.0
MySQL (via XAMPP)
npm or yarn

# Optional
Git
```

### Installation

1. **Clone Repository**
```bash
git clone <repository-url>
cd mybarber-admin
```

2. **Install Dependencies**
```bash
npm install
```

3. **Environment Setup**
```bash
# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > .env.local
```

4. **Start MySQL Database**
```bash
# Open XAMPP Control Panel
# Start MySQL service
# Database: mybarber_db
```

5. **Start Backend API**
```bash
cd ../backend
npm install
npm start
# Backend runs on http://localhost:3001
```

6. **Start Development Server**
```bash
cd ../mybarber-admin
npm run dev
# Dashboard runs on http://localhost:3000
```

7. **Login**
```
Email: admin@mybarber.id
Password: admin123
```

### Quick Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
# Start XAMPP MySQL manually
```

---

## 📁 Project Structure

```
mybarber-admin/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth layout group
│   │   ├── login/           # Login page
│   │   └── auto-login/      # Auto-login from Flutter
│   ├── (dashboard)/         # Dashboard layout group
│   │   ├── page.tsx         # Dashboard overview
│   │   ├── users/           # User management
│   │   ├── barbers/         # Barber management
│   │   ├── bookings/        # Booking management
│   │   ├── orders/          # Order management
│   │   ├── products/        # Product management
│   │   ├── services/        # Service management
│   │   └── analytics/       # Analytics & reports
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   │   ├── loading-skeleton.tsx
│   │   ├── empty-state.tsx
│   │   ├── status-badge.tsx
│   │   ├── modal.tsx
│   │   └── pagination.tsx
│   └── dashboard/           # Dashboard components
│       ├── sidebar.tsx
│       ├── header.tsx
│       └── stats-card.tsx
├── lib/                     # Utilities
│   ├── api.ts              # API client (Axios)
│   └── utils.ts            # Helper functions
├── types/                   # TypeScript types
│   └── index.ts            # Type definitions
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript config
└── package.json            # Dependencies

Documentation files:
├── README.md                        # This file
├── QUICK_START_GUIDE.md            # Quick start guide
├── IMPLEMENTATION_COMPLETE.md      # Feature completion status
├── TESTING_CHECKLIST.md            # Testing guide
└── TROUBLESHOOTING_UI.md           # UI troubleshooting
```

---

## 📚 Documentation

### Main Docs
- **[Quick Start Guide](QUICK_START_GUIDE.md)** - Setup dalam 3 langkah
- **[Implementation Complete](IMPLEMENTATION_COMPLETE.md)** - Fitur yang sudah selesai
- **[Testing Checklist](TESTING_CHECKLIST.md)** - Panduan testing komprehensif

### Additional Docs
- **[Troubleshooting](TROUBLESHOOTING_UI.md)** - Solusi masalah umum
- **[API Documentation](../backend/README.md)** - Backend API reference

---

## 🔌 API Reference

### Base URL
```
http://localhost:3001/api
```

### Authentication
```typescript
// Login
POST /auth/login
Body: { email: string, password: string }
Response: { success: boolean, token: string, user: User }

// Get Current User
GET /auth/me
Headers: { Authorization: "Bearer <token>" }
```

### Admin Endpoints
```typescript
// Users
GET    /admin/users
PUT    /admin/users/:id/activate
PUT    /admin/users/:id/deactivate

// Barbers
GET    /admin/barbers

// Bookings
GET    /admin/bookings
PUT    /admin/bookings/:id/approve
PUT    /admin/bookings/:id/reject

// Orders
GET    /admin/orders
PUT    /admin/orders/:id/approve
PUT    /admin/orders/:id/reject

// Products
GET    /admin/products
```

### Analytics
```typescript
GET /analytics/overview?period=30
GET /analytics/users/growth?days=30
GET /analytics/revenue/trend?days=30
GET /analytics/products/top-selling?limit=5
GET /analytics/barbers/performance
```

---

## 🎨 Design System

### Brand Colors

```css
/* Primary */
--primary: #6F4E37;          /* Coffee Brown */
--primary-dark: #5A3D2B;     /* Darker shade */
--primary-light: #8B6F47;    /* Lighter shade */

/* Neutrals */
--background: #FAF7F2;        /* Warm White */
--card: #FFFFFF;              /* Card background */
--secondary: #D9C3A5;         /* Beige */
--border: #E8E0D5;            /* Subtle border */
--muted: #6B6B6B;             /* Muted text */

/* Status */
--success: #4CAF50;           /* Green */
--warning: #FFB74D;           /* Orange */
--error: #E57373;             /* Red */
```

### Typography

```css
/* Fonts */
--font-heading: 'Oswald', sans-serif;
--font-body: 'Poppins', sans-serif;

/* Sizes */
Page Title: 3xl (30px)
Section Heading: lg (18px)
Body Text: sm (14px)
Caption: xs (12px)
```

### Components

All reusable components follow consistent patterns:

```tsx
// Status Badge
<StatusBadge status="pending" type="booking" />

// Empty State
<EmptyState
  icon={Package}
  title="No products"
  description="Add your first product"
  action={{ label: "Add", onClick: handleAdd }}
/>

// Loading
<LoadingSkeleton />
<TableSkeleton />
<CardSkeleton />

// Modal
<Modal isOpen={true} onClose={close} title="Edit" size="lg">
  {/* content */}
</Modal>

// Pagination
<Pagination
  currentPage={1}
  totalPages={5}
  onPageChange={setPage}
/>
```

---

## 📸 Screenshots

### Dashboard Overview
![Dashboard](https://via.placeholder.com/800x400/6F4E37/FFFFFF?text=Dashboard+Screenshot)

### User Management
![Users](https://via.placeholder.com/800x400/6F4E37/FFFFFF?text=User+Management)

### Analytics
![Analytics](https://via.placeholder.com/800x400/6F4E37/FFFFFF?text=Analytics+Charts)

---

## 🤝 Contributing

Kontribusi sangat diterima! Silakan ikuti langkah berikut:

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

### Coding Standards
- Use TypeScript untuk type safety
- Follow existing component patterns
- Use Tailwind utility classes
- Add proper error handling
- Write meaningful commit messages

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

**MyBarber Development Team**

- Backend Developer - API & Database
- Frontend Developer - Dashboard UI
- Flutter Developer - Mobile App
- Designer - UI/UX

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Lucide Icons](https://lucide.dev/) - Beautiful icons
- [Recharts](https://recharts.org/) - Chart library
- [Sonner](https://sonner.emilkowal.ski/) - Toast notifications

---

## 📞 Support

Butuh bantuan? Hubungi kami:

- 📧 Email: support@mybarber.id
- 💬 WhatsApp: +62-xxx-xxx-xxxx
- 🌐 Website: https://mybarber.id

---

## 🔮 Roadmap

### Phase 1 (Completed ✅)
- [x] Dashboard overview
- [x] User management
- [x] Barber management
- [x] Booking management
- [x] Order management
- [x] Product management
- [x] Service management
- [x] Analytics & reports

### Phase 2 (Coming Soon 🚧)
- [ ] Add/Edit forms for all resources
- [ ] Image upload functionality
- [ ] Bulk actions
- [ ] Advanced filters
- [ ] Export to CSV/PDF
- [ ] Push notifications

### Phase 3 (Future 🔮)
- [ ] Real-time updates (WebSocket)
- [ ] Mobile app integration
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] Role-based permissions

---

<div align="center">

**Made with ☕ by MyBarber Team**

[Website](https://mybarber.id) • [Documentation](QUICK_START_GUIDE.md) • [Report Bug](https://github.com/mybarber/issues) • [Request Feature](https://github.com/mybarber/issues)

</div>
