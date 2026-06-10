'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import { formatCurrency } from '@/lib/utils'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { TrendingUp, Users, DollarSign, Award, TrendingDown, Package } from 'lucide-react'
import { LoadingSkeleton } from '@/components/ui/loading-skeleton'
import { EmptyState } from '@/components/ui/empty-state'

export default function AnalyticsPage() {
  const [userGrowth, setUserGrowth] = useState<any[]>([])
  const [revenueTrend, setRevenueTrend] = useState<any[]>([])
  const [topProducts, setTopProducts] = useState<any[]>([])
  const [barberPerformance, setBarberPerformance] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)

      const [growthRes, revenueRes, productsRes, performanceRes] = await Promise.all([
        apiClient.get('/analytics/users/growth?days=30'),
        apiClient.get('/analytics/revenue/trend?days=30'),
        apiClient.get('/analytics/products/top-selling?limit=5'),
        apiClient.get('/analytics/barbers/performance'),
      ])

      if (growthRes.success) setUserGrowth(growthRes.data || [])
      if (revenueRes.success) setRevenueTrend(revenueRes.data || [])
      if (productsRes.success) setTopProducts(productsRes.data || [])
      if (performanceRes.success) setBarberPerformance(performanceRes.data || [])
    } catch (error) {
      console.error('Failed to fetch analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSkeleton />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Analytics & Reports</h1>
        <p className="text-muted">Detailed insights into your business performance</p>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* User Growth Chart */}
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">User Growth</h3>
              <p className="text-xs text-muted">Last 30 days</p>
            </div>
          </div>
          {userGrowth.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D5" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6B6B6B"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6B6B6B"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E8E0D5',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="new_users"
                  stroke="#6F4E37"
                  strokeWidth={3}
                  name="New Users"
                  dot={{ fill: '#6F4E37', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[300px] items-center justify-center">
              <div className="text-center">
                <TrendingDown className="mx-auto h-12 w-12 text-muted" />
                <p className="mt-2 text-sm text-muted">No growth data available</p>
              </div>
            </div>
          )}
        </div>

        {/* Revenue Trend Chart */}
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="rounded-lg bg-success/10 p-2">
              <DollarSign className="h-5 w-5 text-success" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Revenue Trend</h3>
              <p className="text-xs text-muted">Last 30 days</p>
            </div>
          </div>
          {revenueTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D5" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6B6B6B"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6B6B6B"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E8E0D5',
                    borderRadius: '8px',
                  }}
                  formatter={(value: any) => formatCurrency(value)}
                />
                <Legend />
                <Bar 
                  dataKey="revenue" 
                  fill="#4CAF50" 
                  name="Revenue"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[300px] items-center justify-center">
              <div className="text-center">
                <DollarSign className="mx-auto h-12 w-12 text-muted" />
                <p className="mt-2 text-sm text-muted">No revenue data available</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Top Products */}
      <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
        <div className="border-b border-border bg-secondary/10 px-6 py-4">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Top Selling Products</h3>
          </div>
        </div>
        {topProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/20 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Rank</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Units Sold</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {topProducts.map((product, index) => (
                  <tr key={product.id} className="hover:bg-secondary/5 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                        index === 0 
                          ? 'bg-yellow-100 text-yellow-600' 
                          : index === 1 
                          ? 'bg-gray-100 text-gray-600'
                          : index === 2
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-secondary text-foreground'
                      }`}>
                        {index + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-foreground">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      <span className="font-medium">{product.total_sold}</span> units
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-success">
                      {formatCurrency(product.total_revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12">
            <EmptyState
              icon={Package}
              title="No sales data"
              description="Start selling products to see analytics here"
            />
          </div>
        )}
      </div>

      {/* Barber Performance */}
      <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
        <div className="border-b border-border bg-secondary/10 px-6 py-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Barber Performance</h3>
          </div>
        </div>
        {barberPerformance.length > 0 ? (
          <div className="p-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {barberPerformance.slice(0, 6).map((barber, index) => (
                <div key={barber.id} className="rounded-lg border border-border bg-secondary/5 p-4 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{barber.name}</h4>
                      <p className="text-xs text-muted">{barber.specialty}</p>
                    </div>
                    {index < 3 && (
                      <div className={`rounded-full p-1 ${
                        index === 0 ? 'bg-yellow-100' : index === 1 ? 'bg-gray-100' : 'bg-orange-100'
                      }`}>
                        <Award className={`h-4 w-4 ${
                          index === 0 ? 'text-yellow-600' : index === 1 ? 'text-gray-600' : 'text-orange-600'
                        }`} />
                      </div>
                    )}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-muted">Bookings:</span>
                      <span className="font-semibold text-foreground bg-primary/10 px-2 py-0.5 rounded">
                        {barber.total_bookings}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted">Revenue:</span>
                      <span className="font-semibold text-success">
                        {formatCurrency(barber.total_revenue)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted">Rating:</span>
                      <span className="font-semibold text-warning flex items-center gap-1">
                        ★ {barber.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-12">
            <EmptyState
              icon={Award}
              title="No performance data"
              description="Barber performance metrics will appear here"
            />
          </div>
        )}
      </div>
    </div>
  )
}
