'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Users,
  Scissors,
  Calendar,
  ShoppingCart,
  Package,
  Wrench,
  BarChart3,
  LogOut,
} from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { useRouter } from 'next/navigation'

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    href: '/',
  },
  {
    title: 'Users',
    icon: Users,
    href: '/users',
  },
  {
    title: 'Barbers',
    icon: Scissors,
    href: '/barbers',
  },
  {
    title: 'Bookings',
    icon: Calendar,
    href: '/bookings',
  },
  {
    title: 'Orders',
    icon: ShoppingCart,
    href: '/orders',
  },
  {
    title: 'Products',
    icon: Package,
    href: '/products',
  },
  {
    title: 'Services',
    icon: Wrench,
    href: '/services',
  },
  {
    title: 'Analytics',
    icon: BarChart3,
    href: '/analytics',
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { logout, user } = useAuthStore()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="flex h-full w-64 flex-col bg-card border-r border-border shadow-lg">
      {/* Logo - MyBarber Brand */}
      <div className="flex h-20 items-center justify-center border-b border-border px-6">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 mb-1">
            <Scissors className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <h1 className="font-heading text-2xl font-bold text-primary tracking-wider">
              MYBARBER
            </h1>
          </div>
          <p className="font-heading text-[10px] text-muted-foreground tracking-[0.15em] uppercase">
            Admin Dashboard
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                  : 'text-foreground hover:bg-accent/20 hover:text-primary'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.title}
            </Link>
          )
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="border-t border-border p-4">
        {/* User Profile Card */}
        <div className="mb-3 rounded-xl bg-muted p-3 border border-border">
          <p className="text-sm font-semibold text-foreground truncate">{user?.name || 'Admin'}</p>
          <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 bg-accent/30 rounded-md">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary">Admin</span>
          </div>
        </div>
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium 
                   bg-destructive/10 text-destructive border border-destructive/20
                   hover:bg-destructive hover:text-destructive-foreground
                   transition-all duration-200"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  )
}
