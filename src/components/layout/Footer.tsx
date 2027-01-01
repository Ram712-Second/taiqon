import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import { site, trainingAreas } from '@/content/site'

const academyProgrammes = trainingAreas.flatMap((area) => area.programmes)

const companyLinks = [
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Insights', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]
// Homepage service list — same destinations as the Services page anchors
const serviceLinks = [
  { label: 'Software Development', href: '/services#software-development' },
  { label: 'AI Engineering', href: '/services#ai-engineering' },
  { label: 'Cloud & Data', href: '/services#cloud-data' },
  { label: 'Cybersecurity (VAPT)', href: '/services#cybersecurity' },
  { label: 'Digital Marketing', href: '/services#digital-growth' },
  { label: 'Training', href: '/training' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-cream text-ink">
      {/* Giant wordmark stacked behind the footer content — no extra height */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none"
      >
        <p className="translate-y-[0.15em] whitespace-nowrap text-center font-display text-[23vw] font-semibold leading-[1] tracking-[-0.055em] text-ink/[0.045]">
          TAI
          <span className="relative inline-block">
            Q
            {/* Brand-style Q tail so the watermark always reads TAIQON, not TAION */}
            <span className="pointer-events-none absolute left-[44%] top-[52%] h-[7.5%] w-[60%] origin-left rotate-[25deg] rounded-full bg-current" />
          </span>
          ON
        </p>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 border-b border-line py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <p className="mono-label text-teal-dark">TAIQON</p>
            <p className="mt-5 max-w-sm font-display text-[1.85rem] font-semibold leading-[1.22] tracking-[-0.025em] text-ink">
              We build, secure and market technology, and train the teams
              who use it.
            </p>
            <div className="mt-8 text-[14px] text-ink-soft">
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </p>

              {site.offices.map((o) => (
                <div key={o.phoneHref} className="mt-6">
                  <p className="mono-label text-ink-mute">{o.label}</p>
                  <div className="mt-2 space-y-1">
                    {o.org && <p>{o.org}</p>}
                    {o.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                    <p>
                      <a href={o.phoneHref} className="transition-colors hover:text-ink">
                        {o.phone}
                      </a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h4 className="mono-label text-ink-mute">Services</h4>
              <ul className="mt-5 space-y-3">
                {serviceLinks.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className="text-[14px] text-ink-soft transition-colors hover:text-ink"
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mono-label text-ink-mute">Company</h4>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-ink-soft transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="mono-label text-ink-mute">Taiqon Academy</h4>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="https://taiqonacademy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] text-ink-soft transition-colors hover:text-ink"
                  >
                    taiqonacademy.com
                    <ArrowUpRight size={13} strokeWidth={1.75} className="text-ink-mute" />
                  </a>
                </li>
                {academyProgrammes.map((p) => (
                  <li key={p.name}>
                    <Link
                      href="/training#programmes"
                      className="text-[14px] text-ink-soft transition-colors hover:text-ink"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <h4 className="mono-label mt-8 text-ink-mute">Follow</h4>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-ink-mute transition-colors hover:text-ink"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/rss.xml"
                    className="text-[13px] text-ink-mute transition-colors hover:text-ink"
                  >
                    RSS
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 pb-2 text-[12px] text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} TAIQON. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink">
              Terms of Service
            </Link>
            <span className="mono-label text-ink-mute/70">Dubai · Thiruvananthapuram, Kerala</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
