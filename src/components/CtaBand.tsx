import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Reveal from '@/components/ui/Reveal'
import { site } from '@/content/site'

export default function CtaBand() {
  return (
    <section className="paper-grid relative overflow-hidden border-b border-line">
      <Container className="py-20 md:py-28">
        <div className="flex items-center gap-3">
          <span className="mono-label text-teal-dark">Next step</span>
          <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
          <span className="mono-label text-ink-mute">From blueprint to production</span>
        </div>

        <Reveal>
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
            <h2 className="font-display font-semibold leading-[0.95] tracking-[-0.045em] text-ink text-[clamp(2.85rem,7.4vw,6.6rem)] lg:col-span-8">
              Let&apos;s build something
              <br />
              <span className="text-teal-dark">that runs.</span>
            </h2>

            <div className="flex flex-col justify-end lg:col-span-4">
              <p className="max-w-sm text-[16px] leading-[1.7] text-ink-soft">
                Tell us what you are trying to build or fix. We will reply within one
                business day with next steps, not a sales deck.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Start a project
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>
                <a href={`mailto:${site.email}`} className="link-arrow text-[13.5px]">
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <span className="mono-label text-ink-mute">Dubai · Kerala · Remote</span>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 text-[14px] font-medium text-ink transition-colors hover:text-teal-dark"
            >
              Start a conversation
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-all duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
