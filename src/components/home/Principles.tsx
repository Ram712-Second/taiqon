import Image from 'next/image'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { principles } from '@/content/site'

export default function Principles() {
  return (
    <section
      className="relative border-b border-line text-ink"
      style={{
        background:
          'radial-gradient(46% 58% at 88% 6%, rgba(62,230,196,0.13) 0%, rgba(251,247,239,0) 64%), radial-gradient(40% 52% at 4% 96%, rgba(244,201,93,0.14) 0%, rgba(251,247,239,0) 70%), linear-gradient(180deg, #fdfaf3 0%, #faf5ea 100%)',
      }}
    >
      {/* Decorative layers live in their own clipping wrapper — keeping overflow off the
          section itself so the sticky left column can pin while the principles scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Blueprint grid — quiet texture so the cream section isn't flat */}
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(27,33,27,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,33,27,0.05) 1px, transparent 1px)',
            backgroundSize: '76px 76px',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 85% at 66% 42%, black 12%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 85% 85% at 66% 42%, black 12%, transparent 100%)',
          }}
        />

        {/* Faint skyline watermark along the bottom */}
        <div className="absolute inset-x-0 bottom-0 h-[58%] opacity-[0.1]">
          <Image
            src="/dubai-skyline.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom"
            style={{ filter: 'grayscale(1) contrast(1.25)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #faf5ea 0%, rgba(250,245,234,0.35) 48%, rgba(250,245,234,0.55) 100%)',
            }}
          />
        </div>
      </div>

      <Container className="relative z-10 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="border-t border-ink/15 pt-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="mono-label text-ember">03</span>
                <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
                <span className="mono-label text-ink-mute">Operating principles</span>
              </div>
              <h2 className="mt-7 font-display font-semibold leading-[0.98] tracking-[-0.045em] text-ink text-[clamp(2.3rem,4.6vw,4.1rem)]">
                How we hold
                <br />
                ourselves to the{' '}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-teal-dark">
                  work.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-[1.75] text-ink-soft">
                These are not values on a wall. They are the commitments we make at kickoff and
                are held to at every review.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-ink/15">
              {principles.map((p, i) => (
                <li key={p.number} className="border-b border-ink/12">
                  <Reveal delay={i * 0.05} y={12}>
                    <div className="grid grid-cols-[48px_1fr] gap-4 py-7 md:grid-cols-[80px_1fr] md:gap-6 md:py-9">
                      <span className="font-serif text-[1.7rem] italic leading-none text-teal-dark/80 md:text-[2rem]">
                        {p.number}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.025em] text-ink md:text-[1.65rem]">
                          {p.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-[15px] leading-[1.75] text-ink-soft">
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
