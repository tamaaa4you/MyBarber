import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function StatsCard({ title, value, icon: Icon, trend, className }: StatsCardProps) {
  return (
    <div className={cn('rounded-2xl border border-border bg-card p-6 shadow-md hover:shadow-lg transition-shadow', className)}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
          {trend && (
            <p className="mt-2 text-sm">
              <span
                className={cn(
                  'font-semibold',
                  trend.isPositive ? 'text-green-600' : 'text-red-600'
                )}
              >
                {trend.isPositive ? '↑' : '↓'} {trend.value}%
              </span>
              <span className="text-muted-foreground"> dari periode lalu</span>
            </p>
          )}
        </div>
        <div className="rounded-2xl bg-primary/10 p-4">
          <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  )
}
