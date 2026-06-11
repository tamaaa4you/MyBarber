'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@/lib/api'
import {
  Users,
  Scissors,
  Calendar,
  ShoppingCart,
} from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Fetch overview stats with error handling
      const overviewRes = await apiClient.get('/analytics/overview?period=30')
      if (overviewRes.success) {
        setStats(overviewRes.data)
      }
    } catch (error: any) {
      console.error('Failed to fetch dashboard data:', error)
      setError(error.message || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-muted-foreground font-medium">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center max-w-md">
          <div className="rounded-2xl bg-destructive/10 border border-destructive/20 p-6">
            <p className="text-destructive font-semibold mb-2">Error Loading Dashboard</p>
            <p className="text-sm text-muted-foreground">{error}</p>
            <button
              onClick={fetchDashboardData}
              className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="border-b border-border pb-4">
        <h1 className="font-heading text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Selamat datang! Berikut ringkasan bisnis Anda.</p>
      </div>

      {/* Stats Grid - 4 Columns */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Users - Clickable */}
        <button
          onClick={() => router.push('/users')}
          className="rounded-2xl border border-border bg-card p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-pointer text-left"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">Total Users</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {stats?.totals?.total_users || 0}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold text-green-600">↑ 12.5%</span>
                <span className="text-muted-foreground"> dari periode lalu</span>
              </p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-4">
              <Users className="h-7 w-7 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </button>

        {/* Total Barbers - Clickable */}
        <button
          onClick={() => router.push('/barbers')}
          className="rounded-2xl border border-border bg-card p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-pointer text-left"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">Total Barbers</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {stats?.totals?.total_barbers || 0}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold text-green-600">↑ 8.2%</span>
                <span className="text-muted-foreground"> dari periode lalu</span>
              </p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-4">
              <Scissors className="h-7 w-7 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </button>

        {/* Total Bookings - Clickable */}
        <button
          onClick={() => router.push('/bookings')}
          className="rounded-2xl border border-border bg-card p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-pointer text-left"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {stats?.totals?.total_bookings || 0}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold text-green-600">↑ 15.3%</span>
                <span className="text-muted-foreground"> dari periode lalu</span>
              </p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-4">
              <Calendar className="h-7 w-7 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </button>

        {/* Total Orders - Clickable */}
        <button
          onClick={() => router.push('/orders')}
          className="rounded-2xl border border-border bg-card p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-pointer text-left"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {stats?.totals?.total_orders || 0}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-semibold text-green-600">↑ 23.1%</span>
                <span className="text-muted-foreground"> dari periode lalu</span>
              </p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-4">
              <ShoppingCart className="h-7 w-7 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </button>
      </div>

      {/* Period Stats - 2 Columns */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* New This Period */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-md">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
            Periode Ini (30 Hari)
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">User Baru</span>
              <span className="text-lg font-bold text-foreground">{stats?.period?.new_users || 0}</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Booking Baru</span>
              <span className="text-lg font-bold text-foreground">{stats?.period?.new_bookings || 0}</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Order Baru</span>
              <span className="text-lg font-bold text-foreground">{stats?.period?.new_orders || 0}</span>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-semibold text-foreground">Total Revenue</span>
              <span className="text-xl font-bold text-primary">
                Rp {(stats?.period?.total_revenue || 0).toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-md">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
            Status Booking
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-sm text-muted-foreground">Pending</span>
              </div>
              <span className="text-lg font-bold text-foreground">
                {stats?.status?.bookings?.pending || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-muted-foreground">Confirmed</span>
              </div>
              <span className="text-lg font-bold text-foreground">
                {stats?.status?.bookings?.confirmed || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm text-muted-foreground">Completed</span>
              </div>
              <span className="text-lg font-bold text-foreground">
                {stats?.status?.bookings?.completed || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm text-muted-foreground">Cancelled</span>
              </div>
              <span className="text-lg font-bold text-foreground">
                {stats?.status?.bookings?.cancelled || 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/10 p-8 text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
          Selamat Datang di MyBarber Admin!
        </h2>
        <p className="text-muted-foreground">
          Kelola bisnis barbershop Anda dengan mudah. Pantau statistik, kelola booking, dan tingkatkan layanan Anda.
        </p>
      </div>
    </div>
  )
}
