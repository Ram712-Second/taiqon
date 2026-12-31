import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import Reveal from '@/components/ui/Reveal'
import CtaBand from '@/components/CtaBand'
import { TAIQON_ACADEMY_URL, trainingAreas } from '@/content/site'

const ACADEMY_LINK = `${TAIQON_ACADEMY_URL}/?utm_source=taiqontech&utm_medium=training`

export const metadata: Metadata = {
  title: 'Taiqon Academy — Training',
  description:
    'Taiqon Academy is the training arm of TAIQON. Practical programmes in software, digital marketing, artificial intelligence and entrepreneurship — details and enrolment at taiqonacademy.com.',
  alternates: { canonical: 'https://taiqontech.com/training' },
  openGraph: {
    title: 'Taiqon Academy — Training | TAIQON',
    description:
      'Practical programmes in software, digital marketing, artificial intelligence and entrepreneurship through Taiqon Academy.',
    url: 'https://taiqontech.com/training',
    images: [ogImage],
  },
}

const academyJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': 'https://taiqontech.com/training#academy',
      name: 'Taiqon Academy',
      url: TAIQON_ACADEMY_URL,
      sameAs: [TAIQON_ACADEMY_URL],
      description:
        'Practical, portfolio-focused training in software, digital marketing, artificial intelligence and entrepreneurship.',
      parentOrganization: {
        '@type': 'Organization',
        name: 'TAIQON',
        '@id': 'https://taiqontech.com/#organization',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taiqontech.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Training',
          item: 'https://taiqontech.com/training',
        },
      ],
    },
  ],
}

const audiences = [
  {
    number: '01',
    title: 'Everyone',
    body: 'Start with AI for Everyone or Digital Marketing — no technical background needed.',
  },
  {
    number: '02',
    title: 'Working professionals',
    body: 'Apply AI to daily work with Practical AI and Digital Marketing.',
  },
  {
    number: '03',
    title: 'Engineers & builders',
    body: 'Build and ship with Vibe Coding and AI for Engineers.',
  },
  {
    number: '04',
    title: 'Founders & teams',
    body: 'Launch with Entrepreneurship, or scope a private cohort for your organisation.',
  },
]

export default function TrainingPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(academyJsonLd) }}
      />
      <Navbar />
      <PageHero
        index="03"
        label="Training"
        title={
          <>
            Practical skills.
            <br />
            Built for the <span className="text-teal-dark">AI era.</span>
          </>
        }
        intro={
          <div>
            <p>
              Taiqon Academy is the training arm of TAIQON. Practical programmes in
              software, digital marketing, artificial intelligence and entrepreneurship —
              for everyone, whether you&apos;re starting out, switching careers, leading a
              team or building a business. Taught by engineers and practitioners who ship,
              online and on-site.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={ACADEMY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light"
              >
                Visit Taiqon Academy
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <Link href="/contact" className="btn btn-outline-light">
                Discuss a cohort
              </Link>
            </div>
          </div>
        }
        meta={[
          { label: 'Programmes', value: 'Software · Marketing · AI · Entrepreneurship' },
          { label: 'Delivery', value: 'Online + Offline' },
          { label: 'Approach', value: 'Practical · portfolio-based' },
          { label: 'Enrolment', value: 'taiqonacademy.com' },
        ]}
      />

      {/* Who it's for */}
      <section className="border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((s, i) => (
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

      {/* Programme areas — information only; details & enrolment live on taiqonacademy.com */}
      <section
        id="programmes"
        className="relative section-pad scroll-mt-16 border-b border-line bg-mist"
      >
        {/* Legacy anchor kept so older links still land on the programmes area */}
        <span id="digital-marketing" className="absolute top-0" aria-hidden="true" />

        <Container>
          <Reveal>
            <div className="border-t border-ink/15 pt-5">
              <div className="flex items-center gap-3">
                <span className="mono-label text-ember">01</span>
                <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
                <span className="mono-label text-ink-mute">Programme areas</span>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <h2 className="font-display font-semibold leading-[0.95] tracking-[-0.045em] text-ink text-[clamp(2.4rem,5.2vw,4.5rem)] lg:col-span-7">
                  Practical programmes.
                  <br />
                  <span className="font-serif font-normal italic tracking-[-0.015em] text-teal-dark">
                    Built for everyone.
                  </span>
                </h2>

                <div className="flex flex-col justify-end gap-5 lg:col-span-5 lg:pb-1">
                  <p className="max-w-md text-[16px] leading-[1.75] text-ink-soft">
                    Programme details, dates and enrolment are handled on Taiqon
                    Academy&apos;s website. Explore the programme areas below, then
                    continue there to apply.
                  </p>
                  <a
                    href={ACADEMY_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow self-start"
                  >
                    Browse programmes on Taiqon Academy
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 border-t border-ink/15 md:mt-20">
            {trainingAreas.map((area, i) => (
              <Reveal key={area.id} delay={i * 0.04} y={12}>
                <div
                  id={area.id}
                  className="grid scroll-mt-24 grid-cols-1 gap-8 border-b border-ink/12 py-9 md:grid-cols-12 md:gap-10 md:py-11"
                >
                  <div className="md:col-span-4">
                    <p className="mono-label text-teal-dark">
                      {String(i + 1).padStart(2, '0')} — Programme area
                    </p>
                    <h3 className="mt-4 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-[2.35rem]">
                      {area.name}
                    </h3>
                    <p className="mt-3 max-w-xs text-[15px] leading-[1.7] text-ink-soft">
                      {area.tagline}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <ul className="border-t border-ink/12">
                      {area.programmes.map((prog, idx) => (
                        <li
                          key={prog.name}
                          className={`border-b border-ink/12 py-5 ${
                            idx === 0 ? 'pt-0' : ''
                          } ${idx === area.programmes.length - 1 ? 'border-b-0 pb-0' : ''}`}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                            <h4 className="font-display text-[1.3rem] font-semibold tracking-[-0.025em] text-ink md:text-[1.45rem]">
                              {prog.name}
                            </h4>
                            <span className="mono-label text-[9px] text-ink-mute">
                              {prog.audience}
                            </span>
                          </div>
                          <p className="mt-2 max-w-2xl text-[14.5px] leading-[1.7] text-ink-soft">
                            {prog.blurb}
                          </p>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={ACADEMY_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-arrow mt-5"
                    >
                      Details on Taiqon Academy
                      <ArrowUpRight size={14} strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Corporate training — scoped and sold through TAIQON */}
      <section className="grain relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <Container className="relative z-10">
          <div className="border-t border-white/15 pt-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-[#f4c95d]">02</span>
              <span className="h-px w-8 bg-white/25" aria-hidden="true" />
              <span className="mono-label text-white/55">Corporate cohorts</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <h2 className="display-lg text-white lg:col-span-6">
                Upskill a team,
                <br />
                not just an <span className="font-serif font-normal italic text-signal">individual.</span>
              </h2>
              <div className="lg:col-span-6 lg:self-end">
                <p className="max-w-xl text-[16px] leading-[1.75] text-white/70">
                  Private cohorts for businesses, schools and colleges — scoped to your
                  team, tools and objectives. Delivered online or on-site, with practical
                  projects and deliverables built on your real workflows.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-12">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                'For businesses, schools and colleges',
                'Built around practical projects and deliverables',
                'AI literacy and AI-powered workflows for teams',
                'Online or on-site delivery',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-white/75"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 bg-signal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="lg:col-span-5">
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-light">
                  Discuss a cohort
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>
              </div>
              <p className="mt-6 max-w-sm text-[14px] leading-[1.7] text-white/60">
                Individual enrolment and programme details are handled at{' '}
                <a
                  href={ACADEMY_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 underline underline-offset-4 hover:text-white"
                >
                  taiqonacademy.com
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
      <Footer />
    </main>
  )
}
