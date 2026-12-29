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
    <div className="relative mx-auto w-full max-w-[540px]">
      <div
        role="img"
        aria-label="Interactive 3D system stack with four layers: Interface for web apps and portals, API and Services for backend and integrations, AI Layer for copilots and agents, and Data and Cloud for pipelines and platforms — the stack tilts toward your cursor"
        className="relative aspect-square w-full overflow-hidden rounded-[28px] border border-[#f4efe4]/10 bg-[#050807]/45"
        style={{
          background:
            'radial-gradient(58% 58% at 50% 46%, rgba(62,230,196,0.13) 0%, rgba(5,8,7,0) 72%), radial-gradient(42% 42% at 74% 20%, rgba(244,201,93,0.12) 0%, rgba(5,8,7,0) 74%), rgba(5,8,7,0.4)',
        }}
      >
        {/* Instant poster: pre-rendered first frame, visible on the very first paint */}
        <img
          src="/hero-stack-poster.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          fetchPriority="high"
          className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-500 ease-out ${
            ready ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {mounted && !failed && (
          <div
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Hero3DCanvas
              onReady={() => setReady(true)}
              onFail={() => setFailed(true)}
            />
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-4 px-5 pt-4">
          <span className="mono-label text-[9px] text-[#f4efe4]/40">Kinetic stack / 01</span>
          {ready ? (
            <span className="mono-label flex items-center gap-2 text-[9px] text-[#3ee6c4]/85">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3ee6c4]" />
              Live
            </span>
          ) : (
            <span className="mono-label flex items-center gap-2 text-[9px] text-[#f4efe4]/40">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-[#f4c95d] ${
                  failed ? 'opacity-60' : 'animate-pulse'
                }`}
              />
              {failed ? 'Static' : 'Loading'}
            </span>
          )}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4">
          <span className="mono-label text-[9px] text-[#f4efe4]/35">
            Move cursor — stack follows
          </span>
          <span className="mono-label hidden text-[9px] text-[#f4efe4]/25 sm:block">
            Hover a layer
          </span>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[#f4efe4]/20"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#f4efe4]/20"
        />
      </div>
    </div>
  )
}
