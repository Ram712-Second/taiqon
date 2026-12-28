'use client'

import { useEffect, useRef, useState } from 'react'
import Container from '@/components/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import { processSteps } from '@/content/site'

export default function ProcessSticky() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            if (!Number.isNaN(idx)) setActive(idx)
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const current = processSteps[active]

  return (
    <section id="process" className="section-pad scroll-mt-20 border-b border-line bg-mist">
      <Container>
        <SectionHeader
          index="02"
          label="How we work"
          title={
            <>
              From brief to
              <br />
              production.
            </>
          }
          intro={
            <p>
              A delivery process built around working software and visible decisions. You
              know what is being built, why, and when it ships.
            </p>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="flex items-end gap-5">
                <span className="font-display text-[7.5rem] font-semibold leading-[0.8] tracking-[-0.06em] text-teal-dark">
                  {current.number}
                </span>
                <div className="pb-2">
                  <p className="mono-label text-ink-mute">Current stage</p>
                  <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                    {current.title}
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                {current.summary}
              </p>

              <div className="mt-8 max-w-md border-t border-line pt-5">
                <p className="mono-label text-ink-mute">Deliverables</p>
                <ul className="mt-3 space-y-2">
                  {current.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-[14px] text-ink">
                      <span className="h-1 w-1 bg-teal" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 max-w-md">
                <div className="h-px w-full bg-line">
                  <div
                    className="h-px bg-ink transition-[width] duration-500 ease-out"
                    style={{ width: `${((active + 1) / processSteps.length) * 100}%` }}
                  />
                </div>
                <div className="mt-3 flex justify-between">
                  {processSteps.map((s, i) => (
                    <span
                      key={s.number}
                      className={`mono-label text-[10px] transition-colors ${
                        i <= active ? 'text-ink' : 'text-ink-mute/60'
                      }`}
                    >
                      {s.number}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {processSteps.map((step, i) => (
              <div
                key={step.number}
                data-index={i}
                ref={(el) => {
                  stepRefs.current[i] = el
                }}
                className={`flex min-h-[46vh] flex-col justify-center border-t py-10 transition-opacity duration-300 lg:min-h-[56vh] ${
                  i === active ? 'border-ink/25 opacity-100' : 'border-line opacity-50'
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="mono-label text-teal-dark">{step.number}</span>
                  <h3 className="display-md text-ink">{step.title}</h3>
                </div>
                <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-ink-soft">
                  {step.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  {step.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-[13px] text-ink-soft">
                      <span className="h-1 w-1 bg-teal" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
