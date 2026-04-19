// src/components/sections/FeaturedPuppies.tsx
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PuppyCard from '@/components/ui/PuppyCard'
import RevealWrapper from '@/components/ui/RevealWrapper'
import type { Puppy } from '@/types'

// Fallback static puppies when DB is unavailable
const FALLBACK_PUPPIES: Puppy[] = [
  { id: '1', name: 'Luna', age: '8 Weeks', gender: 'FEMALE', color: 'Sable & White', status: 'AVAILABLE', description: 'Sweet, curious Luna loves cuddles and is the first to greet every visitor with her fluffy tail wagging.', images: ['https://images.unsplash.com/photo-1583512603806-077998240c7a?w=600&q=80'], featured: true, createdAt: new Date(), updatedAt: new Date() },
  { id: '2', name: 'Copper', age: '10 Weeks', gender: 'MALE', color: 'Mahogany Sable', status: 'AVAILABLE', description: 'Bold and playful Copper is a natural explorer who thrives with active families.', images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80'], featured: true, createdAt: new Date(), updatedAt: new Date() },
  { id: '3', name: 'Blaze', age: '12 Weeks', gender: 'MALE', color: 'Blue Merle', status: 'AVAILABLE', description: 'Striking blue-merle Blaze has the most expressive eyes you will ever see.', images: ['https://images.unsplash.com/photo-1534361960057-19f4434a5d72?w=600&q=80'], featured: true, createdAt: new Date(), updatedAt: new Date() },
]

interface Props {
  puppies: Puppy[]
}

export default function FeaturedPuppies({ puppies }: Props) {
  const displayPuppies = puppies.length > 0 ? puppies : FALLBACK_PUPPIES

  return (
    <section id="puppies" className="py-20 md:py-28 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <RevealWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="section-eyebrow">Available Now</p>
              <h2 className="section-title">Meet Our Puppies</h2>
            </div>
            <Link href="/puppies" className="btn-outline flex-shrink-0 self-start md:self-auto">
              View All Puppies <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealWrapper>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayPuppies.slice(0, 6).map((puppy, i) => (
            <RevealWrapper key={puppy.id} delay={i * 80}>
              <PuppyCard puppy={puppy} index={i} />
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
