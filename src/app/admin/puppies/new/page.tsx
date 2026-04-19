// src/app/admin/puppies/new/page.tsx
import type { Metadata } from 'next'
import { getAdminSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import PuppyForm from '@/components/admin/PuppyForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Add Puppy' }

export default async function NewPuppyPage() {
  const session = await getAdminSession()
  if (!session) redirect('/admin')

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <Link href="/admin/puppies" className="inline-flex items-center gap-1.5 font-dm text-sm text-charcoal/55 hover:text-brown transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Puppies
        </Link>
        <h1 className="font-cormorant text-3xl font-semibold text-brown">Add New Puppy</h1>
        <p className="font-dm text-charcoal/55 text-sm mt-1">Fill in the details to create a new puppy listing.</p>
      </div>
      <PuppyForm mode="create" />
    </div>
  )
}
