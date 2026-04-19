// src/components/layout/Footer.tsx
import Link from 'next/link'
import { Mail, MessageCircle, Facebook, PawPrint, Heart } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brown-dark text-white/65">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gold/20 rounded-xl flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-gold" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-cormorant text-lg font-bold text-white">Sheltie Paws</span>
                <span className="font-dm text-[10px] font-medium tracking-widest uppercase text-gold">of Promise</span>
              </div>
            </Link>
            <p className="font-dm text-sm leading-relaxed max-w-xs mb-6">
              {SITE_CONFIG.description.substring(0, 120)}...
            </p>
            <div className="flex gap-3">
              <a href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gold/25 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href={`mailto:${SITE_CONFIG.contact.email}`}
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gold/25 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href={SITE_CONFIG.contact.facebook} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gold/25 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cormorant text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {SITE_CONFIG.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-dm text-sm hover:text-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-cormorant text-lg font-semibold text-white mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex items-center gap-2.5 font-dm text-sm hover:text-gold transition-colors">
                  <Mail className="w-4 h-4 flex-shrink-0" /> {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-dm text-sm hover:text-gold transition-colors">
                  <MessageCircle className="w-4 h-4 flex-shrink-0" /> {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.contact.facebook} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-dm text-sm hover:text-gold transition-colors">
                  <Facebook className="w-4 h-4 flex-shrink-0" /> Visit our Facebook page
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-dm text-xs text-white/35">
            &copy; {year} Sheltie Paws of Promise. All rights reserved.
          </p>
          <p className="font-dm text-xs text-white/35 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-gold/60 fill-current" /> for every Sheltie
          </p>
        </div>
      </div>
    </footer>
  )
}
