// src/app/admin/settings/page.tsx
import type { Metadata } from 'next'
import { getAdminSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import AdminSettingsForm from '@/components/admin/AdminSettingsForm'

export const metadata: Metadata = { title: 'Settings' }

export default async function AdminSettingsPage() {
  const session = await getAdminSession()
  if (!session) redirect('/admin')

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-semibold text-brown">Settings</h1>
        <p className="font-dm text-charcoal/55 text-sm mt-1">Manage your account and site preferences.</p>
      </div>
      <AdminSettingsForm session={session} />
    </div>
  )
}
