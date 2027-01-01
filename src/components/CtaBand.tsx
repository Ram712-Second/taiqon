import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { site } from '@/content/site'

export default function CtaBand() {
  return (
    <section
      className="relative overflow-hidden text-[#f4efe4]"
      style={{
        background: 'linear-gradient(180deg, #07130f 0%, #0b211b 52%, #06120f 100%)',
      }}
    >
      {/* Skyline echo — mirrors the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%]"
      >
        <div className="absolute inset-0 bg-[#0d2a23]" />
        <Image
          src="/dubai-skyline.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-[0.22] mix-blend-luminosity"
          style={{ filter: 'grayscale(1) contrast(1.32) brightness(0.76)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #07130f 0%, rgba(9,28,22,0.62) 46%, rgba(6,18,15,0.42) 100%)',
          }}
        />
      </div>

      {/* Ambient light — bookends the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(46% 62% at 86% 18%, rgba(62,230,196,0.16) 0%, rgba(7,19,15,0) 68%), radial-gradient(40% 56% at 6% 92%, rgba(244,201,93,0.12) 0%, rgba(7,19,15,0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,239,228,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,239,228,0.045) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 90% at 60% 40%, black 10%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 80% 90% at 60% 40%, black 10%, transparent 100%)',
        }}
      />

      <Container className="relative z-10 py-20 md:py-28">
        <Reveal>
          <div className="border-t border-[#f4efe4]/15 pt-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-[#f4c95d]">Next step</span>
              <span className="h-px w-8 bg-[#f4efe4]/25" aria-hidden="true" />
              <span className="mono-label text-[#f4efe4]/45">From blueprint to production</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <h2 className="font-display font-semibold leading-[0.92] tracking-[-0.045em] text-[#f4efe4] text-[clamp(2.8rem,6.8vw,6rem)] lg:col-span-8">
                Let&apos;s build something
                <br />
                that{' '}
                <span className="font-serif font-normal italic tracking-[-0.01em] text-[#e6d2a8]">
                  runs.
                </span>
              </h2>

              <div className="flex flex-col justify-end lg:col-span-4 lg:pb-1">
                <p className="max-w-sm text-[16px] leading-[1.7] text-[#f4efe4]/70">
                  Tell us what you are trying to build or fix. We reply within 8
                  working hours with clear next steps.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="btn bg-[#f4efe4] px-6 text-[#0b1210] hover:bg-[#e6d2a8]"
                  >
                    Start a project
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </Link>
                  <a href={`mailto:${site.email}`} className="btn btn-outline-light px-6">
                    {site.email}
                  </a>
                </div>

                <p className="mono-label mt-8 text-[10px] text-[#f4efe4]/35">
                  Dubai · Thiruvananthapuram, Kerala · Remote
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
