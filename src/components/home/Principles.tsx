import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { principles } from '@/content/site'

export default function Principles() {
  return (
    <section className="border-b border-line bg-paper py-20 md:py-28">
      <Container>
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
