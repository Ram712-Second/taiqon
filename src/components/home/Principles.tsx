import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { principles } from '@/content/site'

export default function Principles() {
  return (
    <section className="border-b border-line bg-paper py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="mono-label text-ember">03</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">Operating principles</span>
            </div>
            <h2 className="mt-7 font-display font-semibold leading-[1.02] tracking-[-0.045em] text-ink text-[clamp(2.3rem,5vw,4rem)]">
              How we hold ourselves to the work.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.75] text-ink-soft">
              These are not values on a wall. They are the commitments we make at kickoff and
              are held to at every review.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-0 md:mt-20 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.number} delay={i * 0.05} y={12}>
              <div className="border-t border-ink/15 py-8 md:py-10">
                <div className="flex items-baseline gap-4">
                  <span className="mono-label text-teal-dark">{p.number}</span>
                  <h3 className="font-display text-[1.55rem] font-semibold tracking-[-0.025em] text-ink">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-4 max-w-lg pl-[36px] text-[15px] leading-[1.75] text-ink-soft">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
