import Image from 'next/image'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { principles } from '@/content/site'

export default function Principles() {
  return (
    <section
      className="relative overflow-hidden border-b border-[#f4efe4]/10 text-[#f4efe4]"
      style={{
        background: 'linear-gradient(180deg, #07130f 0%, #0b211b 52%, #06120f 100%)',
      }}
    >
      {/* Ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(46% 60% at 84% 14%, rgba(62,230,196,0.16) 0%, rgba(7,19,15,0) 66%), radial-gradient(42% 56% at 4% 96%, rgba(244,201,93,0.12) 0%, rgba(7,19,15,0) 70%)',
        }}
      />

      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,239,228,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,239,228,0.055) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 62% 38%, black 15%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 85% 80% at 62% 38%, black 15%, transparent 100%)',
        }}
      />

      {/* Skyline silhouette along the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%]"
      >
        <div className="absolute inset-0 bg-[#0d2a23]" />
        <Image
          src="/dubai-skyline.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-[0.24] mix-blend-luminosity"
          style={{ filter: 'grayscale(1) contrast(1.32) brightness(0.76)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #06120f 0%, rgba(8,26,21,0.55) 44%, rgba(6,18,15,0.28) 100%)',
          }}
        />
      </div>

      {/* Darken the text side for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,14,11,0.88) 0%, rgba(6,20,15,0.58) 48%, rgba(7,22,17,0.14) 100%)',
        }}
      />

      <Container className="relative z-10 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="border-t border-[#f4efe4]/15 pt-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="mono-label text-[#ff8a6b]">03</span>
                <span className="h-px w-8 bg-[#f4efe4]/25" aria-hidden="true" />
                <span className="mono-label text-[#f4efe4]/50">Operating principles</span>
              </div>
              <h2 className="mt-7 font-display font-semibold leading-[0.98] tracking-[-0.045em] text-[#f7f3ea] text-[clamp(2.3rem,4.6vw,4.1rem)]">
                How we hold
                <br />
                ourselves to the{' '}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-[#e6d2a8]">
                  work.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-[1.75] text-[#f4efe4]/65">
                These are not values on a wall. They are the commitments we make at kickoff and
                are held to at every review.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-[#f4efe4]/15">
              {principles.map((p, i) => (
                <li key={p.number} className="border-b border-[#f4efe4]/12">
                  <Reveal delay={i * 0.05} y={12}>
                    <div className="grid grid-cols-[48px_1fr] gap-4 py-7 md:grid-cols-[80px_1fr] md:gap-6 md:py-9">
                      <span className="font-serif text-[1.7rem] italic leading-none text-[#3ee6c4]/80 md:text-[2rem]">
                        {p.number}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.025em] text-[#f7f3ea] md:text-[1.65rem]">
                          {p.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-[15px] leading-[1.75] text-[#f4efe4]/65">
                          {p.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
