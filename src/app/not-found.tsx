// src/app/not-found.tsx
import Link from 'next/link'
import { PawPrint, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-gold/20 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <PawPrint className="w-12 h-12 text-brown" />
        </div>
        <p className="font-dm text-xs font-semibold tracking-[0.2em] uppercase text-sage mb-3">404 — Page Not Found</p>
        <h1 className="font-cormorant text-5xl font-semibold text-brown mb-4">
          This paw print leads nowhere
        </h1>
        <p className="font-dm text-charcoal/60 leading-relaxed mb-8">
          The page you are looking for does not exist or may have been moved. Let us help you find your way back.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <Link href="/puppies" className="btn-outline">
            View Our Puppies
          </Link>
        </div>
      </div>
    </div>
  )
}
