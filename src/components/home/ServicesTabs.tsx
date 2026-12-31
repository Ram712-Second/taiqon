'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'

/* ── Card illustrations — simple original line art in the brand palette ── */

type MotifName =
  | 'browser'
  | 'nodes'
  | 'blocks'
  | 'flow'
  | 'pipeline'
  | 'code'
  | 'chat'
  | 'gears'
  | 'checklist'
  | 'stack'
  | 'terminal'
  | 'shield'
  | 'search'
  | 'target'
  | 'funnel'
  | 'people'
  | 'upskill'
  | 'globe'

function motifArt(name: MotifName, accent: string) {
  switch (name) {
    case 'browser':
      return (
        <>
          <rect x="62" y="46" width="196" height="128" rx="8" />
          <path d="M62 74h196" />
          <circle cx="80" cy="60" r="3" fill={accent} stroke="none" />
          <circle cx="92" cy="60" r="3" fill="currentColor" stroke="none" opacity="0.4" />
          <path d="M84 98h104" opacity="0.35" />
          <path d="M84 118h136" opacity="0.35" />
          <path d="M84 138h72" opacity="0.35" />
          <rect x="84" y="152" width="52" height="8" rx="4" fill={accent} stroke="none" />
        </>
      )
    case 'nodes':
      return (
        <>
          <path d="M104 146 148 88M148 88 210 138" opacity="0.4" />
          <circle cx="96" cy="154" r="16" />
          <circle cx="148" cy="80" r="16" fill={accent} fillOpacity="0.22" stroke={accent} />
          <circle cx="220" cy="146" r="16" />
          <circle cx="96" cy="154" r="4" fill="currentColor" stroke="none" opacity="0.5" />
          <circle cx="220" cy="146" r="4" fill="currentColor" stroke="none" opacity="0.5" />
        </>
      )
    case 'blocks':
      return (
        <>
          <rect x="86" y="50" width="66" height="66" rx="8" />
          <rect x="168" y="50" width="66" height="66" rx="8" fill={accent} fillOpacity="0.22" stroke={accent} />
          <rect x="86" y="134" width="66" height="66" rx="8" />
          <rect x="168" y="134" width="66" height="66" rx="8" />
        </>
      )
    case 'flow':
      return (
        <>
          <rect x="54" y="86" width="88" height="46" rx="6" />
          <path d="M150 109h36" opacity="0.5" />
          <path d="M180 99l12 10-12 10" />
          <rect x="200" y="86" width="66" height="46" rx="6" fill={accent} fillOpacity="0.22" stroke={accent} />
          <path d="M66 160h128" opacity="0.3" />
          <path d="M66 176h88" opacity="0.3" />
        </>
      )
    case 'pipeline':
      return (
        <>
          <rect x="54" y="92" width="56" height="36" rx="6" />
          <rect x="132" y="92" width="56" height="36" rx="6" fill={accent} fillOpacity="0.22" stroke={accent} />
          <rect x="210" y="92" width="56" height="36" rx="6" />
          <path d="M110 110h14" opacity="0.5" />
          <path d="M120 104l8 6-8 6" />
          <path d="M188 110h14" opacity="0.5" />
          <path d="M198 104l8 6-8 6" />
          <path d="M54 152h212" opacity="0.25" />
        </>
      )
    case 'code':
      return (
        <>
          <path d="M118 76 78 110l40 34" />
          <path d="M202 76l40 34-40 34" />
          <path d="M178 60 142 160" stroke={accent} />
        </>
      )
    case 'chat':
      return (
        <>
          <rect x="64" y="54" width="192" height="76" rx="10" />
          <path d="M96 130l-8 32 40-32" />
          <circle cx="116" cy="92" r="4" fill="currentColor" stroke="none" />
          <circle cx="160" cy="92" r="4" fill={accent} stroke="none" />
          <circle cx="204" cy="92" r="4" fill="currentColor" stroke="none" />
        </>
      )
    case 'gears':
      return (
        <>
          <circle cx="126" cy="104" r="34" />
          <circle cx="126" cy="104" r="8" fill={accent} stroke="none" />
          <path
            d="M126 62v14M126 132v14M84 104h14M154 104h14M96 74l10 10M146 134l10 10M156 74l-10 10M106 134l-10 10"
            opacity="0.4"
          />
          <circle cx="212" cy="150" r="22" />
          <circle cx="212" cy="150" r="5" fill="currentColor" stroke="none" opacity="0.5" />
          <path d="M212 122v-10M212 178v10M184 150h-10M240 150h10" opacity="0.4" />
        </>
      )
    case 'checklist':
      return (
        <>
          <rect x="92" y="52" width="136" height="126" rx="8" />
          <rect x="136" y="42" width="48" height="18" rx="5" fill={accent} stroke="none" />
          <path d="M110 92l10 10 18-18" />
          <path d="M110 124l10 10 18-18" />
          <path d="M110 156l10 10 18-18" stroke={accent} />
          <path d="M152 96h56" opacity="0.3" />
          <path d="M152 128h56" opacity="0.3" />
          <path d="M152 160h40" opacity="0.3" />
        </>
      )
    case 'stack':
      return (
        <>
          <rect x="92" y="56" width="136" height="30" rx="6" />
          <rect x="104" y="98" width="112" height="30" rx="6" fill={accent} fillOpacity="0.22" stroke={accent} />
          <rect x="116" y="140" width="88" height="30" rx="6" />
        </>
      )
    case 'terminal':
      return (
        <>
          <rect x="66" y="52" width="188" height="126" rx="8" />
          <path d="M90 84l16 16-16 16" />
          <path d="M122 116h44" />
          <path d="M178 116h42" stroke={accent} />
          <path d="M90 148h130" opacity="0.3" />
        </>
      )
    case 'shield':
      return (
        <>
          <path d="M160 50l54 20v44c0 36-23 55-54 68-31-13-54-32-54-68V70Z" />
          <path d="M138 110l16 16 32-32" stroke={accent} />
        </>
      )
    case 'search':
      return (
        <>
          <circle cx="146" cy="98" r="40" />
          <path d="M176 128l44 44" strokeWidth="3" stroke={accent} />
          <path d="M128 84a26 26 0 0 1 22-11" opacity="0.4" />
        </>
      )
    case 'target':
      return (
        <>
          <circle cx="160" cy="102" r="46" />
          <circle cx="160" cy="102" r="28" opacity="0.6" />
          <circle cx="160" cy="102" r="10" fill={accent} stroke="none" />
          <path d="M96 176l50-58" />
          <path d="M134 128l12-10-4 18Z" fill="currentColor" stroke="none" opacity="0.7" />
        </>
      )
    case 'funnel':
      return (
        <>
          <path d="M84 58h152l-58 58v48l-36 20v-68Z" />
          <circle cx="160" cy="90" r="6" fill={accent} stroke="none" />
        </>
      )
    case 'people':
      return (
        <>
          <circle cx="104" cy="86" r="14" />
          <path d="M80 142a24 24 0 0 1 48 0" />
          <circle cx="160" cy="80" r="16" fill={accent} fillOpacity="0.22" stroke={accent} />
          <path d="M132 146a28 28 0 0 1 56 0" stroke={accent} />
          <circle cx="216" cy="86" r="14" />
          <path d="M192 142a24 24 0 0 1 48 0" />
        </>
      )
    case 'upskill':
      return (
        <>
          <circle cx="118" cy="82" r="14" />
          <path d="M94 142a24 24 0 0 1 48 0" />
          <path d="M208 156V92" stroke={accent} />
          <path d="M196 104l12-14 12 14" stroke={accent} />
          <path d="M168 76h80" opacity="0.3" />
        </>
      )
    case 'globe':
      return (
        <>
          <circle cx="160" cy="110" r="52" />
          <path d="M108 110h104" opacity="0.5" />
          <ellipse cx="160" cy="110" rx="22" ry="52" opacity="0.5" />
          <path d="M116 86c28 10 60 10 88 0M116 134c28-10 60-10 88 0" opacity="0.4" />
          <circle cx="198" cy="74" r="5" fill={accent} stroke="none" />
        </>
      )
  }
}

function Motif({ name, accent }: { name: MotifName; accent: string }) {
  return (
    <svg
      viewBox="0 0 320 220"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full text-ink"
    >
      {motifArt(name, accent)}
    </svg>
  )
}

/* ── Tab content — text and points already published on the site ── */

type Card = {
  title: string
  motif: MotifName
}

type Photo = {
  src: string
  title: string
  alt: string
}

type ServiceTab = {
  id: string
  label: string
  text: string
  points: string[]
  href: string
  external?: boolean
  accent: string
  cards: Card[]
  photos?: Photo[]
}

const tabs: ServiceTab[] = [
  {
    id: 'digital-marketing',
    label: 'AI-Powered Marketing',
    text: 'Growth that connects to the product. We fix the technical foundation, use AI to speed up content and campaign workflows, run measured acquisition experiments and report on pipeline rather than vanity metrics.',
    points: [
      'Technical SEO audits and implementation',
      'AI-assisted content and campaign workflows',
      'Analytics, attribution and conversion tracking',
    ],
    href: '/services#digital-growth',
    accent: '#f4c95d',
    cards: [
      { title: 'Technical SEO', motif: 'search' },
      { title: 'Paid acquisition', motif: 'target' },
      { title: 'Conversion tracking', motif: 'funnel' },
    ],
    photos: [
      {
        src: '/services/dm-1.jpg',
        title: 'Technical SEO',
        alt: 'Detailed view of programming code on a computer screen',
      },
      {
        src: '/services/dm-2.jpg',
        title: 'Paid acquisition',
        alt: 'Business professional analysing performance data on a laptop',
      },
      {
        src: '/services/dm-3.jpg',
        title: 'Conversion tracking',
        alt: 'Laptop displaying a data analytics graph in an office',
      },
      {
        src: '/services/dm-4.jpg',
        title: 'Analytics & attribution',
        alt: 'Team analysing market trends and graphs on a laptop',
      },
      {
        src: '/services/dm-5.jpg',
        title: 'Content strategy',
        alt: 'Laptop showing graphs beside printed documents and reports',
      },
    ],
  },
  {
    id: 'web-mobile-apps',
    label: 'Web & Mobile Development',
    text: 'Websites, web applications and mobile apps. From a validated prototype to production, we own the full build: architecture, interface, APIs, testing, deployment and handover.',
    points: [
      'Web applications, dashboards and customer portals',
      'APIs, integrations and backend services',
      'Design systems and accessible front ends',
    ],
    href: '/services#web-mobile',
    accent: '#f4c95d',
    cards: [
      { title: 'Web applications', motif: 'browser' },
      { title: 'APIs & integrations', motif: 'nodes' },
      { title: 'Design systems', motif: 'blocks' },
    ],
    photos: [
      {
        src: '/services/web-1.jpg',
        title: 'Web applications',
        alt: 'Developer typing code on a laptop',
      },
      {
        src: '/services/web-2.jpg',
        title: 'APIs & integrations',
        alt: 'Ethernet cables connected to server ports',
      },
      {
        src: '/services/web-3.jpg',
        title: 'Design systems',
        alt: 'Sketchpad with hand-drawn website wireframes beside a smartphone',
      },
      {
        src: '/services/web-4.jpg',
        title: 'Mobile apps',
        alt: 'Person holding a turned-on smartphone',
      },
      {
        src: '/services/web-5.jpg',
        title: 'Dashboards',
        alt: 'Laptop displaying analytics charts next to a tablet',
      },
    ],
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    text: 'We test web applications and infrastructure the way attackers do: a scoped vulnerability assessment, hands-on penetration testing and a web application security review — with findings ranked by real risk and a remediation report your engineers can act on.',
    points: [
      'Vulnerability assessment',
      'Penetration testing',
      'Web application security',
    ],
    href: '/services#cybersecurity',
    accent: '#ff6a45',
    cards: [
      { title: 'Vulnerability assessment', motif: 'shield' },
      { title: 'Penetration testing', motif: 'target' },
      { title: 'Web application security', motif: 'search' },
    ],
    photos: [
      {
        src: '/services/cyber-1.jpg',
        title: 'Vulnerability assessment',
        alt: 'Man in a hoodie using a laptop in a dark room',
      },
      {
        src: '/services/cyber-2.jpg',
        title: 'Penetration testing',
        alt: 'Woman in a hoodie working late on a laptop with code on the screen',
      },
      {
        src: '/services/cyber-3.jpg',
        title: 'Web application security',
        alt: 'Close-up of CSS code displayed on a computer monitor',
      },
      {
        src: '/services/cyber-4.jpg',
        title: 'VAPT reporting',
        alt: 'Man in a blue hoodie sitting with a laptop in darkness',
      },
      {
        src: '/services/cyber-5.jpg',
        title: 'Security monitoring',
        alt: 'Security officer in a dark control room with monitors',
      },
    ],
  },
  {
    id: 'saas',
    label: 'SaaS',
    text: 'Web platforms, SaaS products and internal tools from architecture to operations. From a validated prototype to a multi-tenant platform, we own the full build.',
    points: [
      'Product discovery and technical architecture',
      'CI/CD, automated testing and observability',
      'Code you own, with documentation your team can use',
    ],
    href: '/services#product-engineering',
    accent: '#3ee6c4',
    cards: [
      { title: 'Product discovery', motif: 'flow' },
      { title: 'CI/CD & testing', motif: 'pipeline' },
      { title: 'Code you own', motif: 'code' },
    ],
    photos: [
      {
        src: '/services/saas-1.jpg',
        title: 'Product discovery',
        alt: 'Team planning strategy on a whiteboard with sticky notes',
      },
      {
        src: '/services/saas-2.jpg',
        title: 'CI/CD & testing',
        alt: 'Close-up of programming code on a computer screen',
      },
      {
        src: '/services/saas-3.jpg',
        title: 'Code you own',
        alt: 'Computer screen displaying programming code in a dark environment',
      },
      {
        src: '/services/saas-4.jpg',
        title: 'SaaS platforms',
        alt: 'Business professional analysing trends on a laptop dashboard',
      },
      {
        src: '/services/saas-5.jpg',
        title: 'Internal tools',
        alt: 'Team collaborating on laptops in a modern office',
      },
    ],
  },
  {
    id: 'ai-solutions',
    label: 'AI Solutions',
    text: 'We build AI systems that give dependable answers: assistants that use your own data, automation of repetitive tasks, and accuracy testing before launch.',
    points: [
      'LLM applications and internal copilots',
      'Workflow automation and task-specific agents',
      'Evaluation harnesses, guardrails and monitoring',
    ],
    href: '/services#ai-engineering',
    accent: '#ff6a45',
    cards: [
      { title: 'AI assistants', motif: 'chat' },
      { title: 'Task automation', motif: 'gears' },
      { title: 'Accuracy testing', motif: 'checklist' },
    ],
    photos: [
      {
        src: '/services/ai-1.jpg',
        title: 'AI assistants',
        alt: 'Smartphone displaying an AI chatbot app beside a book on AI technology',
      },
      {
        src: '/services/ai-2.jpg',
        title: 'Task automation',
        alt: 'Robotic hand reaching into a digital network',
      },
      {
        src: '/services/ai-3.jpg',
        title: 'Accuracy testing',
        alt: 'Person analysing data and charts on a laptop',
      },
      {
        src: '/services/ai-4.jpg',
        title: 'LLM applications',
        alt: 'Colourful programming code on a computer screen',
      },
      {
        src: '/services/ai-5.jpg',
        title: 'Workflow automation',
        alt: 'Detailed view of code and file structure in a development environment',
      },
    ],
  },
  {
    id: 'cloud-data',
    label: 'Cloud & Data',
    text: 'We set up and run the technology behind your product: a secure cloud setup, automated infrastructure, data pipelines that feed your reports, and release pipelines that ship updates safely.',
    points: [
      'Cloud architecture and secure starting environments',
      'Infrastructure as code and environment automation',
      'Security reviews and cloud cost optimisation',
    ],
    href: '/services#cloud-data',
    accent: '#0f9d8c',
    cards: [
      { title: 'Cloud architecture', motif: 'stack' },
      { title: 'Infrastructure as code', motif: 'terminal' },
      { title: 'Security & cost reviews', motif: 'shield' },
    ],
    photos: [
      {
        src: '/services/cloud-1.jpg',
        title: 'Cloud architecture',
        alt: 'Data center corridor with server racks',
      },
      {
        src: '/services/cloud-2.jpg',
        title: 'Infrastructure as code',
        alt: 'Detailed close-up of programming code on a monitor',
      },
      {
        src: '/services/cloud-3.jpg',
        title: 'Security & cost reviews',
        alt: 'Close-up of a padlock on a metal surface',
      },
      {
        src: '/services/cloud-4.jpg',
        title: 'Data pipelines',
        alt: 'IT technician managing systems in a server room',
      },
      {
        src: '/services/cloud-5.jpg',
        title: 'Release pipelines',
        alt: 'Programming code on a computer screen during a release',
      },
    ],
  },
  {
    id: 'training',
    label: 'Training',
    text: 'Through Taiqon Academy: a 16-week AI-powered Digital Marketing programme — 70% practical, portfolio-focused, online + offline, plus private cohorts for teams and institutions.',
    points: [
      '16-week AI-Powered Digital Marketing programme',
      '70% practical with a portfolio at graduation',
      'Private cohorts for teams and institutions',
    ],
    href: 'https://taiqonacademy.com',
    external: true,
    accent: '#ff6a45',
    cards: [
      { title: 'Live learning', motif: 'people' },
      { title: 'Private cohorts', motif: 'upskill' },
      { title: 'Online + offline', motif: 'globe' },
    ],
    photos: [
      {
        src: '/services/tr-1.jpg',
        title: 'Live learning',
        alt: 'Group of people with laptops engaged in a workshop meeting',
      },
      {
        src: '/services/tr-2.jpg',
        title: 'Private cohorts',
        alt: 'Group of professionals collaborating on laptops in a modern office',
      },
      {
        src: '/services/tr-3.jpg',
        title: 'Online + offline',
        alt: 'Two people working on laptops at an office desk',
      },
      {
        src: '/services/tr-4.jpg',
        title: 'Practical projects',
        alt: 'Presenter engaging an attentive audience during a workshop',
      },
      {
        src: '/services/tr-5.jpg',
        title: 'Capstone portfolio',
        alt: 'Diverse group of adults in a workshop session',
      },
    ],
  },
]

/* ── Deck positions: front card, then two cards peeking behind ── */

const deckPositions = [
  'z-30 translate-x-0 translate-y-0 scale-100 opacity-100',
  'z-20 translate-x-[18px] translate-y-[-10px] scale-[0.95] opacity-95',
  'z-10 translate-x-[36px] translate-y-[-20px] scale-[0.90] opacity-90',
  'z-0 pointer-events-none translate-x-[36px] translate-y-[-20px] scale-[0.90] opacity-0',
  'z-0 pointer-events-none translate-x-[36px] translate-y-[-20px] scale-[0.90] opacity-0',
]

const AUTO_ADVANCE_MS = 6000

export default function ServicesTabs() {
  const [active, setActive] = useState(0)
  const [slide, setSlide] = useState(0)
  const [focusPause, setFocusPause] = useState(false)
  const [hoverPause, setHoverPause] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const hoverRef = useRef(false)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const current = tabs[active]
  const total = current.photos?.length ?? current.cards.length
  const dotLabels = current.photos
    ? current.photos.map((photo) => photo.title)
    : current.cards.map((card) => card.title)

  function selectTab(index: number) {
    setActive(index)
    setSlide(0)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    if (next !== null) {
      event.preventDefault()
      selectTab(next)
      tabRefs.current[next]?.focus()
    }
  }

  /* Slowly auto-advance the deck; pause on hover or keyboard focus;
     no auto-advance at all for reduced-motion users. */
  useEffect(() => {
    if (focusPause) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (!hoverRef.current) setSlide((s) => (s + 1) % total)
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(id)
  }, [focusPause, total, active])

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  return (
    <section
      id="what-we-do"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-20 md:py-28"
    >
      <Container>
        {/* Masthead — carried over from the section this replaces */}
        <Reveal>
          <div className="border-t border-ink/15 pt-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ember">01</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">What we do</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <h2 className="font-display font-semibold leading-[0.95] tracking-[-0.045em] text-ink text-[clamp(2.5rem,6vw,5.4rem)] lg:col-span-8">
                We build software and AI systems that{' '}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-teal-dark">
                  work
                </span>{' '}
                in the real world.
              </h2>

              <div className="flex flex-col justify-end gap-5 lg:col-span-4 lg:pb-1">
                <p className="max-w-md text-[16px] leading-[1.75] text-ink-soft">
                  TAIQON is an engineering company in Dubai and Trivandrum, Kerala. We
                  design, build and run AI-powered digital marketing, web and mobile
                  apps, cybersecurity including VAPT, AI systems and cloud platforms —
                  and train the teams who operate them through Taiqon Academy.
                </p>
                <p className="mono-label text-ink-mute">Dubai · Trivandrum, Kerala · Remote</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Tab bar */}
        <Reveal delay={0.06}>
          <div
            role="tablist"
            aria-label="Services"
            className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-ink/15 md:mt-20"
          >
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active === index}
                aria-controls={`panel-${tab.id}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`mono-label border-b pb-2.5 pt-1 transition-colors ${
                  active === index
                    ? 'border-ink text-ink'
                    : 'border-transparent text-ink-mute hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab panel card */}
          <div
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            className="mt-10 rounded-[6px] border border-line bg-mist p-6 md:mt-14 md:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left — heading, text, points and Explore link */}
              <div className="lg:col-span-5">
                <h3 className="font-display text-[1.8rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-[2rem]">
                  {current.label}
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-ink-soft">
                  {current.text}
                </p>

                <ul className="mt-6 max-w-md space-y-2.5">
                  {current.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-ink-soft"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-teal" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  {current.external ? (
                    <a
                      href={current.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-arrow"
                    >
                      Explore
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </a>
                  ) : (
                    <Link href={current.href} className="link-arrow">
                      Explore
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </Link>
                  )}
                </div>
              </div>

              {/* Right — stacked card carousel */}
              <div className="lg:col-span-7">
                <div
                  role="region"
                  aria-roledescription="carousel"
                  aria-label={`${current.label} in focus`}
                  className="relative mx-auto max-w-[480px]"
                  onMouseEnter={() => {
                    hoverRef.current = true
                    setHoverPause(true)
                  }}
                  onMouseLeave={() => {
                    hoverRef.current = false
                    setHoverPause(false)
                  }}
                  onFocus={() => setFocusPause(true)}
                  onBlur={() => setFocusPause(false)}
                >
                  <div className="relative mr-20 aspect-[4/3]">
                    {current.photos
                      ? current.photos.map((photo, index) => {
                          const offset = (index - slide + total) % total
                          return (
                            <figure
                              key={photo.src}
                              className={`absolute inset-0 overflow-hidden rounded-[8px] border border-line bg-paper shadow-[0_18px_44px_rgba(10,37,64,0.12)] transition-[translate,scale,opacity] duration-500 ease-out motion-reduce:transition-none ${deckPositions[offset]}`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element -- local static photos, no next/image config wanted here */}
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="h-full w-full object-cover"
                              />
                              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent px-4 pb-3.5 pt-14">
                                <span className="block font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-cream [text-shadow:0_1px_3px_rgba(10,37,64,0.55)]">
                                  {photo.title}
                                  <span className="mono-label ml-2 align-middle text-cream/80">
                                    {String(index + 1).padStart(2, '0')}
                                  </span>
                                </span>
                              </figcaption>
                            </figure>
                          )
                        })
                      : current.cards.map((card, index) => {
                          const offset = (index - slide + total) % total
                          return (
                            <button
                              key={card.title}
                              type="button"
                              onClick={() => setSlide(index)}
                              aria-label={`Show ${card.title}`}
                              aria-current={slide === index ? 'true' : undefined}
                              className={`absolute inset-0 flex flex-col overflow-hidden rounded-[8px] border border-line bg-cream text-left shadow-[0_18px_44px_rgba(10,37,64,0.12)] transition-[translate,scale,opacity] duration-500 ease-out motion-reduce:transition-none ${deckPositions[offset]}`}
                            >
                              <div className="flex-1 border-b border-line bg-paper p-5">
                                <Motif name={card.motif} accent={current.accent} />
                              </div>
                              <div className="px-5 py-4">
                                <span className="mono-label flex items-center gap-2 text-ink-mute">
                                  <span
                                    className="inline-block h-1.5 w-1.5 rounded-[1px]"
                                    style={{ backgroundColor: current.accent }}
                                    aria-hidden="true"
                                  />
                                  {current.label} · {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="mt-1.5 block font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-ink">
                                  {card.title}
                                </span>
                              </div>
                            </button>
                          )
                        })}
                  </div>

                  {/* Arrows + progress line — photo tabs only */}
                  {current.photos && (
                    <div className="mt-5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSlide((s) => (s - 1 + total) % total)}
                        aria-label="Previous photo"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-ink transition-colors hover:bg-ink hover:text-cream"
                      >
                        <ChevronLeft size={16} strokeWidth={1.75} />
                      </button>
                      <div className="h-px flex-1 overflow-hidden bg-ink/15" aria-hidden="true">
                        <div
                          key={`${current.id}-${slide}`}
                          className="h-full w-full origin-left bg-ink"
                          style={
                            reducedMotion
                              ? undefined
                              : {
                                  animation: `services-progress ${AUTO_ADVANCE_MS}ms linear forwards`,
                                  animationPlayState:
                                    hoverPause || focusPause ? 'paused' : 'running',
                                }
                          }
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setSlide((s) => (s + 1) % total)}
                        aria-label="Next photo"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-ink transition-colors hover:bg-ink hover:text-cream"
                      >
                        <ChevronRight size={16} strokeWidth={1.75} />
                      </button>
                    </div>
                  )}

                  {/* Vertical dots */}
                  <div className="absolute right-0 top-1/2 flex -translate-y-1/2 flex-col gap-2">
                    {dotLabels.map((label, index) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setSlide(index)}
                        aria-label={`Show ${label}`}
                        aria-current={slide === index ? 'true' : undefined}
                        className="group flex h-5 w-5 items-center justify-center rounded-full transition-colors hover:bg-ink/5"
                      >
                        <span
                          className={`block rounded-full transition-all duration-300 motion-reduce:transition-none ${
                            slide === index
                              ? 'h-2.5 w-2.5 bg-ink'
                              : 'h-1.5 w-1.5 bg-ink/30 group-hover:bg-ink/60'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
