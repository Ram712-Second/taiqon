'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'

const headlineLines = ['We engineer', 'software that', 'holds up in']

const specs = [
  {
    number: '01',
    title: 'AI & Product Engineering',
    description:
      'LLM applications, retrieval, evaluation and full-stack product delivery — from architecture to production.',
    tags: ['LLM apps', 'RAG', 'Evals', 'Next.js', 'Python'],
    href: '/services#ai-engineering',
    linkLabel: 'AI & product engineering',
  },
  {
    number: '02',
    title: 'Cloud & Data Platforms',
    description:
      'Reproducible infrastructure, data pipelines, access controls and cost visibility, managed as code.',
    tags: ['AWS', 'Azure', 'Kubernetes', 'Terraform'],
    href: '/services#cloud-data',
    linkLabel: 'cloud & data',
  },
  {
    number: '03',
    title: 'Technology Training',
    description:
      'Live cohort programmes and private corporate cohorts taught by engineers who ship software every day.',
    tags: ['AI & ML', 'Full-Stack', 'Cloud & DevOps', 'Data Science'],
    href: '/training',
    linkLabel: 'training',
  },
  {
    number: '04',
    title: 'Digital Growth',
    description:
      'Technical SEO, performance marketing and conversion for software businesses — measured on pipeline, not clicks.',
    tags: ['Technical SEO', 'Paid', 'CRO'],
    href: '/services#digital-growth',
    linkLabel: 'digital growth',
  },
]

export default function Hero() {
  const [active, setActive] = useState(0)

  return (
    <section
      className="grain relative overflow-hidden pt-[var(--header-h)] text-white"
      style={{
        background:
          'radial-gradient(62% 85% at 84% 14%, rgba(44,140,172,0.26) 0%, rgba(6,24,42,0) 62%), radial-gradient(48% 65% at 2% 100%, rgba(13,84,112,0.30) 0%, rgba(6,24,42,0) 70%), #06182a',
      }}
      aria-labelledby="hero-title"
    >
      {/* Single measurement grid, fading toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 78% at 60% 40%, black 20%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 85% 78% at 60% 40%, black 20%, transparent 100%)',
        }}
      />

      <Container className="relative z-10 flex flex-col py-3 md:py-4 lg:min-h-[calc(100svh-var(--header-h))] lg:py-4 xl:py-5">
        {/* Top meta rail */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 md:pb-3.5">
          <span className="mono-label text-[10px] text-white/50 sm:text-[11px]">
            TAIQON / Engineering Studio
          </span>
          <span className="mono-label hidden text-white/40 md:block">
            Dubai · Kerala · Remote
          </span>
          <span className="mono-label hidden text-white/35 sm:block">
            EST. 2023 — 25.20°N 55.27°E
          </span>
        </div>

        <div className="grid flex-1 grid-cols-1 items-center gap-10 py-9 md:gap-12 md:py-12 lg:grid-cols-12 lg:gap-8 lg:py-6 xl:gap-10 xl:py-8">
          {/* Statement */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7">
            <div className="mb-5 flex items-center gap-2 md:mb-7 md:gap-3">
              <span className="h-px w-5 bg-signal sm:w-8" aria-hidden="true" />
              <span className="mono-label text-[10px] text-signal sm:text-[11px]">
                AI · Product · Cloud · Training
              </span>
            </div>

            <h1
              id="hero-title"
              className="font-display font-semibold leading-[0.98] tracking-[-0.04em] text-white text-[clamp(2.25rem,8.2vw,4.4rem)] lg:text-[clamp(2.85rem,5.3vw,5.55rem)]"
            >
              {headlineLines.map((line, i) => (
                <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span className="hero-line" style={{ animationDelay: `${0.06 + i * 0.09}s` }}>
                    {line}
                  </span>
                </span>
              ))}
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span className="hero-line" style={{ animationDelay: '0.33s' }}>
                  the <span className="relative inline-block text-signal">real world.</span>
                </span>
              </span>
            </h1>

            <p
              className="hero-rise mt-6 max-w-[48ch] text-[15.5px] leading-[1.7] text-white/65 md:mt-7 md:text-[16.5px]"
              style={{ animationDelay: '0.45s' }}
            >
              An engineering studio in Dubai and Kerala. We design, build and run AI systems,
              digital products and cloud platforms — and train the teams who operate them.
            </p>

            <div
              className="hero-rise mt-7 flex flex-wrap items-center gap-3 md:mt-9"
              style={{ animationDelay: '0.56s' }}
            >
              <Link href="/contact" className="btn btn-light w-full sm:w-auto">
                Start a project
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>
              <Link
                href="#process"
                className="inline-flex items-center gap-2 px-1 py-2 text-[13.5px] font-medium text-white/70 transition-colors hover:text-white"
              >
                See how we work
                <ArrowDown size={15} strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          {/* Spec sheet / capability index */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-5">
            <div
              className="hero-rise"
              style={{ animationDelay: '0.28s' }}
            >
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <span className="mono-label text-[10px] text-white/40">
                  Services / Index
                </span>
                <span className="mono-label text-[10px] text-white/25">04 Disciplines</span>
              </div>

              <div className="border-t border-white/15">
                {specs.map((item, i) => {
                  const isActive = i === active
                  return (
                    <div
                      key={item.number}
                      className={`border-b border-white/10 transition-colors duration-300 ${
                        isActive ? 'bg-white/[0.025]' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse') setActive(i)
                        }}
                        onFocus={() => setActive(i)}
                        aria-expanded={isActive}
                        className="grid w-full grid-cols-[32px_1fr_18px] items-baseline gap-3 px-1 py-4 text-left sm:px-2 md:py-[18px]"
                      >
                        <span
                          className={`mono-label text-[10px] transition-colors ${
                            isActive ? 'text-signal' : 'text-white/30'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-[clamp(1.35rem,2vw,1.8rem)] font-medium leading-[1.15] tracking-[-0.025em] transition-colors ${
                            isActive ? 'text-white' : 'text-white/50'
                          }`}
                        >
                          {item.title}
                        </span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.5}
                          className={`self-center transition-all duration-300 ${
                            isActive
                              ? 'translate-x-0 text-signal'
                              : '-translate-x-1 text-white/20'
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-5 pr-4 pl-[45px] sm:pl-[47px]">
                            <p className="max-w-sm text-[13.5px] leading-[1.65] text-white/55">
                              {item.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
                              {item.tags.map((t) => (
                                <span key={t} className="mono-label text-[9px] text-white/30">
                                  {t}
                                </span>
                              ))}
                            </div>
                            <Link
                              href={item.href}
                              className="mt-4 inline-flex items-center gap-1.5 border-b border-white/20 pb-0.5 text-[12.5px] font-medium text-white/75 transition-colors hover:border-signal hover:text-white"
                            >
                              Explore {item.linkLabel}
                              <ArrowUpRight size={13} strokeWidth={1.75} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom facts rail */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {['50+ systems delivered', '30+ enterprise clients', '98% satisfaction'].map(
              (item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 text-[12px] text-white/45"
                >
                  <span className="h-1 w-1 rounded-full bg-signal/70" aria-hidden="true" />
                  {item}
                </span>
              )
            )}
          </div>
          <a
            href="#what-we-do"
            className="mono-label inline-flex items-center gap-2 text-[10px] text-white/35 transition-colors hover:text-white/70"
          >
            Scroll to explore
            <ArrowDown size={13} strokeWidth={1.5} />
          </a>
        </div>
      </Container>
    </section>
  )
}
