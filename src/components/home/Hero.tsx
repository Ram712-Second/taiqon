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
    accent: '#ff6a45',
  },
  {
    number: '02',
    title: 'Cloud & Data Platforms',
    description:
      'Reproducible infrastructure, data pipelines, access controls and cost visibility, managed as code.',
    tags: ['AWS', 'Azure', 'Kubernetes', 'Terraform'],
    href: '/services#cloud-data',
    linkLabel: 'cloud & data',
    accent: '#3ee6c4',
  },
  {
    number: '03',
    title: 'Technology Training',
    description:
      'Live cohort programmes and private corporate cohorts taught by engineers who ship software every day.',
    tags: ['AI & ML', 'Full-Stack', 'Cloud & DevOps', 'Data Science'],
    href: '/training',
    linkLabel: 'training',
    accent: '#f4f0e6',
  },
  {
    number: '04',
    title: 'Digital Growth',
    description:
      'Technical SEO, performance marketing and conversion for software businesses — measured on pipeline, not clicks.',
    tags: ['Technical SEO', 'Paid', 'CRO'],
    href: '/services#digital-growth',
    linkLabel: 'digital growth',
    accent: '#f4c95d',
  },
]

const facts = [
  { label: '50+ systems delivered', dot: '#ff6a45' },
  { label: '30+ enterprise clients', dot: '#3ee6c4' },
  { label: '98% satisfaction', dot: '#f4c95d' },
]

export default function Hero() {
  const [active, setActive] = useState(0)

  return (
    <section
      className="grain relative overflow-hidden pt-[var(--header-h)] text-[#f7f3eb]"
      style={{
        background:
          'radial-gradient(48% 64% at 88% 6%, rgba(255,106,69,0.20) 0%, rgba(4,21,18,0) 62%), radial-gradient(55% 72% at 80% 82%, rgba(62,230,196,0.16) 0%, rgba(4,21,18,0) 66%), radial-gradient(45% 60% at 2% 100%, rgba(15,157,140,0.20) 0%, rgba(4,21,18,0) 70%), #041512',
      }}
      aria-labelledby="hero-title"
    >
      {/* Fine measurement grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(247,243,235,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,243,235,0.05) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 80% at 58% 38%, black 18%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 88% 80% at 58% 38%, black 18%, transparent 100%)',
        }}
      />

      <Container className="relative z-10 flex flex-col py-3 md:py-4 lg:min-h-[calc(100svh-var(--header-h))] lg:py-4 xl:py-5">
        {/* Meta rail */}
        <div className="flex items-center justify-between gap-4 border-b border-[#f7f3eb]/10 pb-3 md:pb-3.5">
          <span className="mono-label text-[10px] text-[#f7f3eb]/55 sm:text-[11px]">
            TAIQON / Engineering Studio
          </span>
          <span className="mono-label hidden text-[#f7f3eb]/40 md:block">
            Dubai · Kerala · Remote
          </span>
          <span className="mono-label hidden text-[#f7f3eb]/35 sm:block">
            EST. 2023 — 25.20°N 55.27°E
          </span>
        </div>

        <div className="grid flex-1 grid-cols-1 items-center gap-10 py-9 md:gap-12 md:py-12 lg:grid-cols-12 lg:gap-8 lg:py-6 xl:gap-10 xl:py-8">
          {/* Statement */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7">
            <div className="mb-5 flex items-center gap-2 md:mb-7 md:gap-3">
              <span className="h-px w-5 bg-ember sm:w-8" aria-hidden="true" />
              <span className="mono-label text-[10px] text-ember sm:text-[11px]">
                AI · Product · Cloud · Training
              </span>
            </div>

            <h1
              id="hero-title"
              className="font-display font-semibold leading-[0.98] tracking-[-0.04em] text-[#f7f3eb] text-[clamp(2.3rem,8.4vw,4.5rem)] lg:text-[clamp(2.8rem,5.1vw,5.4rem)]"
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
                  the{' '}
                  <span className="font-serif text-[1.06em] font-normal italic leading-[0.9] tracking-[-0.015em] text-signal">
                    real world.
                  </span>
                </span>
              </span>
            </h1>

            <p
              className="hero-rise mt-6 max-w-[48ch] text-[15.5px] leading-[1.7] text-[#f7f3eb]/65 md:mt-7 md:text-[16.5px]"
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
                className="inline-flex items-center gap-2 px-1 py-2 text-[13.5px] font-medium text-[#f7f3eb]/70 transition-colors hover:text-[#f7f3eb]"
              >
                See how we work
                <ArrowDown size={15} strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          {/* Interactive capability plates */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-5">
            <div className="hero-rise" style={{ animationDelay: '0.28s' }}>
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#f7f3eb]/10 pb-3">
                <span className="mono-label text-[10px] text-[#f7f3eb]/40">
                  Studio index
                </span>
                <span className="mono-label text-[10px] text-[#f7f3eb]/30">
                  04 disciplines
                </span>
              </div>

              <div className="border-t border-[#f7f3eb]/15">
                {specs.map((item, i) => {
                  const isActive = i === active
                  return (
                    <div
                      key={item.number}
                      className="border-b border-[#f7f3eb]/10 transition-colors duration-300"
                      style={isActive ? { backgroundColor: item.accent, color: '#0e1f1a' } : undefined}
                    >
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse') setActive(i)
                        }}
                        onFocus={() => setActive(i)}
                        aria-expanded={isActive}
                        className="grid w-full grid-cols-[28px_1fr_18px] items-center gap-3 px-4 py-4 text-left sm:px-5"
                      >
                        <span
                          className={`mono-label text-[10px] transition-colors ${
                            isActive ? 'text-[#0e1f1a]/55' : 'text-[#f7f3eb]/30'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-[clamp(1.3rem,1.9vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.025em] transition-colors ${
                            isActive ? 'text-[#0e1f1a]' : 'text-[#f7f3eb]/65'
                          }`}
                        >
                          {item.title}
                        </span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.6}
                          className={`justify-self-end transition-all duration-300 ${
                            isActive
                              ? 'translate-x-0 text-[#0e1f1a]'
                              : '-translate-x-1 text-[#f7f3eb]/30'
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-4 pb-5 pl-[53px] sm:px-5 sm:pl-[57px]">
                            <p
                              className={`max-w-sm text-[13.5px] leading-[1.65] ${
                                isActive ? 'text-[#0e1f1a]/75' : 'text-[#f7f3eb]/55'
                              }`}
                            >
                              {item.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
                              {item.tags.map((t) => (
                                <span
                                  key={t}
                                  className={`mono-label text-[9px] ${
                                    isActive ? 'text-[#0e1f1a]/55' : 'text-[#f7f3eb]/35'
                                  }`}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                            <Link
                              href={item.href}
                              className={`mt-4 inline-flex items-center gap-1.5 border-b pb-0.5 text-[12.5px] font-medium transition-colors ${
                                isActive
                                  ? 'border-[#0e1f1a]/35 text-[#0e1f1a] hover:border-[#0e1f1a]'
                                  : 'border-[#f7f3eb]/20 text-[#f7f3eb]/70 hover:border-signal hover:text-[#f7f3eb]'
                              }`}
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

        {/* Bottom rail */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#f7f3eb]/10 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {facts.map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-2 text-[12px] text-[#f7f3eb]/50"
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
            className="mono-label inline-flex items-center gap-2 text-[10px] text-[#f7f3eb]/35 transition-colors hover:text-[#f7f3eb]/70"
          >
            Scroll to explore
            <ArrowDown size={13} strokeWidth={1.5} />
          </a>
        </div>
      </Container>
    </section>
  )
}
