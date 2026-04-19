'use client'
// src/components/layout/Navbar.tsx
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, PawPrint } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE_CONFIG } from '@/lib/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isTransparent = isHome && !scrolled

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-400',
          scrolled
            ? 'bg-cream/95 backdrop-blur-xl shadow-[0_2px_24px_rgba(107,79,58,0.1)]'
            : isHome
            ? 'bg-transparent'
            : 'bg-cream/95 backdrop-blur-xl shadow-[0_2px_24px_rgba(107,79,58,0.1)]'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center transition-colors', isTransparent ? 'bg-white/15' : 'bg-gold/20')}>
              <PawPrint className={cn('w-5 h-5', isTransparent ? 'text-white' : 'text-brown')} />
            </div>
            <div className="flex flex-col leading-none">
              <span className={cn('font-cormorant text-lg font-bold transition-colors', isTransparent ? 'text-white' : 'text-brown')}>
                Sheltie Paws
              </span>
              <span className={cn('font-dm text-[10px] font-medium tracking-widest uppercase transition-colors', isTransparent ? 'text-gold-light' : 'text-gold-dark')}>
                of Promise
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {SITE_CONFIG.nav.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'px-3.5 py-2 rounded-full font-dm text-sm font-medium transition-all duration-200',
                      isTransparent
                        ? active
                          ? 'bg-white/20 text-white'
                          : 'text-white/85 hover:bg-white/15 hover:text-white'
                        : active
                        ? 'bg-gold/20 text-brown'
                        : 'text-charcoal/70 hover:bg-gold/10 hover:text-brown'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* CTA */}
          <Link
            href="/contact"
            className={cn(
              'hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-dm text-sm font-semibold transition-all duration-200 flex-shrink-0',
              isTransparent
                ? 'bg-gold text-brown-dark hover:bg-gold-dark shadow-[0_4px_16px_rgba(230,194,122,0.4)]'
                : 'bg-gold text-brown-dark hover:bg-gold-dark shadow-[0_4px_16px_rgba(230,194,122,0.35)]'
            )}
          >
            Find Your Sheltie
          </Link>

          {/* Hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen
              ? <X className={cn('w-6 h-6', isTransparent ? 'text-white' : 'text-brown')} />
              : <Menu className={cn('w-6 h-6', isTransparent ? 'text-white' : 'text-brown')} />
            }
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 pt-20">
          <div className="absolute inset-0 bg-brown-dark/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative bg-cream border-b border-gold/20 shadow-card-lift px-4 py-6">
            <ul className="space-y-1 mb-6">
              {SITE_CONFIG.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'block px-4 py-3 rounded-xl font-dm text-sm font-medium transition-colors',
                      pathname === item.href
                        ? 'bg-gold/20 text-brown font-semibold'
                        : 'text-charcoal/70 hover:bg-gold/10 hover:text-brown'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn-primary w-full justify-center">
              Find Your Sheltie
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
