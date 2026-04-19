// src/components/sections/AboutPreview.tsx
import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'

export default function AboutPreview() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Images */}
          <RevealWrapper>
            <div className="relative h-[480px] md:h-[540px]">
              <div className="absolute inset-0 w-[82%] rounded-3xl overflow-hidden shadow-card-lift">
                <Image
                  src="https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=700&q=80"
                  alt="Happy Sheltie"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 80vw, 40vw"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] h-[52%] rounded-2xl overflow-hidden border-4 border-white shadow-card-hover">
                <Image
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80"
                  alt="Sheltie family"
                  fill
                  className="object-cover"
                  sizes="30vw"
                />
              </div>
              {/* Badge */}
              <div className="absolute bottom-8 left-0 bg-gold rounded-2xl px-5 py-4 shadow-card-hover z-10">
                <p className="font-cormorant text-4xl font-bold text-brown-dark leading-none">12+</p>
                <p className="font-dm text-[11px] font-semibold text-brown-dark uppercase tracking-wide mt-0.5">Years of Love</p>
              </div>
            </div>
          </RevealWrapper>

          {/* Text */}
          <RevealWrapper delay={150}>
            <p className="section-eyebrow">Our Story</p>
            <h2 className="section-title mb-5">
              More Than a Breeder —<br /><em>A Promise to Every Dog</em>
            </h2>
            <div className="space-y-4 font-dm text-charcoal/65 leading-relaxed mb-8">
              <p>
                At <strong className="text-brown font-semibold">Sheltie Paws of Promise</strong>, we believe every Shetland Sheepdog deserves a chance at a beautiful life. Our home-raised puppies grow up surrounded by love, socialization, and the gentlest care.
              </p>
              <p>
                We don't just breed dogs. We nurture souls, honour promises, and welcome you into our extended family from the very first hello.
              </p>
            </div>
            <Link href="/about" className="btn-secondary">
              <Heart className="w-4 h-4" /> Learn Our Story
            </Link>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
