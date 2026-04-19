// src/components/sections/TestimonialsPreview.tsx
import Image from 'next/image'
import Link from 'next/link'
import { Star, ArrowRight } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'
import { TESTIMONIALS } from '@/lib/constants'

export default function TestimonialsPreview() {
  const preview = TESTIMONIALS.slice(0, 3)

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <RevealWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="section-eyebrow">Happy Families</p>
              <h2 className="section-title">Stories That Warm Our Hearts</h2>
            </div>
            <Link href="/testimonials" className="btn-outline flex-shrink-0 self-start md:self-auto">
              All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealWrapper>

        <div className="grid md:grid-cols-3 gap-6">
          {preview.map((t, i) => (
            <RevealWrapper key={t.id} delay={i * 90}>
              <div className="bg-cream rounded-2xl p-7 border border-gold/10 shadow-card relative
                              hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300">
                <div className="absolute top-5 right-6 font-cormorant text-7xl text-gold/15 font-bold leading-none select-none">"</div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-dm text-sm text-charcoal/65 italic leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold flex-shrink-0">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="44px" />
                  </div>
                  <div>
                    <p className="font-dm font-semibold text-brown text-sm">{t.name}</p>
                    <p className="font-dm text-xs text-charcoal/40">{t.location}</p>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
