// src/app/admin/inquiries/page.tsx
import type { Metadata } from 'next'
import { getAdminSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import InquiriesTable from '@/components/admin/InquiriesTable'

export const metadata: Metadata = { title: 'Inquiries' }

async function getInquiries() {
  return prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } })
}

export default async function AdminInquiriesPage() {
  const session = await getAdminSession()
  if (!session) redirect('/admin')

  const inquiries = await getInquiries()
  const newCount = inquiries.filter((i) => i.status === 'NEW').length

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-semibold text-brown">Inquiries</h1>
        <p className="font-dm text-charcoal/55 text-sm mt-1">
          {inquiries.length} total
          {newCount > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-red-50 text-red-600 border border-red-200 rounded-full text-xs font-semibold font-dm">
              {newCount} new
            </span>
          )}
        </p>
      </div>
      <InquiriesTable inquiries={inquiries} />
    </div>
  )
}
