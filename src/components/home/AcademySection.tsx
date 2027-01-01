import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import SectionHeader from '@/components/ui/SectionHeader'
import { TAIQON_ACADEMY_URL } from '@/content/site'

const programmes = [
  {
    name: 'Vibe Coding — Software Development',
    blurb: 'Build working software with the help of AI tools.',
  },
  {
    name: 'AI-Powered Digital Marketing',
    blurb: 'Plan, run and measure campaigns using AI.',
  },
  {
    name: 'AI for Everyone',
    blurb: 'Understand AI and use it in daily work. No coding background needed.',
  },
  {
    name: 'Practical AI',
    blurb: 'Apply AI tools to real workplace tasks.',
  },
  {
    name: 'AI for Engineers',
    blurb: 'Build AI features into software products.',
  },
  {
    name: 'Entrepreneurship',
    blurb: 'Turn an idea into a business plan you can test.',
  },
]

export default function AcademySection() {
  return (
    <section className="section-pad border-b border-line bg-mist">
      <Container>
        <SectionHeader
          index="05"
          label="Taiqon Academy"
          title="Learn skills you can use at work."
          intro={
            <p>
              Practical courses from Taiqon Academy for students, professionals
              and company teams.
            </p>
          }
        />

        <Reveal delay={0.06} className="mt-14 md:mt-20">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p) => (
              <div key={p.name} className="bg-cream p-6 md:p-7">
                <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-ink">
                  {p.name}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-ink-soft">{p.blurb}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <a
              href={TAIQON_ACADEMY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit taiqonacademy.com
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
