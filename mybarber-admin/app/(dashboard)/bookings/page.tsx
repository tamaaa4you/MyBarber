'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import { Booking } from '@/types'
import { formatCurrency, formatDateTime, formatDate, formatTime } from '@/lib/utils'
import { Search, CheckCircle, XCircle, Clock, Calendar } from 'lucide-react'
import { toast } from 'sonner'
import { TableSkeleton } from '@/components/ui/loading-skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { StatusBadge } from '@/components/ui/status-badge'

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/admin/bookings')
      if (response.success) {
        setBookings(response.bookings)
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
      toast.error('Failed to load bookings')
    } finally {
      setLoading(false)
    }
  }

  const approveBooking = async (bookingId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/bookings/${bookingId}/approve`)
      if (response.success) {
        toast.success('Booking approved successfully')
        fetchBookings()
      }
    } catch (error) {
      console.error('Failed to approve booking:', error)
      toast.error('Failed to approve booking')
    }
  }

  const rejectBooking = async (bookingId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/bookings/${bookingId}/reject`)
      if (response.success) {
        toast.success('Booking rejected successfully')
        fetchBookings()
      }
    } catch (error) {
      console.error('Failed to reject booking:', error)
      toast.error('Failed to reject booking')
    }
  }

  const completeBooking = async (bookingId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/bookings/${bookingId}/complete`)
      if (response.success) {
        toast.success('Booking marked as completed')
        fetchBookings()
      }
    } catch (error) {
      console.error('Failed to complete booking:', error)
      toast.error('Failed to complete booking')
    }
  }

  const cancelBooking = async (bookingId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/bookings/${bookingId}/cancel`)
      if (response.success) {
        toast.success('Booking cancelled successfully')
        fetchBookings()
      }
    } catch (error) {
      console.error('Failed to cancel booking:', error)
      toast.error('Failed to cancel booking')
    }
  }

  const getStatusColor = (status: string) => {
    // This function is no longer needed, we'll use StatusBadge component
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-red-100 text-red-800',
      in_progress: 'bg-purple-100 text-purple-800',
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const filteredBookings = bookings.filter(booking => 
    filter === 'all' || booking.status === filter
  )

  const stats = {
    all: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <div className="h-8 w-64 bg-muted rounded animate-pulse"></div>
          <div className="h-5 w-48 bg-muted rounded animate-pulse mt-2"></div>
        </div>
        <TableSkeleton />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Booking Management</h1>
        <p className="text-muted">Manage and approve customer bookings</p>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { label: 'All', value: 'all', count: stats.all },
          { label: 'Pending', value: 'pending', count: stats.pending },
          { label: 'Confirmed', value: 'confirmed', count: stats.confirmed },
          { label: 'Completed', value: 'completed', count: stats.completed },
          { label: 'Cancelled', value: 'cancelled', count: stats.cancelled },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              filter === tab.value
                ? 'bg-primary text-white'
                : 'bg-card text-foreground hover:bg-secondary/30 border border-border'
            }`}
          >
            {tab.label}
            <span className={`rounded-full px-2 py-0.5 text-xs ${
              filter === tab.value
                ? 'bg-primary-dark text-white'
                : 'bg-secondary text-foreground'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/20 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Barber
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-secondary/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-foreground">
                      {booking.user?.name || 'N/A'}
                    </div>
                    <div className="text-sm text-muted">
                      {booking.user?.email}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-foreground">
                      {booking.barber?.name || 'N/A'}
                    </div>
                    <div className="text-sm text-muted">
                      {booking.barber?.specialty}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-sm text-foreground">
                      <Calendar className="h-4 w-4 text-muted" />
                      {formatDate(booking.booking_date)}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted">
                      <Clock className="h-4 w-4 text-muted" />
                      {formatTime(booking.booking_time)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                    {formatCurrency(booking.total_price)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={booking.status} type="booking" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {booking.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => approveBooking(booking.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-200 transition-colors"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => rejectBooking(booking.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-200 transition-colors"
                        >
                          <XCircle className="h-4 w-4" />
                          Reject
                        </button>
                      </div>
                    )}
                    {booking.status === 'confirmed' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => completeBooking(booking.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-200 transition-colors"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Complete
                        </button>
                        <button
                          onClick={() => cancelBooking(booking.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-200 transition-colors"
                        >
                          <XCircle className="h-4 w-4" />
                          Cancel
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredBookings.length === 0 && (
          <div className="py-12">
            <EmptyState
              icon={Calendar}
              title="No bookings found"
              description={filter === 'all' ? 'No bookings have been made yet' : `No ${filter} bookings`}
            />
          </div>
        )}
      </div>
    </div>
  )
}
