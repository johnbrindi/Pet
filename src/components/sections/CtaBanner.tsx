// src/components/sections/CtaBanner.tsx
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import RevealWrapper from '@/components/ui/RevealWrapper'
import { SITE_CONFIG } from '@/lib/constants'

export default function CtaBanner() {
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <RevealWrapper>
          <div className="bg-brown rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-56 h-56 rounded-full bg-gold/8 -translate-y-1/3 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-gold/6 translate-y-1/3 -translate-x-1/4 pointer-events-none" />
            <div className="relative z-10">
              <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">Ready to Begin?</p>
              <h2 className="font-cormorant text-4xl md:text-5xl font-semibold text-white mb-4">
                Your Perfect Sheltie Is<br /><em className="text-gold">Waiting for You</em>
              </h2>
              <p className="font-dm text-white/65 text-base mb-8 max-w-xl mx-auto leading-relaxed">
                Join hundreds of families who have found their forever companions through Sheltie Paws of Promise. Reach out today — we would love to help you find the perfect match.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/puppies" className="btn-primary text-base px-8 py-3.5">
                  Browse Available Puppies
                </Link>
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-base px-8 py-3.5"
                >
                  <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
