// src/app/admin/puppies/page.tsx
import type { Metadata } from 'next'
import { getAdminSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import PuppiesTable from '@/components/admin/PuppiesTable'

export const metadata: Metadata = { title: 'Puppies' }

async function getPuppies() {
  return prisma.puppy.findMany({ orderBy: [{ status: 'asc' }, { createdAt: 'desc' }] })
}

export default async function AdminPuppiesPage() {
  const session = await getAdminSession()
  if (!session) redirect('/admin')

  const puppies = await getPuppies()

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-cormorant text-3xl font-semibold text-brown">Puppies</h1>
          <p className="font-dm text-charcoal/55 text-sm mt-1">{puppies.length} total · manage your listings</p>
        </div>
        <Link href="/admin/puppies/new" className="btn-primary">
          <Plus className="w-4 h-4" /> Add Puppy
        </Link>
      </div>
      <PuppiesTable puppies={puppies} />
    </div>
  )
}
