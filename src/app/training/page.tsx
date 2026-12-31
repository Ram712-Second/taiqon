import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import Reveal from '@/components/ui/Reveal'
import CtaBand from '@/components/CtaBand'
import { programmes, site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Training',
  description:
    'Live cohort programmes in AI & Machine Learning, Full-Stack Development, Cloud & DevOps, and Data Science. Online and on-site across UAE and India.',
  alternates: { canonical: 'https://taiqontech.com/training' },
  openGraph: {
    title: 'Technology Training | TAIQON',
    description:
      'Live cohort programmes in AI, Full-Stack, Cloud and Data Science. Corporate cohorts available.',
    url: 'https://taiqontech.com/training',
    images: [ogImage],
  },
}

export default function TrainingPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        index="03"
        label="Training"
        title={
          <>
            Training built around
            <br />
            <span className="text-teal-dark">real delivery.</span>
          </>
        }
        intro={
          <p>
            Live cohort programmes taught by engineers who ship software, delivered
            through{' '}
            <a
              href="https://taiqonacademy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-[#e6d2a8]"
            >
              Taiqon Academy
            </a>
            . Weekly code review, a production-style capstone and career support —
            online or on-site.
          </p>
        }
        meta={[
          { label: 'Programmes', value: 'AI · Full-stack · Cloud · Data' },
          { label: 'Format', value: 'Live cohorts · online or on-site' },
          { label: 'Locations', value: 'Online · Dubai · Trivandrum, Kerala' },
          { label: 'For teams', value: 'Private corporate cohorts' },
        ]}
      />

      {/* Programme index */}
      <section className="border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map((p, i) => (
              <a
                key={p.slug}
                href={`#${p.slug}`}
                className={`group flex flex-col gap-2 border-line py-5 sm:px-5 ${
                  i !== 0 ? 'lg:border-l' : ''
                } ${i % 2 === 1 ? 'sm:border-l' : ''} ${i > 1 ? 'sm:border-t lg:border-t-0' : ''}`}
              >
                <span className="mono-label text-teal-dark">0{i + 1}</span>
                <span className="text-[14px] font-medium text-ink transition-colors group-hover:text-teal-dark">
                  {p.title}
                </span>
                <span className="mono-label text-[10px] text-ink-mute">{p.level}</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {programmes.map((p, i) => (
        <section
          key={p.slug}
          id={p.slug}
          className={`section-pad scroll-mt-16 border-b border-line ${
            i % 2 === 1 ? 'bg-mist' : 'bg-cream'
          }`}
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <div className="flex items-center gap-3">
                    <span className="mono-label text-teal-dark">0{i + 1}</span>
                    <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
                    <span className="mono-label text-ink-mute">Programme</span>
                  </div>
                  <h2 className="display-lg mt-6 text-ink">{p.title}</h2>
                  <p className="mt-6 max-w-md text-[17px] leading-[1.7] text-ink-soft">
                    {p.summary}
                  </p>

                  <dl className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-line bg-line">
                    <div className="bg-cream px-4 py-3.5">
                      <dt className="mono-label text-ink-mute">Level</dt>
                      <dd className="mt-1.5 text-[14px] font-medium text-ink">{p.level}</dd>
                    </div>
                    <div className="bg-cream px-4 py-3.5">
                      <dt className="mono-label text-ink-mute">Format</dt>
                      <dd className="mt-1.5 text-[14px] font-medium text-ink">{p.mode}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex max-w-md flex-wrap gap-x-3 gap-y-1.5">
                    {p.tools.map((t) => (
                      <span key={t} className="mono-label text-[10px] text-ink-mute">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Link href={`/register?programme=${p.slug}`} className="link-arrow">
                      Register for this programme
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="mono-label text-ink-mute">Curriculum</p>
                  <ol className="mt-5 border-t border-line">
                    {p.modules.map((m, idx) => (
                      <li
                        key={m}
                        className="grid grid-cols-[32px_1fr] items-baseline gap-4 border-b border-line py-4 md:grid-cols-[44px_1fr]"
                      >
                        <span className="mono-label text-[10px] text-ink-mute">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[15.5px] font-medium leading-snug text-ink">{m}</span>
                      </li>
                    ))}
                  </ol>
                </Reveal>

                <Reveal delay={0.08} className="mt-8">
                  <p className="mono-label text-ink-mute">What you leave with</p>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {p.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-ink-soft">
                        <Check size={15} strokeWidth={1.75} className="mt-1 shrink-0 text-teal" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>
      ))}

      {/* Corporate training */}
      <section className="grain relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <Container className="relative z-10">
          <SectionHeader
            index="04"
            label="Corporate cohorts"
            dark
            title={
              <>
                Train your team on
                <br />
                your own stack.
              </>
            }
            intro={
              <p>
                Private cohorts scoped to your systems, data and delivery constraints.
                Delivered on-site or online, with exercises built on your real workflows.
              </p>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-12">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                'Skills assessment before scoping',
                'Curriculum mapped to your stack',
                'Hands-on labs on real use cases',
                'Manager progress reporting',
                'Post-cohort capability review',
                'Flexible online or on-site delivery',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-white/75">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-signal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="lg:col-span-5">
              <p className="max-w-md text-[15px] leading-[1.7] text-white/65">
                Cohorts are scheduled around your team&apos;s calendar, for groups of any size.
                Share your objectives and we will outline a programme.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-light">
                  Discuss a cohort
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>
                <a href={`mailto:${site.email}`} className="text-[13.5px] text-white/70 underline underline-offset-4 hover:text-white">
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
      <Footer />
    </main>
  )
}
