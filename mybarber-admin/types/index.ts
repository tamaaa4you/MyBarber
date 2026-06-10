// User types
export interface User {
  id: string | number
  name: string
  email: string
  phone?: string
  role: 'admin' | 'customer'
  status: 'active' | 'inactive'
  avatar?: string
  google_id?: string
  profile_picture?: string
  created_at?: string
  updated_at?: string
}

// Barber types
export interface Barber {
  id: string | number
  name: string
  specialty?: string
  specialization?: string
  image?: string
  photo?: string
  rating: number
  review_count?: number
  total_reviews?: number
  experience_years?: number
  status: 'active' | 'inactive'
  bio?: string
  created_at?: string
  updated_at?: string
}

// Service types
export interface Service {
  id: string | number
  name: string
  description?: string
  price: number
  duration_minutes?: number
  durationMinutes?: number
  category?: string
  is_active: boolean
  image?: string
  created_at?: string
  updated_at?: string
}

// Product types
export interface Product {
  id: string | number
  name: string
  description?: string
  category?: string
  price: number
  sale_price?: number
  stock: number
  image?: string
  rating?: number
  is_sale?: boolean
  is_active: boolean
  created_at?: string
  updated_at?: string
}

// Booking types
export interface Booking {
  id: string | number
  user_id: string | number
  barber_id: string | number
  service_ids: string
  booking_date: string
  booking_time: string
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  total_price: number
  total_duration?: number
  payment_method?: string
  notes?: string
  cancel_reason?: string
  rating?: number
  review?: string
  created_at?: string
  updated_at?: string
  user?: User
  barber?: Barber
}

// Order types
export interface Order {
  id: string | number
  order_number: string
  user_id: string | number
  status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled'
  total_amount: number
  payment_method?: string
  payment_proof?: string
  shipping_address?: string
  tracking_number?: string
  notes?: string
  cancel_reason?: string
  created_at?: string
  updated_at?: string
  user?: User
  items?: OrderItem[]
}

export interface OrderItem {
  id: string | number
  order_id: string | number
  product_id: string | number
  quantity: number
  unit_price: number
  subtotal: number
  product?: Product
}

// Analytics types
export interface DashboardStats {
  totals: {
    total_users: number
    total_barbers: number
    total_bookings: number
    total_orders: number
    total_products: number
    total_services: number
  }
  period: {
    days: number
    new_users: number
    new_bookings: number
    new_orders: number
    period_revenue: number
    booking_revenue: number
    total_revenue: number
  }
  status: {
    bookings: {
      pending: number
      confirmed: number
      completed: number
      cancelled: number
    }
    orders: {
      pending: number
      processing: number
      shipped: number
      completed: number
      cancelled: number
    }
  }
}

export interface RevenueData {
  order_revenue: number
  booking_revenue: number
  total_revenue: number
  total_orders: number
  total_bookings: number
}

export interface TrendData {
  date: string
  revenue?: number
  bookings?: number
  orders?: number
  new_users?: number
}

export interface TopProduct {
  id: string | number
  name: string
  category: string
  price: number
  stock: number
  total_sold: number
  total_revenue: number
}

export interface BarberPerformance {
  id: string | number
  name: string
  specialty: string
  rating: number
  total_bookings: number
  total_revenue: number
  completed_bookings: number
  cancelled_bookings: number
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface BarberForm {
  name: string
  specialty?: string
  specialization?: string
  bio?: string
  experience_years?: number
  status: 'active' | 'inactive'
  image?: File | string
}

export interface ProductForm {
  name: string
  description?: string
  category: string
  price: number
  sale_price?: number
  stock: number
  is_sale: boolean
  is_active: boolean
  image?: File | string
}

export interface ServiceForm {
  name: string
  description?: string
  price: number
  duration_minutes: number
  is_active: boolean
  image?: File | string
}

// Table filter types
export interface TableFilters {
  search?: string
  status?: string
  date_from?: string
  date_to?: string
  category?: string
  page?: number
  limit?: number
  sort_by?: string
  sort_order?: 'asc' | 'desc'
}
