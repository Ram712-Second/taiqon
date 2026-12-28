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
      className="relative overflow-hidden border-b border-white/10 pt-[calc(var(--header-h)+4rem)] pb-16 text-white md:pt-[calc(var(--header-h)+6rem)] md:pb-24"
      style={{
        background:
          'radial-gradient(65% 85% at 82% 18%, rgba(44,140,172,0.28) 0%, rgba(6,24,42,0) 62%), #06182a',
      }}
    >
      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 55% 35%, black 25%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 85% 80% at 55% 35%, black 25%, transparent 100%)',
        }}
      />

      <Container className="relative z-10">
        <div className="flex items-center gap-3">
          <span className="mono-label text-signal">{index}</span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span className="mono-label text-white/45">{label}</span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <h1 className="display-xl max-w-5xl text-white lg:col-span-8 [&_.text-teal-dark]:text-signal">
            {title}
          </h1>
          {intro && (
            <div className="max-w-xl text-[16.5px] leading-[1.7] text-white/65 lg:col-span-4 lg:self-end">
              {intro}
            </div>
          )}
        </div>

        {meta && meta.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-white/10 bg-white/10 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="bg-[#0a2136] px-5 py-4">
                <dt className="mono-label text-white/40">{m.label}</dt>
                <dd className="mt-2 font-display text-lg font-medium text-white">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  )
}
