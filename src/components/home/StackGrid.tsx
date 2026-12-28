import Container from '@/components/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import Reveal from '@/components/ui/Reveal'
import { stackGroups } from '@/content/site'

export default function StackGrid() {
  return (
    <section className="section-pad border-b border-line bg-mist">
      <Container>
        <SectionHeader
          index="04"
          label="Stack"
          title={
            <>
              Tools we know
              <br />
              in production.
            </>
          }
          intro={
            <p>
              We are deliberate about technology choices. These are the tools our team uses
              daily, chosen for maintainability and the availability of talent in your market.
            </p>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {stackGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.05}>
              <div className="border-t border-ink/20 pt-5">
                <p className="mono-label text-teal-dark">{group.label}</p>
                <ul className="mt-5">
                  {group.items.map((item, idx) => (
                    <li
                      key={item}
                      className={`flex items-center justify-between py-3 ${
                        idx !== group.items.length - 1 ? 'border-b border-line' : ''
                      }`}
                    >
                      <span className="font-display text-[1.2rem] font-medium tracking-[-0.02em] text-ink">
                        {item}
                      </span>
                      <span className="font-mono text-[10px] text-ink-mute/70">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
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
