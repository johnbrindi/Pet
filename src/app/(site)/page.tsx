// src/app/(site)/page.tsx
import HeroSection from '@/components/sections/HeroSection'
import ImageCarousel from '@/components/sections/ImageCarousel'
import AboutPreview from '@/components/sections/AboutPreview'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import FeaturedPuppies from '@/components/sections/FeaturedPuppies'
import AdoptionSteps from '@/components/sections/AdoptionSteps'
import TestimonialsPreview from '@/components/sections/TestimonialsPreview'
import CtaBanner from '@/components/sections/CtaBanner'
import { prisma } from '@/lib/prisma'

export const revalidate = 60

async function getFeaturedPuppies() {
  try {
    return await prisma.puppy.findMany({
      where: { featured: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
    })
  } catch {
    return []
  }
}

export default async function HomePage() {
  const featuredPuppies = await getFeaturedPuppies()

  return (
    <>
      <HeroSection />
      <ImageCarousel />
      <AboutPreview />
      <WhyChooseUs />
      <FeaturedPuppies puppies={featuredPuppies} />
      <AdoptionSteps />
      <TestimonialsPreview />
      <CtaBanner />
    </>
  )
}
