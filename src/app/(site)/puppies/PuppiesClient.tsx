'use client'
// src/app/(site)/puppies/PuppiesClient.tsx
import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import PuppyCard from '@/components/ui/PuppyCard'
import type { Puppy, PuppyStatus } from '@/types'

const FILTERS: { label: string; value: PuppyStatus | 'ALL' }[] = [
  { label: 'All Puppies', value: 'ALL' },
  { label: 'Available',   value: 'AVAILABLE' },
  { label: 'Reserved',    value: 'RESERVED' },
  { label: 'Rehomed',     value: 'REHOMED' },
]

const GENDERS = ['ALL', 'MALE', 'FEMALE']

interface Props {
  puppies: Puppy[]
}

export default function PuppiesClient({ puppies }: Props) {
  const [statusFilter, setStatusFilter] = useState<PuppyStatus | 'ALL'>('ALL')
  const [genderFilter, setGenderFilter] = useState<string>('ALL')

  const filtered = puppies.filter((p) => {
    const statusOk = statusFilter === 'ALL' || p.status === statusFilter
    const genderOk = genderFilter === 'ALL' || p.gender === genderFilter
    return statusOk && genderOk
  })

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-10">
          <div className="flex items-center gap-2 text-charcoal/60 font-dm text-sm">
            <SlidersHorizontal className="w-4 h-4" />
            <span>{filtered.length} puppy{filtered.length !== 1 ? 'ies' : ''} found</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`px-4 py-2 rounded-full font-dm text-sm font-medium transition-all duration-200 border ${
                  statusFilter === f.value
                    ? 'bg-gold text-brown-dark border-gold-dark shadow-[0_4px_16px_rgba(230,194,122,0.3)]'
                    : 'bg-white text-charcoal/60 border-transparent hover:border-gold/30 shadow-card'
                }`}
              >
                {f.label}
              </button>
            ))}
            <div className="w-px bg-brown/10 hidden sm:block" />
            {GENDERS.map((g) => (
              <button
                key={g}
                onClick={() => setGenderFilter(g)}
                className={`px-4 py-2 rounded-full font-dm text-sm font-medium transition-all duration-200 border ${
                  genderFilter === g
                    ? 'bg-brown text-white border-brown-dark'
                    : 'bg-white text-charcoal/60 border-transparent hover:border-brown/20 shadow-card'
                }`}
              >
                {g === 'ALL' ? 'Any Gender' : g === 'MALE' ? 'Male' : 'Female'}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-cormorant text-3xl text-brown mb-2">No puppies found</p>
            <p className="font-dm text-charcoal/55 text-sm">Try adjusting your filters or check back soon for new arrivals.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((puppy, i) => (
              <PuppyCard key={puppy.id} puppy={puppy} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
