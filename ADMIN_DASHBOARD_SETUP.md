# 🎨 MyBarber Admin Dashboard Setup Guide

## 📋 Overview

Admin dashboard built with **Next.js 14** (App Router) + **Tailwind CSS** + **shadcn/ui**

---

## 🚀 Quick Setup

### 1. Create Next.js Project

```bash
# Navigate to Flutter directory
cd D:\Flutter

# Create Next.js app with TypeScript and Tailwind
npx create-next-app@14 mybarber-admin --typescript --tailwind --app --no-src-dir --import-alias "@/*"

# Navigate to project
cd mybarber-admin
```

### 2. Install Dependencies

```bash
# UI Components & Styling
npm install @radix-ui/react-avatar @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-popover @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slot @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-tooltip

# Icons & Charts
npm install lucide-react recharts

# State Management & Data Fetching
npm install zustand axios swr

# Table & Forms
npm install @tanstack/react-table react-hook-form zod @hookform/resolvers

# Date & Notifications
npm install date-fns sonner

# Export
npm install jspdf jspdf-autotable xlsx

# Utilities
npm install clsx tailwind-merge class-variance-authority

# Dev Dependencies
npm install -D @types/node @types/react @types/react-dom
```

### 3. Install shadcn/ui

```bash
# Initialize shadcn/ui
npx shadcn-ui@latest init

# Select these options:
# - Style: Default
# - Base color: Slate
# - CSS variables: Yes
```

### 4. Add shadcn/ui Components

```bash
# Add required components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add table
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add select
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add skeleton
```

---

## 📁 Project Structure

```
mybarber-admin/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx          # Login page
│   ├── (dashboard)/
│   │   ├── layout.tsx            # Dashboard layout with sidebar
│   │   ├── page.tsx              # Dashboard overview
│   │   ├── users/
│   │   │   └── page.tsx
│   │   ├── barbers/
│   │   │   └── page.tsx
│   │   ├── bookings/
│   │   │   └── page.tsx
│   │   ├── orders/
│   │   │   └── page.tsx
│   │   ├── products/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   └── analytics/
│   │       └── page.tsx
│   ├── api/
│   │   └── [...catchall]/
│   │       └── route.ts          # API proxy to backend
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── dashboard/
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   ├── stats-card.tsx
│   │   └── charts/
│   ├── tables/
│   │   ├── users-table.tsx
│   │   ├── bookings-table.tsx
│   │   └── orders-table.tsx
│   └── forms/
│       ├── barber-form.tsx
│       ├── product-form.tsx
│       └── service-form.tsx
├── lib/
│   ├── api.ts                    # Axios instance
│   ├── auth.ts                   # Auth utilities
│   ├── utils.ts                  # Utility functions
│   └── constants.ts              # Constants
├── store/
│   ├── auth-store.ts             # Auth state
│   └── ui-store.ts               # UI state
├── types/
│   ├── index.ts                  # Type definitions
│   ├── api.ts
│   └── models.ts
└── public/
    └── images/
```

---

## 🔧 Configuration Files

### `.env.local`

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# App Config
NEXT_PUBLIC_APP_NAME=MyBarber Admin
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### `tailwind.config.ts` (Update)

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
```

---

## 🎨 Key Features

### Authentication
- ✅ JWT-based login
- ✅ Protected routes
- ✅ Role-based access (admin only)
- ✅ Persistent session
- ✅ Auto logout on token expiry

### Dashboard Overview
- ✅ Total users, barbers, bookings, orders
- ✅ Revenue statistics
- ✅ Recent activities
- ✅ Status breakdown charts
- ✅ Growth trends

### User Management
- ✅ View all users
- ✅ Search & filter
- ✅ Activate/deactivate accounts
- ✅ View user details & history
- ✅ Export to Excel/PDF

### Barber Management
- ✅ CRUD operations
- ✅ Upload barber photos
- ✅ Manage availability
- ✅ Performance analytics
- ✅ Ratings & reviews

### Booking Management
- ✅ View all bookings
- ✅ Filter by status & date
- ✅ Approve/reject bookings
- ✅ Update booking status
- ✅ Cancel with reason
- ✅ Export reports

### Order Management
- ✅ View all orders
- ✅ Update order status
- ✅ Approve/reject orders
- ✅ Track shipments
- ✅ Refund processing
- ✅ Export invoices

### Product Management
- ✅ CRUD operations
- ✅ Upload product images
- ✅ Stock management
- ✅ Price updates
- ✅ Sales analytics
- ✅ Low stock alerts

### Service Management
- ✅ CRUD operations
- ✅ Set pricing & duration
- ✅ Activate/deactivate services
- ✅ Usage statistics

### Analytics
- ✅ Revenue charts (daily, weekly, monthly)
- ✅ User growth trends
- ✅ Booking analytics
- ✅ Product sales analysis
- ✅ Barber performance
- ✅ Top selling products
- ✅ Export reports

---

## 🔐 API Endpoints Used

### Auth
```
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
```

### Users
```
GET    /api/admin/users
PUT    /api/admin/users/:id/activate
PUT    /api/admin/users/:id/deactivate
```

### Barbers
```
GET    /api/admin/barbers
POST   /api/admin/barbers
PUT    /api/admin/barbers/:id
DELETE /api/admin/barbers/:id
```

### Bookings
```
GET    /api/admin/bookings
PUT    /api/admin/bookings/:id/approve
PUT    /api/admin/bookings/:id/reject
PUT    /api/admin/bookings/:id/status
```

### Orders
```
GET    /api/admin/orders
PUT    /api/admin/orders/:id/approve
PUT    /api/admin/orders/:id/reject
PUT    /api/admin/orders/:id/status
```

### Products
```
GET    /api/admin/products
POST   /api/admin/products
PUT    /api/admin/products/:id
DELETE /api/admin/products/:id
```

### Services
```
GET    /api/services
POST   /api/services
PUT    /api/services/:id
DELETE /api/services/:id
```

### Analytics
```
GET    /api/analytics/overview
GET    /api/analytics/revenue
GET    /api/analytics/revenue/trend
GET    /api/analytics/users/growth
GET    /api/analytics/bookings/stats
GET    /api/analytics/bookings/trend
GET    /api/analytics/bookings/by-barber
GET    /api/analytics/bookings/by-service
GET    /api/analytics/orders/stats
GET    /api/analytics/products/top-selling
GET    /api/analytics/products/low-stock
GET    /api/analytics/barbers/performance
```

---

## 🚀 Running the Project

### Start Backend API
```bash
cd D:\Flutter\backend
npm run dev
# Backend runs on http://localhost:3001
```

### Start Admin Dashboard
```bash
cd D:\Flutter\mybarber-admin
npm run dev
# Dashboard runs on http://localhost:3000
```

### Login Credentials
```
Email: admin@mybarber.id
Password: admin123
```

---

## 📝 Next Steps

After setup, I will create:

1. ✅ Core utilities (`lib/api.ts`, `lib/auth.ts`)
2. ✅ Auth store with Zustand
3. ✅ Type definitions
4. ✅ Login page
5. ✅ Dashboard layout with sidebar
6. ✅ Dashboard overview page
7. ✅ All management pages (users, barbers, bookings, orders, products, services)
8. ✅ Analytics page with charts
9. ✅ Reusable components (tables, forms, modals)
10. ✅ Export functionality

---

## 🎯 Admin Dashboard URL

Once running:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api
- **Database:** phpMyAdmin (localhost/phpmyadmin)

---

Ready to proceed with creating the Next.js files? 🚀
