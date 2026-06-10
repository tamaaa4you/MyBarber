'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth-store'
import { apiClient } from '@/lib/api'
import { toast } from 'sonner'
import { Eye, EyeOff, LogIn, Scissors } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuthStore()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await apiClient.post('/auth/login', { email, password })
      
      if (response.success && response.user && response.token) {
        if (response.user.role !== 'admin') {
          toast.error('Access denied. Admin only.')
          setIsLoading(false)
          return
        }

        login(response.user, response.token)
        toast.success('Login berhasil!')
        router.push('/')
      } else {
        toast.error('Login gagal. Periksa kredensial Anda.')
      }
    } catch (error: any) {
      console.error('Login error:', error)
      toast.error(error.response?.data?.error || 'Login gagal. Silakan coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236F4E37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Login Card */}
      <div className="w-full max-w-md relative z-10">
        <div className="bg-card shadow-2xl rounded-3xl p-8 sm:p-10 border border-border/50">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="relative">
                <Scissors className="w-12 h-12 text-primary" strokeWidth={1.5} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-card" />
              </div>
              <h1 className="font-heading text-4xl font-bold text-primary tracking-wider">
                MYBARBER
              </h1>
            </div>
            <p className="font-heading text-xs text-muted-foreground tracking-[0.2em] uppercase">
              Premium Grooming
            </p>
            <div className="w-16 h-0.5 bg-primary mx-auto mt-3 rounded-full" />
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Admin Dashboard
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Sign in to manage your barber shop
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mybarber.id"
                required
                className="w-full px-4 py-3 bg-input border border-border rounded-xl
                         text-foreground placeholder:text-muted-foreground
                         focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                         transition-all duration-200"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl
                           text-foreground placeholder:text-muted-foreground
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                           transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground
                       font-semibold rounded-xl transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed
                       flex items-center justify-center gap-2 shadow-lg shadow-primary/20
                       hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-0.5"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  <span>SIGN IN</span>
                </>
              )}
            </button>
          </form>

          {/* Default Credentials Hint */}
          <div className="mt-6 p-4 bg-accent/20 border border-accent rounded-xl">
            <p className="text-sm font-medium text-foreground mb-1">
              Default Admin Credentials:
            </p>
            <p className="text-xs text-muted-foreground">
              Email: admin@mybarber.id<br />
              Password: admin123
            </p>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-center text-xs text-muted-foreground">
              Admin access only • Secured by MyBarber
            </p>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Crafted with precision for premium grooming
          </p>
        </div>
      </div>
    </div>
  )
}
