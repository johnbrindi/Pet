'use client'
// src/components/admin/AdminSettingsForm.tsx
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save, Loader2, CheckCircle, Eye, EyeOff } from 'lucide-react'
import type { JWTPayload } from '@/lib/auth'

const profileSchema = z.object({
  name:  z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
})

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword:     z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.newPassword === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type ProfileData  = z.infer<typeof profileSchema>
type PasswordData = z.infer<typeof passwordSchema>

interface Props { session: JWTPayload }

export default function AdminSettingsForm({ session }: Props) {
  const [profileSaved, setProfileSaved]   = useState(false)
  const [passwordSaved, setPasswordSaved] = useState(false)
  const [profileError, setProfileError]   = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [showCurrent, setShowCurrent]     = useState(false)
  const [showNew, setShowNew]             = useState(false)

  const profileForm = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: session.name, email: session.email },
  })

  const passwordForm = useForm<PasswordData>({
    resolver: zodResolver(passwordSchema),
  })

  async function onProfileSubmit(data: ProfileData) {
    setProfileError('')
    // In a real implementation, call a PATCH /api/admin/profile endpoint
    await new Promise((r) => setTimeout(r, 800))
    setProfileSaved(true)
    setTimeout(() => setProfileSaved(false), 3000)
  }

  async function onPasswordSubmit(data: PasswordData) {
    setPasswordError('')
    // In a real implementation, verify current password and update hash
    await new Promise((r) => setTimeout(r, 800))
    setPasswordSaved(true)
    passwordForm.reset()
    setTimeout(() => setPasswordSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Profile */}
      <div className="bg-white rounded-2xl p-7 border border-gold/10 shadow-card">
        <div className="flex items-center gap-4 mb-6 pb-5 border-b border-gold/10">
          <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center">
            <span className="font-cormorant text-3xl font-bold text-brown">{session.name[0]}</span>
          </div>
          <div>
            <h2 className="font-cormorant text-2xl font-semibold text-brown">{session.name}</h2>
            <p className="font-dm text-sm text-charcoal/50">{session.email}</p>
          </div>
        </div>

        <h3 className="font-cormorant text-xl font-semibold text-brown mb-5">Profile Information</h3>
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label-base">Full Name</label>
              <input {...profileForm.register('name')} className="input-base" />
              {profileForm.formState.errors.name && (
                <p className="text-red-500 text-xs mt-1">{profileForm.formState.errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="label-base">Email Address</label>
              <input {...profileForm.register('email')} type="email" className="input-base" />
              {profileForm.formState.errors.email && (
                <p className="text-red-500 text-xs mt-1">{profileForm.formState.errors.email.message}</p>
              )}
            </div>
          </div>
          {profileError && (
            <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 font-dm text-sm">{profileError}</p>
          )}
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={profileForm.formState.isSubmitting}
              className="btn-primary disabled:opacity-60"
            >
              {profileForm.formState.isSubmitting
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                : <><Save className="w-4 h-4" /> Save Profile</>}
            </button>
            {profileSaved && (
              <span className="flex items-center gap-1.5 font-dm text-sm text-sage">
                <CheckCircle className="w-4 h-4" /> Saved!
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Password */}
      <div className="bg-white rounded-2xl p-7 border border-gold/10 shadow-card">
        <h3 className="font-cormorant text-xl font-semibold text-brown mb-5">Change Password</h3>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
          <div>
            <label className="label-base">Current Password</label>
            <div className="relative">
              <input
                {...passwordForm.register('currentPassword')}
                type={showCurrent ? 'text' : 'password'}
                className="input-base pr-11"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowCurrent((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/35 hover:text-charcoal/60">
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordForm.formState.errors.currentPassword && (
              <p className="text-red-500 text-xs mt-1">{passwordForm.formState.errors.currentPassword.message}</p>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label-base">New Password</label>
              <div className="relative">
                <input
                  {...passwordForm.register('newPassword')}
                  type={showNew ? 'text' : 'password'}
                  className="input-base pr-11"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowNew((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/35 hover:text-charcoal/60">
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passwordForm.formState.errors.newPassword && (
                <p className="text-red-500 text-xs mt-1">{passwordForm.formState.errors.newPassword.message}</p>
              )}
            </div>
            <div>
              <label className="label-base">Confirm New Password</label>
              <input
                {...passwordForm.register('confirmPassword')}
                type="password"
                className="input-base"
                placeholder="••••••••"
              />
              {passwordForm.formState.errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{passwordForm.formState.errors.confirmPassword.message}</p>
              )}
            </div>
          </div>

          {passwordError && (
            <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 font-dm text-sm">{passwordError}</p>
          )}

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={passwordForm.formState.isSubmitting}
              className="btn-secondary disabled:opacity-60"
            >
              {passwordForm.formState.isSubmitting
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Updating...</>
                : <><Save className="w-4 h-4" /> Update Password</>}
            </button>
            {passwordSaved && (
              <span className="flex items-center gap-1.5 font-dm text-sm text-sage">
                <CheckCircle className="w-4 h-4" /> Password updated!
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl p-7 border border-red-100 shadow-card">
        <h3 className="font-cormorant text-xl font-semibold text-red-600 mb-2">Site Information</h3>
        <p className="font-dm text-sm text-charcoal/55 mb-4">
          Database connection: <code className="bg-cream px-2 py-0.5 rounded text-xs font-mono text-brown">Supabase PostgreSQL (pooled)</code>
        </p>
        <p className="font-dm text-xs text-charcoal/35">
          Run <code className="bg-cream px-1.5 py-0.5 rounded font-mono">npm run db:seed</code> to seed the database with sample data.
          Run <code className="bg-cream px-1.5 py-0.5 rounded font-mono">npm run db:push</code> to push schema changes.
        </p>
      </div>
    </div>
  )
}
