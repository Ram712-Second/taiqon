'use client'

import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { capabilities, site } from '@/content/site'

const budgets = ['Not sure yet', 'Under $10k', '$10k – $30k', '$30k – $75k', '$75k+']

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = encodeURIComponent(`Project enquiry — ${form.service || 'General'}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        form.company ? `Company: ${form.company}` : '',
        form.service ? `Service: ${form.service}` : '',
        form.budget ? `Budget: ${form.budget}` : '',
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
      <div className="rounded-[6px] border border-line bg-mist p-8 md:p-10">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-teal/40 bg-white text-teal-dark">
          <Check size={17} strokeWidth={1.75} />
        </span>
        <h3 className="display-md mt-6 text-ink">Your email client should now be open.</h3>
        <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
          The enquiry is pre-filled and ready to send. If nothing opened, email us directly
          at{' '}
          <a href={`mailto:${site.email}`} className="text-teal-dark underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn btn-outline mt-7"
        >
          Write another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mono-label mb-2 block text-ink-mute">
            Name *
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="field"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mono-label mb-2 block text-ink-mute">
            Work email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="field"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mono-label mb-2 block text-ink-mute">
            Company
          </label>
          <input
            id="company"
            name="company"
            value={form.company}
            onChange={(e) => update('company', e.target.value)}
            className="field"
            placeholder="Organisation name"
          />
        </div>
        <div>
          <label htmlFor="service" className="mono-label mb-2 block text-ink-mute">
            What do you need?
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => update('service', e.target.value)}
            className="field appearance-none bg-white"
          >
            <option value="">Select a service</option>
            {capabilities.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="mono-label mb-2 block text-ink-mute">
          Indicative budget
        </label>
        <select
          id="budget"
          name="budget"
          value={form.budget}
          onChange={(e) => update('budget', e.target.value)}
          className="field appearance-none bg-white"
        >
          <option value="">Select a range</option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mono-label mb-2 block text-ink-mute">
          Project details *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          className="field resize-y"
          placeholder="What are you trying to build or fix? Include any deadlines or constraints."
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="max-w-xs text-[12.5px] leading-relaxed text-ink-mute">
          We reply within one business day. Your details are only used to respond to this enquiry.
        </p>
        <button type="submit" className="btn btn-primary">
          Send enquiry
          <ArrowUpRight size={16} strokeWidth={1.75} />
        </button>
      </div>
    </form>
  )
}
