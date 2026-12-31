import type { Metadata } from 'next'
import { ogImage } from '@/app/layout'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/Container'
import PageHero from '@/components/ui/PageHero'
import SectionHeader from '@/components/ui/SectionHeader'
import Reveal from '@/components/ui/Reveal'
import CtaBand from '@/components/CtaBand'
import { jobs, site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join TAIQON. Open roles for AI engineers, full-stack developers and technology training specialists.',
  alternates: { canonical: 'https://taiqontech.com/careers' },
  openGraph: {
    title: 'Careers at TAIQON',
    description: 'Open roles in engineering and technology training. Remote and hybrid positions available.',
    url: 'https://taiqontech.com/careers',
    images: [ogImage],
  },
}

export default function CareersPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        index="07"
        label="Careers"
        title={
          <>
            Build software
            <br />
            that <span className="text-teal-dark">ships.</span>
          </>
        }
        intro={
          <p>
            We are a small, senior team. Engineers here talk to clients, own their work and
            see what they build used in production — not parked in a backlog.
          </p>
        }
        meta={[
          { label: 'Open roles', value: `${jobs.length} positions` },
          { label: 'Teams', value: 'Engineering · Training' },
          { label: 'Locations', value: 'Remote · Dubai · Thiruvananthapuram, Kerala' },
          { label: 'Type', value: 'Full-time' },
        ]}
      />

      <section className="section-pad border-b border-line bg-cream">
        <Container>
          <SectionHeader
            index="01"
            label="Open roles"
            title="Current openings."
            intro={
              <p>
                No long forms. Apply by email with your CV and a short note about relevant
                work. We reply to every application.
              </p>
            }
          />

          <div className="mt-14 border-t border-ink/20 md:mt-20">
            {jobs.map((job, i) => {
              const subject = encodeURIComponent(`Application — ${job.title}`)
              return (
                <Reveal key={job.slug} delay={i * 0.05} y={12}>
                  <article className="grid grid-cols-1 gap-8 border-b border-line py-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3">
                        <span className="mono-label text-teal-dark">0{i + 1}</span>
                        <span className="mono-label text-ink-mute">{job.type}</span>
                      </div>
                      <h3 className="display-md mt-4 text-ink">{job.title}</h3>
                      <p className="mono-label mt-3 text-ink-mute">{job.location}</p>
                      <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-ink-soft">
                        {job.description}
                      </p>
                      <a
                        href={`mailto:${site.email}?subject=${subject}`}
                        className="btn btn-primary mt-7"
                      >
                        Apply by email
                        <ArrowUpRight size={16} strokeWidth={1.75} />
                      </a>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
                      <div>
                        <p className="mono-label text-ink-mute">What we look for</p>
                        <ul className="mt-4 space-y-3">
                          {job.requirements.map((r) => (
                            <li key={r} className="flex items-start gap-2.5 text-[14.5px] leading-[1.65] text-ink-soft">
                              <span className="mt-2 h-1 w-1 shrink-0 bg-teal" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mono-label text-ink-mute">What you will do</p>
                        <ul className="mt-4 space-y-3">
                          {job.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2.5 text-[14.5px] leading-[1.65] text-ink-soft">
                              <span className="mt-2 h-1 w-1 shrink-0 bg-teal" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="section-pad border-b border-line bg-mist">
        <Container>
          <SectionHeader index="02" label="Hiring process" title="Four conversations, no take-home marathons." />
          <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Intro call', '30 minutes on your experience and what you want next.'],
              ['02', 'Technical conversation', 'Walk through a system you built and the trade-offs you made.'],
              ['03', 'Practical session', 'A focused, time-boxed exercise based on real work.'],
              ['04', 'Offer', 'Meet the team and receive a written offer with clear terms.'],
            ].map(([n, title, body]) => (
              <li key={n} className="bg-cream p-6">
                <span className="mono-label text-teal-dark">{n}</span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.025em] text-ink">
                  {title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-ink-soft">{body}</p>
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
