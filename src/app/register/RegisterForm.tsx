'use client'

import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { programmes, site } from '@/content/site'

export default function RegisterForm({ initialProgramme }: { initialProgramme?: string }) {
  const validInitial = programmes.some((p) => p.slug === initialProgramme)
    ? initialProgramme!
    : ''
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    programme: validInitial,
    mode: 'Online',
    level: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const programme = programmes.find((p) => p.slug === form.programme)
    const subject = encodeURIComponent(
      `Training registration — ${programme?.title ?? 'Programme enquiry'}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        form.phone ? `Phone: ${form.phone}` : '',
        `Programme: ${programme?.title ?? 'Not selected'}`,
        `Mode: ${form.mode}`,
        form.level ? `Current level: ${form.level}` : '',
        '',
        form.message,
      ]
        .filter(Boolean)
        .join('\n')
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="p-8 md:p-10">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-teal/40 bg-white text-teal-dark">
          <Check size={17} strokeWidth={1.75} />
        </span>
        <h3 className="display-md mt-6 text-ink">Registration request ready to send.</h3>
        <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
          Your email client should open with the details pre-filled. If it did not, email{' '}
          <a href={`mailto:${site.email}`} className="text-teal-dark underline underline-offset-4">
            {site.email}
          </a>{' '}
          with your programme and preferred mode.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="btn btn-outline mt-7">
          Edit details
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mono-label mb-2 block text-ink-mute">
            Full name *
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="field"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mono-label mb-2 block text-ink-mute">
            Email *
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="field"
            placeholder="you@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mono-label mb-2 block text-ink-mute">
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className="field"
            placeholder="+971 ..."
          />
        </div>
        <div>
          <label htmlFor="programme" className="mono-label mb-2 block text-ink-mute">
            Programme *
          </label>
          <select
            id="programme"
            required
            value={form.programme}
            onChange={(e) => update('programme', e.target.value)}
            className="field appearance-none"
          >
            <option value="">Select a programme</option>
            {programmes.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title} · {p.duration}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="mode" className="mono-label mb-2 block text-ink-mute">
            Preferred mode
          </label>
          <select
            id="mode"
            value={form.mode}
            onChange={(e) => update('mode', e.target.value)}
            className="field appearance-none"
          >
            <option>Online</option>
            <option>Dubai (on-site)</option>
            <option>Kerala (on-site)</option>
          </select>
        </div>
        <div>
          <label htmlFor="level" className="mono-label mb-2 block text-ink-mute">
            Current experience
          </label>
          <select
            id="level"
            value={form.level}
            onChange={(e) => update('level', e.target.value)}
            className="field appearance-none"
          >
            <option value="">Select level</option>
            <option>Student / graduate</option>
            <option>Working professional</option>
            <option>Team / corporate cohort</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mono-label mb-2 block text-ink-mute">
          Anything we should know?
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          className="field resize-y"
          placeholder="Preferred start date, team size or background."
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="max-w-xs text-[12.5px] leading-relaxed text-ink-mute">
          Submitting opens your email client with the registration details pre-filled.
        </p>
        <button type="submit" className="btn btn-primary">
          Request a seat
          <ArrowUpRight size={16} strokeWidth={1.75} />
        </button>
      </div>
    </form>
  )
}
