import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'

const practices = [
  {
    number: '01',
    title: 'AI & Product Engineering',
    body: 'We design and ship AI-native products and internal systems — from discovery and architecture to production release. Retrieval, evaluation, guardrails and a codebase your team can own.',
    tags: ['AI engineering', 'Product engineering', 'Next.js', 'Python', 'PostgreSQL'],
    href: '/services#ai-engineering',
    linkLabel: 'Explore AI & product engineering',
    panel: 'bg-[#f6e7df]',
    accent: 'text-[#b84a2c]',
  },
  {
    number: '02',
    title: 'Cloud & Data Platforms',
    body: 'We build the foundation underneath the product: reproducible cloud infrastructure, reliable data pipelines, access controls and cost visibility — managed with infrastructure as code.',
    tags: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform'],
    href: '/services#cloud-data',
    linkLabel: 'Explore cloud & data',
    panel: 'bg-[#e6efe9]',
    accent: 'text-[#0a6b61]',
  },
  {
    number: '03',
    title: 'Technology Training',
    body: 'Live cohort programmes and private corporate cohorts taught by engineers who ship. Weekly code review, production-style capstones and career support.',
    tags: ['AI & ML', 'Full-Stack', 'Cloud & DevOps', 'Data Science'],
    href: '/training',
    linkLabel: 'Explore training',
    panel: 'bg-[#f5ecd9]',
    accent: 'text-[#8a6420]',
  },
]

export default function PositioningSection() {
  return (
    <section id="what-we-do" className="relative scroll-mt-20 overflow-hidden bg-cream py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="mono-label text-ember">01</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">What we do</span>
            </div>
            <h2 className="mt-7 font-display font-semibold leading-[0.98] tracking-[-0.045em] text-ink text-[clamp(2.5rem,6.4vw,5.4rem)]">
              We make complex systems{' '}
              <span className="text-teal-dark">work</span> in the real world.
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-[16.5px] leading-[1.75] text-ink-soft">
              TAIQON is an engineering studio in Dubai and Kerala. We design, build and run AI
              systems, digital products and cloud platforms — then train the teams who operate
              them.
            </p>
            <p className="mono-label mt-7 text-ink-mute">Dubai · Kerala · Remote</p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 lg:grid-cols-3">
          {practices.map((p, i) => (
            <Reveal key={p.number} delay={i * 0.06}>
              <div className={`flex h-full flex-col rounded-[24px] border border-ink/[0.06] p-7 md:p-8 ${p.panel}`}>
                <div className="flex items-center justify-between">
                  <span className={`mono-label text-[11px] ${p.accent}`}>{p.number}</span>
                  <span className="mono-label text-ink-mute">Practice</span>
                </div>

                <h3 className="mt-10 font-display text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
                  {p.title}
                </h3>
                <p className="mt-4 flex-1 text-[14.5px] leading-[1.75] text-ink-soft">
                  {p.body}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/10 bg-white/50 px-3 py-1.5 text-[11px] font-medium text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  href={p.href}
                  className="mt-8 inline-flex items-center justify-between gap-3 rounded-full border border-ink/20 px-5 py-3 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                >
                  {p.linkLabel}
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-full border border-ink/10 bg-white/45 px-6 py-4">
            <p className="text-[13.5px] text-ink-soft">
              <span className="mono-label mr-3 text-ink-mute">Supporting capability</span>
              Digital growth — technical SEO, performance marketing and conversion.
            </p>
            <Link
              href="/services#digital-growth"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline-offset-4 hover:underline"
            >
              Digital growth
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
