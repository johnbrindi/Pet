// src/app/admin/puppies/[id]/page.tsx
import type { Metadata } from 'next'
import { getAdminSession } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import PuppyForm from '@/components/admin/PuppyForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Edit Puppy' }

export default async function EditPuppyPage({ params }: { params: { id: string } }) {
  const session = await getAdminSession()
  if (!session) redirect('/admin')

  const puppy = await prisma.puppy.findUnique({ where: { id: params.id } })
  if (!puppy) notFound()

  return (
    <div className="p-6 md:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <Link href="/admin/puppies" className="inline-flex items-center gap-1.5 font-dm text-sm text-charcoal/55 hover:text-brown transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Puppies
        </Link>
        <h1 className="font-cormorant text-3xl font-semibold text-brown">Edit — {puppy.name}</h1>
        <p className="font-dm text-charcoal/55 text-sm mt-1">Update this puppy's listing details.</p>
      </div>
      <PuppyForm mode="edit" puppy={puppy} />
    </div>
  )
}
