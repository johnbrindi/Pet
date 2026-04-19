'use client'
// src/components/admin/AdminShell.tsx
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard, PawPrint, MessageSquare, Settings,
  LogOut, Menu, X, ChevronRight, ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/admin/dashboard',  label: 'Dashboard',  icon: LayoutDashboard },
  { href: '/admin/puppies',    label: 'Puppies',     icon: PawPrint },
  { href: '/admin/inquiries',  label: 'Inquiries',   icon: MessageSquare },
  { href: '/admin/settings',   label: 'Settings',    icon: Settings },
]

interface Props {
  children: React.ReactNode
}

export default function AdminShell({ children }: Props) {
  const pathname = usePathname()
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [adminName, setAdminName] = useState('')
  const [adminEmail, setAdminEmail] = useState('')

  const isLoginPage = pathname === '/admin'

  useEffect(() => {
    if (isLoginPage) { setIsLoggedIn(false); return }
    fetch('/api/admin/auth')
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json()
          setIsLoggedIn(true)
          setAdminName(data.data?.name || 'Admin')
          setAdminEmail(data.data?.email || '')
        } else {
          router.replace('/admin')
        }
      })
      .catch(() => router.replace('/admin'))
  }, [pathname, router, isLoginPage])

  async function handleLogout() {
    await fetch('/api/admin/auth', { method: 'DELETE' })
    router.replace('/admin')
  }

  if (isLoginPage) return <>{children}</>
  if (isLoggedIn === null) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-brown-dark/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-40 w-64 bg-brown-dark flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:flex',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <Link href="/admin/dashboard" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gold/25 rounded-xl flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-gold" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-cormorant text-base font-bold text-white">Sheltie Paws</span>
                <span className="font-dm text-[9px] tracking-widest uppercase text-gold/70">Admin</span>
              </div>
            </Link>
            <button className="lg:hidden text-white/50 hover:text-white" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl font-dm text-sm font-medium transition-all duration-200 group',
                  active
                    ? 'bg-gold/25 text-white'
                    : 'text-white/55 hover:bg-white/8 hover:text-white'
                )}
              >
                <item.icon className={cn('w-5 h-5 flex-shrink-0', active ? 'text-gold' : 'text-white/40 group-hover:text-white/70')} />
                <span>{item.label}</span>
                {active && <ChevronRight className="w-4 h-4 ml-auto text-gold/60" />}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-white/10 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl font-dm text-xs text-white/45 hover:bg-white/8 hover:text-white transition-all duration-200"
          >
            <ExternalLink className="w-4 h-4" /> View Website
          </a>
          <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl">
            <div className="w-8 h-8 bg-gold/25 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="font-cormorant font-bold text-gold text-sm">{adminName[0]}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-dm text-xs font-semibold text-white truncate">{adminName}</p>
              <p className="font-dm text-[10px] text-white/35 truncate">{adminEmail}</p>
            </div>
            <button onClick={handleLogout} title="Log out" className="text-white/30 hover:text-red-400 transition-colors flex-shrink-0">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gold/10 h-16 flex items-center px-4 md:px-6 gap-4 sticky top-0 z-20 shadow-sm">
          <button
            className="lg:hidden text-charcoal/60 hover:text-brown transition-colors"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="font-dm text-sm font-semibold text-charcoal capitalize">
              {navItems.find((n) => pathname.startsWith(n.href))?.label || 'Admin'}
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 font-dm text-xs text-charcoal/50 hover:text-red-600 transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
