// src/app/(site)/testimonials/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { Star } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'
import { TESTIMONIALS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Read what happy families say about adopting a Sheltie from Sheltie Paws of Promise.',
}

export default function TestimonialsPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=1600&q=80"
          alt="Happy Sheltie family"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brown-dark/55" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">Happy Families</p>
            <h1 className="font-cormorant text-4xl md:text-6xl font-semibold text-white">Testimonials</h1>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b border-gold/10">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-8 text-center">
          {[
            { num: '200+', label: 'Happy Families' },
            { num: '12+', label: 'Years Experience' },
            { num: '5★', label: 'Average Rating' },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-cormorant text-4xl md:text-5xl font-bold text-brown">{s.num}</p>
              <p className="font-dm text-xs text-charcoal/55 uppercase tracking-wide mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <RevealWrapper>
            <div className="text-center mb-14">
              <p className="section-eyebrow">Stories from Our Families</p>
              <h2 className="section-title">Words That Warm Our Hearts</h2>
            </div>
          </RevealWrapper>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <RevealWrapper key={t.id} delay={i * 80}>
                <div className="bg-white rounded-2xl p-7 shadow-card border border-gold/10 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 relative">
                  <div className="absolute top-5 right-6 font-cormorant text-6xl text-gold/15 leading-none font-bold select-none">"</div>
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="font-dm text-sm text-charcoal/65 leading-relaxed italic mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold flex-shrink-0">
                      <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-dm font-semibold text-brown text-sm">{t.name}</p>
                      <p className="font-dm text-xs text-charcoal/45">{t.location}</p>
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brown">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <RevealWrapper>
            <h2 className="font-cormorant text-4xl font-semibold text-white mb-4">
              Ready to Write Your Own Story?
            </h2>
            <p className="font-dm text-white/65 mb-8">Join hundreds of families who have found their perfect Sheltie companion through us.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/puppies" className="btn-primary">View Available Puppies</a>
              <a href="/contact" className="btn-ghost">Contact Us</a>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </div>
  )
}
