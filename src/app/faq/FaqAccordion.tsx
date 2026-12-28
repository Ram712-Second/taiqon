'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { faqs } from '@/content/site'

export default function FaqAccordion() {
  const [open, setOpen] = useState<string | null>('How do projects usually start?')

  return (
    <div className="space-y-14">
      {faqs.map((group) => (
        <div key={group.category}>
          <p className="mono-label border-b border-ink/20 pb-4 text-teal-dark">{group.category}</p>
          <div>
            {group.items.map((item) => {
              const isOpen = open === item.q
              return (
                <div key={item.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.q)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-[16px] font-medium leading-snug text-ink md:text-[17px]">
                      {item.q}
                    </span>
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] border border-line text-ink-mute">
                      {isOpen ? <Minus size={13} strokeWidth={1.75} /> : <Plus size={13} strokeWidth={1.75} />}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-6 pr-10 text-[15px] leading-[1.75] text-ink-soft">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
