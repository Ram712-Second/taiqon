import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import FlowArt, { FlowSection } from '@/components/ui/story-scroll'
import { processSteps } from '@/content/site'

const storySteps = [
  {
    ...processSteps[0],
    big: ['Start with', 'the problem.'],
    background: '#fcf6ec',
    color: '#1b211b',
  },
  {
    ...processSteps[1],
    big: ['Design the', 'whole system.'],
    background: '#101f19',
    color: '#fcf6ec',
  },
  {
    ...processSteps[2],
    big: ['Ship working', 'software.'],
    background: '#efe6d8',
    color: '#1b211b',
  },
  {
    ...processSteps[3],
    big: ['Launch with', 'confidence.'],
    background: '#e8b64d',
    color: '#1b211b',
  },
  {
    ...processSteps[4],
    big: ['Keep it', 'running.'],
    background: '#101f19',
    color: '#fcf6ec',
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
              <p className="mono-label text-[10px] opacity-65 sm:text-[11px]">
                02 — How we work
              </p>
              <p className="mono-label text-[10px] opacity-45 sm:text-[11px]">
                Stage {step.number} / 0{storySteps.length}
              </p>
            </div>

            <hr className="border-0 border-t border-current opacity-15" />

            <div>
              <p className="mono-label mb-4 text-[10px] opacity-55 sm:text-[11px]">
                {step.title}
              </p>
              <h2 className="font-display font-semibold leading-[0.92] tracking-[-0.045em] text-[clamp(2.6rem,9.4vw,9.4rem)]">
                {step.big[0]}
                <br />
                {step.big[1]}
              </h2>
            </div>

            <hr className="border-0 border-t border-current opacity-15" />

            <p className="max-w-[44ch] text-[clamp(1.05rem,1.9vw,1.7rem)] leading-[1.4] tracking-[-0.015em] opacity-85">
              {step.summary}
            </p>

            <hr className="border-0 border-t border-current opacity-15" />

            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-wrap gap-x-10 gap-y-4">
                {step.deliverables.map((d, idx) => (
                  <div key={d} className="min-w-[150px] max-w-[240px] flex-1">
                    <p className="mono-label mb-2 text-[9px] opacity-50">
                      0{idx + 1} / Deliverable
                    </p>
                    <p className="text-[clamp(0.95rem,1.2vw,1.1rem)] leading-relaxed opacity-85">
                      {d}
                    </p>
                  </div>
                ))}
              </div>

              {i === storySteps.length - 1 && (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-[4px] border border-current/40 px-6 py-3 text-[14px] font-medium transition-colors hover:bg-current/10"
                >
                  Start a project
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </Link>
              )}
            </div>
          </FlowSection>
        ))}
      </FlowArt>
    </div>
  )
}
