'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuthStore } from '@/store/auth-store'
import { apiClient } from '@/lib/api'
import { toast } from 'sonner'
import axios from 'axios'

export default function AutoLoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login } = useAuthStore()
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying')
  const [message, setMessage] = useState('Memverifikasi token...')

  useEffect(() => {
    verifyAndLogin()
  }, [])

  const verifyAndLogin = async () => {
    try {
      // Check for JWT token (direct pass from Flutter)
      const jwtToken = searchParams.get('jwt')
      const oneTimeToken = searchParams.get('token')

      console.log('🔍 Auto-login started')
      console.log('📦 JWT Token:', jwtToken ? 'Present' : 'Missing')
      console.log('📦 One-time Token:', oneTimeToken ? 'Present' : 'Missing')

      if (!jwtToken && !oneTimeToken) {
        console.error('❌ No tokens found in URL')
        setStatus('error')
        setMessage('Token tidak ditemukan')
        toast.error('Token tidak valid')
        setTimeout(() => router.push('/login'), 2000)
        return
      }

      // If JWT token is provided directly (from Flutter)
      if (jwtToken) {
        try {
          console.log('🔐 Verifying JWT token with backend...')
          
          // Verify token by fetching user info
          const response = await axios.get('http://localhost:3001/api/auth/me', {
            headers: {
              Authorization: `Bearer ${jwtToken}`
            }
          })

          console.log('✅ Backend response:', response.data)

          if (response.data.success && response.data.user) {
            const user = response.data.user

            console.log('👤 User data:', user)
            console.log('🎭 User role:', user.role)

            // Check if user is admin
            if (user.role !== 'admin') {
              console.error('❌ User is not admin')
              setStatus('error')
              setMessage('Akses ditolak. Hanya admin yang diizinkan.')
              toast.error('Access denied. Admin only.')
              setTimeout(() => router.push('/login'), 2000)
              return
            }

            console.log('✅ Admin verified, logging in...')

            // Set cookie for middleware
            document.cookie = `token=${jwtToken}; path=/; max-age=86400`
            
            // Login to store
            login(user, jwtToken)
            
            console.log('✅ Login successful, redirecting to dashboard...')
            
            setStatus('success')
            setMessage('Login berhasil! Mengalihkan ke dashboard...')
            toast.success('Login berhasil!')

            // Redirect to dashboard
            setTimeout(() => {
              router.push('/')
            }, 1000)
            return
          }
        } catch (err) {
          console.error('❌ JWT verification error:', err)
          // Fall through to error handling
        }
      }

      // If one-time token is provided (original flow)
      if (oneTimeToken) {
        const response = await apiClient.post('/auth/verify-one-time-token', {
          token: oneTimeToken,
        })

        if (response.success && response.token && response.user) {
          // Check if user is admin
          if (response.user.role !== 'admin') {
            setStatus('error')
            setMessage('Akses ditolak. Hanya admin yang diizinkan.')
            toast.error('Access denied. Admin only.')
            setTimeout(() => router.push('/login'), 2000)
            return
          }

          // Login to store
          login(response.user, response.token)
          
          setStatus('success')
          setMessage('Login berhasil! Mengalihkan ke dashboard...')
          toast.success('Login berhasil!')

          // Redirect to dashboard
          setTimeout(() => {
            router.push('/')
          }, 1000)
          return
        }
      }

      // If we get here, something went wrong
      setStatus('error')
      setMessage('Token tidak valid atau telah kedaluwarsa')
      toast.error('Token tidak valid')
      setTimeout(() => router.push('/login'), 2000)

    } catch (error: any) {
      console.error('Auto-login error:', error)
      setStatus('error')
      setMessage(error.response?.data?.error || 'Token tidak valid atau telah kedaluwarsa')
      toast.error('Token tidak valid atau telah kedaluwarsa')
      setTimeout(() => router.push('/login'), 3000)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md p-8 text-center">
        <div className="bg-white rounded-2xl shadow-2xl p-10">
          {/* Status Icon */}
          <div className="mb-6">
            {status === 'verifying' && (
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
            )}
            {status === 'success' && (
              <div className="h-16 w-16 rounded-full bg-green-100 mx-auto flex items-center justify-center">
                <svg
                  className="h-10 w-10 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            )}
            {status === 'error' && (
              <div className="h-16 w-16 rounded-full bg-red-100 mx-auto flex items-center justify-center">
                <svg
                  className="h-10 w-10 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Message */}
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {status === 'verifying' && 'Memverifikasi Token'}
            {status === 'success' && 'Login Berhasil!'}
            {status === 'error' && 'Login Gagal'}
          </h2>
          
          <p className="text-gray-600 mb-6">{message}</p>

          {/* Progress */}
          {status === 'verifying' && (
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
            </div>
          )}

          {/* Actions */}
          {status === 'error' && (
            <button
              onClick={() => router.push('/login')}
              className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
            >
              Kembali ke Login
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
