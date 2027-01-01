import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import Reveal from '@/components/ui/Reveal'
import CtaBand from '@/components/CtaBand'
import { capabilities, engagements, processSteps } from '@/content/site'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI-powered digital marketing, software development, cybersecurity including VAPT, AI engineering, cloud and data platforms from TAIQON in Dubai and Thiruvananthapuram, Kerala.',
  alternates: { canonical: 'https://taiqontech.com/services' },
  openGraph: {
    title: 'Services | TAIQON',
    description:
      'Software development, cybersecurity (VAPT), AI-powered digital marketing, AI engineering, cloud and data platforms from Dubai and Thiruvananthapuram.',
    url: 'https://taiqontech.com/services',
    images: [ogImage],
  },
}

const serviceDetails = capabilities
  .filter((c) =>
    [
      'software-development',
      'cybersecurity',
      'digital-growth',
      'ai-engineering',
      'cloud-data',
    ].includes(c.slug)
  )
  .map((c, i) => ({ ...c, number: String(i + 1).padStart(2, '0') }))

const relatedReading: Record<string, { label: string; href: string }> = {
  'software-development': { label: 'Read: engineering notes', href: '/blog' },
  cybersecurity: { label: 'Read: engineering notes', href: '/blog' },
  'digital-growth': { label: 'Read: engineering notes', href: '/blog' },
  'ai-engineering': { label: 'Read: engineering notes', href: '/blog' },
  'cloud-data': { label: 'Read: engineering notes', href: '/blog' },
}

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'TAIQON Services',
  itemListElement: serviceDetails.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: c.title,
      description: c.short,
      serviceType: c.title,
      url: `https://taiqontech.com/services#${c.slug}`,
      provider: {
        '@type': 'Organization',
        name: 'TAIQON',
        '@id': 'https://taiqontech.com/#organization',
        url: 'https://taiqontech.com',
      },
      areaServed: ['AE'],
    },
  })),
}

export default function ServicesPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taiqontech.com/' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://taiqontech.com/services' },
            ],
          }),
        }}
      />
      <Navbar />
      <PageHero
        index="01"
        label="Services"
        title={
          <>
            Engineering that holds up
            <br />
            in <span className="text-teal-dark">production.</span>
          </>
        }
        intro={
          <p>
            We work with organisations that need their marketing and software to actually
            run: AI-powered growth, web and mobile apps that ship, security tested like a
            real attack, and platforms their own teams can operate.
          </p>
        }
        meta={[
          { label: 'Disciplines', value: 'Marketing · Web · Security · AI · Cloud' },
          { label: 'Delivery', value: 'Dubai · Thiruvananthapuram · Remote' },
          { label: 'First step', value: 'Discovery sprint' },
          { label: 'Engagement', value: 'Fixed-scope or embedded' },
        ]}
      />

      {/* Service index */}
      <section className="border-b border-line bg-cream">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {serviceDetails.map((c, i) => (
              <a
                key={c.slug}
                href={`#${c.slug}`}
                className={`group flex items-baseline gap-3 border-line py-5 sm:px-5 ${
                  i !== 0 ? 'lg:border-l' : ''
                } ${i % 2 === 1 ? 'sm:border-l' : ''} ${i > 1 ? 'sm:border-t lg:border-t-0' : ''}`}
              >
                <span className="mono-label text-teal-dark">{c.number}</span>
                <span className="text-[14px] font-medium text-ink transition-colors group-hover:text-teal-dark">
                  {c.title}
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {serviceDetails.map((c, i) => (
        <section
          key={c.slug}
          id={c.slug}
          className={`relative section-pad scroll-mt-16 border-b border-line ${
            i % 2 === 1 ? 'bg-mist' : 'bg-cream'
          }`}
        >
          {/* Legacy anchors kept so older links still land on Software Development */}
          {c.slug === 'software-development' && (
            <>
              <span id="web-mobile" className="absolute top-0" aria-hidden="true" />
              <span id="product-engineering" className="absolute top-0" aria-hidden="true" />
            </>
          )}
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <div className="flex items-center gap-3">
                    <span className="mono-label text-teal-dark">{c.number}</span>
                    <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
                    <span className="mono-label text-ink-mute">Service</span>
                  </div>
                  <h2 className="display-lg mt-6 text-ink">{c.title}</h2>
                  <p className="mt-6 max-w-md text-[17px] leading-[1.7] text-ink-soft">
                    {c.description}
                  </p>

                  <dl className="mt-8 max-w-md border-t border-line pt-5">
                    <dt className="mono-label text-ink-mute">How it starts</dt>
                    <dd className="mt-1.5 text-[14.5px] font-medium text-ink">
                      A fixed-scope discovery sprint, then iterative delivery with review
                      checkpoints
                    </dd>
                  </dl>

                  <div className="mt-5 flex max-w-md flex-wrap gap-x-3 gap-y-1.5">
                    {c.stack.map((s) => (
                      <span key={s} className="mono-label text-[10px] text-ink-mute">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col items-start gap-4">
                    <Link href="/contact" className="link-arrow">
                      Discuss this service
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </Link>
                    {relatedReading[c.slug] && (
                      <Link
                        href={relatedReading[c.slug].href}
                        className="link-arrow text-[13.5px] text-ink-soft"
                      >
                        {relatedReading[c.slug].label}
                        <ArrowRight size={14} strokeWidth={1.75} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="mono-label text-ink-mute">What is included</p>
                  <ul className="mt-5 border-t border-line">
                    {c.deliverables.map((d, idx) => (
                      <li
                        key={d}
                        className="grid grid-cols-[32px_1fr_auto] items-baseline gap-4 border-b border-line py-4 md:grid-cols-[44px_1fr_auto]"
                      >
                        <span className="mono-label text-[10px] text-ink-mute">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[15.5px] font-medium leading-snug text-ink">
                          {d}
                        </span>
                        <Check size={16} strokeWidth={1.5} className="text-teal" />
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.08} className="mt-8">
                  <p className="mono-label text-ink-mute">How it runs in practice</p>
                  <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-ink-soft">
                    {c.short} Every engagement is led by a senior engineer, runs on regular
                    review checkpoints and ends with documentation and a handover session for your
                    team.
                  </p>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>
      ))}

      {/* Engagement models */}
      <section className="section-pad border-b border-line bg-cream">
        <Container>
          <SectionHeader
            index="02"
            label="Engagements"
            title={
              <>
                Three ways to
                <br />
                work with us.
              </>
            }
            intro={
              <p>
                Start with a bounded assessment, a full build, or add senior engineers to
                your existing team. Scope and pricing are agreed before work begins.
              </p>
            }
          />

          <div className="mt-14 grid grid-cols-1 border-t border-ink/20 md:grid-cols-3 md:mt-20">
            {engagements.map((e, i) => (
              <Reveal
                key={e.title}
                delay={i * 0.06}
                className={i !== 0 ? 'md:border-l md:border-line md:pl-8' : ''}
              >
                <div className="flex h-full flex-col border-b border-line py-7 md:border-b-0 md:pr-8">
                  <div className="flex items-center justify-between">
                    <span className="mono-label text-teal-dark">{e.number}</span>
                    <span className="mono-label text-ink-mute">{e.duration}</span>
                  </div>
                  <h3 className="display-md mt-6 text-ink">{e.title}</h3>
                  <p className="mt-4 flex-1 text-[15px] leading-[1.7] text-ink-soft">{e.body}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-5">
                    {e.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[13.5px] text-ink">
                        <span className="h-1 w-1 bg-teal" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Compact process */}
      <section className="section-pad border-b border-line bg-mist">
        <Container>
          <SectionHeader
            index="03"
            label="Delivery"
            title="A predictable path to launch."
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

      <CtaBand />
      <Footer />
    </main>
  )
}
