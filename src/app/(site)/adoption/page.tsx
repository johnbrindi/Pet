// src/app/(site)/adoption/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { MessageCircle, Heart, Shield, Home, ChevronRight, CheckCircle } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'
import { ADOPTION_STEPS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Adoption Process',
  description: 'Learn how to adopt a Sheltie from Sheltie Paws of Promise. Our simple 4-step process makes bringing home your new companion easy and joyful.',
}

const iconMap: Record<string, React.ElementType> = {
  MessageCircle, Heart, Shield, Home,
}

const requirements = [
  'Stable, loving home environment',
  'Commitment to regular veterinary care',
  'Time and patience for training and socialization',
  'Secure yard or appropriate living space',
  'Willingness to keep us updated on your puppy\'s progress',
  'Agreement to return the puppy to us if circumstances change',
]

const faqs = [
  {
    q: 'How much do your Sheltie puppies cost?',
    a: 'Pricing varies by puppy. Please contact us directly for current pricing. We believe in transparency and will provide full details upfront.',
  },
  {
    q: 'Do you ship puppies?',
    a: 'We prefer in-person pickup so you can meet your puppy and see our home. In special circumstances, we can discuss safe transport options.',
  },
  {
    q: 'What vaccinations do puppies receive?',
    a: 'All puppies receive age-appropriate vaccinations, deworming treatments, and a full vet health check before going home.',
  },
  {
    q: 'Can we visit before committing?',
    a: 'Absolutely! We encourage virtual or in-person visits. We want you to feel completely confident before any commitment is made.',
  },
  {
    q: 'How long is the waitlist?',
    a: 'It varies based on litter timing. Contact us to get on our notification list for upcoming litters.',
  },
]

export default function AdoptionPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=1600&q=80"
          alt="Sheltie puppy"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-brown-dark/55" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">Step by Step</p>
            <h1 className="font-cormorant text-4xl md:text-6xl font-semibold text-white">Adoption Process</h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <RevealWrapper>
            <p className="section-eyebrow">How It Works</p>
            <h2 className="section-title mb-5">
              Your Journey to a <em>New Best Friend</em>
            </h2>
            <p className="font-dm text-charcoal/65 text-lg leading-relaxed">
              We have designed our adoption process to be welcoming, transparent, and stress-free. From your first message to the day you bring your Sheltie home, we guide you every step of the way.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="space-y-12">
            {ADOPTION_STEPS.map((step, i) => {
              const Icon = iconMap[step.icon] || Heart
              const isEven = i % 2 === 1
              return (
                <RevealWrapper key={step.step} delay={i * 100}>
                  <div className={`flex flex-col md:flex-row gap-8 items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    <div className="flex-1">
                      <div className={`bg-white rounded-3xl p-8 md:p-10 shadow-card border border-gold/10 relative overflow-hidden`}>
                        <div className="absolute top-4 right-6 font-cormorant text-7xl font-bold text-gold/10 leading-none select-none">
                          {step.step}
                        </div>
                        <div className="w-14 h-14 bg-gold/15 rounded-2xl flex items-center justify-center mb-6">
                          <Icon className="w-7 h-7 text-brown" />
                        </div>
                        <h3 className="font-cormorant text-3xl font-semibold text-brown mb-3">{step.title}</h3>
                        <p className="font-dm text-charcoal/65 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                    {i < ADOPTION_STEPS.length - 1 && (
                      <div className="hidden md:flex flex-col items-center gap-2 flex-shrink-0">
                        <ChevronRight className="w-8 h-8 text-gold/40" />
                      </div>
                    )}
                    <div className="flex-1 hidden md:block" />
                  </div>
                </RevealWrapper>
              )
            })}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 md:py-24 bg-brown">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <RevealWrapper>
              <p className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">What We Ask</p>
              <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-white mb-6">
                Adoption <em className="text-gold">Requirements</em>
              </h2>
              <p className="text-white/65 font-dm leading-relaxed mb-8">
                We want every Sheltie to find their forever home — not just any home. These are the things we look for in our adopting families.
              </p>
              <a href="/contact" className="btn-primary">
                Start Your Application
              </a>
            </RevealWrapper>
            <RevealWrapper delay={150}>
              <ul className="space-y-4">
                {requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span className="font-dm text-white/75 text-sm leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <RevealWrapper>
            <div className="text-center mb-14">
              <p className="section-eyebrow">Common Questions</p>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
          </RevealWrapper>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <RevealWrapper key={i} delay={i * 60}>
                <div className="bg-cream rounded-2xl p-6 border border-gold/10">
                  <h3 className="font-cormorant text-xl font-semibold text-brown mb-2">{faq.q}</h3>
                  <p className="font-dm text-charcoal/65 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper delay={300}>
            <div className="mt-10 text-center">
              <p className="font-dm text-charcoal/55 text-sm mb-4">Still have questions? We are happy to help.</p>
              <a href="/contact" className="btn-secondary">Contact Us</a>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </div>
  )
}
