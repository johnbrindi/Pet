// src/app/admin/dashboard/page.tsx
import type { Metadata } from 'next'
import { getAdminSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { PawPrint, Users, MessageSquare, Star, TrendingUp, Clock } from 'lucide-react'
import Link from 'next/link'
import { formatDateShort, getStatusColor, getStatusLabel } from '@/lib/utils'

export const metadata: Metadata = { title: 'Dashboard' }

async function getDashboardData() {
  const [
    totalPuppies,
    availablePuppies,
    reservedPuppies,
    rehomedPuppies,
    featuredPuppies,
    totalInquiries,
    newInquiries,
    recentInquiries,
    recentPuppies,
  ] = await Promise.all([
    prisma.puppy.count(),
    prisma.puppy.count({ where: { status: 'AVAILABLE' } }),
    prisma.puppy.count({ where: { status: 'RESERVED' } }),
    prisma.puppy.count({ where: { status: 'REHOMED' } }),
    prisma.puppy.count({ where: { featured: true } }),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: 'NEW' } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
    prisma.puppy.findMany({ orderBy: { createdAt: 'desc' }, take: 4 }),
  ])

  return {
    stats: { totalPuppies, availablePuppies, reservedPuppies, rehomedPuppies, featuredPuppies, totalInquiries, newInquiries },
    recentInquiries,
    recentPuppies,
  }
}

export default async function DashboardPage() {
  const session = await getAdminSession()
  if (!session) redirect('/admin')

  const { stats, recentInquiries, recentPuppies } = await getDashboardData()

  const statCards = [
    { label: 'Total Puppies',    value: stats.totalPuppies,    icon: PawPrint,      color: 'bg-brown/10 text-brown',   href: '/admin/puppies' },
    { label: 'Available',        value: stats.availablePuppies, icon: TrendingUp,   color: 'bg-sage/10 text-sage-dark', href: '/admin/puppies?status=AVAILABLE' },
    { label: 'Reserved',         value: stats.reservedPuppies,  icon: Clock,        color: 'bg-gold/15 text-brown',     href: '/admin/puppies?status=RESERVED' },
    { label: 'Rehomed',          value: stats.rehomedPuppies,   icon: Users,        color: 'bg-blue-50 text-blue-700',  href: '/admin/puppies?status=REHOMED' },
    { label: 'Featured',         value: stats.featuredPuppies,  icon: Star,         color: 'bg-yellow-50 text-yellow-700', href: '/admin/puppies' },
    { label: 'Total Inquiries',  value: stats.totalInquiries,   icon: MessageSquare, color: 'bg-purple-50 text-purple-700', href: '/admin/inquiries' },
    { label: 'New Inquiries',    value: stats.newInquiries,     icon: MessageSquare, color: 'bg-red-50 text-red-600',    href: '/admin/inquiries?status=NEW' },
  ]

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-semibold text-brown">
          Welcome back, {session.name.split(' ')[0]}
        </h1>
        <p className="font-dm text-charcoal/55 text-sm mt-1">Here's what's happening at Sheltie Paws today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
        {statCards.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="bg-white rounded-2xl p-5 border border-gold/10 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <p className="font-cormorant text-3xl font-bold text-brown leading-none">{s.value}</p>
            <p className="font-dm text-xs text-charcoal/55 mt-1 leading-tight">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <div className="bg-white rounded-2xl border border-gold/10 shadow-card overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gold/10">
            <h2 className="font-cormorant text-xl font-semibold text-brown">Recent Inquiries</h2>
            <Link href="/admin/inquiries" className="font-dm text-xs text-sage hover:text-sage-dark transition-colors">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-gold/5">
            {recentInquiries.length === 0 && (
              <p className="px-6 py-8 text-center font-dm text-charcoal/40 text-sm">No inquiries yet</p>
            )}
            {recentInquiries.map((inq) => (
              <div key={inq.id} className="px-6 py-4 hover:bg-cream/50 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-dm font-semibold text-sm text-charcoal truncate">{inq.name}</p>
                    <p className="font-dm text-xs text-charcoal/50 truncate">{inq.email}</p>
                    <p className="font-dm text-xs text-charcoal/60 mt-1 line-clamp-1">{inq.message}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold font-dm ${getStatusColor(inq.status)}`}>
                      {getStatusLabel(inq.status)}
                    </span>
                    <span className="font-dm text-xs text-charcoal/35">{formatDateShort(inq.createdAt)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Puppies */}
        <div className="bg-white rounded-2xl border border-gold/10 shadow-card overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gold/10">
            <h2 className="font-cormorant text-xl font-semibold text-brown">Recent Puppies</h2>
            <Link href="/admin/puppies" className="font-dm text-xs text-sage hover:text-sage-dark transition-colors">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-gold/5">
            {recentPuppies.length === 0 && (
              <p className="px-6 py-8 text-center font-dm text-charcoal/40 text-sm">No puppies added yet</p>
            )}
            {recentPuppies.map((p) => (
              <Link
                key={p.id}
                href={`/admin/puppies/${p.id}`}
                className="flex items-center gap-4 px-6 py-4 hover:bg-cream/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-cream overflow-hidden flex-shrink-0">
                  {p.images[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <PawPrint className="w-5 h-5 text-brown/30" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-dm font-semibold text-sm text-charcoal">{p.name}</p>
                  <p className="font-dm text-xs text-charcoal/50">{p.age} · {p.color}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold font-dm flex-shrink-0 ${getStatusColor(p.status)}`}>
                  {getStatusLabel(p.status)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
