'use client'
// src/components/admin/InquiriesTable.tsx
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2, Mail, MessageSquare, Search, Eye } from 'lucide-react'
import { cn, getStatusColor, getStatusLabel, formatDateShort } from '@/lib/utils'
import type { Inquiry, InquiryStatus } from '@/types'

const STATUSES: InquiryStatus[] = ['NEW', 'READ', 'REPLIED', 'CLOSED']

interface Props { inquiries: Inquiry[] }

export default function InquiriesTable({ inquiries }: Props) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<string>('ALL')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)

  const filtered = inquiries.filter((i) => {
    const matchSearch =
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.email.toLowerCase().includes(search.toLowerCase()) ||
      i.message.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'ALL' || i.status === filter
    return matchSearch && matchFilter
  })

  async function updateStatus(id: string, status: InquiryStatus) {
    setUpdating(id)
    await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    router.refresh()
    setUpdating(null)
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete inquiry from ${name}?`)) return
    await fetch(`/api/inquiries/${id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/35" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or message..."
            className="input-base pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['ALL', ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                'px-4 py-2.5 rounded-xl font-dm text-xs font-semibold border transition-all duration-200',
                filter === s
                  ? 'bg-brown text-white border-brown'
                  : 'bg-white text-charcoal/60 border-gold/20 hover:border-brown/30'
              )}
            >
              {s === 'ALL' ? 'All' : getStatusLabel(s)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gold/10 shadow-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <MessageSquare className="w-10 h-10 text-charcoal/20 mx-auto mb-3" />
            <p className="font-cormorant text-2xl text-brown mb-1">No inquiries found</p>
            <p className="font-dm text-charcoal/40 text-sm">Adjust your search or filters.</p>
          </div>
        ) : (
          <div className="divide-y divide-gold/5">
            {filtered.map((inq) => (
              <div key={inq.id} className="hover:bg-cream/30 transition-colors">
                <div className="px-5 py-4 flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 bg-gold/15 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="font-cormorant font-bold text-brown text-sm">{inq.name[0]}</span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <p className="font-dm font-semibold text-sm text-charcoal">{inq.name}</p>
                      <span className={cn('px-2 py-0.5 rounded-full text-xs font-semibold font-dm', getStatusColor(inq.status))}>
                        {getStatusLabel(inq.status)}
                      </span>
                    </div>
                    <p className="font-dm text-xs text-charcoal/50 mb-1">{inq.email}{inq.phone && ` · ${inq.phone}`}</p>
                    {inq.interest && (
                      <p className="font-dm text-xs text-sage-dark mb-1">Interest: {inq.interest}</p>
                    )}
                    <p className="font-dm text-xs text-charcoal/55 line-clamp-2">{inq.message}</p>
                    {expanded === inq.id && (
                      <p className="font-dm text-sm text-charcoal/70 mt-2 p-3 bg-cream rounded-lg border border-gold/10 leading-relaxed">
                        {inq.message}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className="font-dm text-xs text-charcoal/35">{formatDateShort(inq.createdAt)}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setExpanded(expanded === inq.id ? null : inq.id)}
                        className="p-1.5 rounded-lg bg-cream hover:bg-gold/10 transition-colors text-charcoal/50 hover:text-brown"
                        title="View full message"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={`mailto:${inq.email}?subject=Re: Your Sheltie Inquiry`}
                        className="p-1.5 rounded-lg bg-cream hover:bg-blue-50 transition-colors text-charcoal/50 hover:text-blue-600"
                        title="Reply via email"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => handleDelete(inq.id, inq.name)}
                        className="p-1.5 rounded-lg bg-cream hover:bg-red-50 transition-colors text-charcoal/40 hover:text-red-600"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {/* Status Selector */}
                    <select
                      value={inq.status}
                      disabled={updating === inq.id}
                      onChange={(e) => updateStatus(inq.id, e.target.value as InquiryStatus)}
                      className="text-xs font-dm rounded-lg border border-gold/20 bg-white px-2 py-1 text-charcoal/60 focus:outline-none focus:border-gold cursor-pointer disabled:opacity-50"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{getStatusLabel(s)}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="font-dm text-xs text-charcoal/35 text-right">
        Showing {filtered.length} of {inquiries.length} inquiries
      </p>
    </div>
  )
}
