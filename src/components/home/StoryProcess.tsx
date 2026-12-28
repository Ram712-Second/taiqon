import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import FlowArt, { FlowSection } from '@/components/ui/story-scroll'
import { processSteps } from '@/content/site'

const storySteps = [
  {
    ...processSteps[0],
    big: ['Start with', 'the problem.'],
    background: '#ff6a45',
    color: '#0e1f1a',
  },
  {
    ...processSteps[1],
    big: ['Design the', 'whole system.'],
    background: '#041512',
    color: '#f7f3eb',
  },
  {
    ...processSteps[2],
    big: ['Ship working', 'software.'],
    background: '#f7f3eb',
    color: '#0e1f1a',
  },
  {
    ...processSteps[3],
    big: ['Launch with', 'confidence.'],
    background: '#3ee6c4',
    color: '#0e1f1a',
  },
  {
    ...processSteps[4],
    big: ['Keep it', 'running.'],
    background: '#f4c95d',
    color: '#0e1f1a',
  },
]

export default function StoryProcess() {
  return (
    <div id="process" className="relative scroll-mt-20">
      <FlowArt aria-label="How TAIQON works: from brief to production">
        {storySteps.map((step, i) => (
          <FlowSection
            key={step.number}
            aria-label={`${step.number} — ${step.title}`}
            style={{ backgroundColor: step.background, color: step.color }}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="mono-label text-[10px] opacity-70 sm:text-[11px]">
                02 — How we work
              </p>
              <p className="mono-label text-[10px] opacity-50 sm:text-[11px]">
                Stage {step.number} / 0{storySteps.length}
              </p>
            </div>

            <hr className="border-0 border-t border-current opacity-20" />

            <div>
              <p className="mono-label mb-4 text-[10px] opacity-60 sm:text-[11px]">
                {step.title}
              </p>
              <h2 className="font-display font-semibold uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(2.2rem,10.5vw,10.5rem)]">
                {step.big[0]}
                <br />
                {step.big[1]}
              </h2>
            </div>

            <hr className="border-0 border-t border-current opacity-20" />

            <p className="max-w-[46ch] text-[clamp(1.05rem,2vw,1.8rem)] leading-[1.35] tracking-[-0.01em] opacity-90">
              {step.summary}
            </p>

            <hr className="border-0 border-t border-current opacity-20" />

            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-wrap gap-x-10 gap-y-4">
                {step.deliverables.map((d, idx) => (
                  <div key={d} className="min-w-[150px] max-w-[240px] flex-1">
                    <p className="mono-label mb-2 text-[9px] opacity-55">
                      0{idx + 1} / Deliverable
                    </p>
                    <p className="text-[clamp(0.95rem,1.25vw,1.1rem)] leading-relaxed opacity-85">
                      {d}
                    </p>
                  </div>
                ))}
              </div>

              {i === storySteps.length - 1 && (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 border-b border-current/40 pb-1.5 text-[clamp(1rem,1.4vw,1.2rem)] font-medium transition-opacity hover:opacity-70"
                >
                  Start a project
                  <ArrowUpRight size={18} strokeWidth={1.75} />
                </Link>
              )}
            </div>
          </FlowSection>
        ))}
      </FlowArt>
    </div>
  )
}
