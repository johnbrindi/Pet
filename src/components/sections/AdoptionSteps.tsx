// src/components/sections/AdoptionSteps.tsx
import Link from 'next/link'
import { MessageCircle, Heart, Shield, Home } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'
import { ADOPTION_STEPS } from '@/lib/constants'

const iconMap: Record<string, React.ElementType> = { MessageCircle, Heart, Shield, Home }

export default function AdoptionSteps() {
  return (
    <section className="py-20 md:py-28 bg-brown relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold/5 translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <RevealWrapper>
          <div className="text-center mb-14">
            <p className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">How It Works</p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-white">
              Your Journey to a <em className="text-gold italic">New Best Friend</em>
            </h2>
          </div>
        </RevealWrapper>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {ADOPTION_STEPS.map((step, i) => {
            const Icon = iconMap[step.icon] || Heart
            return (
              <RevealWrapper key={step.step} delay={i * 100}>
                <div className="bg-white/8 backdrop-blur-sm rounded-2xl p-7 border border-white/10 hover:bg-white/12 transition-all duration-300">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="font-cormorant text-5xl font-bold text-gold/25 leading-none select-none">{step.step}</span>
                    <div className="w-11 h-11 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                  </div>
                  <h3 className="font-cormorant text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="font-dm text-sm text-white/60 leading-relaxed">{step.description}</p>
                </div>
              </RevealWrapper>
            )
          })}
        </div>

        <RevealWrapper delay={400}>
          <div className="text-center">
            <Link href="/adoption" className="btn-primary text-base px-8 py-3.5">
              Learn About Adoption
            </Link>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
