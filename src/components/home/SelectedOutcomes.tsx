import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { caseStudies } from '@/content/site'

export default function SelectedOutcomes() {
  return (
    <section id="outcomes" className="border-b border-line bg-mist py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="mono-label text-ember">04</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">Selected outcomes</span>
            </div>
            <h2 className="mt-7 font-display font-semibold leading-[1.02] tracking-[-0.045em] text-ink text-[clamp(2.3rem,5vw,4rem)]">
              Systems in production,
              <br />
              not <span className="text-teal-dark">slideware.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.75] text-ink-soft">
              A snapshot of recent engagements across customer operations, logistics and
              education. Client names are withheld under NDA — the numbers are measured in
              production.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 border-t border-ink/20 md:mt-20">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug} delay={i * 0.05} y={12}>
              <article className="grid grid-cols-1 gap-6 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <div className="md:col-span-3">
                  <p className="mono-label text-teal-dark">
                    {String(i + 1).padStart(2, '0')} — {study.sector}
                  </p>
                  <p className="mono-label mt-2 text-ink-mute">{study.year}</p>
                </div>

                <div className="md:col-span-5">
                  <h3 className="font-display text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink md:text-[1.85rem]">
                    {study.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-[1.75] text-ink-soft">
                    {study.summary}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <dl className="grid grid-cols-3 gap-4 border-t border-line pt-5 md:border-t-0 md:pt-0">
                    {study.outcomes.map((outcome) => (
                      <div key={outcome.label} className="flex flex-col-reverse gap-2">
                        <dt className="text-[12px] leading-snug text-ink-mute">
                          {outcome.label}
                        </dt>
                        <dd className="font-display text-[1.65rem] font-semibold leading-none tracking-[-0.04em] text-teal-dark md:text-[1.95rem]">
                          {outcome.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex justify-center">
            <Link href="/contact" className="link-arrow">
              Discuss a similar engagement
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
