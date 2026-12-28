import type { ReactNode } from 'react'

type SectionHeaderProps = {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  dark?: boolean
  align?: 'split' | 'stack'
}

export default function SectionHeader({
  index,
  label,
  title,
  intro,
  dark = false,
  align = 'split',
}: SectionHeaderProps) {
  return (
    <div className={dark ? 'text-white' : 'text-ink'}>
      <div className="flex items-center gap-3">
        <span
          className={`mono-label ${dark ? 'text-signal' : 'text-teal-dark'}`}
        >
          {index}
        </span>
        <span
          className={`h-px w-8 ${dark ? 'bg-white/25' : 'bg-ink/20'}`}
          aria-hidden="true"
        />
        <span className={`mono-label ${dark ? 'text-white/55' : 'text-ink-mute'}`}>
          {label}
        </span>
      </div>

      <div
        className={
          align === 'split'
            ? 'mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12'
            : 'mt-6'
        }
      >
        <h2 className={`display-lg ${align === 'split' ? 'lg:col-span-7' : 'max-w-4xl'}`}>
          {title}
        </h2>
        {intro && (
          <div
            className={`text-[16px] leading-[1.7] ${
              dark ? 'text-white/65' : 'text-ink-soft'
            } ${align === 'split' ? 'lg:col-span-5 lg:pt-2' : 'mt-6 max-w-2xl'}`}
          >
            {intro}
          </div>
        )}
      </div>
    </div>
  )
}
