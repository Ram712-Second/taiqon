import type { ReactNode } from 'react'
import Container from '@/components/Container'

type PageHeroProps = {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  meta?: { label: string; value: string }[]
}

export default function PageHero({ index, label, title, intro, meta }: PageHeroProps) {
  return (
    <section
      className="relative overflow-hidden border-b border-[#f7f3eb]/10 pt-[calc(var(--header-h)+4rem)] pb-16 text-[#f7f3eb] md:pt-[calc(var(--header-h)+6rem)] md:pb-24"
      style={{
        background:
          'radial-gradient(50% 78% at 88% 6%, rgba(62,230,196,0.15) 0%, rgba(7,19,15,0) 64%), radial-gradient(48% 72% at 10% 96%, rgba(244,201,93,0.11) 0%, rgba(7,19,15,0) 68%), linear-gradient(180deg, #07130f 0%, #0b211b 52%, #06120f 100%)',
      }}
    >
      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(247,243,235,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,243,235,0.05) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 55% 35%, black 25%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 85% 80% at 55% 35%, black 25%, transparent 100%)',
        }}
      />

      <Container className="relative z-10">
        <div className="flex items-center gap-3">
          <span className="mono-label text-ember">{index}</span>
          <span className="h-px w-8 bg-[#f7f3eb]/20" aria-hidden="true" />
          <span className="mono-label text-[#f7f3eb]/45">{label}</span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <h1 className="display-xl max-w-5xl text-[#f7f3eb] lg:col-span-8 [&_.text-teal-dark]:font-serif [&_.text-teal-dark]:font-normal [&_.text-teal-dark]:italic [&_.text-teal-dark]:tracking-[-0.01em] [&_.text-teal-dark]:text-signal">
            {title}
          </h1>
          {intro && (
            <div className="max-w-xl text-[16.5px] leading-[1.7] text-[#f7f3eb]/65 lg:col-span-4 lg:self-end">
              {intro}
            </div>
          )}
        </div>

        {meta && meta.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-[#f7f3eb]/10 bg-[#f7f3eb]/10 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="bg-[#081713] px-5 py-4">
                <dt className="mono-label text-[#f7f3eb]/40">{m.label}</dt>
                <dd className="mt-2 font-display text-lg font-medium text-[#f7f3eb]">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  )
}
