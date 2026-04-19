'use client'
// src/components/admin/PuppiesTable.tsx
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Pencil, Trash2, Star, PawPrint, Search } from 'lucide-react'
import { cn, getStatusColor, getStatusLabel, formatDateShort } from '@/lib/utils'
import type { Puppy } from '@/types'

interface Props { puppies: Puppy[] }

export default function PuppiesTable({ puppies }: Props) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<string>('ALL')
  const [deleting, setDeleting] = useState<string | null>(null)

  const filtered = puppies.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.color.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'ALL' || p.status === filter
    return matchSearch && matchFilter
  })

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Are you sure you want to delete ${name}? This cannot be undone.`)) return
    setDeleting(id)
    const res = await fetch(`/api/puppies/${id}`, { method: 'DELETE' })
    if (res.ok) {
      router.refresh()
    } else {
      alert('Failed to delete puppy. Please try again.')
    }
    setDeleting(null)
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
            placeholder="Search puppies..."
            className="input-base pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['ALL', 'AVAILABLE', 'RESERVED', 'REHOMED'].map((s) => (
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
            <PawPrint className="w-10 h-10 text-charcoal/20 mx-auto mb-3" />
            <p className="font-cormorant text-2xl text-brown mb-1">No puppies found</p>
            <p className="font-dm text-charcoal/40 text-sm">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gold/10 bg-cream/50">
                  <th className="text-left px-5 py-3.5 font-dm text-xs font-semibold text-charcoal/50 uppercase tracking-wide">Puppy</th>
                  <th className="text-left px-5 py-3.5 font-dm text-xs font-semibold text-charcoal/50 uppercase tracking-wide hidden sm:table-cell">Details</th>
                  <th className="text-left px-5 py-3.5 font-dm text-xs font-semibold text-charcoal/50 uppercase tracking-wide">Status</th>
                  <th className="text-left px-5 py-3.5 font-dm text-xs font-semibold text-charcoal/50 uppercase tracking-wide hidden md:table-cell">Added</th>
                  <th className="text-right px-5 py-3.5 font-dm text-xs font-semibold text-charcoal/50 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/5">
                {filtered.map((p) => {
                  return (
                    <tr key={p.id} className="hover:bg-cream/40 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-cream flex-shrink-0 border border-gold/10">
                            {p.images[0] ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <PawPrint className="w-5 h-5 text-brown/25" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-dm font-semibold text-sm text-charcoal flex items-center gap-1.5">
                              {p.name}
                              {p.featured && <Star className="w-3.5 h-3.5 text-gold fill-gold" />}
                            </p>
                            <p className="font-dm text-xs text-charcoal/45">{p.color}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <span className="font-dm text-xs text-charcoal/55">{p.gender === 'FEMALE' ? 'Female' : 'Male'}</span>
                          <span className="text-charcoal/20">·</span>
                          <span className="font-dm text-xs text-charcoal/55">{p.age}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={cn('px-3 py-1 rounded-full text-xs font-semibold font-dm', getStatusColor(p.status))}>
                          {getStatusLabel(p.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className="font-dm text-xs text-charcoal/40">{formatDateShort(p.createdAt)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/puppies/${p.id}`}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brown/5 text-brown hover:bg-brown/10 transition-colors font-dm text-xs font-medium"
                          >
                            <Pencil className="w-3.5 h-3.5" /> Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            disabled={deleting === p.id}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors font-dm text-xs font-medium disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            {deleting === p.id ? '...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="font-dm text-xs text-charcoal/35 text-right">
        Showing {filtered.length} of {puppies.length} puppies
      </p>
    </div>
  )
}
