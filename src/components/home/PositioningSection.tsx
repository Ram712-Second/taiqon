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
  },
  {
    number: '02',
    title: 'Cloud & Data Platforms',
    body: 'We build the foundation underneath the product: reproducible cloud infrastructure, reliable data pipelines, access controls and cost visibility — managed with infrastructure as code.',
    tags: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform'],
    href: '/services#cloud-data',
    linkLabel: 'Explore cloud & data',
  },
  {
    number: '03',
    title: 'Technology Training',
    body: 'Live cohort programmes and private corporate cohorts taught by engineers who ship. Weekly code review, production-style capstones and career support.',
    tags: ['AI & ML', 'Full-Stack', 'Cloud & DevOps', 'Data Science'],
    href: '/training',
    linkLabel: 'Explore training',
  },
]

export default function PositioningSection() {
  return (
    <section id="what-we-do" className="relative scroll-mt-20 overflow-hidden border-b border-line bg-paper py-20 md:py-28">
      <Container className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden grid-cols-4 lg:grid"
        >
          <div className="border-l border-ink/[0.06]" />
          <div className="border-l border-ink/[0.06]" />
          <div className="border-l border-ink/[0.06]" />
          <div className="border-l border-ink/[0.06]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <span className="mono-label text-teal-dark">01</span>
            <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
            <span className="mono-label text-ink-mute">What we do</span>
          </div>

          <Reveal>
            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <h2 className="font-display font-semibold leading-[0.98] tracking-[-0.04em] text-ink text-[clamp(2.6rem,6.4vw,5.6rem)] lg:col-span-8">
                We make complex
                <br />
                systems{' '}
                <span className="font-serif text-[1.06em] font-normal italic tracking-[-0.015em] text-teal-dark">
                  work
                </span>
                <br />
                in the real world.
              </h2>
              <div className="max-w-md text-[16px] leading-[1.75] text-ink-soft lg:col-span-4 lg:self-end">
                <p>
                  TAIQON is an engineering studio in Dubai and Kerala. We design, build and
                  run AI systems, digital products and cloud platforms — then train the
                  teams who operate them.
                </p>
                <p className="mono-label mt-6 text-ink-mute">Dubai · Kerala · Remote</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-0 md:mt-24 lg:grid-cols-3 lg:gap-8">
            {practices.map((p, i) => (
              <Reveal
                key={p.number}
                delay={i * 0.06}
                className={i !== 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''}
              >
                <div className="flex h-full flex-col border-t border-ink/20 py-7">
                  <div className="flex items-center justify-between">
                    <span className="mono-label text-teal-dark">{p.number}</span>
                    <span className="mono-label text-ink-mute">Practice</span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-md flex-1 text-[14.5px] leading-[1.75] text-ink-soft">
                    {p.body}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-line pt-4">
                    {p.tags.map((t) => (
                      <span key={t} className="mono-label text-[9.5px] text-ink-mute">
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link href={p.href} className="link-arrow mt-6 self-start text-[13px]">
                    {p.linkLabel}
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6 md:mt-8">
              <p className="text-[14px] text-ink-soft">
                <span className="mono-label mr-3 text-ink-mute">Supporting capability</span>
                Digital growth — technical SEO, performance marketing and conversion for
                software businesses.
              </p>
              <Link href="/services#digital-growth" className="link-arrow text-[13px]">
                Digital growth
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
