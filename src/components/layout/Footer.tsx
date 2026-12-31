import Link from 'next/link'
import Container from '@/components/Container'
import { site, capabilities, programmes } from '@/content/site'

const companyLinks = [
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Insights', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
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
            {/* <span className="pointer-events-none absolute left-[48%] top-[60%] h-[7.5%] w-[58%] origin-left rotate-[27deg] rounded-full bg-current" /> */}
          </span>
          ON
        </p>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 border-b border-line py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <p className="mono-label text-teal-dark">TAIQON</p>
            <p className="mt-5 max-w-sm font-display text-[1.85rem] font-semibold leading-[1.22] tracking-[-0.025em] text-ink">
              From blueprint to production. Software, AI and cloud systems built to work.
            </p>
            <div className="mt-8 space-y-1.5 text-[14px] text-ink-soft">
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </p>
              <p>
                <a href={site.phoneHref} className="transition-colors hover:text-ink">
                  {site.phone}
                </a>
              </p>
              <p>{site.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h4 className="mono-label text-ink-mute">Services</h4>
              <ul className="mt-5 space-y-3">
                {capabilities.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={c.href}
                      className="text-[14px] text-ink-soft transition-colors hover:text-ink"
                    >
                      {c.title}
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
              <h4 className="mono-label text-ink-mute">Programmes</h4>
              <ul className="mt-5 space-y-3">
                {programmes.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/training#${p.slug}`}
                      className="text-[14px] text-ink-soft transition-colors hover:text-ink"
                    >
                      {p.title}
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
            <span className="mono-label text-ink-mute/70">Dubai · Kerala</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
