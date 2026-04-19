// src/components/ui/PuppyCard.tsx
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Calendar, Heart, Zap } from 'lucide-react'
import { cn, getStatusColor, getStatusLabel } from '@/lib/utils'
import type { Puppy } from '@/types'

interface Props {
  puppy: Puppy
  index?: number
}

export default function PuppyCard({ puppy, index = 0 }: Props) {
  const GenderIcon = puppy.gender === 'FEMALE' ? Heart : Zap

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-card border border-gold/10
                 hover:-translate-y-2 hover:shadow-card-lift transition-all duration-300 group"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        {puppy.images[0] ? (
          <Image
            src={puppy.images[0]}
            alt={puppy.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-cream flex items-center justify-center">
            <span className="font-cormorant text-5xl text-brown/20">{puppy.name[0]}</span>
          </div>
        )}
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <span className={cn('px-3 py-1 rounded-full text-xs font-semibold font-dm backdrop-blur-sm', getStatusColor(puppy.status))}>
            {getStatusLabel(puppy.status)}
          </span>
        </div>
        {puppy.featured && (
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 rounded-full text-xs font-semibold font-dm bg-gold/90 text-brown-dark backdrop-blur-sm">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-cormorant text-2xl font-semibold text-brown mb-2">{puppy.name}</h3>

        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-flex items-center gap-1 text-xs font-dm text-charcoal/60 bg-cream px-2.5 py-1 rounded-full">
            <Calendar className="w-3 h-3" /> {puppy.age}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-dm text-charcoal/60 bg-cream px-2.5 py-1 rounded-full">
            <GenderIcon className="w-3 h-3" /> {puppy.gender === 'FEMALE' ? 'Female' : 'Male'}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-dm text-charcoal/60 bg-cream px-2.5 py-1 rounded-full">
            <MapPin className="w-3 h-3" /> {puppy.color}
          </span>
        </div>

        <p className="font-dm text-sm text-charcoal/60 leading-relaxed mb-4 line-clamp-2">
          {puppy.description}
        </p>

        <Link
          href={puppy.status === 'AVAILABLE' ? `/contact?puppy=${puppy.name}` : '/contact'}
          className={cn(
            'w-full text-center text-sm font-semibold font-dm py-2.5 rounded-full transition-all duration-200 block',
            puppy.status === 'AVAILABLE'
              ? 'bg-gold text-brown-dark hover:bg-gold-dark shadow-[0_4px_14px_rgba(230,194,122,0.35)]'
              : puppy.status === 'RESERVED'
              ? 'bg-cream text-brown border border-gold hover:bg-gold/10'
              : 'bg-gray-100 text-gray-400 cursor-default pointer-events-none'
          )}
        >
          {puppy.status === 'AVAILABLE'
            ? `Enquire About ${puppy.name}`
            : puppy.status === 'RESERVED'
            ? 'Join Waitlist'
            : 'Happily Rehomed'}
        </Link>
      </div>
    </div>
  )
}
