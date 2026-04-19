// src/app/(site)/about/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { Heart, Shield, Home, Star, Users, Award } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Sheltie Paws of Promise — our story, mission, and commitment to raising healthy, home-raised Shetland Sheepdogs.',
}

const values = [
  { icon: Heart, title: 'Raised with Love', description: 'Every puppy is born and nurtured in our home, surrounded by warmth, gentle handling, and daily socialization.' },
  { icon: Shield, title: 'Health First', description: 'All puppies are vet-checked, fully vaccinated, dewormed, and come with comprehensive health records.' },
  { icon: Home, title: 'Family Environment', description: 'Our Shelties grow up with children, other dogs, and everyday household activity — confident and well-adjusted.' },
  { icon: Star, title: 'Breed Excellence', description: 'We carefully select parent dogs for temperament, health, and breed standard to produce exceptional Shelties.' },
  { icon: Users, title: 'Lifetime Support', description: 'Adoption is just the beginning. We remain a resource for guidance, advice, and friendship throughout your dog\'s life.' },
  { icon: Award, title: 'Ethical Breeding', description: 'We follow responsible breeding practices, prioritizing the wellbeing of our dogs above all else.' },
]

export default function AboutPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=1600&q=80"
          alt="Happy Sheltie"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brown-dark/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">Our Story</p>
            <h1 className="font-cormorant text-4xl md:text-6xl font-semibold text-white">
              About Sheltie Paws
            </h1>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <RevealWrapper>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-card-lift">
                  <Image
                    src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=700&q=80"
                    alt="Sheltie family"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 bg-gold rounded-2xl p-5 shadow-card-hover">
                  <p className="font-cormorant text-4xl font-bold text-brown-dark leading-none">12+</p>
                  <p className="font-dm text-xs font-semibold text-brown-dark uppercase tracking-wide mt-1">Years of Love</p>
                </div>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={150}>
              <p className="section-eyebrow">Who We Are</p>
              <h2 className="section-title mb-6">
                More Than a Breeder —<br /><em>A Promise to Every Dog</em>
              </h2>
              <div className="space-y-4 text-charcoal/70 leading-relaxed font-dm">
                <p>
                  At <strong className="text-brown font-semibold">Sheltie Paws of Promise</strong>, our journey began over a decade ago with a single Sheltie who stole our hearts completely. What started as love for one dog has grown into a deep commitment to the entire breed.
                </p>
                <p>
                  Every Shetland Sheepdog we raise is born in our home, not in a kennel. Our puppies are handled from their very first days, socialised with children and other animals, and given every opportunity to grow into confident, loving companions.
                </p>
                <p>
                  We believe that the bond between a dog and their family is one of life's greatest gifts. That's why we take exceptional care to match each puppy with the right home — and why we remain a resource and friend to every family long after adoption day.
                </p>
              </div>
              <div className="mt-8">
                <a href="/contact" className="btn-secondary">
                  <Heart className="w-4 h-4" /> Get in Touch
                </a>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-brown py-20 md:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-gold/5 -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-gold/5 translate-y-1/3 -translate-x-1/4" />
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center relative z-10">
          <RevealWrapper>
            <p className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">Our Mission</p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-white mb-6">
              Every Sheltie Deserves a<br /><em className="text-gold italic">Beautiful Life</em>
            </h2>
            <p className="text-white/70 font-dm leading-relaxed max-w-2xl mx-auto text-lg">
              Our mission is simple: to raise exceptional Shetland Sheepdogs in a loving home environment and rehome them with the same care and compassion we would want for our own family members. Every puppy we place is a promise kept.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <RevealWrapper>
            <div className="text-center mb-16">
              <p className="section-eyebrow">Our Values</p>
              <h2 className="section-title">What Sets Us Apart</h2>
            </div>
          </RevealWrapper>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <RevealWrapper key={v.title} delay={i * 80}>
                <div className="bg-cream rounded-2xl p-7 border border-gold/15 card-hover">
                  <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center mb-5">
                    <v.icon className="w-6 h-6 text-brown" />
                  </div>
                  <h3 className="font-cormorant text-xl font-semibold text-brown mb-2">{v.title}</h3>
                  <p className="font-dm text-sm text-charcoal/65 leading-relaxed">{v.description}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <RevealWrapper>
            <div className="text-center mb-12">
              <p className="section-eyebrow">Our Family</p>
              <h2 className="section-title">Life at Sheltie Paws</h2>
            </div>
          </RevealWrapper>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1583512603806-077998240c7a?w=400&q=80',
              'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80',
              'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
              'https://images.unsplash.com/photo-1534361960057-19f4434a5d72?w=400&q=80',
              'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&q=80',
              'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400&q=80',
              'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80',
              'https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=400&q=80',
            ].map((src, i) => (
              <RevealWrapper key={i} delay={i * 60}>
                <div className="aspect-square rounded-xl overflow-hidden shadow-card group">
                  <Image
                    src={src}
                    alt={`Sheltie photo ${i + 1}`}
                    width={400}
                    height={400}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
