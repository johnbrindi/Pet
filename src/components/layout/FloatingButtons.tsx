'use client'
// src/components/layout/FloatingButtons.tsx
import { useState, useEffect } from 'react'
import { MessageCircle, ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE_CONFIG } from '@/lib/constants'

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-3">
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center
                   shadow-[0_4px_24px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-200
                   animate-pulse-wa"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={cn(
          'w-11 h-11 bg-gold text-brown-dark rounded-full flex items-center justify-center',
          'shadow-card hover:bg-gold-dark hover:-translate-y-1 transition-all duration-200',
          showTop ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  )
}
