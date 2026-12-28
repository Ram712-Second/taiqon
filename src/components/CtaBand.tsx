import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { site } from '@/content/site'

export default function CtaBand() {
  return (
    <section className="border-b border-line bg-cream py-16 md:py-24">
      <Container>
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[32px] px-6 py-20 text-center text-[#fcf6ec] md:px-12 md:py-28"
            style={{
              background:
                'radial-gradient(55% 70% at 82% 8%, rgba(255,106,69,0.24) 0%, rgba(16,31,25,0) 62%), radial-gradient(55% 70% at 12% 100%, rgba(62,230,196,0.16) 0%, rgba(16,31,25,0) 65%), #101f19',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(252,246,236,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(252,246,236,0.05) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
                WebkitMaskImage:
                  'radial-gradient(ellipse 80% 80% at 50% 45%, black 15%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 80% 80% at 50% 45%, black 15%, transparent 100%)',
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3">
                <span className="mono-label text-[#f4c95d]">Next step</span>
                <span className="h-px w-8 bg-[#fcf6ec]/25" aria-hidden="true" />
                <span className="mono-label text-[#fcf6ec]/50">
                  From blueprint to production
                </span>
              </div>

              <h2 className="mx-auto mt-7 max-w-4xl font-display font-semibold leading-[0.96] tracking-[-0.045em] text-[clamp(2.7rem,6.6vw,5.8rem)]">
                Let&apos;s build something
                <br />
                that <span className="text-[#f4c95d]">runs.</span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl text-[16px] leading-[1.7] text-[#fcf6ec]/70">
                Tell us what you are trying to build or fix. We will reply within one business
                day with next steps, not a sales deck.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <Link href="/contact" className="btn btn-light rounded-full px-7">
                  Start a project
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>
                <a href={`mailto:${site.email}`} className="btn btn-outline-light rounded-full px-7">
                  {site.email}
                </a>
              </div>

              <p className="mono-label mt-10 text-[10px] text-[#fcf6ec]/35">
                Dubai · Kerala · Remote
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
