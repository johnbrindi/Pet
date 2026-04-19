// src/components/sections/ImageCarousel.tsx
import Image from 'next/image'
import { CAROUSEL_IMAGES } from '@/lib/constants'

export default function ImageCarousel() {
  // Triple the images for seamless infinite loop
  const images = [...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES]

  return (
    <section className="bg-brown py-8 overflow-hidden relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-28 z-10 bg-gradient-to-r from-brown to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-28 z-10 bg-gradient-to-l from-brown to-transparent pointer-events-none" />

      <div className="flex gap-4 carousel-track" style={{ width: 'max-content' }}>
        {images.map((src, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-52 h-40 rounded-2xl overflow-hidden border border-gold/20 group"
          >
            <Image
              src={src}
              alt={`Sheltie ${i + 1}`}
              width={208}
              height={160}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
