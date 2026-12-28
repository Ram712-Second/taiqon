'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

const facts = [
  { label: '50+ systems delivered', dot: '#ff6a45' },
  { label: '30+ enterprise clients', dot: '#3ee6c4' },
  { label: '98% satisfaction', dot: '#f4c95d' },
]

const stackSlabs = [
  {
    delta: 0,
    accent: '#f4c95d',
    label: 'INTERFACE',
    sub: 'Next.js · React',
  },
  {
    delta: 140,
    accent: '#f7f3eb',
    label: 'API & SERVICES',
    sub: 'Node.js · Python',
  },
  {
    delta: 280,
    accent: '#ff6a45',
    label: 'AI LAYER',
    sub: 'Retrieval · Evals · Guardrails',
  },
  {
    delta: 420,
    accent: '#3ee6c4',
    label: 'DATA & CLOUD',
    sub: 'PostgreSQL · Kubernetes',
  },
]

function SystemStack() {
  return (
    <svg
      viewBox="0 0 800 640"
      className="h-auto w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Technical guide lines */}
      <g stroke="#f7f3eb" strokeOpacity="0.08" strokeWidth="1">
        <path d="M400 18 V622" strokeDasharray="3 6" />
        <path d="M72 110 H108 M72 250 H108 M72 390 H108 M72 530 H108" />
        <path d="M52 110 V530" />
        <path d="M54 110 H72 M54 250 H72 M54 390 H72 M54 530 H72" />
        <path d="M702 110 H728 M702 250 H728 M702 390 H728 M702 530 H728" />
        <path d="M728 110 V530" />
      </g>
      <g
        fill="#f7f3eb"
        fillOpacity="0.32"
        fontFamily="var(--font-mono)"
        fontSize="9"
        letterSpacing="0.12em"
      >
        <text x="36" y="113">01</text>
        <text x="36" y="253">02</text>
        <text x="36" y="393">03</text>
        <text x="36" y="533">04</text>
        <text x="738" y="113">EDGE</text>
        <text x="738" y="253">CORE</text>
        <text x="738" y="393">INTEL</text>
        <text x="738" y="533">STORE</text>
      </g>

      {/* Node markers between layers */}
      {[180, 320, 460].map((cy) => (
        <g key={cy}>
          <circle cx="400" cy={cy} r="7" fill="#041512" stroke="#3ee6c4" strokeOpacity="0.4" />
          <circle cx="400" cy={cy} r="2" fill="#3ee6c4" />
        </g>
      ))}

      {/* Isometric layers */}
      {stackSlabs.map((slab, i) => (
        <g key={slab.label} transform={`translate(0 ${slab.delta})`}>
          {/* Side faces */}
          <polygon
            points="170,110 400,165 400,177 170,122"
            fill={slab.accent}
            fillOpacity="0.16"
            stroke={slab.accent}
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          <polygon
            points="400,165 630,110 630,122 400,177"
            fill={slab.accent}
            fillOpacity="0.08"
            stroke={slab.accent}
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          {/* Top surface */}
          <polygon
            points="400,55 630,110 400,165 170,110"
            fill="#08241d"
            fillOpacity={i === 2 ? '0.96' : '0.9'}
            stroke={slab.accent}
            strokeOpacity={i === 2 ? '0.85' : '0.5'}
            strokeWidth="1.2"
          />
          {/* Inner guide */}
          <polygon
            points="400,72 574,110 400,148 226,110"
            fill="none"
            stroke={slab.accent}
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          {/* Corner ticks */}
          <path
            d="M400 55 V63 M630 110 H622 M400 165 V157 M170 110 H178"
            stroke={slab.accent}
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          {/* Labels */}
          <text
            x="400"
            y="112"
            textAnchor="middle"
            fill={slab.accent}
            fontFamily="var(--font-mono)"
            fontSize="11"
            letterSpacing="0.14em"
          >
            {slab.label}
          </text>
          <text
            x="400"
            y="128"
            textAnchor="middle"
            fill="#f7f3eb"
            fillOpacity="0.5"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="0.06em"
          >
            {slab.sub}
          </text>
        </g>
      ))}

      {/* Accent pulse node on top layer */}
      <circle cx="400" cy="55" r="3.5" fill="#f4c95d" />
      <circle cx="400" cy="55" r="9" stroke="#f4c95d" strokeOpacity="0.35" />
    </svg>
  )
}

function DeployPanel() {
  return (
    <div className="pointer-events-auto hidden w-[290px] rounded-[8px] border border-[#f7f3eb]/12 bg-[#041512]/70 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur-md lg:block">
      <div className="flex items-center justify-between border-b border-[#f7f3eb]/10 pb-2.5">
        <span className="mono-label text-[9px] text-[#f7f3eb]/40">deploy.log</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          <span className="mono-label text-[9px] text-signal/85">live</span>
        </span>
      </div>
      <div className="mt-3 space-y-2 font-mono text-[10.5px] leading-relaxed">
        <p className="text-[#f7f3eb]/65">
          <span className="text-ember">$</span> taiqon deploy --env production
        </p>
        <p className="text-[#f7f3eb]/50">
          <span className="text-signal">✓</span> architecture verified
        </p>
        <p className="text-[#f7f3eb]/50">
          <span className="text-signal">✓</span> 184 checks passed
        </p>
        <p className="text-[#f7f3eb]/50">
          <span className="text-signal">●</span> ready · me-central-1
        </p>
      </div>
    </div>
  )
}

export function ParallaxComponent() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    gsap.registerPlugin(ScrollTrigger)

    const triggerElement = parallaxRef.current?.querySelector<HTMLElement>('[data-parallax-layers]')
    let tl: gsap.core.Timeline | null = null
    let lenis: Lenis | null = null
    let onTick: ((time: number) => void) | null = null

    if (triggerElement) {
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: '0% 0%',
          end: '100% 0%',
          scrub: 0,
        },
      })

      const layers = [
        { layer: '1', yPercent: 70 },
        { layer: '2', yPercent: 55 },
        { layer: '3', yPercent: 40 },
        { layer: '4', yPercent: 10 },
      ]

      layers.forEach((layerObj, idx) => {
        tl?.to(
          triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
          {
            yPercent: layerObj.yPercent,
            ease: 'none',
          },
          idx === 0 ? undefined : '<'
        )
      })
    }

    lenis = new Lenis()
    lenis.on('scroll', ScrollTrigger.update)
    onTick = (time: number) => {
      lenis?.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      tl?.scrollTrigger?.kill()
      tl?.kill()
      if (triggerElement) gsap.killTweensOf(triggerElement)
      if (onTick) gsap.ticker.remove(onTick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis?.destroy()
    }
  }, [])

  return (
    <div className="parallax relative" ref={parallaxRef}>
      <section
        className="parallax__header relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#041512] text-[#f7f3eb]"
        aria-labelledby="hero-title"
      >
        <div data-parallax-layers className="parallax__layers absolute inset-0">
          {/* Layer 1 — deep tech backdrop */}
          <div
            data-parallax-layer="1"
            className="parallax__layer-bg absolute inset-0 z-[1] will-change-transform"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(55% 65% at 84% 18%, rgba(255,106,69,0.16) 0%, rgba(4,21,18,0) 62%), radial-gradient(55% 65% at 6% 96%, rgba(62,230,196,0.18) 0%, rgba(4,21,18,0) 65%), #041512',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(247,243,235,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,243,235,0.05) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
                WebkitMaskImage:
                  'radial-gradient(ellipse 90% 80% at 50% 45%, black 20%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 90% 80% at 50% 45%, black 20%, transparent 100%)',
              }}
            />
            {/* Blueprint diagonal guides */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full opacity-40"
              preserveAspectRatio="none"
              viewBox="0 0 1440 900"
              fill="none"
            >
              <path d="M-80 740 L760 0" stroke="#3ee6c4" strokeOpacity="0.12" />
              <path d="M1220 900 L1520 600" stroke="#f4c95d" strokeOpacity="0.16" />
              <path d="M980 0 L1440 460" stroke="#f7f3eb" strokeOpacity="0.07" strokeDasharray="4 8" />
            </svg>
          </div>

          {/* Layer 2 — isometric system stack */}
          <div
            data-parallax-layer="2"
            className="parallax__layer-art pointer-events-none absolute inset-0 z-[2] will-change-transform"
            aria-hidden="true"
          >
            <div className="absolute right-[-42%] top-[7%] w-[clamp(430px,120vw,600px)] opacity-25 sm:right-[-20%] sm:opacity-40 lg:right-[-2%] lg:top-[12%] lg:w-[clamp(480px,47vw,760px)] lg:opacity-95 xl:right-[1%]">
              <SystemStack />
            </div>
          </div>

          {/* Layer 3 — statement */}
          <div
            data-parallax-layer="3"
            className="parallax__layer-title pointer-events-none absolute inset-0 z-[3] flex flex-col justify-start px-5 pt-[calc(var(--header-h)+3.25rem)] will-change-transform sm:px-8 sm:pt-[calc(var(--header-h)+3.75rem)] md:px-10 lg:justify-center lg:px-[4vw] lg:pb-[clamp(110px,19vh,190px)] lg:pt-[calc(var(--header-h)+10px)]"
          >
            <div className="max-w-[760px]">
              <p className="mono-label text-[10px] text-ember sm:text-[11px]">
                AI · Product · Cloud · Training
              </p>
              <h1
                id="hero-title"
                className="mt-4 font-display font-semibold uppercase leading-[0.82] tracking-[-0.05em] text-[#f7f3eb] text-[clamp(2.25rem,8.4vw,8.8rem)]"
                style={{ textShadow: '0 8px 50px rgba(4,21,18,0.55)' }}
              >
                Software
                <br />
                that holds
                <br />
                <span className="font-serif text-[1.08em] font-normal normal-case italic leading-[0.8] tracking-[-0.02em] text-signal">
                  up.
                </span>
              </h1>
            </div>
          </div>

          {/* Layer 4 — meta rail + CTAs + foreground */}
          <div
            data-parallax-layer="4"
            className="parallax__layer-content pointer-events-none absolute inset-0 z-[4] flex flex-col justify-end px-5 pb-6 will-change-transform sm:px-8 md:px-10 lg:px-[4vw] lg:pb-8"
          >
            <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-8">
              <div className="pointer-events-auto md:col-span-7">
                <p className="max-w-[46ch] text-[14px] leading-[1.65] text-[#f7f3eb]/75 md:text-[16px]">
                  An engineering studio in Dubai and Kerala. We design, build and run AI systems,
                  digital products and cloud platforms — and train the teams who operate them.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <Link href="/contact" className="btn btn-light w-full sm:w-auto">
                    Start a project
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </Link>
                  <Link href="#what-we-do" className="btn btn-outline-light w-full sm:w-auto">
                    Explore what we do
                    <ArrowDown size={16} strokeWidth={1.75} />
                  </Link>
                </div>
                <p className="mono-label mt-5 text-[9px] text-[#f7f3eb]/45 md:hidden">
                  50+ systems · 30+ clients · 98% satisfaction
                </p>
              </div>

              <div className="pointer-events-auto hidden md:col-span-5 md:flex md:flex-col md:items-end md:justify-end md:gap-4 lg:gap-5">
                <DeployPanel />
                <div className="flex flex-col items-end gap-2">
                  {facts.map((f) => (
                    <span
                      key={f.label}
                      className="inline-flex items-center gap-2.5 text-[12px] text-[#f7f3eb]/55"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: f.dot }}
                        aria-hidden="true"
                      />
                      {f.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade into next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28"
          style={{ background: 'linear-gradient(180deg, rgba(4,21,18,0) 0%, #041512 100%)' }}
        />
      </section>
    </div>
  )
}

export default ParallaxComponent
