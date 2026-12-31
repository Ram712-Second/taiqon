import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import Reveal from '@/components/ui/Reveal'
import Principles from '@/components/home/Principles'
import CtaBand from '@/components/CtaBand'
import { processSteps, site } from '@/content/site'

export const metadata: Metadata = {
  title: 'About',
  description:
    'TAIQON is an engineering company in Dubai and Thiruvananthapuram, Kerala. We build software, AI systems and cloud platforms, run AI-powered digital marketing, test security through VAPT, and train teams through Taiqon Academy.',
  alternates: { canonical: 'https://taiqontech.com/about' },
  openGraph: {
    title: 'About | TAIQON',
    description:
      'An engineering company in Dubai and Thiruvananthapuram, Kerala — software development, cybersecurity, AI-powered digital marketing and training through Taiqon Academy.',
    url: 'https://taiqontech.com/about',
    images: [ogImage],
  },
}

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://taiqontech.com/about#page',
      url: 'https://taiqontech.com/about',
      name: 'About TAIQON',
      description:
        'TAIQON is an engineering company in Dubai and Thiruvananthapuram, Kerala, delivering software development, cybersecurity, AI-powered digital marketing and technology training.',
      mainEntity: {
        '@type': 'Organization',
        '@id': 'https://taiqontech.com/#organization',
        name: 'TAIQON',
        url: 'https://taiqontech.com',
        foundingDate: '2023',
        areaServed: ['AE', 'IN', 'SA', 'GB'],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taiqontech.com/' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://taiqontech.com/about' },
      ],
    },
  ],
}

const timeline = [
  {
    year: '2023',
    title: 'Founded in Dubai',
    body: 'Started as a small product engineering team working with UAE businesses on custom software and early AI adoption.',
  },
  {
    year: '2024',
    title: 'Training practice launched',
    body: 'Added live cohort programmes and corporate upskilling after repeated requests from clients to train their internal teams.',
  },
  {
    year: '2025',
    title: 'Production AI systems',
    body: 'Shipped retrieval and evaluation-first AI systems for customer operations teams, alongside multi-region cloud platforms.',
  },
  {
    year: 'Today',
    title: 'Two delivery hubs',
    body: 'Dubai headquarters with a delivery and training branch in Kerala, serving clients across the UAE.',
  },
]

const services = [
  {
    number: '01',
    title: 'Software Development',
    body: 'Websites, web and mobile apps, SaaS platforms, AI systems and cloud platforms — from architecture to production. You get code you own, documentation your team can use and a release process that does not depend on us.',
    href: '/services#software-development',
    link: 'View software development',
  },
  {
    number: '02',
    title: 'Cybersecurity (VAPT)',
    body: 'Vulnerability assessment and penetration testing, done the way attackers work. Findings are ranked by real risk and handed over as a remediation report your engineers can act on.',
    href: '/services#cybersecurity',
    link: 'View cybersecurity',
  },
  {
    number: '03',
    title: 'AI-Powered Digital Marketing',
    body: 'We fix the technical foundation first, then use AI to speed up content, SEO and campaigns. Reporting is on pipeline and sales, never vanity metrics.',
    href: '/services#digital-growth',
    link: 'View digital marketing',
  },
  {
    number: '04',
    title: 'Taiqon Academy — Training',
    body: 'A practical, portfolio-focused AI-powered Digital Marketing programme — online and offline, with private cohorts for teams, schools and colleges.',
    href: '/training',
    link: 'Explore Taiqon Academy',
  },
]

const reasons = [
  {
    number: '01',
    title: 'One team, whole stack',
    body: 'Your product, marketing, security and training come from one accountable partner that sees the full picture — not four vendors who each know a slice of it.',
  },
  {
    number: '02',
    title: 'Senior engineers, direct',
    body: 'The people in your kickoff call are the people doing the work. Nothing is handed to a junior bench after signing.',
  },
  {
    number: '03',
    title: 'You own everything',
    body: 'Code, infrastructure, documentation and credentials sit in your accounts from the start. Nothing locks you to us.',
  },
  {
    number: '04',
    title: 'Evidence you can check',
    body: 'Working software at every sprint review, security findings ranked by real risk, AI features tested against an evaluation set before release.',
  },
]

export default function AboutPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Navbar />
      <PageHero
        index="04"
        label="Company"
        title={
          <>
            Build it. Grow it.
            <br />
            Secure it. <span className="text-teal-dark">Teach it.</span>
          </>
        }
        intro={
          <p>
            TAIQON was founded in 2023 to give organisations in the UAE and beyond a
            delivery partner that writes production code and stays accountable for it.
            Today we build web and mobile apps, run AI-powered digital marketing, test
            security through VAPT, and train your team through Taiqon Academy — from
            hubs in Dubai, UAE and Thiruvananthapuram, Kerala.
          </p>
        }
        meta={[
          { label: 'Model', value: 'Senior engineers, direct' },
          { label: 'Headquarters', value: 'Dubai, UAE' },
          { label: 'Branch', value: 'Thiruvananthapuram, Kerala, India' },
          { label: 'Focus', value: 'Build · Market · Secure · Train' },
        ]}
      />

      {/* Story */}
      <section className="section-pad border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-3">
                  <span className="mono-label text-teal-dark">01</span>
                  <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
                  <span className="mono-label text-ink-mute">Our story</span>
                </div>
                <h2 className="display-lg mt-6 text-ink">
                  Built by people who
                  <br />
                  ship software.
                </h2>
                <p className="mt-6 max-w-md text-[17px] leading-[1.75] text-ink-soft">
                  We started TAIQON because too many technology projects in the region were
                  long on slide decks and short on working software. Our model is simple:
                  senior engineers, clear scope, visible progress and handover you can verify.
                </p>
                <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-ink-soft">
                  Today we work across software and AI engineering, cloud and data platforms,
                  technology training and digital growth — with a team spanning Dubai and
                  Thiruvananthapuram, Kerala.
                </p>
                <div className="mt-8">
                  <Link href="/careers" className="link-arrow">
                    See open roles
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="border-t border-ink/20">
                {timeline.map((t, i) => (
                  <Reveal key={t.year} delay={i * 0.05} y={12}>
                    <li className="grid grid-cols-1 gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-6">
                      <span className="mono-label pt-1 text-teal-dark md:col-span-2">
                        {t.year}
                      </span>
                      <div className="md:col-span-10">
                        <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink">
                          {t.title}
                        </h3>
                        <p className="mt-2.5 max-w-xl text-[15px] leading-[1.7] text-ink-soft">
                          {t.body}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section className="section-pad border-b border-line bg-mist">
        <Container>
          <SectionHeader
            index="02"
            label="What we do"
            title="Four service lines. One team."
            intro={
              <p>
                All four are run by the same senior engineers, working to one standard —
                so nothing is lost between the people who build, market, secure and teach.
              </p>
            }
          />
          <ol className="mt-12 border-t border-ink/20">
            {services.map((s, i) => (
              <Reveal key={s.number} delay={i * 0.05} y={12}>
                <li className="grid grid-cols-1 gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-6">
                  <span className="mono-label pt-1 text-teal-dark md:col-span-2">
                    {s.number}
                  </span>
                  <div className="md:col-span-10">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-[15px] leading-[1.7] text-ink-soft">
                      {s.body}
                    </p>
                    <div className="mt-4">
                      <Link href={s.href} className="link-arrow">
                        {s.link}
                        <ArrowUpRight size={15} strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <Principles />

      {/* How it works */}
      <section className="section-pad border-b border-line bg-mist">
        <Container>
          <SectionHeader
            index="04"
            label="How it works"
            title="A predictable path from kickoff to handover."
            intro={
              <p>
                Builds run in five steps — agree the problem and the plan, ship in
                short sprints with working software at every review, launch with
                monitoring in place, then stay accountable once live. Marketing,
                security and training engagements follow the same principle: define
                success first, show work as it happens, hand over something you can
                verify.
              </p>
            }
          />
          <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((s) => (
              <li key={s.number} className="bg-cream p-6">
                <span className="mono-label text-teal-dark">{s.number}</span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.025em] text-ink">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-ink-soft">{s.summary}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Why TAIQON */}
      <section className="section-pad border-b border-line bg-cream">
        <Container>
          <SectionHeader
            index="05"
            label="Why TAIQON"
            title="Why teams choose us."
            intro={
              <p>
                The same commitments whether we are building your product, running
                your growth, testing your security or training your people.
              </p>
            }
          />
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.number} className="bg-mist p-7 md:p-9">
                <p className="mono-label text-teal-dark">{r.number}</p>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                  {r.title}
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                  {r.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Locations */}
      <section className="section-pad border-b border-line bg-mist">
        <Container>
          <SectionHeader
            index="06"
            label="Where we work"
            title="Two hubs, one delivery standard."
            intro={
              <p>
                Client-facing work is led from Dubai. Engineering and training delivery
                is supported by our Thiruvananthapuram, Kerala branch, giving coverage across
                UAE and India time zones.
              </p>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-2">
            <div className="bg-cream p-7 md:p-9">
              <p className="mono-label text-teal-dark">Headquarters</p>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                Dubai, UAE
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                Client engagement, product discovery and partner delivery for the UAE.
              </p>
              <p className="mt-4 text-[15px] leading-[1.7]">
                <a
                  href="tel:+971567617499"
                  className="font-medium text-ink underline underline-offset-4 transition-colors hover:text-teal-dark"
                >
                  +971 56 761 7499
                </a>
                <span className="text-ink-mute"> · Headquarters</span>
              </p>
              <p className="mono-label mt-8 text-ink-mute">GST · GMT+4</p>
            </div>
            <div className="bg-cream p-7 md:p-9">
              <p className="mono-label text-teal-dark">Branch</p>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                Thiruvananthapuram, Kerala, India
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                Engineering, cloud operations and training delivery for clients in the
                UAE.
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                {site.offices[1].org} · {site.offices[1].addressLines[0]}
                <br />
                {site.offices[1].addressLines[1]}
              </p>
              <p className="mt-4 text-[15px] leading-[1.7]">
                <a
                  href="tel:+919746912881"
                  className="font-medium text-ink underline underline-offset-4 transition-colors hover:text-teal-dark"
                >
                  +91 97469 12881
                </a>
                <span className="text-ink-mute"> · Branch</span>
              </p>
              <p className="mono-label mt-8 text-ink-mute">IST · GMT+5:30</p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
      <Footer />
    </main>
  )
}
