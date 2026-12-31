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
    'Taiqon Academy delivers an AI-powered Digital Marketing programme — practical, portfolio-focused, online + offline, with private cohorts for teams and institutions.',
  alternates: { canonical: 'https://taiqontech.com/training' },
  openGraph: {
    title: 'Taiqon Academy — AI-Powered Digital Marketing | TAIQON',
    description:
      'An AI-powered Digital Marketing programme through Taiqon Academy — practical, portfolio-focused, online + offline.',
    url: 'https://taiqontech.com/training',
    images: [ogImage],
  },
}

const segments = [
  {
    number: '01',
    title: 'Students',
    body: 'Students building a career from scratch.',
  },
  {
    number: '02',
    title: 'Working Professionals',
    body: 'Already employed, moving faster with AI.',
  },
  {
    number: '03',
    title: 'Educators',
    body: 'Schools and colleges building AI literacy.',
  },
  {
    number: '04',
    title: 'Businesses',
    body: 'Teams that need AI adoption to stick.',
  },
]

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Course',
      name: 'AI-Powered Digital Marketing',
      description:
        'A practical, portfolio-focused AI-powered Digital Marketing programme delivered through Taiqon Academy — online and offline, with private cohorts for teams and institutions.',
      provider: {
        '@type': 'Organization',
        name: 'Taiqon Academy',
        sameAs: 'https://taiqonacademy.com',
        parentOrganization: {
          '@type': 'Organization',
          name: 'TAIQON',
          '@id': 'https://taiqontech.com/#organization',
        },
      },
      url: 'https://taiqontech.com/training',
      hasCourseInstance: [
        {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: 'Part-time',
        },
      ],
      teaches: [
        'Digital Marketing Strategy',
        'AI for Digital Marketers',
        'SEO & AI-Search Visibility',
        'Performance Marketing',
        'Analytics & Automation',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taiqontech.com/' },
        { '@type': 'ListItem', position: 2, name: 'Training', item: 'https://taiqontech.com/training' },
      ],
    },
  ],
}

export default function TrainingPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <Navbar />
      <PageHero
        index="03"
        label="Training"
        title={
          <>
            Learn digital marketing.
            <br />
            Powered by <span className="text-teal-dark">AI.</span>
          </>
        }
        intro={
          <div>
            <p>
              Taiqon Academy&apos;s flagship programme: a practical journey through the
              environment of a real technology company, where strategy, AI, campaigns
              and real-world execution come together.
            </p>
            <a
              href="https://taiqonacademy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light mt-7"
            >
              Visit Taiqon Academy
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </a>
          </div>
        }
        meta={[
          { label: 'Programme', value: 'AI-Powered Digital Marketing' },
          { label: 'Delivery', value: 'Online + Offline' },
          { label: 'Approach', value: 'Practical · portfolio-based' },
          { label: 'For', value: 'Individuals, teams & institutions' },
        ]}
      />

      {/* Who it&apos;s for */}
      <section className="border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {segments.map((s, i) => (
              <div
                key={s.number}
                className={`flex flex-col gap-2 border-line py-5 sm:px-5 ${
                  i !== 0 ? 'lg:border-l' : ''
                } ${i % 2 === 1 ? 'sm:border-l' : ''} ${i > 1 ? 'sm:border-t lg:border-t-0' : ''}`}
              >
                <span className="mono-label text-teal-dark">{s.number}</span>
                <span className="text-[14px] font-medium text-ink">{s.title}</span>
                <span className="text-[12.5px] leading-[1.55] text-ink-mute">{s.body}</span>
              </div>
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
                  <div className="mt-4">
                    <a
                      href="https://taiqonacademy.com/curriculum/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-arrow"
                    >
                      Explore the full curriculum
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </a>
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
                Upskill a team,
                <br />
                not just an individual.
              </>
            }
            intro={
              <p>
                Private cohorts for businesses, schools and colleges — built around
                practical projects and deliverables, delivered online or on-site.
              </p>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-12">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                'For businesses, schools and colleges',
                'Built around practical projects and deliverables',
                'AI literacy and AI-powered workflows for teams',
                'Online or on-site delivery',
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
