import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import Reveal from '@/components/ui/Reveal'
import ProofBand from '@/components/home/ProofBand'
import Principles from '@/components/home/Principles'
import CtaBand from '@/components/CtaBand'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'About',
  description:
    'TAIQON is a Dubai-based engineering company delivering software, AI systems, cloud platforms and technology training since 2023.',
  alternates: { canonical: 'https://taiqontech.com/about' },
  openGraph: {
    title: 'About | TAIQON',
    description:
      'A Dubai-based engineering team delivering software, AI systems, cloud platforms and technology training.',
    url: 'https://taiqontech.com/about',
  },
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
    body: 'Dubai headquarters with a delivery and training studio in Kerala, serving clients across the GCC, UK and India.',
  },
]

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        index="04"
        label="Company"
        title={
          <>
            An engineering team,
            <br />
            not a <span className="text-teal-dark">sales office.</span>
          </>
        }
        intro={
          <p>
            TAIQON was founded in 2023 to give organisations in the UAE and beyond a
            delivery partner that writes production code and stays accountable for it.
          </p>
        }
        meta={[
          { label: 'Founded', value: String(site.founded) },
          { label: 'Headquarters', value: 'Dubai, UAE' },
          { label: 'Delivery studio', value: 'Kerala, India' },
          { label: 'Focus', value: 'Software · AI · Cloud · Training' },
        ]}
      />

      {/* Story */}
      <section className="section-pad border-b border-line bg-white">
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
                  Today we work across four disciplines — software and AI engineering, cloud
                  and data platforms, technology training and digital growth — with a team
                  spanning Dubai and Kerala.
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

      <ProofBand />

      <Principles />

      {/* Locations */}
      <section className="section-pad border-b border-line bg-mist">
        <Container>
          <SectionHeader
            index="05"
            label="Where we work"
            title="Two hubs, one delivery standard."
            intro={
              <p>
                Client-facing work is led from Dubai. Engineering and training delivery is
                supported by our Kerala studio, giving coverage across GCC and APAC time zones.
              </p>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-2">
            <div className="bg-white p-7 md:p-9">
              <p className="mono-label text-teal-dark">Headquarters</p>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                Dubai, UAE
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                Client engagement, product discovery and partner delivery for the GCC region.
              </p>
              <p className="mono-label mt-8 text-ink-mute">GST · GMT+4</p>
            </div>
            <div className="bg-white p-7 md:p-9">
              <p className="mono-label text-teal-dark">Delivery studio</p>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                Kerala, India
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                Engineering, cloud operations and training delivery for clients across India,
                the Middle East and Europe.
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
