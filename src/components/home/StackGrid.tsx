import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { stackGroups } from '@/content/site'

export default function StackGrid() {
  return (
    <section className="border-b border-line bg-mist py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="mono-label text-ember">04</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">Stack</span>
            </div>
            <h2 className="mt-7 font-display font-semibold leading-[1.02] tracking-[-0.045em] text-ink text-[clamp(2.3rem,5vw,4rem)]">
              Tools we know in production.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.75] text-ink-soft">
              We are deliberate about technology choices. These are the tools our team uses
              daily, chosen for maintainability and the availability of talent in your market.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {stackGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.05}>
              <div className="h-full rounded-[22px] border border-ink/[0.06] bg-cream p-6 md:p-7">
                <p className="mono-label text-teal-dark">{group.label}</p>
                <ul className="mt-6 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-ink/10 bg-white/45 px-4 py-2.5 text-center font-display text-[15px] font-medium tracking-[-0.01em] text-ink"
                    >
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
  )
}
