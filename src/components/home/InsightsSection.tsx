import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'

const upcoming = [
  {
    title: 'Website or mobile app: which does your business need first?',
    blurb: 'How to choose based on your customers and budget.',
  },
  {
    title: 'Where AI can save your team time',
    blurb: 'Simple tasks worth automating, and what to check first.',
  },
  {
    title: 'What happens in a security test?',
    blurb: 'What VAPT covers and what you receive at the end.',
  },
  {
    title: 'Marketing numbers that matter',
    blurb: 'Why leads and sales tell you more than likes.',
  },
]

export default function InsightsSection() {
  return (
    <section className="border-b border-line bg-cream py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="border-t border-ink/15 pt-5">
            <div className="flex items-center gap-3">
              <span className="mono-label text-ember">04</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="mono-label text-ink-mute">Insights</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <h2 className="font-display font-semibold leading-[0.95] tracking-[-0.045em] text-ink text-[clamp(2.5rem,5.6vw,4.9rem)] lg:col-span-7">
                Notes from the
                <br />
                <span className="font-serif font-normal italic tracking-[-0.015em] text-teal-dark">
                  engineering floor.
                </span>
              </h2>

              <div className="flex flex-col justify-end gap-5 lg:col-span-5 lg:pb-1">
                <p className="max-w-md text-[16px] leading-[1.75] text-ink-soft">
                  Practical advice on software, AI, security and marketing, written
                  for business owners and their teams.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-14 md:mt-20">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((post, i) => (
              <div key={post.title} className="flex h-full flex-col bg-cream p-6">
                <div className="flex items-center justify-between">
                  <span className="mono-label text-teal-dark">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mono-label text-ember">Coming soon</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold leading-[1.16] tracking-[-0.03em] text-ink">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-ink-soft">
                  {post.blurb}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
