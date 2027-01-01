'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

// Three.js lives in its own async chunk — it is never part of the hero's
// initial JS, and it is only fetched once the panel is actually mounted.
const Hero3DCanvas = dynamic(() => import('@/components/ui/hero-3d-canvas'), {
  ssr: false,
})

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
  cancelIdleCallback?: (id: number) => void
}

type NetworkInformation = { saveData?: boolean }

export default function Hero3DCore() {
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    // The panel is only visible from `lg` up — never download or execute the
    // WebGL bundle on phones/tablets where it is CSS-hidden.
    if (!window.matchMedia('(min-width: 1024px)').matches) return

    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection
    if (connection?.saveData) return

    // Defer mount to idle time so the hero headline (LCP), fonts and
    // hydration finish first. The static poster covers the wait.
    const w = window as IdleWindow
    let cancelled = false
    let idleId: number | undefined
    let timeoutId: number | undefined

    const start = () => {
      if (!cancelled) setMounted(true)
    }

    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(start, { timeout: 700 })
    } else {
      timeoutId = window.setTimeout(start, 200)
    }

    return () => {
      cancelled = true
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [])

  return (
    <div
      role="img"
      aria-label="Interactive 3D system stack with four layers: Build for software development across web, mobile, APIs and cloud; Protect for cybersecurity — audits, monitoring and compliance; Grow for digital marketing — SEO, AI search, ads and social; and Teach for training through Taiqon Academy — the stack tilts toward your cursor"
      className="relative mx-auto aspect-square w-full max-w-[540px]"
    >
      {/* Soft ambient glow — no frame, the stack floats directly over the skyline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(56% 56% at 50% 46%, rgba(62,230,196,0.18) 0%, rgba(7,19,15,0) 72%), radial-gradient(40% 40% at 74% 20%, rgba(244,201,93,0.12) 0%, rgba(7,19,15,0) 74%)',
        }}
      />

      {/* Instant poster: pre-rendered first frame, visible on the very first paint */}
      <img
        src="/hero-stack-poster-2.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        fetchPriority="high"
        className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {mounted && !failed && (
        <div className={`absolute inset-0 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <Hero3DCanvas onReady={() => setReady(true)} onFail={() => setFailed(true)} />
        </div>
      )}
    </div>
  )
}
