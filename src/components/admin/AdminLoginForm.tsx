'use client'
// src/components/admin/AdminLoginForm.tsx
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Loader2, LogIn } from 'lucide-react'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})
type FormData = z.infer<typeof schema>

export default function AdminLoginForm() {
  const router = useRouter()
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormData) {
    setError('')
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (res.ok) {
      router.replace('/admin/dashboard')
    } else {
      const body = await res.json()
      setError(body.error || 'Invalid credentials. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-xs font-semibold text-white/70 mb-1.5 font-dm tracking-wide">Email Address</label>
        <input
          {...register('email')}
          type="email"
          placeholder="admin@sheltiepaws.com"
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white
                     placeholder:text-white/30 font-dm text-sm focus:outline-none focus:border-gold
                     focus:bg-white/15 transition-all duration-200"
        />
        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-white/70 mb-1.5 font-dm tracking-wide">Password</label>
        <div className="relative">
          <input
            {...register('password')}
            type={showPw ? 'text' : 'password'}
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white
                       placeholder:text-white/30 font-dm text-sm focus:outline-none focus:border-gold
                       focus:bg-white/15 transition-all duration-200 pr-11"
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
          >
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
      </div>

      {error && (
        <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/25 rounded-lg px-4 py-3 font-dm">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl
                   bg-gold text-brown-dark font-dm font-semibold text-sm transition-all duration-200
                   hover:bg-gold-dark disabled:opacity-60 disabled:cursor-not-allowed
                   shadow-[0_4px_20px_rgba(230,194,122,0.3)]"
      >
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing In...</> : <><LogIn className="w-4 h-4" /> Sign In</>}
      </button>

      <p className="font-dm text-xs text-white/30 text-center">
        Default: admin@sheltiepaws.com / Admin@123!
      </p>
    </form>
  )
}
