import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'

const practices = [
  {
    number: '01',
    title: 'AI & Product Engineering',
    body: 'We design and ship AI-powered products and internal systems — from discovery and architecture to production release. Retrieval, evaluation, guardrails and a codebase your team can own.',
    capabilities: ['AI engineering', 'Product engineering', 'Next.js', 'Python', 'PostgreSQL'],
    href: '/services#ai-engineering',
    linkLabel: 'Explore AI & product engineering',
  },
  {
    number: '02',
    title: 'Cloud & Data Platforms',
    body: 'We build the foundation underneath the product: reproducible cloud infrastructure, reliable data pipelines, access controls and cost visibility — managed with infrastructure as code.',
    capabilities: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform'],
    href: '/services#cloud-data',
    linkLabel: 'Explore cloud & data',
  },
  {
    number: '03',
    title: 'Technology Training',
    body: 'Live cohort programmes and private corporate cohorts taught by engineers who ship. Weekly code review, production-style capstones and career support.',
    capabilities: ['AI & ML', 'Full-Stack', 'Cloud & DevOps', 'Data Science'],
    href: '/training',
    linkLabel: 'Explore training',
  },
]

export default function PositioningSection() {
  return (
    <section id="what-we-do" className="relative scroll-mt-20 overflow-hidden bg-cream py-20 md:py-28">
      <Container>
        {/* Masthead — asymmetric, editorial */}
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
                  TAIQON is a software and AI company in Dubai and Kerala. We design, build
                  and run AI systems, software products and cloud platforms — then train the
                  teams who operate them.
                </p>
                <p className="mono-label text-ink-mute">Dubai · Kerala · Remote</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Practices — flat columns on hairlines, no cards or pills */}
        <div className="mt-16 grid grid-cols-1 border-t border-ink/15 md:mt-24 lg:grid-cols-3">
          {practices.map((p, i) => (
            <Reveal
              key={p.number}
              delay={i * 0.06}
              className={
                i !== 0
                  ? 'border-t border-ink/12 lg:border-l lg:border-t-0 lg:border-ink/12'
                  : ''
              }
            >
              <div
                className={`flex h-full flex-col py-8 lg:py-10 ${
                  i !== 0 ? 'lg:pl-8 xl:pl-10' : ''
                } ${i !== 2 ? 'lg:pr-8 xl:pr-10' : ''}`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-[2.5rem] italic leading-none text-teal-dark/80">
                    {p.number}
                  </span>
                  <span className="mono-label text-ink-mute">Practice</span>
                </div>

                <h3 className="mt-8 max-w-[15ch] font-display text-[1.8rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-[2rem]">
                  {p.title}
                </h3>
                <p className="mt-4 flex-1 text-[15px] leading-[1.75] text-ink-soft">{p.body}</p>

                <p className="mt-8 border-t border-ink/10 pt-4 text-[12.5px] leading-[1.7] text-ink-mute">
                  {p.capabilities.join('  ·  ')}
                </p>

                <Link href={p.href} className="link-arrow mt-5 self-start">
                  {p.linkLabel}
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-4 flex flex-col gap-3 border-t border-ink/15 py-6 text-[14px] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="mono-label mr-3 text-ink-mute">Also</span>
              Digital growth — technical SEO, performance marketing and conversion.
            </p>
            <Link
              href="/services#digital-growth"
              className="link-arrow self-start text-[13px] sm:self-auto"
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
