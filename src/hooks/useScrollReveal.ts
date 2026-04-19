// src/hooks/useScrollReveal.ts
'use client'
import { useEffect, useRef } from 'react'

interface Options {
  threshold?: number
  delay?: number
  once?: boolean
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: Options = {}
) {
  const { threshold = 0.12, delay = 0, once = true } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
          }, delay)
          if (once) observer.unobserve(el)
        } else if (!once) {
          el.style.opacity = '0'
          el.style.transform = 'translateY(24px)'
        }
      },
      { threshold }
    )

    el.style.opacity = '0'
    el.style.transform = 'translateY(24px)'
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, delay, once])

  return ref
}

export default useScrollReveal
