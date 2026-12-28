import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { metrics } from '@/content/site'

export default function ProofBand() {
  return (
    <section className="border-b border-line bg-cream py-12 md:py-16">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`px-1 md:px-7 ${
                  i % 2 === 1 ? 'border-l border-line' : ''
                } ${i > 0 ? 'lg:border-l lg:border-line' : 'lg:pl-0'} ${
                  i >= 2 ? 'pt-2 lg:pt-0' : ''
                }`}
              >
                <p className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.045em] text-ink">
                  {m.value}
                </p>
                <p className="mt-4 text-[14px] font-medium text-ink">{m.label}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-mute">{m.note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
