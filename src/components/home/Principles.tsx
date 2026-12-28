import Container from '@/components/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import Reveal from '@/components/ui/Reveal'
import { principles } from '@/content/site'

export default function Principles() {
  return (
    <section className="section-pad border-b border-line bg-paper">
      <Container>
        <SectionHeader
          index="03"
          label="Operating principles"
          title={
            <>
              How we hold
              <br />
              ourselves to the work.
            </>
          }
          intro={
            <p>
              These are not values on a wall. They are the commitments we make at kickoff
              and are held to at every review.
            </p>
          }
        />

        <div className="mt-14 border-t border-ink/20 md:mt-20">
          {principles.map((p, i) => (
            <Reveal key={p.number} delay={i * 0.05} y={12}>
              <div className="grid grid-cols-1 gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-9">
                <span className="mono-label pt-1 text-teal-dark md:col-span-1">{p.number}</span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink md:col-span-4 md:text-[1.75rem]">
                  {p.title}
                </h3>
                <p className="max-w-xl text-[15.5px] leading-[1.7] text-ink-soft md:col-span-7">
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
