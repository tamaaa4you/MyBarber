'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import { Order } from '@/types'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Search, CheckCircle, XCircle, Package, TruckIcon } from 'lucide-react'
import { toast } from 'sonner'
import { TableSkeleton } from '@/components/ui/loading-skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { StatusBadge } from '@/components/ui/status-badge'

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/admin/orders')
      if (response.success) {
        setOrders(response.orders)
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error)
      toast.error('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  const approveOrder = async (orderId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/orders/${orderId}/approve`)
      if (response.success) {
        toast.success('Order approved successfully')
        fetchOrders()
      }
    } catch (error) {
      console.error('Failed to approve order:', error)
      toast.error('Failed to approve order')
    }
  }

  const completeOrder = async (orderId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/orders/${orderId}/complete`)
      if (response.success) {
        toast.success('Order marked as completed')
        fetchOrders()
      }
    } catch (error) {
      console.error('Failed to complete order:', error)
      toast.error('Failed to complete order')
    }
  }

  const cancelOrder = async (orderId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/orders/${orderId}/cancel`)
      if (response.success) {
        toast.success('Order cancelled and stock restored')
        fetchOrders()
      }
    } catch (error) {
      console.error('Failed to cancel order:', error)
      toast.error('Failed to cancel order')
    }
  }

  const rejectOrder = async (orderId: string | number) => {
    try {
      const response = await apiClient.put(`/admin/orders/${orderId}/reject`)
      if (response.success) {
        toast.success('Order rejected and stock restored')
        fetchOrders()
      }
    } catch (error) {
      console.error('Failed to reject order:', error)
      toast.error('Failed to reject order')
    }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const filteredOrders = orders.filter(order => 
    filter === 'all' || order.status === filter
  )

  const stats = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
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
        <h1 className="text-3xl font-heading font-bold text-foreground">Order Management</h1>
        <p className="text-muted">Manage and process customer orders</p>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { label: 'All', value: 'all', count: stats.all },
          { label: 'Pending', value: 'pending', count: stats.pending },
          { label: 'Processing', value: 'processing', count: stats.processing },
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

      {/* Orders Table */}
      <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/20 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Order #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-secondary/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-muted" />
                      <span className="text-sm font-medium text-foreground">
                        {order.order_number}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-foreground">
                      {order.user?.name || 'N/A'}
                    </div>
                    <div className="text-sm text-muted">
                      {order.user?.email}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-foreground">
                      {order.items?.length || 0} item(s)
                    </div>
                    {order.items && order.items.length > 0 && (
                      <div className="text-xs text-muted mt-1">
                        {order.items[0].product?.name}
                        {order.items.length > 1 && ` +${order.items.length - 1} more`}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                    {formatCurrency(order.total_amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={order.status} type="order" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">
                    {order.created_at ? formatDateTime(order.created_at) : 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {order.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => approveOrder(order.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-200 transition-colors"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => rejectOrder(order.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-200 transition-colors"
                        >
                          <XCircle className="h-4 w-4" />
                          Reject
                        </button>
                      </div>
                    )}
                    {order.status === 'processing' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => completeOrder(order.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-200 transition-colors"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Complete
                        </button>
                        <button
                          onClick={() => cancelOrder(order.id)}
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

        {filteredOrders.length === 0 && (
          <div className="py-12">
            <EmptyState
              icon={Package}
              title="No orders found"
              description={filter === 'all' ? 'No orders have been placed yet' : `No ${filter} orders`}
            />
          </div>
        )}
      </div>
    </div>
  )
}
