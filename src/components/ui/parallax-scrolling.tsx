'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

const facts = [
  { label: '50+ systems delivered', dot: '#ff6a45' },
  { label: '30+ enterprise clients', dot: '#3ee6c4' },
  { label: '98% satisfaction', dot: '#f4c95d' },
]

export function ParallaxComponent() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    gsap.registerPlugin(ScrollTrigger)

    const triggerElement = parallaxRef.current?.querySelector<HTMLElement>('[data-parallax-layers]')
    let tl: gsap.core.Timeline | null = null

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
        { layer: '1', yPercent: 32 },
        { layer: '2', yPercent: 24 },
        { layer: '3', yPercent: 14 },
        { layer: '4', yPercent: 4 },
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

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    }

    return () => {
      tl?.scrollTrigger?.kill()
      tl?.kill()
      if (triggerElement) gsap.killTweensOf(triggerElement)
    }
  }, [])

  return (
    <div className="parallax relative" ref={parallaxRef}>
      <section
        className="parallax__header grain relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-[#050807] text-[#f4efe4]"
        aria-labelledby="hero-title"
      >
        <div data-parallax-layers className="parallax__layers absolute inset-0">
          {/* Layer 1 — monochrome skyline + cinematic vignette */}
          <div
            data-parallax-layer="1"
            className="parallax__layer-bg absolute inset-0 z-[1] will-change-transform"
          >
            <Image
              src="/dubai-skyline.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-bottom opacity-70"
              style={{ filter: 'grayscale(1) contrast(1.3) brightness(0.6)' }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(4,7,6,0.78) 0%, rgba(4,7,6,0.28) 38%, rgba(4,7,6,0.58) 72%, #050807 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(4,7,6,0.96) 0%, rgba(4,7,6,0.84) 34%, rgba(4,7,6,0.42) 66%, rgba(4,7,6,0.55) 100%)',
              }}
            />
          </div>

          {/* Layer 2 — restrained ambient light */}
          <div
            data-parallax-layer="2"
            className="parallax__layer-art pointer-events-none absolute inset-0 z-[2] will-change-transform"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(42% 52% at 74% 32%, rgba(62,230,196,0.14) 0%, rgba(5,8,7,0) 66%), radial-gradient(36% 44% at 10% 82%, rgba(244,201,93,0.11) 0%, rgba(5,8,7,0) 70%)',
              }}
            />
            <div className="absolute left-1/2 top-[20%] hidden h-[540px] w-[540px] -translate-x-1/2 rounded-full border border-white/[0.045] lg:block" />
            <div className="absolute left-1/2 top-[28%] hidden h-[360px] w-[360px] -translate-x-1/2 rounded-full border border-white/[0.035] lg:block" />
            <div
              className="absolute inset-x-0 bottom-[18%] h-px opacity-50"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(244,201,93,0.28) 28%, rgba(62,230,196,0.22) 72%, transparent 100%)',
              }}
            />
          </div>

          {/* Layer 3 — statement */}
          <div
            data-parallax-layer="3"
            className="parallax__layer-title pointer-events-none absolute inset-0 z-[3] flex flex-col justify-start px-6 pt-[calc(var(--header-h)+3.25rem)] will-change-transform sm:px-8 sm:pt-[calc(var(--header-h)+4rem)] md:px-10 lg:justify-center lg:px-[6vw] lg:pb-[120px] lg:pt-[calc(var(--header-h)+8px)] xl:px-[7vw]"
          >
            <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
              <div className="min-w-0 lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#f4c95d]" aria-hidden="true" />
                  <span className="mono-label text-[10px] text-[#f4efe4]/60 sm:text-[11px]">
                    TAIQON — Engineering Studio · Dubai &amp; Kerala
                  </span>
                </div>

                <h1
                  id="hero-title"
                  className="mt-6 font-display font-semibold leading-[0.9] tracking-[-0.045em] text-[#f4efe4] text-[clamp(2.2rem,9vw,4rem)] md:mt-7 lg:text-[clamp(4rem,7.2vw,7.4rem)]"
                >
                  Hard problems.
                  <br />
                  <span className="font-serif text-[1.1em] font-normal italic leading-[0.82] tracking-[-0.02em] text-[#e6d2a8]">
                    Calm software.
                  </span>
                </h1>

                <p
                  className="mt-6 max-w-[47ch] text-[15px] leading-[1.7] text-[#f4efe4]/65 md:mt-7 md:text-[17px]"
                  style={{ textShadow: '0 2px 20px rgba(5,8,7,0.5)' }}
                >
                  We design, build and run AI systems, digital products and cloud platforms for
                  organisations that need them to work in the real world — and train the teams
                  who operate them.
                </p>

                <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3 md:mt-9">
                  <Link
                    href="/contact"
                    className="btn w-full rounded-full bg-[#f4efe4] px-7 text-[#0b1210] hover:bg-[#e6d2a8] sm:w-auto"
                  >
                    Start a project
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="#what-we-do"
                    className="btn btn-outline-light w-full rounded-full px-7 sm:w-auto"
                  >
                    Explore what we do
                    <ArrowDown size={16} strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              {/* Right side — editorial capability index */}
              <div className="pointer-events-auto hidden lg:col-span-5 lg:block">
                <div className="border-l border-[#f4efe4]/15 pl-6 xl:pl-8">
                  <div className="flex items-center justify-between gap-4 border-b border-[#f4efe4]/20 pb-3.5">
                    <span className="mono-label text-[10px] text-[#f4c95d]">
                      Studio index
                    </span>
                    <span className="mono-label text-[10px] text-[#f4efe4]/35">
                      04 disciplines
                    </span>
                  </div>

                  <div>
                    {[
                      {
                        n: '01',
                        title: 'AI & Product Engineering',
                        sub: 'LLM apps · Evaluation · Full-stack delivery',
                        href: '/services#ai-engineering',
                      },
                      {
                        n: '02',
                        title: 'Cloud & Data Platforms',
                        sub: 'Infrastructure · Pipelines · Kubernetes',
                        href: '/services#cloud-data',
                      },
                      {
                        n: '03',
                        title: 'Technology Training',
                        sub: 'Live cohorts · Corporate upskilling',
                        href: '/training',
                      },
                      {
                        n: '04',
                        title: 'Digital Growth',
                        sub: 'Technical SEO · Performance · CRO',
                        href: '/services#digital-growth',
                      },
                    ].map((item) => (
                      <Link
                        key={item.n}
                        href={item.href}
                        className="group flex items-center gap-4 border-b border-[#f4efe4]/10 py-4 transition-colors"
                      >
                        <span className="mono-label text-[9px] text-[#f4efe4]/35 transition-colors group-hover:text-[#e6d2a8]">
                          {item.n}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className="block font-display text-[1.25rem] font-medium leading-tight tracking-[-0.02em] text-[#f4efe4]/90 transition-colors group-hover:text-[#e6d2a8] xl:text-[1.4rem]"
                            style={{ textShadow: '0 2px 18px rgba(5,8,7,0.6)' }}
                          >
                            {item.title}
                          </span>
                          <span className="mono-label mt-1 block text-[8.5px] text-[#f4efe4]/35">
                            {item.sub}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.5}
                          className="shrink-0 text-[#f4efe4]/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e6d2a8]"
                        />
                      </Link>
                    ))}
                  </div>

                  <p className="mono-label mt-5 text-[9px] text-[#f4efe4]/30">
                    Dubai · Kerala · Remote — 25.20°N 55.27°E
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Layer 4 — facts rail */}
          <div
            data-parallax-layer="4"
            className="parallax__layer-content pointer-events-none absolute inset-x-0 bottom-0 z-[4] px-6 pb-6 will-change-transform sm:px-8 md:px-10 lg:px-[6vw] lg:pb-8 xl:px-[7vw]"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#f4efe4]/15 pt-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {facts.map((f) => (
                  <span
                    key={f.label}
                    className="inline-flex items-center gap-2 text-[12px] text-[#f4efe4]/50"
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
              <a
                href="#what-we-do"
                className="mono-label hidden items-center gap-2 text-[10px] text-[#f4efe4]/40 transition-colors hover:text-[#f4efe4]/80 sm:inline-flex"
              >
                Scroll to explore
                <ArrowDown size={13} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ParallaxComponent
