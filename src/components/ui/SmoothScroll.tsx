'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Smooth wheel scrolling via Lenis, synced to GSAP's ticker and ScrollTrigger.
 * Deliberately native-scroll based (no pinning / no transform hijack) so
 * position: sticky sections keep working and the page can never get scroll-locked.
 */
export default function SmoothScroll() {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/admin')
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (isAdmin) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      respectReducedMotion: true,
      // Sections already carry scroll-mt-* for the fixed header — no extra offset
      anchors: { duration: 0.95 },
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    // Let overlays like the mobile menu pause/resume smoothing
    const stop = () => lenis.stop()
    const start = () => lenis.start()
    window.addEventListener('lenis:stop', stop)
    window.addEventListener('lenis:start', start)

    return () => {
      window.removeEventListener('lenis:stop', stop)
      window.removeEventListener('lenis:start', start)
      gsap.ticker.remove(onTick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.off('scroll', ScrollTrigger.update)
      lenisRef.current = null
      lenis.destroy()
    }
  }, [isAdmin])

  // Keep Lenis's internal position in sync after client-side navigations
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (window.location.hash) return
    lenis.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}
