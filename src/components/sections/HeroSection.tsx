'use client'
// src/components/sections/HeroSection.tsx
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HERO_SLIDES } from '@/lib/constants'

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
    const timer = setInterval(() => setCurrent((c) => (c + 1) % HERO_SLIDES.length), 5500)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
      {/* Slides */}
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={i}
          className={cn(
            'absolute inset-0 transition-opacity duration-1200',
            i === current ? 'opacity-100' : 'opacity-0'
          )}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={i === 0}
            className={cn('object-cover', i === current && 'hero-slide-active')}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brown-dark/75 via-brown-dark/50 to-brown/30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-20 w-full">
        <div
          className={cn(
            'max-w-2xl transition-all duration-700',
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <p
            className="font-dm text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-5"
            style={{ transitionDelay: '100ms' }}
          >
            Shetland Sheepdog Breeders
          </p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-semibold text-white leading-[1.05] mb-6"
            style={{ transitionDelay: '250ms' }}
          >
            Where Every Paw<br />
            <em className="text-gold italic">Finds Its Promise</em>
          </h1>
          <p
            className="font-dm text-base md:text-lg text-white/80 leading-relaxed mb-10 max-w-xl"
            style={{ transitionDelay: '400ms' }}
          >
            Rehoming Shelties with love and compassion — raising healthy, beautiful, home-raised puppies ready to fill your life with joy.
          </p>
          <div className="flex flex-wrap gap-4" style={{ transitionDelay: '550ms' }}>
            <Link href="/puppies" className="btn-primary text-base px-7 py-3.5">
              View Our Puppies
            </Link>
            <Link href="/contact" className="btn-ghost text-base px-7 py-3.5">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Dot Navigation */}
      <div className="absolute bottom-8 right-8 z-10 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              i === current ? 'bg-gold w-6' : 'bg-white/40 w-2 hover:bg-white/70'
            )}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50">
        <span className="font-dm text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-9 bg-gradient-to-b from-white/50 to-transparent animate-scroll-line" />
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  )
}
