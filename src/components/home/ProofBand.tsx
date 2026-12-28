import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { metrics } from '@/content/site'

export default function ProofBand() {
  return (
    <section className="border-b border-line bg-cream py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="mono-label text-ink-mute">TAIQON in numbers</p>
            <div className="mt-10 grid w-full grid-cols-2 gap-y-10 lg:grid-cols-4">
              {metrics.map((m, i) => (
                <div
                  key={m.label}
                  className={`px-4 md:px-7 ${
                    i % 2 === 1 ? 'border-l border-line' : ''
                  } ${i > 0 ? 'lg:border-l lg:border-line' : ''}`}
                >
                  <p className="font-display text-[clamp(2.7rem,5vw,4.6rem)] font-semibold leading-none tracking-[-0.05em] text-ink">
                    {m.value}
                  </p>
                  <p className="mt-4 text-[14px] font-medium text-ink">{m.label}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-mute">{m.note}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
