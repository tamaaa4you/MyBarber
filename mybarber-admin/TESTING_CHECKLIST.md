# MyBarber Admin Dashboard - Testing Checklist ✅

## Pre-Testing Setup

### Environment Check
- [ ] XAMPP MySQL running (localhost:3306)
- [ ] Database `mybarber_db` exists and populated
- [ ] Backend running on port 3001
- [ ] Frontend running on port 3000
- [ ] Admin account exists (admin@mybarber.id / admin123)

### Browser DevTools Open
- [ ] Console tab (untuk error messages)
- [ ] Network tab (untuk API calls)
- [ ] Application → Local Storage (untuk token check)

---

## 🔐 Authentication Tests

### Login Page
- [ ] Navigate to `http://localhost:3000/login`
- [ ] Login with admin credentials
- [ ] Check token saved in localStorage
- [ ] Redirect to dashboard after login
- [ ] Try invalid credentials → shows error toast

### Auto-Login (dari Flutter)
- [ ] Flutter app dapat login sebagai admin
- [ ] Browser opens automatically
- [ ] URL contains JWT token (`/auto-login?jwt=...`)
- [ ] Auto-redirect to dashboard
- [ ] No need to re-enter password

---

## 📊 Dashboard Tests (`/`)

### Page Load
- [ ] Dashboard loads without errors
- [ ] All stat cards display numbers
- [ ] No "Failed to load" toasts appear

### Stats Display
- [ ] Total Users shows correct count
- [ ] Total Barbers shows correct count
- [ ] Total Bookings shows correct count
- [ ] Total Orders shows correct count

### Period Stats
- [ ] New users (30 days) displays
- [ ] New bookings displays
- [ ] New orders displays
- [ ] Total revenue displays in IDR format

### Booking Status Breakdown
- [ ] Pending count displays
- [ ] Confirmed count displays
- [ ] Completed count displays
- [ ] Cancelled count displays

---

## 👥 Users Page Tests (`/users`)

### Data Loading
- [ ] Users table loads successfully
- [ ] Loading skeleton shows while fetching
- [ ] All users display in table

### Search Functionality
- [ ] Type in search box
- [ ] Results filter by name
- [ ] Results filter by email
- [ ] "No users found" shows if no match

### Role Filter
- [ ] "All Roles" shows all users
- [ ] "Admin" filter shows only admins
- [ ] "Customer" filter shows only customers
- [ ] Count updates correctly

### Pagination
- [ ] Shows 10 users per page
- [ ] Page numbers display correctly
- [ ] "Next" button works
- [ ] "Previous" button works
- [ ] Disabled when on first/last page

### User Actions
- [ ] "Deactivate" button shows for active users
- [ ] Click deactivate → toast shows success
- [ ] User status changes to "inactive"
- [ ] "Activate" button shows for inactive users
- [ ] Click activate → toast shows success
- [ ] Admin users have no action buttons

### UI/UX
- [ ] Status badges show correct colors
- [ ] User avatars show first letter
- [ ] Email and phone display correctly
- [ ] Hover effect on table rows
- [ ] Empty state shows when no users

---

## ✂️ Barbers Page Tests (`/barbers`)

### Data Loading
- [ ] Barbers load in card grid
- [ ] Loading skeleton shows (cards)
- [ ] All barbers display

### Search
- [ ] Search by name works
- [ ] Search by specialty works
- [ ] Empty state shows if no match

### Card Display
- [ ] Barber photo/avatar shows
- [ ] Name displays
- [ ] Specialty displays
- [ ] Rating with star icon
- [ ] Review count displays
- [ ] Experience years (if available)
- [ ] Bio snippet with line clamp
- [ ] Status badge

### Hover Effects
- [ ] Cards lift on hover
- [ ] Edit/View buttons appear on hover
- [ ] Smooth transitions

### Actions
- [ ] "Add Barber" button opens modal
- [ ] "Edit" button opens modal with barber data
- [ ] Modal shows placeholder message
- [ ] Modal closes on X button

---

## 📅 Bookings Page Tests (`/bookings`)

### Data Loading
- [ ] Bookings load in table
- [ ] Loading skeleton shows
- [ ] All bookings display

### Status Filter Tabs
- [ ] "All" shows all bookings
- [ ] "Pending" shows only pending
- [ ] "Confirmed" shows only confirmed
- [ ] "Completed" shows only completed
- [ ] "Cancelled" shows only cancelled
- [ ] Count badges update correctly

### Table Display
- [ ] Customer name & email show
- [ ] Barber name & specialty show
- [ ] Date with calendar icon
- [ ] Time with clock icon
- [ ] Price in IDR format
- [ ] Status badge with correct color

### Actions (Pending Bookings Only)
- [ ] Approve button shows
- [ ] Reject button shows
- [ ] Click Approve → toast success
- [ ] Booking status changes to "confirmed"
- [ ] Table refreshes automatically
- [ ] Click Reject → toast success
- [ ] Booking status changes to "cancelled"

### Empty States
- [ ] Shows when no bookings
- [ ] Different message per filter

---

## 📦 Orders Page Tests (`/orders`)

### Data Loading
- [ ] Orders load in table
- [ ] Loading skeleton shows
- [ ] All orders display

### Status Filter Tabs
- [ ] "All" shows all orders
- [ ] "Pending" shows only pending
- [ ] "Processing" shows only processing
- [ ] "Shipped" shows only shipped
- [ ] "Completed" shows only completed
- [ ] "Cancelled" shows only cancelled
- [ ] Count badges update

### Table Display
- [ ] Order number with icon
- [ ] Customer name & email
- [ ] Item count
- [ ] First item name shows
- [ ] "+X more" if multiple items
- [ ] Total amount in IDR
- [ ] Status badge
- [ ] Created date formatted

### Actions (Pending Orders Only)
- [ ] Approve button shows
- [ ] Reject button shows
- [ ] Click Approve → toast success
- [ ] Order status → "processing"
- [ ] Table refreshes
- [ ] Click Reject → toast success
- [ ] Order status → "cancelled"
- [ ] **Stock restored** (check in products table)

### Empty States
- [ ] Shows when no orders
- [ ] Different message per filter

---

## 📦 Products Page Tests (`/products`)

### Data Loading
- [ ] Products load in table
- [ ] Loading skeleton shows
- [ ] All products display

### Search
- [ ] Search by product name
- [ ] Search by category
- [ ] Results filter correctly
- [ ] Pagination resets to page 1

### Table Display
- [ ] Product image shows (or placeholder icon)
- [ ] Product name displays
- [ ] Description truncated
- [ ] Category badge
- [ ] Price in IDR format
- [ ] Sale price (if applicable)
- [ ] Stock quantity
- [ ] **Low stock warning** (<10 items)
- [ ] Status badge (Active/Inactive)

### Pagination
- [ ] Shows 10 products per page
- [ ] Navigation works
- [ ] Page info displays ("Showing X to Y of Z")

### Actions
- [ ] "Add Product" button opens modal
- [ ] "Edit" button opens modal
- [ ] Modal shows placeholder

### Low Stock Warning
- [ ] Products with stock <10 show orange badge
- [ ] Warning icon displays
- [ ] Text color is warning yellow/orange

---

## 🛠️ Services Page Tests (`/services`)

### Data Loading
- [ ] Services load in card grid
- [ ] Loading skeleton shows (cards)
- [ ] All services display

### Filter Tabs
- [ ] "All Services" shows all
- [ ] "Active" shows only active
- [ ] "Inactive" shows only inactive
- [ ] Count badges correct

### Card Display
- [ ] Service icon (wrench)
- [ ] Service name
- [ ] Category (if available)
- [ ] Description with line clamp
- [ ] Price in large font (IDR)
- [ ] Duration with clock icon
- [ ] Status badge clickable

### Actions
- [ ] "Add Service" opens modal
- [ ] "Edit Service" opens modal
- [ ] Status toggle click → toast "coming soon"
- [ ] Hover effect on cards

---

## 📈 Analytics Page Tests (`/analytics`)

### Page Load
- [ ] Analytics page loads
- [ ] Loading state shows
- [ ] No errors in console

### User Growth Chart
- [ ] Chart renders
- [ ] Shows last 30 days
- [ ] Line graph with coffee brown color
- [ ] X-axis shows dates
- [ ] Y-axis shows user count
- [ ] Tooltip shows on hover
- [ ] Empty state if no data

### Revenue Trend Chart
- [ ] Bar chart renders
- [ ] Shows last 30 days
- [ ] Green bars
- [ ] Rounded corners on bars
- [ ] Tooltip shows formatted currency
- [ ] Empty state if no data

### Top Products Table
- [ ] Table loads
- [ ] Shows rank (1, 2, 3 with colors)
- [ ] Product name
- [ ] Category badge
- [ ] Units sold
- [ ] Revenue in IDR
- [ ] Empty state if no products

### Barber Performance Cards
- [ ] Card grid loads
- [ ] Shows top 6 barbers
- [ ] Barber name & specialty
- [ ] Total bookings (badged)
- [ ] Revenue (green text)
- [ ] Rating with star
- [ ] Medal icons for top 3
- [ ] Empty state if no data

---

## 🎨 UI/UX Consistency Tests

### Colors
- [ ] Primary color (Coffee Brown #6F4E37) used consistently
- [ ] Secondary color (Beige #D9C3A5) for backgrounds
- [ ] Warm white (#FAF7F2) page background
- [ ] Border color (#E8E0D5) consistent

### Status Badge Colors
- [ ] Pending → Yellow
- [ ] Active/Confirmed → Green
- [ ] Inactive/Cancelled → Red
- [ ] Completed → Blue
- [ ] Processing/In Progress → Purple

### Typography
- [ ] Page titles use Oswald font
- [ ] Body text uses Poppins font
- [ ] Heading hierarchy consistent
- [ ] Text sizes appropriate

### Loading States
- [ ] All pages show skeleton while loading
- [ ] Coffee brown spinner
- [ ] No flash of empty content

### Empty States
- [ ] Icon displays
- [ ] Title & description
- [ ] Action button (where appropriate)
- [ ] Centered layout

### Hover Effects
- [ ] Table rows highlight on hover
- [ ] Buttons change shade on hover
- [ ] Cards lift slightly on hover
- [ ] Smooth transitions

### Responsive Design (Optional)
- [ ] Test on mobile screen size
- [ ] Tables responsive/scrollable
- [ ] Cards stack on mobile
- [ ] Navigation accessible

---

## 🔔 Toast Notifications

### Success Toasts
- [ ] User activated/deactivated
- [ ] Booking approved/rejected
- [ ] Order approved/rejected
- [ ] Auto-dismiss after 4 seconds

### Error Toasts
- [ ] Failed to load data
- [ ] Failed to update
- [ ] Network errors
- [ ] Shows error message

---

## 🐛 Error Handling Tests

### Network Failures
- [ ] Stop backend server
- [ ] Reload page → "Failed to load" toast
- [ ] Try actions → shows error
- [ ] Start backend → refresh works

### Invalid Data
- [ ] Missing fields in API response
- [ ] Empty arrays handled
- [ ] Null values don't crash

### Token Expiry
- [ ] Clear localStorage token
- [ ] Try to access dashboard
- [ ] Redirects to login
- [ ] Login again works

---

## ✅ Final Checks

### Performance
- [ ] Pages load quickly (<2 seconds)
- [ ] No console errors
- [ ] No console warnings
- [ ] Images load properly
- [ ] Charts render smoothly

### Data Consistency
- [ ] Dashboard stats match individual pages
- [ ] Counts update after actions
- [ ] Data refreshes properly
- [ ] No stale data displayed

### Browser Compatibility (Optional)
- [ ] Chrome (primary)
- [ ] Edge
- [ ] Firefox
- [ ] Safari

---

## 📋 Test Summary

### Total Tests: ~250+
- [ ] Authentication (5)
- [ ] Dashboard (12)
- [ ] Users (20)
- [ ] Barbers (15)
- [ ] Bookings (20)
- [ ] Orders (22)
- [ ] Products (20)
- [ ] Services (15)
- [ ] Analytics (20)
- [ ] UI/UX (25)
- [ ] Toasts (6)
- [ ] Error Handling (8)
- [ ] Final Checks (10)

---

## 🎉 All Tests Passed?

**Congratulations!** Dashboard MyBarber siap digunakan! 

Jika ada test yang gagal, lihat:
- `TROUBLESHOOTING_UI.md` - Untuk masalah UI
- `QUICK_START_GUIDE.md` - Untuk setup issues
- Console browser (F12) - Untuk error details

**Happy Testing! 🚀**
