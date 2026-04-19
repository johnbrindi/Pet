// src/components/sections/WhyChooseUs.tsx
import { Home, Shield, Award, Heart, Users, Star } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'

const features = [
  { icon: Home,   title: 'Home Raised',       desc: 'Every puppy is born and raised in our family home — not in a kennel. They are socialized, loved, and handled from day one.' },
  { icon: Shield, title: 'Health Guaranteed', desc: 'All Shelties come vet-checked, vaccinated, and dewormed with full health records and lifetime breeder support.' },
  { icon: Award,  title: 'Trusted Breeder',   desc: 'Over 12 years of ethical, responsible breeding with hundreds of happy families across the country.' },
  { icon: Heart,  title: 'Loving Care',       desc: 'Our relationship does not end at adoption — we remain a resource, friend, and support system for every family for life.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <RevealWrapper>
          <div className="text-center mb-14">
            <p className="section-eyebrow">Why Choose Us</p>
            <h2 className="section-title">The Sheltie Paws Difference</h2>
          </div>
        </RevealWrapper>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <RevealWrapper key={f.title} delay={i * 90}>
              <div className="bg-white rounded-2xl p-7 border border-gold/10 shadow-card
                              hover:-translate-y-2 hover:shadow-card-hover hover:border-gold/30
                              transition-all duration-300 h-full">
                <div className="w-14 h-14 bg-gold/15 rounded-2xl flex items-center justify-center mb-5">
                  <f.icon className="w-7 h-7 text-brown" />
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-brown mb-2">{f.title}</h3>
                <p className="font-dm text-sm text-charcoal/60 leading-relaxed">{f.desc}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
