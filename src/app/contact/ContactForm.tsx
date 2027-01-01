'use client'

import { useState } from 'react'
import { AlertCircle, ArrowUpRight, Check } from 'lucide-react'
import { capabilities, site } from '@/content/site'

const budgets = ['Not sure yet', 'Under $10k', '$10k – $30k', '$30k – $75k', '$75k+']

type FormState = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidPhone(value: string) {
  const trimmed = value.trim()
  if (!/^[+()\-\s\d]+$/.test(trimmed)) return false
  return (trimmed.match(/\d/g)?.length ?? 0) >= 7
}

function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) errors.email = 'Please enter your work email.'
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (form.phone.trim() && !isValidPhone(form.phone))
    errors.phone = 'Please enter a valid phone number, e.g. +971 50 123 4567.'
  if (!form.message.trim()) errors.message = 'Please add a few words about your project.'
  return errors
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [botcheck, setBotcheck] = useState(false)

  function update(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((prev) => {
      if (!(field in prev)) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
    setFailed(false)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending || submitted) return

    const nextErrors = validate(form)
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0] as keyof FormState | undefined
    if (firstError) {
      document.getElementById(firstError)?.focus()
      return
    }

    // Honeypot: submissions that fill the hidden botcheck field are dropped
    // without ever reaching Web3Forms or our Google Sheet.
    if (botcheck) {
      setSubmitted(true)
      return
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
    const sheetUrl = process.env.NEXT_PUBLIC_SHEET_URL
    if (!accessKey && !sheetUrl) {
      setFailed(true)
      return
    }

    setSending(true)
    setFailed(false)

    // Each destination is delivered to independently: a failure — or a missing
    // key — on one side never stops the other. The enquiry counts as sent when
    // at least one destination confirms.
    const sendToWeb3Forms = async (): Promise<boolean> => {
      if (!accessKey) return false
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `Project enquiry — ${form.service || 'General'}`,
            name: form.name,
            email: form.email,
            phone: form.phone,
            company: form.company,
            service: form.service,
            budget: form.budget,
            message: form.message,
          }),
        })
        const data = (await res.json().catch(() => null)) as { success?: boolean } | null
        return Boolean(res.ok && data?.success)
      } catch {
        return false
      }
    }

    const sendToSheet = async (): Promise<boolean> => {
      if (!sheetUrl) return false
      try {
        const res = await fetch(sheetUrl, {
          method: 'POST',
          body: new URLSearchParams({
            name: form.name,
            email: form.email,
            phone: form.phone,
            company: form.company,
            service: form.service,
            budget: form.budget,
            message: form.message,
            botcheck: botcheck ? 'on' : '',
          }),
        })
        return res.ok
      } catch {
        return false
      }
    }

    const [web3formsOk, sheetOk] = await Promise.all([sendToWeb3Forms(), sendToSheet()])
    if (web3formsOk || sheetOk) setSubmitted(true)
    else setFailed(true)
    setSending(false)
  }

  if (submitted) {
    return (
      <div role="status" className="rounded-[6px] border border-line bg-mist p-8 md:p-10">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-teal/40 bg-cream text-teal-dark">
          <Check size={17} strokeWidth={1.75} />
        </span>
        <h3 className="display-md mt-6 text-ink">Thank you — your enquiry has been sent.</h3>
        <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink-soft">
          A senior engineer reads every enquiry and replies within 8 working hours.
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
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {failed && (
        <div
          role="alert"
          className="rounded-[6px] border border-line bg-mist p-5 md:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-ember/40 bg-cream text-ember">
                <AlertCircle size={16} strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-ink">
                  Your enquiry wasn&rsquo;t sent
                </h3>
                <p className="mt-1.5 max-w-md text-[13.5px] leading-[1.6] text-ink-soft">
                  Something went wrong on our side. Your details are kept below
                  &mdash; please email us directly at{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-teal-dark underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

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
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="field"
            placeholder="Your full name"
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-2 text-[13px] font-medium text-ember">
              {errors.name}
            </p>
          )}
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
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="field"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-2 text-[13px] font-medium text-ember">
              {errors.email}
            </p>
          )}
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
            className="field appearance-none bg-cream"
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className="mono-label mb-2 block text-ink-mute">
            Indicative budget
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => update('budget', e.target.value)}
            className="field appearance-none bg-cream"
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
          <label htmlFor="phone" className="mono-label mb-2 block text-ink-mute">
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className="field"
            placeholder="+971 …"
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="mt-2 text-[13px] font-medium text-ember">
              {errors.phone}
            </p>
          )}
        </div>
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
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="field resize-y"
          placeholder="What are you trying to build or fix? Include any deadlines or constraints."
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-2 text-[13px] font-medium text-ember">
            {errors.message}
          </p>
        )}
      </div>

      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="max-w-xs text-[12.5px] leading-relaxed text-ink-mute">
          We reply within 8 working hours. Your details are only used to respond to this enquiry.
        </p>
        <button type="submit" disabled={sending} className="btn btn-primary">
          {sending ? 'Sending…' : 'Send enquiry'}
          <ArrowUpRight size={16} strokeWidth={1.75} />
        </button>
      </div>
    </form>
  )
}
