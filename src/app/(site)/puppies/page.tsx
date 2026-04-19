// src/app/(site)/puppies/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'
import PuppiesClient from './PuppiesClient'

export const metadata: Metadata = {
  title: 'Our Puppies',
  description: 'Browse available Shetland Sheepdog puppies at Sheltie Paws of Promise. Find your perfect Sheltie companion.',
}

export const revalidate = 60

async function getPuppies() {
  try {
    return await prisma.puppy.findMany({
      orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
    })
  } catch {
    return []
  }
}

export default async function PuppiesPage() {
  const puppies = await getPuppies()

  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1600&q=80"
          alt="Sheltie puppies"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brown-dark/55" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 font-dm">Meet Our Family</p>
            <h1 className="font-cormorant text-4xl md:text-6xl font-semibold text-white">Our Puppies</h1>
          </div>
        </div>
      </section>

      {/* Puppies Grid with Filter */}
      <PuppiesClient puppies={puppies} />
    </div>
  )
}
